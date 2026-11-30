"use client";

import dynamic from "next/dynamic";

/**
 * The tracker reads this device's saved session, settings and last shloka on its
 * first render, so it is rendered only in the browser. This avoids server/browser
 * mismatches (hydration errors) when a session is being restored.
 */
const PradakshinaApp = dynamic(() => import("./PradakshinaApp").then((m) => m.PradakshinaApp), {
  ssr: false,
  loading: () => (
    <div className="min-h-dvh flex flex-col items-center justify-center gap-2 text-saffron">
      <span className="font-deva text-4xl">ॐ</span>
      <span className="text-xs tracking-widest text-muted-brown">PRADAKSHINA</span>
    </div>
  ),
});

export function ClientApp() {
  return <PradakshinaApp />;
}
