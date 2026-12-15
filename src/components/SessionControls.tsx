"use client";

import React from "react";
import type { TrackingState } from "@/types/session";
import { CapsLabel } from "@/components/Bilingual";
import { T } from "@/lib/telugu-text";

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
  "w-full h-16 rounded-2xl bg-saffron hover:bg-saffron-hover active:scale-[0.99] text-white font-bold text-[15px] transition-all shadow-[0_8px_20px_-10px_rgba(163,49,31,0.8)] cursor-pointer";
const secondary =
  "h-14 rounded-2xl bg-white hover:bg-sandstone-light active:scale-[0.98] text-charcoal font-semibold text-sm border border-sandstone transition-all cursor-pointer";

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
        <CapsLabel caps={T.begin.caps} en={T.begin.en} />
      </button>
    );
  }

  if (state === "completed") {
    return (
      <button type="button" onClick={onNewSankalpa} className={primary}>
        <CapsLabel caps={T.newSankalpa.caps} en={T.newSankalpa.en} />
      </button>
    );
  }

  const paused = state === "paused";
  return (
    <div className="w-full flex flex-col gap-2.5">
      <div className="grid grid-cols-2 gap-2.5">
        <button type="button" onClick={paused ? onResume : onPause} className={secondary}>
          {paused ? <CapsLabel caps={T.resume.caps} en={T.resume.en} /> : <CapsLabel caps={T.pause.caps} en={T.pause.en} />}
        </button>
        <button type="button" onClick={onEnd} className={`${secondary} text-kumkum`}>
          <CapsLabel caps={T.end.caps} en={T.end.en} />
        </button>
      </div>
      {!paused && (
        <button
          type="button"
          onClick={onEnterPocketMode}
          className="h-14 rounded-2xl bg-charcoal hover:bg-[#2A241E] text-ivory text-[13px] font-bold cursor-pointer"
        >
          <CapsLabel caps={T.pocket.caps} en={T.pocket.en} />
        </button>
      )}
    </div>
  );
};
