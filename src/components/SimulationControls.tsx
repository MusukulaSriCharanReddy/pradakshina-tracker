"use client";

import React from "react";
import type { TrackingState } from "@/types/session";

interface SimulationControlsProps {
  state: TrackingState;
  departureRadius: number;
  returnRadius: number;
  onSimulateDeparture: () => void;
  onSimulateReturn: () => void;
  onSimulateJitter: () => void;
  onSimulateCompleteCycle: () => void;
  logMessages: string[];
}

/** Practice mode: walk a pradakshina with buttons instead of feet. */
export const SimulationControls: React.FC<SimulationControlsProps> = ({
  state,
  departureRadius,
  returnRadius,
  onSimulateDeparture,
  onSimulateReturn,
  onSimulateJitter,
  onSimulateCompleteCycle,
  logMessages,
}) => {
  const active = state === "waiting-for-departure" || state === "waiting-for-return";
  const btn =
    "h-10 rounded-xl text-xs font-semibold border transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed";

  return (
    <section className="w-full rounded-3xl bg-white/70 border border-dashed border-sandstone p-4">
      <div className="flex items-center justify-between">
        <h3 className="text-[11px] font-semibold uppercase tracking-wider text-muted-brown">Practice walk</h3>
        <span className="text-[10px] text-muted-brown">No GPS used</span>
      </div>

      <div className="grid grid-cols-2 gap-2 mt-3">
        <button
          type="button"
          disabled={state !== "waiting-for-departure"}
          onClick={onSimulateDeparture}
          className={`${btn} bg-saffron-light border-saffron/40 text-saffron-hover`}
        >
          Walk away (&gt;{departureRadius}m)
        </button>
        <button
          type="button"
          disabled={state !== "waiting-for-return"}
          onClick={onSimulateReturn}
          className={`${btn} bg-saffron-light border-saffron/40 text-saffron-hover`}
        >
          Return (&lt;{returnRadius}m)
        </button>
        <button
          type="button"
          disabled={!active}
          onClick={onSimulateJitter}
          className={`${btn} bg-white border-sandstone text-charcoal-light`}
        >
          Shuffle near A
        </button>
        <button
          type="button"
          disabled={state !== "waiting-for-departure"}
          onClick={onSimulateCompleteCycle}
          className={`${btn} bg-white border-sandstone text-charcoal-light`}
        >
          One full round
        </button>
      </div>

      {logMessages.length > 0 && (
        <ul className="mt-3 max-h-24 overflow-y-auto text-[11px] font-mono text-charcoal-light space-y-0.5">
          {logMessages.slice(0, 6).map((log, i) => (
            <li key={`${i}-${log}`} className={i === 0 ? "text-saffron-hover" : undefined}>
              {log}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};
