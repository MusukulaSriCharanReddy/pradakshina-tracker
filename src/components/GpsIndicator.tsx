"use client";

import React from "react";
import type { LocationPoint, TrackingMode } from "@/types/session";

interface GpsIndicatorProps {
  mode: TrackingMode;
  currentFix: LocationPoint | null;
  maxAccuracy: number;
  hasError: boolean;
}

/** A small pill showing GPS quality (or that practice mode is on). */
export const GpsIndicator: React.FC<GpsIndicatorProps> = ({ mode, currentFix, maxAccuracy, hasError }) => {
  if (mode === "simulated") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-sandstone-light px-2.5 py-1 text-[10px] font-semibold text-charcoal-light">
        Practice
      </span>
    );
  }

  let dot = "bg-sandstone";
  let label = "GPS";
  if (hasError) {
    dot = "bg-kumkum";
    label = "No GPS";
  } else if (currentFix) {
    const acc = Math.round(currentFix.accuracy);
    label = `±${acc}m`;
    if (acc <= maxAccuracy * 0.6) dot = "bg-emerald-600";
    else if (acc <= maxAccuracy) dot = "bg-turmeric";
    else dot = "bg-kumkum";
  }

  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full bg-sandstone-light px-2.5 py-1 text-[10px] font-semibold text-charcoal-light tabular-nums"
      title="GPS accuracy"
    >
      <span className={`w-1.5 h-1.5 rounded-full ${dot}`} />
      {label}
    </span>
  );
};
