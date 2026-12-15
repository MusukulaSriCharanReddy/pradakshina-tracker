"use client";

import React from "react";
import type { LocatingInfo } from "@/hooks/use-pradakshina-session";
import type { TrackingMode } from "@/types/session";
import { COUNTDOWN } from "@/lib/telugu-text";

interface CountdownOverlayProps {
  /** 3, 2, 1, or 0 (= "Begin"); null while searching for satellites */
  count: number | null;
  locating: LocatingInfo | null;
  mode: TrackingMode;
  onCancel: () => void;
}

/**
 * Shown while Point A is being fixed: a short 3-2-1 of stillness (GPS readings are
 * collected and averaged), then, if the sky is not clear enough, a patient search.
 */
export const CountdownOverlay: React.FC<CountdownOverlayProps> = ({ count, locating, mode, onCancel }) => {
  const isGo = count === 0;
  const isLocating = locating !== null && count === null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-charcoal/50 backdrop-blur-sm">
      <div className="w-full max-w-xs bg-ivory rounded-3xl p-7 shadow-2xl border border-sandstone flex flex-col items-center text-center">
        <div className="w-28 h-28 rounded-full border-2 border-saffron/60 bg-saffron-light flex items-center justify-center">
          {isLocating ? (
            <span className="font-deva text-4xl text-saffron animate-pulse">ॐ</span>
          ) : (
            <span key={count ?? "x"} className={`font-serif font-bold text-saffron ${isGo ? "text-2xl" : "text-5xl"}`}>
              {isGo ? "आरम्भ" : count}
            </span>
          )}
        </div>

        <h3
          key={isGo ? "go" : isLocating ? "loc" : "still"}
          lang="te-Latn"
          className="font-inscribe italic text-[18px] text-ink mt-5 leading-snug inscribe"
        >
          {isGo ? COUNTDOWN.go.te : isLocating ? COUNTDOWN.locating.te : COUNTDOWN.still.te}
        </h3>
        {!isGo && (
          <p className="text-[12px] font-semibold text-charcoal-light mt-0.5">
            {isLocating ? COUNTDOWN.locating.en : COUNTDOWN.still.en}
          </p>
        )}
        <p className="text-xs text-muted-brown mt-1.5 leading-relaxed">
          {isGo
            ? "Point A is set. Walk freely, with devotion."
            : isLocating
              ? locating.bestAccuracy === null
                ? "Waiting for the first satellite reading…"
                : `Signal ±${Math.round(locating.bestAccuracy)}m; needs ±${locating.neededAccuracy}m. Open sky helps.`
              : mode === "gps"
                ? "Face the deity and keep the phone steady while your location settles."
                : "Practice mode: no GPS is used."}
        </p>

        {!isGo && (
          <button
            type="button"
            onClick={onCancel}
            className="mt-6 px-5 py-2 rounded-xl text-xs font-semibold text-muted-brown hover:text-charcoal border border-sandstone cursor-pointer"
          >
            {COUNTDOWN.cancel}
          </button>
        )}
      </div>
    </div>
  );
};
