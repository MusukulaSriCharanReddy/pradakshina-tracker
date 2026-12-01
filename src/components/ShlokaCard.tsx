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
      className="w-full px-1 pt-1 text-center"
    >
      <div key={shloka.id} className="shloka-in">
        <p className="text-[13px] font-medium text-saffron">{shloka.deity}</p>
        <p
          lang="sa"
          className="font-deva text-[19px] sm:text-xl leading-[1.9] text-charcoal whitespace-pre-line mt-2"
        >
          {shloka.devanagari}
        </p>
        {showTransliteration && (
          <p className="font-serif text-[13px] italic leading-relaxed text-muted-brown whitespace-pre-line mt-2">
            {shloka.transliteration}
          </p>
        )}
        <p className="text-[15px] leading-relaxed text-charcoal-light mt-3 max-w-[34ch] mx-auto">{shloka.meaning}</p>
      </div>

      <div className="flex items-center justify-center gap-4 mt-3">
        <span className="text-[12px] text-muted-brown">{shloka.source}</span>
        <button
          type="button"
          onClick={onNext}
          className="text-[12px] font-semibold text-saffron hover:text-saffron-hover underline underline-offset-4 decoration-saffron/30 px-1 py-1 rounded cursor-pointer"
        >
          Another shloka
        </button>
      </div>
    </section>
  );
};
