"use client";

import React from "react";
import type { Shloka } from "@/lib/shlokas";
import { T } from "@/lib/telugu-text";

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
      className="w-full pt-1 text-center"
    >
      <div key={shloka.id} className="tala-patra shloka-in">
        <p className="font-caps text-[11.5px] font-bold tracking-[0.18em] text-saffron">{shloka.deity}</p>
        <p
          lang="sa"
          className="font-deva text-[19px] sm:text-xl leading-[1.9] text-ink whitespace-pre-line mt-1.5 inscribe"
        >
          {shloka.devanagari}
        </p>
        {showTransliteration && (
          <p className="font-serif text-[13px] italic leading-relaxed text-[#6B4E2E] whitespace-pre-line mt-1.5">
            {shloka.transliteration}
          </p>
        )}
        <p className="text-[14.5px] leading-relaxed text-[#4A3420] mt-2.5 max-w-[34ch] mx-auto">{shloka.meaning}</p>
      </div>

      <div className="flex items-center justify-center gap-4 mt-3">
        <span className="text-[12px] text-muted-brown">{shloka.source}</span>
        <button
          type="button"
          onClick={onNext}
          className="text-[12px] font-semibold text-saffron hover:text-saffron-hover underline underline-offset-4 decoration-saffron/30 px-1 py-1 rounded cursor-pointer"
        >
          <span className="font-inscribe italic">{T.nextShloka.te}</span> · {T.nextShloka.en}
        </button>
      </div>
    </section>
  );
};
