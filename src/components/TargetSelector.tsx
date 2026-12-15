"use client";

import React, { useState } from "react";
import type { TargetPreset } from "@/types/session";
import { T } from "@/lib/telugu-text";

interface TargetSelectorProps {
  selectedTarget: number;
  onSelectTarget: (target: number) => void;
}

export interface TemplePresetInfo {
  count: TargetPreset;
  label: string;
  /** Roman-script Telugu name */
  te: string;
}

export const TEMPLE_PRESETS: TemplePresetInfo[] = [
  { count: 3, label: "Daily darshan", te: "Nitya Darśanam" },
  { count: 9, label: "Navagraha", te: "Navagraha Pradakṣiṇa" },
  { count: 11, label: "Rudra · eleven", te: "Ēkādaśa Rudra" },
  { count: 21, label: "Vow · Devi", te: "Vratam · Dēvi" },
  { count: 51, label: "Shakti", te: "Śakti Pīṭham" },
  { count: 108, label: "Full mala", te: "Pūrṇa Japamāla" },
];

const MAX_TARGET = 1008;

/** Sankalpa (number of rounds): six common counts plus a custom number. */
export const TargetSelector: React.FC<TargetSelectorProps> = ({ selectedTarget, onSelectTarget }) => {
  const preset = TEMPLE_PRESETS.find((p) => p.count === selectedTarget);
  const [customOpen, setCustomOpen] = useState(!preset);
  const [customValue, setCustomValue] = useState(preset ? "" : String(selectedTarget));

  const onCustomChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const digits = e.target.value.replace(/[^0-9]/g, "").slice(0, 4);
    setCustomValue(digits);
    const n = Number.parseInt(digits, 10);
    if (n > 0 && n <= MAX_TARGET) onSelectTarget(n);
  };

  const customInvalid = customOpen && customValue !== "" && !(Number(customValue) > 0 && Number(customValue) <= MAX_TARGET);

  return (
    <div className="w-full">
      <div className="flex items-baseline justify-between mb-2 px-0.5">
        <span className="font-caps text-[13px] font-bold tracking-[0.16em] text-charcoal">{T.sankalpa.caps}</span>
        <span key={selectedTarget + String(customOpen)} className="text-right leading-tight">
          <span className="block font-inscribe italic text-[14px] text-ink inscribe">
            {preset && !customOpen ? preset.te : T.custom.te}
          </span>
          <span className="block text-[11px] text-muted-brown">{preset && !customOpen ? preset.label : T.custom.en}</span>
        </span>
      </div>

      <div className="grid grid-cols-7 gap-1.5">
        {TEMPLE_PRESETS.map((p) => {
          const active = !customOpen && selectedTarget === p.count;
          return (
            <button
              key={p.count}
              type="button"
              aria-pressed={active}
              onClick={() => {
                setCustomOpen(false);
                onSelectTarget(p.count);
              }}
              className={`h-10 rounded-xl text-sm font-caps font-bold tabular-nums border transition-colors cursor-pointer ${
                active
                  ? "bg-charcoal text-ivory border-charcoal"
                  : "bg-white text-charcoal border-sandstone hover:border-saffron/60"
              }`}
            >
              {p.count}
            </button>
          );
        })}
        <button
          type="button"
          aria-pressed={customOpen}
          aria-label="Custom number of rounds"
          onClick={() => setCustomOpen(true)}
          className={`h-10 rounded-xl text-sm border transition-colors cursor-pointer ${
            customOpen ? "bg-charcoal text-ivory border-charcoal" : "bg-white text-muted-brown border-sandstone hover:border-saffron/60"
          }`}
        >
          ✎
        </button>
      </div>

      {customOpen && (
        <div className="mt-2 flex items-center gap-2">
          <input
            type="text"
            inputMode="numeric"
            autoFocus
            value={customValue}
            onChange={onCustomChange}
            placeholder={T.customPlaceholder}
            aria-invalid={customInvalid}
            className="flex-1 h-10 px-3 rounded-xl bg-white border border-sandstone text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-saffron"
          />
          <span className="text-[11px] text-muted-brown">1–{MAX_TARGET}</span>
        </div>
      )}
    </div>
  );
};
