"use client";

import React from "react";
import type { LocationPoint, TrackingMode, TrackingState } from "@/types/session";
import type { LocationError } from "@/lib/location-provider";
import { GpsIndicator } from "@/components/GpsIndicator";
import { Bilingual } from "@/components/Bilingual";
import { statusLine } from "@/lib/telugu-text";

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
        <Bilingual line={statusLine(state, count, departureRadius)} teClassName="text-[16px] leading-snug" />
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
