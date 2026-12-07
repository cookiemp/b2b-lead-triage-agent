"use client";

import { useEffect, useState } from "react";

const PHRASES = [
  "deterministic guardrails.",
  "human-in-the-loop review.",
  "automatic HubSpot sync.",
  "six-model Gemini fallback.",
] as const;

export function HeroRotatingPhrase() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const interval = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % PHRASES.length);
    }, 3400);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <span
      onClick={() => setIndex((prev) => (prev + 1) % PHRASES.length)}
      title="Click to cycle"
      className="relative -my-1.5 mt-0.5 grid cursor-pointer justify-items-center overflow-hidden py-1.5 text-[#111113]"
    >
      {/* Reserve exact height with descender clearance so layout never shifts */}
      <span aria-hidden="true" className="invisible col-start-1 row-start-1">
        six-model Gemini fallback.
      </span>
      {PHRASES.map((phrase, idx) => {
        const isCurrent = idx === index;
        const isPrevious = idx === (index - 1 + PHRASES.length) % PHRASES.length;
        return (
          <span
            key={phrase}
            aria-hidden={!isCurrent}
            className="col-start-1 row-start-1 whitespace-nowrap transition-[transform,opacity,filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              opacity: isCurrent ? 1 : 0,
              filter: isCurrent ? "blur(0px)" : "blur(4px)",
              transform: isCurrent
                ? "translateY(0)"
                : isPrevious
                  ? "translateY(-12px)"
                  : "translateY(12px)",
            }}
          >
            {phrase}
          </span>
        );
      })}
    </span>
  );
}
