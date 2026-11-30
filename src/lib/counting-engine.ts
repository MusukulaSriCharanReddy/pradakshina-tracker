/**
 * Standalone Pradakshina Counting Engine.
 *
 * Implements the non-negotiable core rule:
 * Start at Point A -> Leave Point A -> Return to Point A = Count +1.
 *
 * Completely decoupled from React, DOM, and browser Geolocation APIs.
 * Operates purely on LocationPoint data and configurable thresholds.
 */

import type { LocationPoint, TrackingState } from "../types/session.ts";
import { calculateHaversineDistanceMeters } from "./geo-utils.ts";

export interface CountingEngineConfig {
  /** Distance in meters from Point A required to consider the user departed (default: 20m) */
  departureRadiusMeters: number;
  /** Distance in meters from Point A required to consider the user returned (default: 8m) */
  returnRadiusMeters: number;
  /** Maximum acceptable GPS accuracy in meters. Readings with higher error are rejected (default: 15m) */
  maxAccuracyThresholdMeters: number;
  /** Maximum age of a GPS reading in milliseconds before it is considered stale (default: 30,000ms) */
  maxStaleReadingAgeMs: number;
  /**
   * Consecutive readings required to confirm a departure or a return (default: 2).
   * A single GPS spike can therefore never start or finish a round on its own.
   */
  confirmationReadings: number;
}

/** Return radius must stay at least this far inside the departure radius (hysteresis gap). */
export const MIN_RADIUS_GAP_METERS = 5;

export const DEFAULT_ENGINE_CONFIG: CountingEngineConfig = {
  departureRadiusMeters: 20,
  returnRadiusMeters: 8,
  maxAccuracyThresholdMeters: 15,
  maxStaleReadingAgeMs: 30000,
  confirmationReadings: 2,
};

function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}

/**
 * Makes any config safe to run: keeps every value in a sane range and guarantees
 * returnRadius <= departureRadius - MIN_RADIUS_GAP_METERS, so the two boundaries can
 * never overlap and produce phantom rounds.
 */
export function normalizeEngineConfig(config: Partial<CountingEngineConfig>): CountingEngineConfig {
  const merged = { ...DEFAULT_ENGINE_CONFIG, ...config };
  const departure = Math.round(clamp(merged.departureRadiusMeters, 8, 100));
  const ret = Math.round(clamp(merged.returnRadiusMeters, 2, departure - MIN_RADIUS_GAP_METERS));
  return {
    departureRadiusMeters: departure,
    returnRadiusMeters: ret,
    maxAccuracyThresholdMeters: Math.round(clamp(merged.maxAccuracyThresholdMeters, 5, 50)),
    maxStaleReadingAgeMs: Math.round(clamp(merged.maxStaleReadingAgeMs, 1000, 120000)),
    confirmationReadings: Math.round(clamp(merged.confirmationReadings, 1, 5)),
  };
}

export type EngineEvent =
  | "STARTED"
  | "DEPARTURE_PENDING"
  | "DEPARTURE_DETECTED"
  | "WALKING"
  | "RETURN_PENDING"
  | "RETURN_DETECTED"
  | "TARGET_COMPLETED"
  | "STAY_AT_START"
  | "READING_REJECTED_ACCURACY"
  | "READING_REJECTED_STALE"
  | "READING_IGNORED_PAUSED"
  | "READING_IGNORED_COMPLETED"
  | "READING_IGNORED_IDLE";

export interface ProcessLocationResult {
  state: TrackingState;
  count: number;
  event: EngineEvent;
  isAccepted: boolean;
  distanceToStartMeters?: number;
  rejectionReason?: string;
}

/** Everything needed to resume an interrupted session (e.g. after a page refresh). */
export interface EngineSnapshot {
  startPoint: LocationPoint;
  target: number;
  count: number;
  state: TrackingState;
  previousState?: TrackingState;
  distanceMeters?: number;
}

/** Smaller hops between readings are treated as GPS jitter, not walking. */
const MIN_DISTANCE_SEGMENT_METERS = 3;
/** Larger hops between two readings are treated as a GPS jump, not walking. */
const MAX_DISTANCE_SEGMENT_METERS = 100;

const ACTIVE_STATES: TrackingState[] = ["waiting-for-departure", "waiting-for-return"];

export class PradakshinaCountingEngine {
  private config: CountingEngineConfig;
  private state: TrackingState = "idle";
  private previousState: TrackingState = "waiting-for-departure";
  private startPoint: LocationPoint | null = null;
  private count: number = 0;
  private target: number = 108;
  private confirmStreak: number = 0;
  private distanceMeters: number = 0;
  private lastDistancePoint: LocationPoint | null = null;

  constructor(config: Partial<CountingEngineConfig> = {}) {
    this.config = normalizeEngineConfig(config);
  }

  public getConfig(): CountingEngineConfig {
    return { ...this.config };
  }

  public setConfig(config: Partial<CountingEngineConfig>): void {
    this.config = normalizeEngineConfig({ ...this.config, ...config });
  }

  public getState(): TrackingState {
    return this.state;
  }

  public getPreviousState(): TrackingState {
    return this.previousState;
  }

  public getCount(): number {
    return this.count;
  }

  public getTarget(): number {
    return this.target;
  }

  public getStartPoint(): LocationPoint | null {
    return this.startPoint ? { ...this.startPoint } : null;
  }

  /** Approximate distance walked this session, summed from accepted readings. */
  public getDistanceMeters(): number {
    return this.distanceMeters;
  }

  /**
   * Initializes and starts a new session with Point A registered at the provided start point.
   */
  public start(startPoint: LocationPoint, target: number): ProcessLocationResult {
    if (!Number.isFinite(target) || target <= 0) {
      throw new Error("Target rounds must be a positive integer.");
    }
    this.startPoint = { ...startPoint };
    this.target = Math.round(target);
    this.count = 0;
    this.state = "waiting-for-departure";
    this.previousState = "waiting-for-departure";
    this.confirmStreak = 0;
    this.distanceMeters = 0;
    this.lastDistancePoint = { ...startPoint };

    return {
      state: this.state,
      count: this.count,
      event: "STARTED",
      isAccepted: true,
      distanceToStartMeters: 0,
    };
  }

  /**
   * Resumes a saved session exactly where it stopped: same Point A, count and state.
   */
  public restore(snapshot: EngineSnapshot): void {
    if (!Number.isFinite(snapshot.target) || snapshot.target <= 0) {
      throw new Error("Cannot restore a session without a positive target.");
    }
    this.startPoint = { ...snapshot.startPoint };
    this.target = Math.round(snapshot.target);
    this.count = Math.round(clamp(snapshot.count, 0, this.target));
    this.distanceMeters = Math.max(0, snapshot.distanceMeters ?? 0);
    this.confirmStreak = 0;
    this.lastDistancePoint = null;

    if (this.count >= this.target) {
      this.state = "completed";
    } else if (snapshot.state === "paused") {
      this.state = "paused";
      this.previousState =
        snapshot.previousState && ACTIVE_STATES.includes(snapshot.previousState)
          ? snapshot.previousState
          : "waiting-for-departure";
    } else if (ACTIVE_STATES.includes(snapshot.state)) {
      this.state = snapshot.state;
      this.previousState = snapshot.state;
    } else {
      this.state = "waiting-for-departure";
      this.previousState = "waiting-for-departure";
    }
  }

  /**
   * Temporarily pauses tracking. Readings fed during pause are ignored for round counting.
   */
  public pause(): void {
    if (ACTIVE_STATES.includes(this.state)) {
      this.previousState = this.state;
      this.state = "paused";
      this.confirmStreak = 0;
    }
  }

  /**
   * Resumes tracking from the previous active state.
   */
  public resume(): void {
    if (this.state === "paused") {
      this.state = this.previousState;
      this.confirmStreak = 0;
      // The user may have moved while paused; don't count that gap as walking.
      this.lastDistancePoint = null;
    }
  }

  /**
   * Ends the session and resets the engine state.
   */
  public end(): void {
    this.state = "idle";
    this.count = 0;
    this.startPoint = null;
    this.confirmStreak = 0;
    this.distanceMeters = 0;
    this.lastDistancePoint = null;
  }

  private trackDistance(point: LocationPoint): void {
    if (!this.lastDistancePoint) {
      this.lastDistancePoint = { ...point };
      return;
    }
    const segment = calculateHaversineDistanceMeters(this.lastDistancePoint, point);
    if (segment < MIN_DISTANCE_SEGMENT_METERS) return;
    if (segment <= MAX_DISTANCE_SEGMENT_METERS) {
      this.distanceMeters += segment;
    }
    this.lastDistancePoint = { ...point };
  }

  /**
   * Evaluates an incoming location sample against the state machine and thresholds.
   *
   * Invariant:
   * 1. Start at A (count = 0)
   * 2. Outside the departure radius for N readings in a row -> waiting-for-return
   * 3. Inside the return radius for N readings in a row -> count += 1, waiting-for-departure
   * 4. Must leave Point A again before the next count.
   */
  public processLocation(point: LocationPoint, now: number = Date.now()): ProcessLocationResult {
    if (this.state === "idle") {
      return {
        state: this.state,
        count: this.count,
        event: "READING_IGNORED_IDLE",
        isAccepted: false,
        rejectionReason: "Session has not been started.",
      };
    }

    if (this.state === "completed") {
      return {
        state: this.state,
        count: this.count,
        event: "READING_IGNORED_COMPLETED",
        isAccepted: false,
        rejectionReason: "Target already reached.",
      };
    }

    if (this.state === "paused") {
      return {
        state: this.state,
        count: this.count,
        event: "READING_IGNORED_PAUSED",
        isAccepted: false,
        rejectionReason: "Tracking is currently paused.",
      };
    }

    // Accuracy Filter
    if (point.accuracy > this.config.maxAccuracyThresholdMeters) {
      return {
        state: this.state,
        count: this.count,
        event: "READING_REJECTED_ACCURACY",
        isAccepted: false,
        rejectionReason: `Accuracy ${Math.round(point.accuracy)}m is worse than limit ${this.config.maxAccuracyThresholdMeters}m.`,
      };
    }

    // Stale Reading Filter
    const ageMs = now - point.timestamp;
    if (ageMs > this.config.maxStaleReadingAgeMs) {
      return {
        state: this.state,
        count: this.count,
        event: "READING_REJECTED_STALE",
        isAccepted: false,
        rejectionReason: `Reading timestamp is ${Math.round(ageMs / 1000)}s old (max allowed: ${Math.round(
          this.config.maxStaleReadingAgeMs / 1000
        )}s).`,
      };
    }

    if (!this.startPoint) {
      return {
        state: this.state,
        count: this.count,
        event: "READING_IGNORED_IDLE",
        isAccepted: false,
        rejectionReason: "No starting point registered.",
      };
    }

    this.trackDistance(point);
    const distance = calculateHaversineDistanceMeters(this.startPoint, point);
    const needed = this.config.confirmationReadings;

    // State 1: WAITING_FOR_DEPARTURE
    if (this.state === "waiting-for-departure") {
      if (distance >= this.config.departureRadiusMeters) {
        this.confirmStreak += 1;
        if (this.confirmStreak >= needed) {
          this.confirmStreak = 0;
          this.state = "waiting-for-return";
          return {
            state: this.state,
            count: this.count,
            event: "DEPARTURE_DETECTED",
            isAccepted: true,
            distanceToStartMeters: distance,
          };
        }
        return {
          state: this.state,
          count: this.count,
          event: "DEPARTURE_PENDING",
          isAccepted: true,
          distanceToStartMeters: distance,
        };
      }

      // Still at or near Point A (Duplicate Prevention)
      this.confirmStreak = 0;
      return {
        state: this.state,
        count: this.count,
        event: "STAY_AT_START",
        isAccepted: true,
        distanceToStartMeters: distance,
      };
    }

    // State 2: WAITING_FOR_RETURN
    if (this.state === "waiting-for-return") {
      if (distance <= this.config.returnRadiusMeters) {
        this.confirmStreak += 1;
        if (this.confirmStreak < needed) {
          return {
            state: this.state,
            count: this.count,
            event: "RETURN_PENDING",
            isAccepted: true,
            distanceToStartMeters: distance,
          };
        }

        this.confirmStreak = 0;
        this.count += 1;

        if (this.count >= this.target) {
          this.state = "completed";
          return {
            state: this.state,
            count: this.count,
            event: "TARGET_COMPLETED",
            isAccepted: true,
            distanceToStartMeters: distance,
          };
        }

        // Valid return counted! Immediately require a new departure.
        this.state = "waiting-for-departure";
        return {
          state: this.state,
          count: this.count,
          event: "RETURN_DETECTED",
          isAccepted: true,
          distanceToStartMeters: distance,
        };
      }

      // Still away from Point A; continuing the walk
      this.confirmStreak = 0;
      return {
        state: this.state,
        count: this.count,
        event: "WALKING",
        isAccepted: true,
        distanceToStartMeters: distance,
      };
    }

    return {
      state: this.state,
      count: this.count,
      event: "READING_IGNORED_IDLE",
      isAccepted: false,
    };
  }
}
