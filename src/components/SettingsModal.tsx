"use client";

import React, { useState } from "react";
import { T } from "@/lib/telugu-text";
import {
  type UserSettings,
  DEFAULT_USER_SETTINGS,
  normalizeUserSettings,
} from "@/lib/session-storage";
import { MIN_RADIUS_GAP_METERS } from "@/lib/counting-engine";
import { soundManager } from "@/lib/audio-chime";

interface SettingsModalProps {
  settings: UserSettings;
  sessionActive: boolean;
  onSaveSettings: (settings: UserSettings) => void;
  onClose: () => void;
}

const Toggle: React.FC<{
  label: string;
  hint: string;
  checked: boolean;
  disabled?: boolean;
  onChange: (v: boolean) => void;
  extra?: React.ReactNode;
}> = ({ label, hint, checked, disabled, onChange, extra }) => (
  <label
    className={`flex items-center justify-between gap-3 py-3 border-b border-sandstone/70 last:border-b-0 ${
      disabled ? "opacity-50" : "cursor-pointer"
    }`}
  >
    <span>
      <span className="flex items-center gap-2 text-[13px] font-semibold text-charcoal">
        {label}
        {extra}
      </span>
      <span className="block text-[11px] text-muted-brown mt-0.5">{hint}</span>
    </span>
    <input
      type="checkbox"
      checked={checked}
      disabled={disabled}
      onChange={(e) => onChange(e.target.checked)}
      className="w-5 h-5 accent-saffron shrink-0"
    />
  </label>
);

const Slider: React.FC<{
  label: string;
  value: number;
  min: number;
  max: number;
  unit: string;
  hint: string;
  onChange: (v: number) => void;
}> = ({ label, value, min, max, unit, hint, onChange }) => (
  <div className="py-3 border-b border-sandstone/70 last:border-b-0">
    <div className="flex items-center justify-between">
      <span className="text-[13px] font-semibold text-charcoal">{label}</span>
      <span className="text-[13px] font-semibold text-saffron tabular-nums">
        {value}
        {unit}
      </span>
    </div>
    <input
      type="range"
      min={min}
      max={max}
      step={1}
      value={value}
      onChange={(e) => onChange(Number.parseInt(e.target.value, 10))}
      className="w-full accent-saffron mt-1.5 cursor-pointer"
    />
    <p className="text-[11px] text-muted-brown">{hint}</p>
  </div>
);

export const SettingsModal: React.FC<SettingsModalProps> = ({
  settings: initialSettings,
  sessionActive,
  onSaveSettings,
  onClose,
}) => {
  const [s, setS] = useState<UserSettings>(initialSettings);
  const set = (patch: Partial<UserSettings>) => setS((prev) => normalizeUserSettings({ ...prev, ...patch }));

  // The return radius always stays well inside the departure radius.
  const returnMax = s.departureRadiusMeters - MIN_RADIUS_GAP_METERS;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-charcoal/40 backdrop-blur-sm">
      <div className="w-full max-w-md bg-ivory rounded-t-3xl sm:rounded-3xl shadow-xl border border-sandstone flex flex-col max-h-[90dvh]">
        <div className="flex items-center justify-between px-5 pt-5 pb-3">
          <div>
            <h2 lang="te-Latn" className="font-inscribe italic text-[21px] text-ink leading-tight">{T.settings.te}</h2>
            <p className="font-caps text-[10.5px] tracking-[0.16em] text-muted-brown">{T.settings.en}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close settings"
            className="w-8 h-8 rounded-full bg-sandstone-light text-muted-brown hover:text-charcoal cursor-pointer"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 pb-4">
          <h3 className="text-[14px] font-semibold text-charcoal mt-1">On each round</h3>
          <div className="rounded-2xl bg-white border border-sandstone px-4 mt-2">
            <Toggle
              label="Temple bell"
              hint="A soft bell when a round is counted"
              checked={s.soundChime}
              onChange={(v) => set({ soundChime: v })}
              extra={
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    soundManager.playRoundBell();
                  }}
                  className="text-[11px] font-semibold text-saffron hover:underline"
                >
                  ▶ hear
                </button>
              }
            />
            <Toggle
              label="Vibration"
              hint="A gentle buzz in your hand"
              checked={s.hapticFeedback}
              onChange={(v) => set({ hapticFeedback: v })}
            />
            <Toggle
              label="Speak the round number"
              hint="Useful with the phone in your pocket"
              checked={s.voiceAnnouncement}
              onChange={(v) => set({ voiceAnnouncement: v })}
            />
            <Toggle
              label="New shloka after each round"
              hint="A fresh verse every time you return to Point A"
              checked={s.newShlokaEachRound}
              onChange={(v) => set({ newShlokaEachRound: v })}
            />
          </div>

          <h3 className="text-[14px] font-semibold text-charcoal mt-5">Shlokas</h3>
          <div className="rounded-2xl bg-white border border-sandstone px-4 mt-2">
            <Toggle
              label="Show transliteration"
              hint="Roman letters under the Devanagari"
              checked={s.showTransliteration}
              onChange={(v) => set({ showTransliteration: v })}
            />
          </div>

          <h3 className="text-[14px] font-semibold text-charcoal mt-5">Practice</h3>
          <div className="rounded-2xl bg-white border border-sandstone px-4 mt-2">
            <Toggle
              label="Practice mode"
              hint={sessionActive ? "End the current session to switch" : "Try the app at home with simulated walking"}
              checked={s.practiceMode}
              disabled={sessionActive}
              onChange={(v) => set({ practiceMode: v })}
            />
          </div>

          <details className="mt-5 group">
            <summary className="text-[14px] font-semibold text-charcoal cursor-pointer list-none flex items-center gap-1">
              <span className="group-open:rotate-90 transition-transform">›</span> GPS tuning
            </summary>
            <div className="rounded-2xl bg-white border border-sandstone px-4 mt-2">
              <Slider
                label="Leave Point A by"
                value={s.departureRadiusMeters}
                min={10}
                max={40}
                unit="m"
                hint="How far you must walk away for a round to begin. 12–15m for small shrines, 20m+ for large temples."
                onChange={(v) => set({ departureRadiusMeters: v })}
              />
              <Slider
                label="Back at Point A within"
                value={Math.min(s.returnRadiusMeters, returnMax)}
                min={3}
                max={returnMax}
                unit="m"
                hint={`How close you must come back to finish a round. Always at least ${MIN_RADIUS_GAP_METERS}m less than the distance above.`}
                onChange={(v) => set({ returnRadiusMeters: v })}
              />
              <Slider
                label="GPS accuracy limit"
                value={s.maxAccuracyThresholdMeters}
                min={8}
                max={30}
                unit="m"
                hint="Readings less precise than this are ignored. Raise it only if the start keeps failing."
                onChange={(v) => set({ maxAccuracyThresholdMeters: v })}
              />
              <Slider
                label="Readings to confirm"
                value={s.confirmationReadings}
                min={1}
                max={3}
                unit=""
                hint="Readings in a row needed before leaving or returning counts. 2 blocks GPS spikes."
                onChange={(v) => set({ confirmationReadings: v })}
              />
            </div>
          </details>
        </div>

        <div className="px-5 py-4 border-t border-sandstone flex items-center justify-between">
          <button
            type="button"
            onClick={() => setS({ ...DEFAULT_USER_SETTINGS, practiceMode: sessionActive ? s.practiceMode : false })}
            className="text-xs text-muted-brown hover:text-charcoal underline cursor-pointer"
          >
            Reset defaults
          </button>
          <button
            type="button"
            onClick={() => {
              onSaveSettings(s);
              onClose();
            }}
            className="h-11 px-6 rounded-2xl bg-saffron hover:bg-saffron-hover text-white text-sm font-semibold cursor-pointer"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};
