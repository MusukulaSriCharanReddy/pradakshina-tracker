"use client";

import React, { useState } from "react";
import { usePradakshinaSession } from "@/hooks/use-pradakshina-session";
import { SHLOKAS } from "@/lib/shlokas";
import { ShlokaCard } from "@/components/ShlokaCard";
import { TrackingDashboard } from "@/components/TrackingDashboard";
import { TrackingStatus } from "@/components/TrackingStatus";
import { TargetSelector } from "@/components/TargetSelector";
import { SessionControls } from "@/components/SessionControls";
import { SimulationControls } from "@/components/SimulationControls";
import { CountdownOverlay } from "@/components/CountdownOverlay";
import { PocketModeOverlay } from "@/components/PocketModeOverlay";
import { SessionSummaryModal } from "@/components/SessionSummaryModal";
import { SessionHistoryView } from "@/components/SessionHistoryView";
import { SettingsModal } from "@/components/SettingsModal";
import { Bilingual } from "@/components/Bilingual";
import { INVOCATION, T } from "@/lib/telugu-text";

const IconButton: React.FC<{ label: string; onClick: () => void; children: React.ReactNode }> = ({
  label,
  onClick,
  children,
}) => (
  <button
    type="button"
    aria-label={label}
    title={label}
    onClick={onClick}
    className="w-10 h-10 rounded-full flex items-center justify-center text-muted-brown hover:text-charcoal hover:bg-sandstone-light cursor-pointer"
  >
    {children}
  </button>
);

export function PradakshinaApp() {
  const s = usePradakshinaSession();
  const [showHistory, setShowHistory] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [pocketMode, setPocketMode] = useState(false);

  const shloka = SHLOKAS[s.shlokaIndex] ?? SHLOKAS[0];
  const sessionActive = s.state !== "idle" && s.state !== "completed";

  return (
    <div className="min-h-dvh flex flex-col">
      <div className="kaavi-band pt-[env(safe-area-inset-top)]" aria-hidden="true" />
      <main className="flex-1 w-full max-w-md mx-auto flex flex-col gap-6 px-5 pt-5 pb-8">
        {/* Header */}
        <header className="flex items-center justify-between">
          <div>
            <p className="font-inscribe italic text-[13px] text-saffron inscribe">{INVOCATION}</p>
            <h1 className="text-[25px] font-caps font-bold tracking-[0.12em] text-charcoal leading-tight mt-0.5">
              {T.appName}
            </h1>
            <p className="font-inscribe italic text-[12.5px] text-muted-brown -mt-0.5">
              {T.appSub.te}
              <span className="block not-italic font-sans text-[11px] -mt-0.5">{T.appSub.en}</span>
            </p>
          </div>
          <div className="flex items-center gap-1">
            <IconButton label={`${T.history.te} · ${T.history.en}`} onClick={() => setShowHistory(true)}>
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 2m6-2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </IconButton>
            <IconButton label={`${T.settings.te} · ${T.settings.en}`} onClick={() => setShowSettings(true)}>
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </IconButton>
          </div>
        </header>

        {/* A new shloka on every visit */}
        <ShlokaCard
          shloka={shloka}
          showTransliteration={s.settings.showTransliteration}
          onNext={s.showNextShloka}
        />

        {/* Mala counter */}
        <TrackingDashboard count={s.count} target={s.target} state={s.state} />

        <TrackingStatus
          state={s.state}
          count={s.count}
          target={s.target}
          mode={s.mode}
          currentFix={s.currentFix}
          maxAccuracy={s.settings.maxAccuracyThresholdMeters}
          departureRadius={s.settings.departureRadiusMeters}
          error={s.error}
        />

        {s.state === "idle" && <TargetSelector selectedTarget={s.target} onSelectTarget={s.selectTarget} />}

        <SessionControls
          state={s.state}
          onBegin={s.begin}
          onPause={s.pauseSession}
          onResume={s.resumeSession}
          onEnd={() => {
            setPocketMode(false);
            s.endSession();
          }}
          onNewSankalpa={() => {
            setPocketMode(false);
            s.endSession();
          }}
          onEnterPocketMode={() => setPocketMode(true)}
        />

        {s.mode === "simulated" && s.state !== "idle" && (
          <SimulationControls
            state={s.state}
            departureRadius={s.settings.departureRadiusMeters}
            returnRadius={s.settings.returnRadiusMeters}
            onSimulateDeparture={s.simulateDeparture}
            onSimulateReturn={s.simulateReturn}
            onSimulateJitter={s.simulateJitter}
            onSimulateCompleteCycle={s.simulateCompleteCycle}
            logMessages={s.logMessages}
          />
        )}

        <footer className="mt-auto pt-2 flex flex-col gap-3 text-center">
          <div className="stone-rule text-[10px]" aria-hidden="true">◆</div>
          <Bilingual line={T.footer} className="items-center" teClassName="text-[13.5px] leading-relaxed max-w-[36ch]" enClassName="text-[11.5px]" />
          <Bilingual line={T.privacy} className="items-center" teClassName="text-[13px]" enClassName="text-[11.5px]" />
        </footer>
      </main>

      {(s.countdown !== null || s.locating !== null) && (
        <CountdownOverlay count={s.countdown} locating={s.locating} mode={s.mode} onCancel={s.cancelStart} />
      )}

      {pocketMode && sessionActive && (
        <PocketModeOverlay
          count={s.count}
          target={s.target}
          state={s.state}
          mode={s.mode}
          voiceEnabled={s.settings.voiceAnnouncement}
          onToggleVoice={() => s.updateSettings({ ...s.settings, voiceAnnouncement: !s.settings.voiceAnnouncement })}
          onExitPocketMode={() => setPocketMode(false)}
        />
      )}

      {s.summary && (
        <SessionSummaryModal
          summary={s.summary}
          onBeginAgain={() => {
            setPocketMode(false);
            s.beginAgain();
          }}
          onViewHistory={() => {
            s.clearSummary();
            setShowHistory(true);
          }}
          onClose={s.clearSummary}
        />
      )}

      {showHistory && <SessionHistoryView onClose={() => setShowHistory(false)} />}

      {showSettings && (
        <SettingsModal
          settings={s.settings}
          sessionActive={sessionActive}
          onSaveSettings={s.updateSettings}
          onClose={() => setShowSettings(false)}
        />
      )}
    </div>
  );
}
