"use client";

import { useEffect, useState } from "react";
import { Check, MousePointer2 } from "lucide-react";

type Beat = "rest" | "approach" | "click" | "synced";

export function StageshowVignette() {
  const [beat, setBeat] = useState<Beat>("rest");

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setBeat("synced");
      return;
    }

    let timers: number[] = [];

    function runCycle() {
      setBeat("rest");
      timers = [
        window.setTimeout(() => setBeat("approach"), 1150),
        window.setTimeout(() => setBeat("click"), 2250),
        window.setTimeout(() => setBeat("synced"), 2700),
        window.setTimeout(() => runCycle(), 6400),
      ];
    }

    runCycle();
    return () => {
      for (const id of timers) window.clearTimeout(id);
    };
  }, []);

  const isSynced = beat === "synced";
  const isClicking = beat === "click";
  const cursorAtButton = beat === "approach" || beat === "click" || beat === "synced";

  return (
    <div className="relative overflow-hidden rounded-lg border border-[#ececef] bg-[#f4f4f6] pt-7 pr-5 pb-8 pl-0 sm:pt-8 sm:pr-8 sm:pb-10">
      {/* Intentionally cropped, left-bleeding product vignette */}
      <div className="relative -ml-3 max-w-[640px] rounded-r-lg border-y border-r border-[#e4e4e7] bg-[#ffffff] shadow-[0_18px_50px_-24px_rgba(17,17,19,0.22)]">
        {/* Inspector action bar */}
        <div className="flex h-12 items-center justify-between gap-2 border-b border-[#ececef] px-5 sm:px-6">
          <div className="flex min-w-0 items-center gap-2 text-[13px]">
            <span
              className={`h-2 w-2 shrink-0 rounded-full transition-colors duration-200 ${
                isSynced ? "bg-[#16a34a]" : "bg-[#d97706]"
              }`}
            />
            <span className="truncate font-medium text-[#111113]">
              {isSynced ? "Approved" : "Needs review"}
            </span>
            <span className="hidden font-mono text-[12px] text-[#71717a] sm:inline">
              via gemini-3.5-flash
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <span className="rounded-md border border-[#e4e4e7] px-2.5 py-1 text-[12px] font-medium text-[#71717a]">
              Reject
            </span>
            {/* Cursor anchored directly to the Approve button so it lands dead-center at every viewport width */}
            <span
              className={`relative inline-flex items-center gap-1 rounded-md px-3 py-1 text-[12px] font-medium text-[#ffffff] transition-transform duration-150 ${
                isSynced ? "bg-[#16a34a]" : "bg-[#111113]"
              } ${isClicking ? "scale-95" : "scale-100"}`}
            >
              <Check className="h-3 w-3" />
              <span>{isSynced ? "Approved" : "Approve"}</span>
              {isClicking && (
                <span className="pointer-events-none absolute inset-0 animate-ping rounded-md bg-[#111113]/25" />
              )}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 z-20 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  transform: cursorAtButton
                    ? `translate(-2px, 2px) scale(${isClicking ? 0.86 : 1})`
                    : "translate(-140px, 128px) scale(1)",
                }}
              >
                <MousePointer2 className="h-5 w-5 fill-[#111113] text-[#ffffff] drop-shadow" />
              </span>
            </span>
          </div>
        </div>

        {/* Cropped lead body + drafted reply */}
        <div className="px-5 py-5 sm:px-6 sm:py-6">
          <h3 className="text-[15px] font-semibold tracking-[-0.015em] text-[#111113]">
            Enterprise inbound routing walkthrough
          </h3>
          <div className="mt-1.5 flex flex-wrap items-center gap-x-2 text-[13px] text-[#71717a]">
            <span className="font-medium text-[#111113]">Elena Rostova</span>
            <span>elena.rostova@linear.app</span>
            <span>·</span>
            <span className="font-mono text-[12px]">ICP 95/100</span>
            <span>·</span>
            <span className="font-mono text-[12px]">Conf 0.78</span>
          </div>

          <p className="mt-3.5 max-w-[54ch] text-[14px] leading-relaxed text-[#52525b]">
            We have 85 account executives and want to automate inbound lead
            enrichment and CRM routing before Q2 kickoff.
          </p>

          <div className="mt-4 rounded-md border border-[#ececef] bg-[#fafafa] px-4 py-3 text-[13px] leading-relaxed text-[#52525b]">
            <span className="block text-[12px] font-medium text-[#71717a]">
              Drafted reply
            </span>
            <span className="mt-1 block text-[#111113]">
              Hi Elena, happy to walk your team through automated enrichment,
              deterministic routing, and HubSpot sync this week.
            </span>
          </div>
        </div>
      </div>

      {/* Satellite high-contrast CRM & Trace receipt card */}
      <div
        className={`mt-4 ml-auto max-w-[330px] rounded-lg border border-[#111113]/15 bg-[#111113] p-4 text-[#ffffff] shadow-[0_24px_48px_-16px_rgba(17,17,19,0.45)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] lg:absolute lg:right-6 lg:bottom-5 lg:mt-0 ${
          isSynced
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-3 opacity-0"
        }`}
        style={{ transitionProperty: "transform, opacity" }}
      >
        <div className="flex items-center justify-between text-[12px]">
          <span className="inline-flex items-center gap-1.5 font-medium text-[#ffffff]">
            <span className="h-2 w-2 rounded-full bg-[#22c55e]" />
            HubSpot CRM v3 · Synced
          </span>
          <span className="font-mono text-[11px] text-[#a1a1aa]">202 Note</span>
        </div>
        <p className="mt-2 text-[13px] leading-relaxed text-[#d4d4d8]">
          Contact upserted by email with{" "}
          <code className="font-mono text-[12px] text-[#ffffff]">
            icp_score: 95
          </code>
          ,{" "}
          <code className="font-mono text-[12px] text-[#ffffff]">
            sales_enterprise
          </code>
          , and HTML triage Note attached.
        </p>
        <div className="mt-3 flex items-center justify-between border-t border-[#27272a] pt-2.5 font-mono text-[11px] text-[#a1a1aa]">
          <span>langfuse · 2b6e00b4</span>
          <span>audit · human_approved</span>
        </div>
      </div>
    </div>
  );
}
