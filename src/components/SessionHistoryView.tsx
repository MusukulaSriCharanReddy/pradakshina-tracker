"use client";

import React, { useState } from "react";
import {
  type CompletedSessionRecord,
  getCompletedSessions,
  clearCompletedHistory,
} from "@/lib/session-storage";
import { T } from "@/lib/telugu-text";
import { formatDistance, formatDuration } from "@/components/SessionSummaryModal";

interface SessionHistoryViewProps {
  onClose: () => void;
}

export const SessionHistoryView: React.FC<SessionHistoryViewProps> = ({ onClose }) => {
  const [history, setHistory] = useState<CompletedSessionRecord[]>(() => getCompletedSessions());
  const [confirmClear, setConfirmClear] = useState(false);

  const real = history.filter((h) => h.mode === "gps");
  const totalRounds = real.reduce((sum, h) => sum + h.completedRounds, 0);

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-charcoal/40 backdrop-blur-sm">
      <div className="w-full max-w-md bg-ivory rounded-t-3xl sm:rounded-3xl shadow-xl border border-sandstone flex flex-col max-h-[85dvh]">
        <div className="flex items-start justify-between px-5 pt-5 pb-3">
          <div>
            <h2 lang="te-Latn" className="font-inscribe italic text-[21px] text-ink leading-tight">{T.history.te}</h2>
            <p className="font-caps text-[10.5px] tracking-[0.16em] text-muted-brown">{T.history.en}</p>
            <p className="text-[12px] text-muted-brown">
              <span className="font-semibold text-saffron">{totalRounds} rounds</span> across {real.length} temple
              visits
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close history"
            className="w-8 h-8 rounded-full bg-sandstone-light text-muted-brown hover:text-charcoal cursor-pointer"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 pb-3 flex flex-col gap-2">
          {history.length === 0 ? (
            <div className="py-14 text-center">
              <p className="font-deva text-3xl text-saffron/70">ॐ</p>
              <p className="text-sm font-semibold text-charcoal mt-2">No pradakshinas yet</p>
              <p className="text-[12px] text-muted-brown mt-1">Your rounds will be kept here, on this phone only.</p>
            </div>
          ) : (
            history.map((r) => (
              <div
                key={r.id}
                className="rounded-2xl bg-white border border-sandstone px-4 py-3 flex items-center justify-between"
              >
                <div>
                  <p className="text-sm font-semibold text-charcoal tabular-nums">
                    {r.completedRounds}
                    <span className="text-muted-brown font-normal"> / {r.targetRounds} rounds</span>
                    {r.completedRounds >= r.targetRounds && <span className="ml-1.5 text-saffron">✓</span>}
                  </p>
                  <p className="text-[11px] text-muted-brown mt-0.5">
                    {r.date}
                    {r.mode === "simulated" && " · practice"}
                  </p>
                </div>
                <div className="text-right text-[11px] text-muted-brown tabular-nums">
                  <p className="text-[12px] font-semibold text-charcoal">{formatDuration(r.durationSeconds)}</p>
                  <p>≈ {formatDistance(r.approximateDistanceMeters)}</p>
                </div>
              </div>
            ))
          )}
        </div>

        {history.length > 0 && (
          <div className="px-5 py-4 border-t border-sandstone flex items-center justify-end gap-3">
            {confirmClear ? (
              <>
                <span className="text-xs text-charcoal-light mr-auto">Delete all history?</span>
                <button
                  type="button"
                  onClick={() => setConfirmClear(false)}
                  className="text-xs text-muted-brown underline cursor-pointer"
                >
                  Keep
                </button>
                <button
                  type="button"
                  onClick={() => {
                    clearCompletedHistory();
                    setHistory([]);
                    setConfirmClear(false);
                  }}
                  className="h-9 px-4 rounded-xl bg-kumkum text-white text-xs font-semibold cursor-pointer"
                >
                  Delete
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmClear(true)}
                className="text-xs text-kumkum hover:underline cursor-pointer"
              >
                Clear history
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
