"use client";

import React from "react";
import type { LocationPoint, TrackingMode, TrackingState } from "@/types/session";
import type { LocationError } from "@/lib/location-provider";
import { GpsIndicator } from "@/components/GpsIndicator";

interface TrackingStatusProps {
  state: TrackingState;
  count: number;
  target: number;
  mode: TrackingMode;
  currentFix: LocationPoint | null;
  maxAccuracy: number;
  departureRadius: number;
  error: LocationError | null;
}

function statusText(state: TrackingState, count: number, departureRadius: number): string {
  switch (state) {
    case "idle":
      return "Stand before the deity, choose your rounds, and begin.";
    case "waiting-for-departure":
      return count === 0
        ? `Point A is set. Begin walking (go more than ${departureRadius}m away).`
        : `Round ${count} done. Keep walking for round ${count + 1}.`;
    case "waiting-for-return":
      return `Walking round ${count + 1}. Return to Point A to complete it.`;
    case "paused":
      return "Paused. Rounds are not counted.";
    case "completed":
      return "Sankalpa fulfilled. ॐ तत् सत्";
  }
}

/** One calm line about what to do now, plus GPS quality and any problem. */
export const TrackingStatus: React.FC<TrackingStatusProps> = ({
  state,
  count,
  mode,
  currentFix,
  maxAccuracy,
  departureRadius,
  error,
}) => {
  return (
    <div className="w-full flex flex-col gap-2" aria-live="polite">
      <div className="flex items-center justify-between gap-3">
        <p className="text-[15px] text-charcoal-light leading-snug">{statusText(state, count, departureRadius)}</p>
        <GpsIndicator mode={mode} currentFix={currentFix} maxAccuracy={maxAccuracy} hasError={!!error} />
      </div>
      {error && (
        <div role="alert" className="rounded-2xl border border-kumkum/25 bg-kumkum/5 px-3.5 py-2.5 text-left">
          <p className="text-[12px] font-semibold text-kumkum">{error.message}</p>
          <p className="text-[11px] text-charcoal-light mt-0.5 leading-relaxed">{error.userGuidance}</p>
        </div>
      )}
    </div>
  );
};
