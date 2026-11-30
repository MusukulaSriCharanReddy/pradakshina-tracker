"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { LocationPoint, TrackingMode, TrackingState } from "@/types/session";
import {
  PradakshinaCountingEngine,
  type CountingEngineConfig,
  type ProcessLocationResult,
} from "@/lib/counting-engine";
import { averageLocation, calculateDestinationPoint } from "@/lib/geo-utils";
import { BrowserLocationProvider, type LocationError } from "@/lib/location-provider";
import {
  type ActiveSessionData,
  type CompletedSessionRecord,
  type UserSettings,
  clearActiveSession,
  loadActiveSession,
  loadUserSettings,
  normalizeUserSettings,
  saveActiveSession,
  saveCompletedSession,
  saveUserSettings,
} from "@/lib/session-storage";
import { soundManager } from "@/lib/audio-chime";
import { advanceShloka, pickShlokaForThisVisit } from "@/lib/shlokas";

/** Seconds of stillness before the walk, used to gather GPS fixes for Point A. */
const COUNTDOWN_SECONDS = 3;
/** How long to keep searching for a usable fix after the countdown. */
const LOCATE_TIMEOUT_MS = 20000;
/** Most recent good fixes averaged into Point A. */
const POINT_A_SAMPLES = 5;

type Phase = "idle" | "countdown" | "locating" | "tracking" | "done";

export interface LocatingInfo {
  bestAccuracy: number | null;
  neededAccuracy: number;
}

const SIMULATED_START: LocationPoint = {
  latitude: 12.9716,
  longitude: 77.5946,
  accuracy: 4,
  timestamp: 0,
};

interface Boot {
  settings: UserSettings;
  active: ActiveSessionData | null;
  shlokaIndex: number;
}

function loadBoot(): Boot {
  return {
    settings: loadUserSettings(),
    active: loadActiveSession(),
    shlokaIndex: pickShlokaForThisVisit(),
  };
}

function engineConfigFrom(s: UserSettings): Partial<CountingEngineConfig> {
  return {
    departureRadiusMeters: s.departureRadiusMeters,
    returnRadiusMeters: s.returnRadiusMeters,
    maxAccuracyThresholdMeters: s.maxAccuracyThresholdMeters,
    confirmationReadings: s.confirmationReadings,
  };
}

function vibrate(pattern: number | number[]): void {
  if (typeof navigator !== "undefined" && "vibrate" in navigator) {
    try {
      navigator.vibrate(pattern);
    } catch {
      // Unsupported; ignore.
    }
  }
}

export function usePradakshinaSession() {
  // Read everything saved on this device once, before the first render.
  const [boot] = useState<Boot>(loadBoot);

  const [engine] = useState(() => {
    const e = new PradakshinaCountingEngine(engineConfigFrom(boot.settings));
    const saved = boot.active;
    if (saved?.startPoint) {
      e.restore({
        startPoint: saved.startPoint,
        target: saved.target,
        count: saved.count,
        state: saved.state,
        previousState: saved.previousState,
        distanceMeters: saved.totalDistanceMeters,
      });
    }
    return e;
  });
  const [provider] = useState(() => new BrowserLocationProvider());

  const [settings, setSettings] = useState<UserSettings>(boot.settings);
  const [target, setTarget] = useState<number>(boot.active?.target ?? 108);
  const [count, setCount] = useState<number>(() => engine.getCount());
  const [state, setState] = useState<TrackingState>(() => engine.getState());
  const [sessionMode, setSessionMode] = useState<TrackingMode>(
    boot.active?.mode ?? (boot.settings.practiceMode ? "simulated" : "gps")
  );
  const [startPoint, setStartPoint] = useState<LocationPoint | null>(boot.active?.startPoint ?? null);
  const [currentFix, setCurrentFix] = useState<LocationPoint | null>(null);
  const [distanceMeters, setDistanceMeters] = useState<number>(() => engine.getDistanceMeters());
  const [error, setError] = useState<LocationError | null>(null);
  const [logMessages, setLogMessages] = useState<string[]>(() =>
    boot.active ? [`Session restored at ${engine.getCount()} of ${engine.getTarget()} rounds.`] : []
  );
  const [summary, setSummary] = useState<CompletedSessionRecord | null>(null);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [locating, setLocating] = useState<LocatingInfo | null>(null);
  const [shlokaIndex, setShlokaIndex] = useState<number>(boot.shlokaIndex);

  // Refs hold the latest values for GPS callbacks, so they never act on stale settings.
  const settingsRef = useRef<UserSettings>(boot.settings);
  const targetRef = useRef<number>(boot.active?.target ?? 108);
  const modeRef = useRef<TrackingMode>(boot.active?.mode ?? "gps");
  const phaseRef = useRef<Phase>(
    boot.active ? (engine.getState() === "completed" ? "done" : "tracking") : "idle"
  );
  const sessionIdRef = useRef<string>(boot.active?.id ?? "");
  const startedAtRef = useRef<number>(boot.active?.startedAt ?? 0);
  const samplesRef = useRef<LocationPoint[]>([]);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const wakeLockRef = useRef<WakeLockSentinel | null>(null);
  const recordedRef = useRef<boolean>(false);
  const shlokaRef = useRef<number>(boot.shlokaIndex);

  const addLog = useCallback((msg: string) => {
    const time = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
    setLogMessages((prev) => [`[${time}] ${msg}`, ...prev.slice(0, 24)]);
  }, []);

  const syncFromEngine = useCallback(() => {
    setCount(engine.getCount());
    setState(engine.getState());
    setDistanceMeters(engine.getDistanceMeters());
  }, [engine]);

  /** Saves the live session so a refresh or a closed tab can resume it. */
  const persist = useCallback(() => {
    const st = engine.getState();
    const sp = engine.getStartPoint();
    if (!sp || st === "idle" || st === "completed") {
      clearActiveSession();
      return;
    }
    saveActiveSession({
      id: sessionIdRef.current,
      target: engine.getTarget(),
      count: engine.getCount(),
      startPoint: sp,
      state: st,
      previousState: engine.getPreviousState(),
      mode: modeRef.current,
      startedAt: startedAtRef.current,
      updatedAt: Date.now(),
      totalDistanceMeters: engine.getDistanceMeters(),
    });
  }, [engine]);

  const acquireWakeLock = useCallback(async () => {
    if (typeof navigator === "undefined" || !("wakeLock" in navigator)) return;
    if (wakeLockRef.current && !wakeLockRef.current.released) return;
    try {
      wakeLockRef.current = await navigator.wakeLock.request("screen");
    } catch {
      // Denied (e.g. battery saver). The app still works; the screen may sleep.
    }
  }, []);

  const releaseWakeLock = useCallback(() => {
    if (wakeLockRef.current) {
      wakeLockRef.current.release().catch(() => {});
      wakeLockRef.current = null;
    }
  }, []);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((t) => clearTimeout(t));
    timersRef.current = [];
  }, []);

  const later = useCallback((fn: () => void, ms: number) => {
    timersRef.current.push(setTimeout(fn, ms));
  }, []);

  const feedback = useCallback((kind: "tick" | "begin" | "round" | "complete", round?: number) => {
    const s = settingsRef.current;
    if (s.hapticFeedback) {
      if (kind === "tick") vibrate(60);
      else if (kind === "begin") vibrate([100, 50, 100]);
      else if (kind === "round") vibrate(120);
      else vibrate([150, 80, 150, 80, 300]);
    }
    if (s.soundChime) {
      if (kind === "tick") soundManager.playCountdownTick(1);
      else if (kind === "round" || kind === "begin") soundManager.playRoundBell();
      else soundManager.playCompletionChime();
    }
    if (s.voiceAnnouncement && round !== undefined && (kind === "round" || kind === "complete")) {
      soundManager.speakRoundCount(round, targetRef.current);
    }
  }, []);

  const showNextShloka = useCallback(() => {
    const next = advanceShloka(shlokaRef.current);
    shlokaRef.current = next;
    setShlokaIndex(next);
  }, []);

  /** Saves a finished session to history exactly once. */
  const recordSession = useCallback(
    (finalCount: number) => {
      if (recordedRef.current) return;
      recordedRef.current = true;
      const endedAt = Date.now();
      const record: CompletedSessionRecord = {
        id: sessionIdRef.current || `session_${endedAt}`,
        date: new Date(endedAt).toLocaleDateString(undefined, {
          weekday: "short",
          month: "short",
          day: "numeric",
          year: "numeric",
        }),
        startedAt: startedAtRef.current,
        endedAt,
        durationSeconds: Math.max(1, Math.round((endedAt - startedAtRef.current) / 1000)),
        targetRounds: engine.getTarget(),
        completedRounds: finalCount,
        approximateDistanceMeters: Math.round(engine.getDistanceMeters()),
        mode: modeRef.current,
      };
      saveCompletedSession(record);
      setSummary(record);
      clearActiveSession();
    },
    [engine]
  );

  const stopTracking = useCallback(() => {
    provider.stop();
    releaseWakeLock();
  }, [provider, releaseWakeLock]);

  /** Averages the best recent fixes into Point A and starts counting. */
  const lockPointA = useCallback(
    (fixes: LocationPoint[]) => {
      const used = fixes.slice(-POINT_A_SAMPLES);
      const averaged = averageLocation(used);
      if (!averaged) return;
      const s = settingsRef.current;
      const pointA: LocationPoint = { ...averaged };

      engine.setConfig(engineConfigFrom(s));
      engine.start(pointA, targetRef.current);
      recordedRef.current = false;
      startedAtRef.current = Date.now();
      sessionIdRef.current = `session_${startedAtRef.current}`;
      phaseRef.current = "tracking";

      setStartPoint(pointA);
      setLocating(null);
      setError(null);
      setCountdown(0); // "Begin"
      later(() => setCountdown(null), 900);
      syncFromEngine();
      persist();
      acquireWakeLock();
      feedback("begin");

      addLog(
        modeRef.current === "gps"
          ? `Point A set (±${Math.round(pointA.accuracy)}m from ${used.length} readings). Walk more than ${s.departureRadiusMeters}m away to begin a round.`
          : "Practice session started. Use the practice buttons below to walk."
      );
    },
    [engine, later, syncFromEngine, persist, acquireWakeLock, feedback, addLog]
  );

  const failLocating = useCallback(() => {
    if (phaseRef.current !== "locating") return;
    const s = settingsRef.current;
    const best = samplesRef.current.reduce<number | null>(
      (min, p) => (min === null ? p.accuracy : Math.min(min, p.accuracy)),
      null
    );
    provider.stop();
    clearTimers();
    phaseRef.current = "idle";
    setLocating(null);
    setCountdown(null);
    setError({
      code: "WEAK_SIGNAL",
      message: "Could not get a clear GPS fix here.",
      userGuidance:
        best === null
          ? "No location reading arrived. Check that Location is on, then try again in the open."
          : `Best reading was ±${Math.round(best)}m; ±${s.maxAccuracyThresholdMeters}m is needed. Step out from under the roof or away from tall walls and try again, or raise the GPS accuracy limit in Settings.`,
    });
    addLog("Start stopped: GPS signal too weak.");
  }, [provider, clearTimers, addLog]);

  const applyResult = useCallback(
    (res: ProcessLocationResult) => {
      syncFromEngine();
      persist();
      const m = Math.round(res.distanceToStartMeters ?? 0);
      switch (res.event) {
        case "DEPARTURE_DETECTED":
          addLog(`Left Point A (${m}m away). Walk your round and come back.`);
          break;
        case "RETURN_DETECTED":
          feedback("round", res.count);
          addLog(`Round ${res.count} complete (${m}m from Point A). 🙏`);
          if (settingsRef.current.newShlokaEachRound) showNextShloka();
          break;
        case "TARGET_COMPLETED":
          feedback("complete", res.count);
          stopTracking();
          clearTimers();
          phaseRef.current = "done";
          recordSession(res.count);
          addLog(`All ${res.count} rounds complete. ॐ तत् सत्`);
          break;
        default:
          break;
      }
    },
    [syncFromEngine, persist, addLog, feedback, showNextShloka, stopTracking, clearTimers, recordSession]
  );

  const handleFix = useCallback(
    (point: LocationPoint) => {
      setCurrentFix(point);
      const phase = phaseRef.current;
      const s = settingsRef.current;

      if (phase === "countdown") {
        samplesRef.current.push(point);
        return;
      }

      if (phase === "locating") {
        samplesRef.current.push(point);
        if (point.accuracy <= s.maxAccuracyThresholdMeters) {
          const now = Date.now();
          lockPointA(
            samplesRef.current.filter(
              (p) => p.accuracy <= s.maxAccuracyThresholdMeters && now - p.timestamp < 15000
            )
          );
        } else {
          setLocating((prev) => ({
            neededAccuracy: s.maxAccuracyThresholdMeters,
            bestAccuracy:
              prev?.bestAccuracy == null ? point.accuracy : Math.min(prev.bestAccuracy, point.accuracy),
          }));
        }
        return;
      }

      if (phase !== "tracking") return;

      // A good reading clears a temporary signal warning.
      if (point.accuracy <= s.maxAccuracyThresholdMeters) {
        setError((prev) => (prev && prev.code !== "PERMISSION_DENIED" ? null : prev));
      }
      applyResult(engine.processLocation(point));
    },
    [engine, lockPointA, applyResult]
  );

  const handleLocationError = useCallback(
    (err: LocationError) => {
      const phase = phaseRef.current;
      const fatal = err.code === "PERMISSION_DENIED" || err.code === "NOT_SUPPORTED";
      if (fatal) {
        provider.stop();
        if (phase === "countdown" || phase === "locating") {
          clearTimers();
          phaseRef.current = "idle";
          setCountdown(null);
          setLocating(null);
        }
      }
      setError(err);
      addLog(`GPS: ${err.message}`);
    },
    [provider, clearTimers, addLog]
  );

  const startWatching = useCallback(() => {
    provider.start(handleFix, handleLocationError);
  }, [provider, handleFix, handleLocationError]);

  /** 3-2-1 countdown while GPS fixes are collected, then Point A is locked. */
  const begin = useCallback(() => {
    if (phaseRef.current !== "idle") return;
    const s = settingsRef.current;
    const mode: TrackingMode = s.practiceMode ? "simulated" : "gps";
    modeRef.current = mode;
    setSessionMode(mode);
    setError(null);
    setSummary(null);
    setCurrentFix(null);
    samplesRef.current = [];
    clearTimers();
    phaseRef.current = "countdown";

    if (mode === "gps") startWatching();

    setCountdown(COUNTDOWN_SECONDS);
    feedback("tick");
    for (let i = 1; i < COUNTDOWN_SECONDS; i++) {
      later(() => {
        setCountdown(COUNTDOWN_SECONDS - i);
        feedback("tick");
      }, i * 1000);
    }

    later(() => {
      if (phaseRef.current !== "countdown") return;
      if (modeRef.current === "simulated") {
        lockPointA([{ ...SIMULATED_START, timestamp: Date.now() }]);
        return;
      }
      const limit = settingsRef.current.maxAccuracyThresholdMeters;
      const good = samplesRef.current.filter((p) => p.accuracy <= limit);
      if (good.length > 0) {
        lockPointA(good);
        return;
      }
      const best = samplesRef.current.reduce<number | null>(
        (min, p) => (min === null ? p.accuracy : Math.min(min, p.accuracy)),
        null
      );
      phaseRef.current = "locating";
      setCountdown(null);
      setLocating({ bestAccuracy: best, neededAccuracy: limit });
      later(failLocating, LOCATE_TIMEOUT_MS);
      addLog("Waiting for a clearer satellite fix before setting Point A…");
    }, COUNTDOWN_SECONDS * 1000);
  }, [clearTimers, startWatching, feedback, later, lockPointA, failLocating, addLog]);

  const cancelStart = useCallback(() => {
    if (phaseRef.current !== "countdown" && phaseRef.current !== "locating") return;
    clearTimers();
    provider.stop();
    phaseRef.current = "idle";
    setCountdown(null);
    setLocating(null);
    addLog("Start cancelled.");
  }, [clearTimers, provider, addLog]);

  const pauseSession = useCallback(() => {
    engine.pause();
    if (modeRef.current === "gps") provider.stop(); // saves battery while paused
    releaseWakeLock();
    syncFromEngine();
    persist();
    addLog("Paused. Rounds are not counted while paused.");
  }, [engine, provider, releaseWakeLock, syncFromEngine, persist, addLog]);

  const resumeSession = useCallback(() => {
    engine.resume();
    if (modeRef.current === "gps") startWatching();
    acquireWakeLock();
    syncFromEngine();
    persist();
    addLog("Resumed.");
  }, [engine, startWatching, acquireWakeLock, syncFromEngine, persist, addLog]);

  /**
   * Ends the session. A partly finished session is saved to history; a completed one
   * was already saved when its last round was counted, so it is never saved twice.
   */
  const endSession = useCallback(() => {
    clearTimers();
    stopTracking();
    const st = engine.getState();
    if (st !== "completed" && st !== "idle" && engine.getCount() > 0) {
      recordSession(engine.getCount());
    }
    engine.end();
    recordedRef.current = false;
    phaseRef.current = "idle";
    clearActiveSession();
    setStartPoint(null);
    setCurrentFix(null);
    setError(null);
    setLocating(null);
    setCountdown(null);
    syncFromEngine();
  }, [clearTimers, stopTracking, engine, recordSession, syncFromEngine]);

  /** From the summary: start another session with the same target. */
  const beginAgain = useCallback(() => {
    endSession();
    setSummary(null);
    begin();
  }, [endSession, begin]);

  const updateSettings = useCallback(
    (next: UserSettings) => {
      const normalized = normalizeUserSettings(next);
      settingsRef.current = normalized;
      setSettings(normalized);
      saveUserSettings(normalized);
      engine.setConfig(engineConfigFrom(normalized));
    },
    [engine]
  );

  const selectTarget = useCallback((next: number) => {
    if (phaseRef.current !== "idle") return;
    if (!Number.isFinite(next) || next <= 0) return;
    targetRef.current = Math.round(next);
    setTarget(Math.round(next));
  }, []);

  // --- Practice mode (simulated walking) -----------------------------------

  const feedSimulated = useCallback(
    (meters: number, bearing: number, repeat: number) => {
      if (phaseRef.current !== "tracking" || modeRef.current !== "simulated") {
        addLog("Begin a practice session first.");
        return;
      }
      const base = engine.getStartPoint() ?? SIMULATED_START;
      for (let i = 0; i < repeat; i++) {
        const coord = calculateDestinationPoint(base, meters + i * 0.5, bearing);
        handleFix({ ...coord, accuracy: 4, timestamp: Date.now() });
      }
    },
    [engine, handleFix, addLog]
  );

  const simulateDeparture = useCallback(() => {
    feedSimulated(settingsRef.current.departureRadiusMeters + 5, 90, settingsRef.current.confirmationReadings);
  }, [feedSimulated]);

  const simulateReturn = useCallback(() => {
    feedSimulated(
      Math.max(1, settingsRef.current.returnRadiusMeters - 4),
      0,
      settingsRef.current.confirmationReadings
    );
  }, [feedSimulated]);

  const simulateJitter = useCallback(() => {
    feedSimulated(2, 180, 1);
    addLog("Small movement near Point A: no round added.");
  }, [feedSimulated, addLog]);

  const simulateCompleteCycle = useCallback(() => {
    simulateDeparture();
    later(simulateReturn, 250);
  }, [simulateDeparture, simulateReturn, later]);

  // --- Effects ---------------------------------------------------------------

  // Resume GPS for a session restored after a refresh; clean up on unmount.
  useEffect(() => {
    if (phaseRef.current === "tracking" && modeRef.current === "gps" && engine.getState() !== "paused") {
      startWatching();
      acquireWakeLock();
    }
    return () => {
      provider.stop();
      clearTimers();
      releaseWakeLock();
    };
  }, [engine, provider, startWatching, acquireWakeLock, clearTimers, releaseWakeLock]);

  // Browsers drop the screen wake lock when the tab is hidden; take it back on return.
  useEffect(() => {
    const walking = state === "waiting-for-departure" || state === "waiting-for-return";
    if (!walking || typeof document === "undefined") return;
    const onVisible = () => {
      if (document.visibilityState === "visible") acquireWakeLock();
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => document.removeEventListener("visibilitychange", onVisible);
  }, [state, acquireWakeLock]);

  const isStarting = countdown !== null || locating !== null;
  const mode: TrackingMode =
    state === "idle" && !isStarting ? (settings.practiceMode ? "simulated" : "gps") : sessionMode;

  return {
    target,
    count,
    state,
    mode,
    startPoint,
    currentFix,
    distanceMeters,
    error,
    logMessages,
    settings,
    summary,
    countdown,
    locating,
    isStarting,
    shlokaIndex,
    showNextShloka,
    clearSummary: () => setSummary(null),
    updateSettings,
    selectTarget,
    begin,
    cancelStart,
    pauseSession,
    resumeSession,
    endSession,
    beginAgain,
    simulateDeparture,
    simulateReturn,
    simulateJitter,
    simulateCompleteCycle,
  };
}

export type PradakshinaSession = ReturnType<typeof usePradakshinaSession>;
