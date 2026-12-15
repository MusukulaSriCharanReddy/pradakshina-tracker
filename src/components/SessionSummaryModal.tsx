"use client";

import React, { useState } from "react";
import type { CompletedSessionRecord } from "@/lib/session-storage";
import { SUMMARY } from "@/lib/telugu-text";

export const APP_URL = "https://pradakshina-tracker-steel.vercel.app";

interface SessionSummaryModalProps {
  summary: CompletedSessionRecord;
  onBeginAgain: () => void;
  onViewHistory: () => void;
  onClose: () => void;
}

export function formatDuration(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  if (h > 0) return `${h}h ${m}m`;
  if (m === 0) return `${s}s`;
  return `${m}m ${s}s`;
}

export function formatDistance(meters: number): string {
  if (meters >= 1000) return `${(meters / 1000).toFixed(2)} km`;
  return `${Math.round(meters)} m`;
}

export const SessionSummaryModal: React.FC<SessionSummaryModalProps> = ({
  summary,
  onBeginAgain,
  onViewHistory,
  onClose,
}) => {
  const [copied, setCopied] = useState(false);
  const fulfilled = summary.completedRounds >= summary.targetRounds;

  const shareText =
    `🙏 Pradakshina ${fulfilled ? "sankalpa fulfilled" : "offered"}\n` +
    `${summary.completedRounds} of ${summary.targetRounds} rounds · ${formatDuration(summary.durationSeconds)} · ${summary.date}\n\n` +
    `तानि तानि विनश्यन्ति प्रदक्षिण पदे पदे ॥\n\n` +
    APP_URL;

  const share = async () => {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title: "Pradakshina", text: shareText });
        return;
      } catch {
        // Cancelled or unsupported; fall through to WhatsApp.
      }
    }
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`, "_blank", "noopener");
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard blocked; ignore.
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-5 bg-charcoal/50 backdrop-blur-sm">
      <div className="w-full max-w-sm bg-ivory rounded-3xl p-6 shadow-2xl border border-sandstone flex flex-col items-center text-center relative">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-sandstone-light text-muted-brown hover:text-charcoal cursor-pointer"
        >
          ✕
        </button>

        <p className="font-deva text-[15px] text-saffron">॥ सङ्कल्प सिद्धिः ॥</p>
        <h2 lang="te-Latn" className="font-inscribe italic text-[22px] text-ink mt-1 inscribe">
          {fulfilled ? SUMMARY.fulfilled.te : SUMMARY.offered.te}
        </h2>
        <p className="text-[12px] font-semibold text-charcoal-light">
          {fulfilled ? SUMMARY.fulfilled.en : SUMMARY.offered.en}
        </p>
        <p className="text-[11px] text-muted-brown">{summary.date}</p>

        <div className="my-5 flex items-baseline gap-1.5">
          <span className="text-5xl font-caps font-bold text-charcoal tabular-nums gold-glint">{summary.completedRounds}</span>
          <span className="text-lg text-muted-brown tabular-nums">/ {summary.targetRounds}</span>
        </div>

        <div className="grid grid-cols-2 w-full rounded-2xl bg-white border border-sandstone divide-x divide-sandstone">
          <div className="py-3">
            <p className="text-[12px] text-muted-brown"><span className="font-inscribe italic text-ink">{SUMMARY.time.te}</span> · {SUMMARY.time.en}</p>
            <p className="text-sm font-semibold text-charcoal tabular-nums">{formatDuration(summary.durationSeconds)}</p>
          </div>
          <div className="py-3">
            <p className="text-[12px] text-muted-brown"><span className="font-inscribe italic text-ink">{SUMMARY.walked.te}</span> · {SUMMARY.walked.en}</p>
            <p className="text-sm font-semibold text-charcoal tabular-nums">
              ≈ {formatDistance(summary.approximateDistanceMeters)}
            </p>
          </div>
        </div>

        <p className="font-deva text-[15px] text-charcoal mt-5 leading-relaxed">
          कायेन वाचा मनसेन्द्रियैर्वा …
          <br />
          नारायणायेति समर्पयामि ॥
        </p>
        <p className="text-[11px] italic text-muted-brown mt-1">
          All that I have done, I offer to the Supreme.
        </p>

        <div className="grid grid-cols-2 gap-2 w-full mt-5">
          <button
            type="button"
            onClick={share}
            className="h-11 rounded-2xl bg-white border border-sandstone text-xs font-semibold text-charcoal hover:bg-sandstone-light cursor-pointer"
          >
            Share
          </button>
          <button
            type="button"
            onClick={copy}
            className="h-11 rounded-2xl bg-white border border-sandstone text-xs font-semibold text-charcoal hover:bg-sandstone-light cursor-pointer"
          >
            {copied ? "Copied ✓" : "Copy"}
          </button>
        </div>

        <button
          type="button"
          onClick={onBeginAgain}
          className="w-full h-12 mt-2 rounded-2xl bg-saffron hover:bg-saffron-hover text-white text-sm font-semibold cursor-pointer"
        >
          Begin again ({summary.targetRounds} rounds)
        </button>
        <button
          type="button"
          onClick={onViewHistory}
          className="mt-3 text-xs text-muted-brown hover:text-charcoal underline cursor-pointer"
        >
          View history
        </button>
      </div>
    </div>
  );
};
