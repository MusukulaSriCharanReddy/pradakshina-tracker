"use client";

import React from "react";
import type { TrackingState } from "@/types/session";
import { T } from "@/lib/telugu-text";

interface TrackingDashboardProps {
  count: number;
  target: number;
  state: TrackingState;
}

/** A mala holds 108 beads; bigger targets fill the same mala proportionally. */
const MALA_BEADS = 108;
const SIZE = 260;
const CENTER = SIZE / 2;
const RADIUS = 112;

/**
 * Progress shown as a japa mala: one bead per round (up to 108), with the larger
 * meru bead at the top marking where every round begins and ends.
 */
export const TrackingDashboard: React.FC<TrackingDashboardProps> = ({ count, target, state }) => {
  const safeTarget = Math.max(1, target);
  const beads = Math.min(safeTarget, MALA_BEADS);
  const filled =
    safeTarget <= MALA_BEADS ? Math.min(count, beads) : Math.floor((count / safeTarget) * MALA_BEADS);
  const remaining = Math.max(0, safeTarget - count);
  const isComplete = state === "completed";

  // Bead size shrinks as the mala gets fuller, so 3 beads look bold and 108 still fit.
  const circumference = 2 * Math.PI * RADIUS;
  const beadRadius = Math.max(2.6, Math.min(11, (circumference / beads) * 0.34));
  // Leave a gap at the top for the meru bead.
  const gapDegrees = 14;
  const span = 360 - gapDegrees * 2;

  const positions = Array.from({ length: beads }, (_, i) => {
    const t = beads === 1 ? 0.5 : i / (beads - 1);
    const angle = ((-90 + gapDegrees + t * span) * Math.PI) / 180;
    return { x: CENTER + RADIUS * Math.cos(angle), y: CENTER + RADIUS * Math.sin(angle) };
  });

  return (
    <div className="relative w-full max-w-[280px] aspect-square mx-auto">
      <svg
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        className="w-full h-full"
        role="img"
        aria-label={`${count} of ${target} rounds`}
      >
        {/* Thread */}
        <circle cx={CENTER} cy={CENTER} r={RADIUS} fill="none" stroke="#E2DED6" strokeWidth="1.2" />

        {/* Beads */}
        {positions.map((p, i) => {
          const done = i < filled;
          const latest = done && i === filled - 1 && !isComplete;
          return (
            <circle
              key={i}
              cx={p.x}
              cy={p.y}
              r={beadRadius}
              fill={done ? "#E0A21B" : "#EEEBE5"}
              stroke={done ? "#B57F0C" : "#E2DED6"}
              strokeWidth="0.8"
              className={latest ? "bead-glow" : undefined}
            />
          );
        })}

        {/* Meru bead and tassel: where each round starts and ends */}
        <path
          d={`M ${CENTER} ${CENTER - RADIUS + 8} l -4 13 M ${CENTER} ${CENTER - RADIUS + 8} l 0 14 M ${CENTER} ${CENTER - RADIUS + 8} l 4 13`}
          stroke="#E0A21B"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <circle cx={CENTER} cy={CENTER - RADIUS} r={Math.max(7, beadRadius + 3)} fill="#A3311F" />
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
        {isComplete ? (
          <>
            <span className="font-deva text-4xl text-turmeric">ॐ</span>
            <span key={count} className="text-5xl font-caps font-bold text-charcoal mt-1 tabular-nums gold-glint">{count}</span>
            <span className="font-inscribe italic text-[14px] text-ink mt-0.5">{T.complete.te}</span>
            <span className="text-[11px] text-muted-brown">{T.complete.en}</span>
          </>
        ) : (
          <>
            <span
              key={count}
              className={`text-7xl font-caps font-bold text-charcoal tabular-nums leading-none ${count > 0 ? "gold-glint" : ""}`}
            >
              {count}
            </span>
            <span className="font-caps text-[13px] tracking-[0.12em] text-muted-brown mt-2">{T.ofTarget(target)}</span>
            <span className="font-inscribe italic text-[13px] text-muted-brown">
              {T.roundsWord.te} · <span className="not-italic font-sans">{T.roundsWord.en}</span>
            </span>
            {state !== "idle" && remaining > 0 && (
              <span className="font-inscribe italic text-[13px] text-saffron mt-0.5">
                {T.remaining(remaining).te}
              </span>
            )}
          </>
        )}
      </div>
    </div>
  );
};
