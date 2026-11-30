"use client";

import React from "react";
import type { Shloka } from "@/lib/shlokas";

interface ShlokaCardProps {
  shloka: Shloka;
  showTransliteration: boolean;
  onNext: () => void;
}

/** One sacred verse: Devanagari, transliteration and a plain-English meaning. */
export const ShlokaCard: React.FC<ShlokaCardProps> = ({ shloka, showTransliteration, onNext }) => {
  return (
    <section
      aria-label="Shloka"
      className="w-full rounded-3xl bg-white/80 border border-sandstone px-5 pt-4 pb-3 text-center shadow-xs"
    >
      <div key={shloka.id} className="shloka-in">
        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-saffron">
          {shloka.deity}
        </p>
        <p
          lang="sa"
          className="font-deva text-[17px] sm:text-lg leading-[1.85] text-charcoal whitespace-pre-line mt-2"
        >
          {shloka.devanagari}
        </p>
        {showTransliteration && (
          <p className="text-[12px] italic leading-relaxed text-muted-brown whitespace-pre-line mt-2">
            {shloka.transliteration}
          </p>
        )}
        <p className="text-[13px] leading-relaxed text-charcoal-light mt-3">{shloka.meaning}</p>
      </div>

      <div className="flex items-center justify-between mt-3 pt-2 border-t border-sandstone/70">
        <span className="text-[10px] text-muted-brown">{shloka.source}</span>
        <button
          type="button"
          onClick={onNext}
          className="text-[11px] font-semibold text-saffron hover:text-saffron-hover px-2 py-1 -mr-2 rounded-lg cursor-pointer"
        >
          Another shloka ↻
        </button>
      </div>
    </section>
  );
};
