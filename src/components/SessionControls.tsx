"use client";

import React from "react";
import type { TrackingState } from "@/types/session";

interface SessionControlsProps {
  state: TrackingState;
  onBegin: () => void;
  onPause: () => void;
  onResume: () => void;
  onEnd: () => void;
  onNewSankalpa: () => void;
  onEnterPocketMode: () => void;
}

const primary =
  "w-full h-14 rounded-2xl bg-saffron hover:bg-saffron-hover active:scale-[0.99] text-white font-semibold text-base shadow-sm shadow-saffron/25 transition-all cursor-pointer";
const secondary =
  "h-12 rounded-2xl bg-white hover:bg-sandstone-light active:scale-[0.98] text-charcoal font-semibold text-sm border border-sandstone transition-all cursor-pointer";

export const SessionControls: React.FC<SessionControlsProps> = ({
  state,
  onBegin,
  onPause,
  onResume,
  onEnd,
  onNewSankalpa,
  onEnterPocketMode,
}) => {
  if (state === "idle") {
    return (
      <button type="button" onClick={onBegin} className={primary}>
        Begin Pradakshina
      </button>
    );
  }

  if (state === "completed") {
    return (
      <button type="button" onClick={onNewSankalpa} className={primary}>
        New sankalpa
      </button>
    );
  }

  const paused = state === "paused";
  return (
    <div className="w-full flex flex-col gap-2.5">
      <div className="grid grid-cols-2 gap-2.5">
        <button type="button" onClick={paused ? onResume : onPause} className={secondary}>
          {paused ? "Resume" : "Pause"}
        </button>
        <button type="button" onClick={onEnd} className={`${secondary} text-kumkum`}>
          End
        </button>
      </div>
      {!paused && (
        <button
          type="button"
          onClick={onEnterPocketMode}
          className="h-11 rounded-2xl bg-charcoal hover:bg-[#2A241E] text-ivory text-xs font-semibold tracking-wide cursor-pointer"
        >
          Pocket mode · dark screen, bell on each round
        </button>
      )}
    </div>
  );
};
