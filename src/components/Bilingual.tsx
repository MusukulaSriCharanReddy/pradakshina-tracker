import React from "react";
import type { Line } from "@/lib/telugu-text";

/**
 * Telugu line in the inscription style, with its English gloss below.
 * The Telugu re-"inscribes" (ink sweep) whenever the text changes.
 */
export const Bilingual: React.FC<{
  line: Line;
  className?: string;
  teClassName?: string;
  enClassName?: string;
}> = ({ line, className = "", teClassName = "text-[16px]", enClassName = "text-[12px]" }) => (
  <span className={`flex flex-col ${className}`}>
    <span key={line.te} lang="te-Latn" className={`font-inscribe italic text-ink inscribe ${teClassName}`}>
      {line.te}
    </span>
    <span className={`text-muted-brown leading-snug mt-0.5 ${enClassName}`}>{line.en}</span>
  </span>
);

/** Cinzel caps label with a small English gloss (for buttons). */
export const CapsLabel: React.FC<{ caps: string; en?: string; enClassName?: string }> = ({
  caps,
  en,
  enClassName = "opacity-75",
}) => (
  <span className="flex flex-col items-center leading-none">
    <span className="font-caps tracking-[0.14em]">{caps}</span>
    {en && <span className={`text-[10.5px] font-normal tracking-normal mt-1 ${enClassName}`}>{en}</span>}
  </span>
);
