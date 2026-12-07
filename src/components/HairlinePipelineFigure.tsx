"use client";

import { useEffect, useRef, useState } from "react";

const COS30 = Math.cos(Math.PI / 6);
const SIN30 = Math.sin(Math.PI / 6);

interface Vec3 {
  readonly x: number;
  readonly y: number;
  readonly z: number;
}

interface Pt2 {
  readonly x: number;
  readonly y: number;
}

type ToolIconId =
  | "nextjs"
  | "n8n"
  | "jina"
  | "gemini"
  | "supabase"
  | "hubspot"
  | "resend"
  | "langfuse";

interface StageSpec {
  readonly id: "ingest" | "triage" | "route" | "sync";
  readonly step: string;
  readonly shortLabel: string;
  readonly calloutTitle: string;
  readonly calloutTools: string;
  readonly icons: readonly ToolIconId[];
  readonly system: string;
  readonly summary: string;
  readonly guarantee: string;
  readonly snippetTitle: string;
  readonly snippet: string;
  readonly z: number;
  readonly size: number;
}

const STAGES: readonly StageSpec[] = [
  {
    id: "ingest",
    step: "01",
    shortLabel: "Ingest",
    calloutTitle: "01 INGEST",
    calloutTools: "Next.js · n8n Webhook",
    icons: ["nextjs", "n8n"],
    system: "Public intake form, Operations Inbox, or n8n webhook",
    summary:
      "The API validates every inbound lead, blocks private or malformed website URLs, checks a shared webhook secret for automated callers, and deduplicates repeat submissions over a 10-minute window.",
    guarantee:
      "Webhook retries and accidental double clicks return the existing lead instead of creating duplicate records or duplicate CRM notes.",
    snippetTitle: "Incoming lead",
    snippet: `{
  "name": "Elena Rostova",
  "email": "elena.rostova@linear.app",
  "company_url": "https://linear.app",
  "message": "85 AEs automating inbound routing before Q2.",
  "source": "n8n"
}`,
    z: 1.95,
    size: 1.85,
  },
  {
    id: "triage",
    step: "02",
    shortLabel: "Enrich + LLM",
    calloutTitle: "02 TRIAGE",
    calloutTools: "Jina · 6x Gemini Flash",
    icons: ["jina", "gemini"],
    system: "Jina Reader (5.5s timeout), six-model Gemini pool, and injection scan",
    summary:
      "Jina Reader fetches the prospect's website so the model scores fit against real product context. A prompt-injection filter scans both the message and the scraped page before Gemini scores ICP fit, urgency, confidence, and drafts a reply.",
    guarantee:
      "When a model hits a rate limit, overload, or 6-second timeout, it cools down and the next healthy Gemini Flash model takes over.",
    snippetTitle: "Triage output",
    snippet: `{
  "enrichment_ok": true,
  "model_used": "gemini-3.5-flash",
  "icp_score": 95,
  "confidence_score": 0.95,
  "prompt_injection_detected": false
}`,
    z: 0.65,
    size: 1.98,
  },
  {
    id: "route",
    step: "03",
    shortLabel: "Router",
    calloutTitle: "03 ROUTE",
    calloutTools: "0.80 Gate · Supabase",
    icons: ["supabase"],
    system: "Deterministic routing rules and Supabase Postgres",
    summary:
      "Application code decides the route outside the LLM. Verified leads at or above 0.80 confidence auto-route to sales, high-confidence spam archives quietly, and ambiguous, injected, disposable-email, or unenriched leads pause for human review.",
    guarantee:
      "If every AI model is down, the app saves the lead directly to the review queue so no inquiry is lost.",
    snippetTitle: "Routing decision",
    snippet: `{
  "status": "auto_routed",
  "routing_reason": "high_confidence_verified",
  "suggested_route": "sales_enterprise",
  "audit_action": "triage_auto_routed"
}`,
    z: -0.65,
    size: 2.1,
  },
  {
    id: "sync",
    step: "04",
    shortLabel: "Sync + Trace",
    calloutTitle: "04 SYNC",
    calloutTools: "HubSpot · Resend · Langfuse",
    icons: ["hubspot", "resend", "langfuse"],
    system: "HubSpot CRM, n8n email alerts via Resend, and Langfuse tracing",
    summary:
      "Auto-routed and human-approved leads sync to HubSpot by email with custom ICP fields and an attached summary note. n8n sends Resend email alerts for sales or review leads, and Langfuse logs every step in the background.",
    guarantee:
      "Spam and rejected leads never enter HubSpot or trigger email alerts.",
    snippetTitle: "Downstream sync",
    snippet: `{
  "hubspot": { "status": "synced", "noteAttached": true },
  "n8n_alert": "Sales alert sent via Resend",
  "langfuse_trace": "Recorded in background"
}`,
    z: -1.95,
    size: 2.22,
  },
] as const;

const RENDER_ORDER = [...STAGES].reverse();

function project(
  p: Vec3,
  yawOffset: number,
  pitchOffset: number,
  originX: number,
  originY: number,
  scale: number,
): Pt2 {
  const cosY = Math.cos(yawOffset);
  const sinY = Math.sin(yawOffset);
  const rx = p.x * cosY - p.y * sinY;
  const ry = p.x * sinY + p.y * cosY;
  const rz = p.z + pitchOffset * 0.22 * (rx + ry) * 0.12;

  return {
    x: originX + (rx - ry) * COS30 * scale,
    y: originY + (rx + ry) * SIN30 * scale - rz * scale * 0.88,
  };
}

function polyPath(pts: readonly Pt2[], closed = true): string {
  if (pts.length === 0) return "";
  const [first, ...rest] = pts;
  const segments = rest
    .map((pt) => `L ${pt.x.toFixed(2)} ${pt.y.toFixed(2)}`)
    .join(" ");
  return `M ${first!.x.toFixed(2)} ${first!.y.toFixed(2)} ${segments}${closed ? " Z" : ""}`;
}

/** Crisp 12x12 monochrome SVG marks for each tool in the stack */
function renderToolMark(id: ToolIconId, x: number, y: number, color: string) {
  return (
    <g
      key={id}
      transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)})`}
      stroke={color}
      fill="none"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {id === "nextjs" && (
        <>
          <circle cx="6" cy="6" r="5" />
          <path d="M4.2 8.4V3.6L8.8 9.2" />
          <path d="M7.8 3.6V6.2" />
        </>
      )}
      {id === "n8n" && (
        <>
          <circle cx="2.5" cy="6" r="1.4" />
          <circle cx="6.2" cy="3.2" r="1.4" />
          <circle cx="9.8" cy="6" r="1.4" />
          <circle cx="6.2" cy="8.8" r="1.4" />
          <path d="M3.7 5.2L5 4.1M7.4 4.1L8.6 5.2M3.7 6.8L5 7.9" />
        </>
      )}
      {id === "jina" && (
        <>
          <rect x="2.2" y="1.8" width="7.6" height="8.4" rx="1.2" />
          <path d="M4.3 4.5H7.7M4.3 6.8H7.7M4.3 9H6.2" />
        </>
      )}
      {id === "gemini" && (
        <path
          d="M6 1.2C6.4 4.1 7.9 5.6 10.8 6C7.9 6.4 6.4 7.9 6 10.8C5.6 7.9 4.1 6.4 1.2 6C4.1 5.6 5.6 4.1 6 1.2Z"
          fill={color}
          fillOpacity="0.12"
        />
      )}
      {id === "supabase" && (
        <path
          d="M6.8 1.5L2.4 6.7H6.2L5.2 10.5L9.6 5.3H5.8L6.8 1.5Z"
          fill={color}
          fillOpacity="0.12"
        />
      )}
      {id === "hubspot" && (
        <>
          <circle cx="6.2" cy="6.2" r="2.2" />
          <circle cx="9.6" cy="3" r="1.1" />
          <circle cx="2.4" cy="8.4" r="1.1" />
          <circle cx="9.4" cy="9.4" r="1.1" />
          <path d="M7.8 4.6L8.8 3.7M4.3 7.3L3.3 7.9M7.8 7.8L8.6 8.6" />
        </>
      )}
      {id === "resend" && (
        <>
          <rect x="1.6" y="2.8" width="8.8" height="6.4" rx="1.2" />
          <path d="M2.2 3.5L6 6.6L9.8 3.5" />
        </>
      )}
      {id === "langfuse" && (
        <>
          <path d="M2 3.2H7.2M2 6H10M4.6 8.8H10" />
          <circle cx="2" cy="3.2" r="0.9" fill={color} />
          <circle cx="4.6" cy="8.8" r="0.9" fill={color} />
        </>
      )}
    </g>
  );
}

export function HairlinePipelineFigure() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const targetRef = useRef({ tx: 0, ty: 0, hovering: false });
  const currentRef = useRef({ vx: 0, vy: 0 });
  const [pose, setPose] = useState({ vx: 0, vy: 0, pulse: 0 });
  const [activeId, setActiveId] = useState<StageSpec["id"]>("ingest");
  const [isStageHovered, setIsStageHovered] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let rafId = 0;
    const startedAt = performance.now();

    function tick(now: number) {
      const t = (now - startedAt) / 1000;
      const target = targetRef.current;
      const desiredX = target.hovering ? target.tx : Math.sin(t * 0.52) * 0.3;
      const desiredY = target.hovering ? target.ty : Math.cos(t * 0.38) * 0.22;

      currentRef.current.vx += (desiredX - currentRef.current.vx) * 0.12;
      currentRef.current.vy += (desiredY - currentRef.current.vy) * 0.12;

      setPose({
        vx: currentRef.current.vx,
        vy: currentRef.current.vy,
        pulse: (t * 0.34) % 1,
      });

      rafId = window.requestAnimationFrame(tick);
    }

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>): void {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    targetRef.current = {
      tx: Math.max(-1, Math.min(1, nx)),
      ty: Math.max(-1, Math.min(1, ny)),
      hovering: true,
    };
  }

  function handlePointerLeave(): void {
    targetRef.current.hovering = false;
  }

  const yaw = pose.vx * 0.18;
  const pitch = pose.vy * 0.16;
  const originX = 186;
  const originY = 190;
  const scale = 39;

  const p = (x: number, y: number, z: number): Pt2 =>
    project({ x, y, z }, yaw, pitch, originX, originY, scale);

  const zTop = 1.95;
  const zBottom = -1.95;
  const axisTop = p(0, 0, zTop + 0.5);
  const axisBottom = p(0, 0, zBottom - 0.5);

  // Signal travels continuously from above top layer (+2.4) down through all 4 planes to below bottom layer (-2.35)
  const signalZ = zTop + 0.45 - pose.pulse * (zTop - zBottom + 0.85);
  const trailZ = Math.min(zTop + 0.45, signalZ + 0.45);
  const signalPt = p(0, 0, signalZ);

  function renderSignalSegment(zLow: number, zHigh: number) {
    // Only render the portion of the signal + trail that lies inside this 3D z-interval [zLow, zHigh)
    const segBottom = Math.max(zLow, signalZ);
    const segTop = Math.min(zHigh, trailZ);
    const hasTrail = segTop > segBottom;
    const hasDot = signalZ >= zLow && signalZ < zHigh;
    if (!hasTrail && !hasDot) return null;

    const ptTop = p(0, 0, segTop);
    const ptBot = p(0, 0, segBottom);
    return (
      <g>
        {hasTrail && (
          <line
            x1={ptTop.x}
            y1={ptTop.y}
            x2={ptBot.x}
            y2={ptBot.y}
            stroke="#16a34a"
            strokeWidth="2.6"
            strokeLinecap="round"
            opacity="0.88"
          />
        )}
        {hasDot && (
          <circle
            cx={signalPt.x}
            cy={signalPt.y}
            r="4.2"
            fill="#16a34a"
            stroke="#ffffff"
            strokeWidth="1.4"
          />
        )}
      </g>
    );
  }

  const activeStage = STAGES.find((s) => s.id === activeId) ?? STAGES[2]!;

  function renderPlaneGlyphs(stage: StageSpec, z: number, isSelected: boolean) {
    const ink = isSelected ? "#111113" : "#71717a";
    const accent = isSelected ? "#16a34a" : "#71717a";
    const muted = isSelected ? "#a1a1aa" : "#d4d4d8";

    if (stage.id === "ingest") {
      const inA = p(-1.35, -0.7, z);
      const inB = p(-1.35, 0.7, z);
      const hub = p(-0.2, 0, z);
      const gate = [
        p(0.35, -0.5, z),
        p(0.85, 0, z),
        p(0.35, 0.5, z),
        p(-0.15, 0, z),
      ];
      const out = p(1.35, 0, z);
      return (
        <g>
          <path d={polyPath([inA, hub], false)} stroke={ink} strokeWidth="1.2" fill="none" />
          <path d={polyPath([inB, hub], false)} stroke={ink} strokeWidth="1.2" fill="none" />
          <path d={polyPath(gate)} stroke={accent} strokeWidth="1.3" fill="#ffffff" fillOpacity="0.95" />
          <path d={polyPath([gate[1]!, out], false)} stroke={ink} strokeWidth="1.2" fill="none" />
          <circle cx={inA.x} cy={inA.y} r="2.3" fill={ink} />
          <circle cx={inB.x} cy={inB.y} r="2.3" fill={ink} />
          <circle cx={out.x} cy={out.y} r="2.4" fill={accent} />
        </g>
      );
    }

    if (stage.id === "triage") {
      const doc = [
        p(-1.5, -0.9, z),
        p(-0.62, -0.9, z),
        p(-0.62, 0.48, z),
        p(-1.5, 0.48, z),
      ];
      const docLine1A = p(-1.34, -0.5, z);
      const docLine1B = p(-0.78, -0.5, z);
      const docLine2A = p(-1.34, -0.1, z);
      const docLine2B = p(-0.88, -0.1, z);
      const chainNodes = [-1.05, -0.63, -0.21, 0.21, 0.63, 1.05].map((yPos) =>
        p(0.75, yPos, z),
      );
      const bridgeStart = p(-0.62, -0.2, z);
      const bridgeEnd = p(0.75, -0.21, z);
      return (
        <g>
          <path d={polyPath(doc)} stroke={ink} strokeWidth="1.15" fill="none" />
          <path d={polyPath([docLine1A, docLine1B], false)} stroke={muted} strokeWidth="1" fill="none" />
          <path d={polyPath([docLine2A, docLine2B], false)} stroke={muted} strokeWidth="1" fill="none" />
          <path
            d={polyPath([bridgeStart, bridgeEnd], false)}
            stroke={ink}
            strokeWidth="1"
            strokeDasharray="2 2"
            fill="none"
          />
          <path
            d={polyPath([chainNodes[0]!, chainNodes[5]!], false)}
            stroke={ink}
            strokeWidth="1.15"
            fill="none"
          />
          {chainNodes.map((nodePt, idx) => (
            <circle
              key={idx}
              cx={nodePt.x}
              cy={nodePt.y}
              r={idx === 2 ? "3.1" : "2.1"}
              fill={idx === 2 ? accent : "#ffffff"}
              stroke={idx === 2 ? accent : ink}
              strokeWidth="1.15"
            />
          ))}
        </g>
      );
    }

    if (stage.id === "route") {
      const entry = p(-1.42, 0, z);
      const split = p(-0.15, 0, z);
      const gateA = p(-0.15, -1.2, z);
      const gateB = p(-0.15, 1.2, z);
      const branchGreen = p(1.42, -1.02, z);
      const branchAmber = p(1.42, 0, z);
      const branchRed = p(1.42, 1.02, z);
      return (
        <g>
          <path
            d={polyPath([gateA, gateB], false)}
            stroke={muted}
            strokeWidth="1"
            strokeDasharray="3 3"
            fill="none"
          />
          <path d={polyPath([entry, split], false)} stroke={ink} strokeWidth="1.25" fill="none" />
          <path d={polyPath([split, branchGreen], false)} stroke={accent} strokeWidth="1.4" fill="none" />
          <path d={polyPath([split, branchAmber], false)} stroke={isSelected ? "#d97706" : ink} strokeWidth="1.2" fill="none" />
          <path d={polyPath([split, branchRed], false)} stroke={muted} strokeWidth="1.1" strokeDasharray="2 2" fill="none" />
          <circle cx={split.x} cy={split.y} r="2.7" fill="#ffffff" stroke={ink} strokeWidth="1.25" />
          <circle cx={branchGreen.x} cy={branchGreen.y} r="2.7" fill={accent} />
          <circle cx={branchAmber.x} cy={branchAmber.y} r="2.4" fill={isSelected ? "#d97706" : "#a1a1aa"} />
          <circle cx={branchRed.x} cy={branchRed.y} r="2.1" fill={muted} />
        </g>
      );
    }

    const pads = [
      { cx: -0.95, cy: -0.82, color: accent },
      { cx: 0.12, cy: 0.0, color: ink },
      { cx: 1.08, cy: 0.86, color: ink },
    ];
    const busStart = p(-0.95, -0.82, z);
    const busEnd = p(1.08, 0.86, z);
    return (
      <g>
        <path d={polyPath([busStart, busEnd], false)} stroke={muted} strokeWidth="1" strokeDasharray="2 2" fill="none" />
        {pads.map((pad, idx) => {
          const r = 0.42;
          const quad = [
            p(pad.cx - r, pad.cy - r, z),
            p(pad.cx + r, pad.cy - r, z),
            p(pad.cx + r, pad.cy + r, z),
            p(pad.cx - r, pad.cy + r, z),
          ];
          const center = p(pad.cx, pad.cy, z);
          return (
            <g key={idx}>
              <path
                d={polyPath(quad)}
                fill="#ffffff"
                fillOpacity="0.95"
                stroke={pad.color}
                strokeWidth="1.2"
              />
              <circle cx={center.x} cy={center.y} r="2.1" fill={pad.color} />
            </g>
          );
        })}
      </g>
    );
  }

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="overflow-hidden rounded-lg border border-[#ececef] bg-[#fafafa]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)]">
        {/* Left: Pointer-Reactive Isometric Stack (all layers visible at rest; isolates active layer while hovering the SVG stage) */}
        <div
          onPointerEnter={() => setIsStageHovered(true)}
          onPointerLeave={() => setIsStageHovered(false)}
          className="relative flex min-h-[250px] items-center justify-center p-3 select-none sm:min-h-[340px] sm:p-6 lg:min-h-[390px]"
        >
          <svg
            viewBox="0 0 620 380"
            className="h-auto w-full max-w-[610px]"
            role="img"
            aria-label="Interactive isometric architecture of the four-stage B2B lead triage pipeline"
          >
            {/* Central vertical projection ray spanning top plane through bottom plane */}
            <line
              x1={axisTop.x}
              y1={axisTop.y}
              x2={axisBottom.x}
              y2={axisBottom.y}
              stroke="#111113"
              strokeWidth="0.75"
              strokeDasharray="3 3"
              opacity="0.22"
            />

            {/* Corner construction rays */}
            {([
              [-1, -1],
              [1, -1],
              [1, 1],
              [-1, 1],
            ] as const).map(([cx, cy], idx) => {
              const pTop = p(cx * 1.85, cy * 1.85, zTop);
              const pBot = p(cx * 2.22, cy * 2.22, zBottom);
              return (
                <line
                  key={idx}
                  x1={pTop.x}
                  y1={pTop.y}
                  x2={pBot.x}
                  y2={pBot.y}
                  stroke="#71717a"
                  strokeWidth="0.75"
                  strokeDasharray="3 3"
                  opacity="0.16"
                />
              );
            })}

            {/* Signal segment exiting below the bottom-most layer (at rest) or below the isolated active layer (on hover) */}
            {isStageHovered
              ? renderSignalSegment(-Infinity, activeStage.z)
              : renderSignalSegment(-Infinity, zBottom)}

            {/* Render in true 3D bottom-to-top painter's order at rest (with signal interleaved between planes); pull active layer on top only while hovering */}
            {(() => {
              const orderedStages = isStageHovered
                ? [
                    ...RENDER_ORDER.filter((s) => s.id !== activeStage.id),
                    activeStage,
                  ]
                : RENDER_ORDER;

              return orderedStages.map((stage, idx) => {
                const isSelected = stage.id === activeStage.id;
                const isDimmed = isStageHovered && !isSelected;
                const s = stage.size;
                const z = stage.z + (isSelected && isStageHovered ? 0.08 : 0);
                const corners = [
                  p(-s, -s, z),
                  p(s, -s, z),
                  p(s, s, z),
                  p(-s, s, z),
                ];
                const rightVertex = corners[1]!;
                const centerPt = p(0, 0, z);
                const leaderEndX = 368;

                // Subtle entry-port ring illuminates when the green signal pierces this plane
                const distToSignal = Math.abs(signalZ - stage.z);
                const pierceStrength = Math.max(0, 1 - distToSignal / 0.34);

                // Next plane's z above this plane (for interleaved 3D signal rendering at rest)
                const nextStageAbove = !isStageHovered
                  ? orderedStages[idx + 1]
                  : undefined;
                const intervalHigh = nextStageAbove
                  ? nextStageAbove.z
                  : Infinity;

                return (
                  <g key={stage.id}>
                    <g
                      onMouseEnter={() => setActiveId(stage.id)}
                      onClick={() => setActiveId(stage.id)}
                      className="cursor-pointer"
                    >
                      <path
                        d={polyPath(corners)}
                        fill="#ffffff"
                        fillOpacity={
                          isDimmed ? 0.02 : isSelected ? 0.86 : 0.68
                        }
                        stroke={
                          isSelected
                            ? "#111113"
                            : isDimmed
                              ? "#a1a1aa"
                              : "#71717a"
                        }
                        strokeWidth={
                          isSelected ? 1.5 : isDimmed ? 0.9 : 1.05
                        }
                        strokeOpacity={
                          isSelected ? 1 : isDimmed ? 0.28 : 0.65
                        }
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <g opacity={isSelected ? 1 : isDimmed ? 0.12 : 0.68}>
                        {renderPlaneGlyphs(stage, z, isSelected)}
                      </g>

                      {/* Entry port ring on the plane surface as the signal pierces through */}
                      {pierceStrength > 0 && !isDimmed && (
                        <circle
                          cx={centerPt.x}
                          cy={centerPt.y}
                          r={4 + (1 - pierceStrength) * 6.5}
                          fill="none"
                          stroke="#16a34a"
                          strokeWidth="1.65"
                          opacity={pierceStrength * 0.92}
                        />
                      )}

                      {/* Leader + clickable label row */}
                      <line
                        x1={rightVertex.x}
                        y1={rightVertex.y}
                        x2={leaderEndX}
                        y2={rightVertex.y}
                        stroke={
                          isSelected
                            ? "#111113"
                            : isDimmed
                              ? "#d4d4d8"
                              : "#a1a1aa"
                        }
                        strokeWidth={isSelected ? 1.1 : 0.8}
                        strokeDasharray={isSelected ? undefined : "2 2"}
                        opacity={isDimmed ? 0.65 : 1}
                      />
                      <circle
                        cx={rightVertex.x}
                        cy={rightVertex.y}
                        r={isSelected ? 2.8 : isDimmed ? 1.8 : 2.1}
                        fill={
                          isSelected
                            ? "#16a34a"
                            : isDimmed
                              ? "#d4d4d8"
                              : "#71717a"
                        }
                      />
                      <rect
                        x={leaderEndX + 4}
                        y={rightVertex.y - 16}
                        width="244"
                        height="32"
                        fill="transparent"
                      />
                      <text
                        x={leaderEndX + 10}
                        y={rightVertex.y - 2}
                        fill={
                          isSelected
                            ? "#111113"
                            : isDimmed
                              ? "#a1a1aa"
                              : "#52525b"
                        }
                        fontSize="10.5"
                        fontWeight={isSelected ? 600 : 500}
                        fontFamily="var(--font-geist-mono), ui-monospace, monospace"
                      >
                        {stage.calloutTitle}
                      </text>
                      {stage.icons.map((iconId, iconIdx) =>
                        renderToolMark(
                          iconId,
                          leaderEndX + 86 + iconIdx * 17,
                          rightVertex.y - 11.5,
                          isSelected
                            ? "#111113"
                            : isDimmed
                              ? "#d4d4d8"
                              : "#52525b",
                        ),
                      )}
                      <text
                        x={leaderEndX + 10}
                        y={rightVertex.y + 12}
                        fill={
                          isSelected
                            ? "#52525b"
                            : isDimmed
                              ? "#d4d4d8"
                              : "#71717a"
                        }
                        fontSize="10.5"
                        fontWeight={isSelected ? 500 : 400}
                        fontFamily="var(--font-geist-sans), system-ui, sans-serif"
                      >
                        {stage.calloutTools}
                      </text>
                    </g>

                    {/* Interleaved 3D signal segment traveling between this plane and the plane above it */}
                    {!isStageHovered &&
                      renderSignalSegment(stage.z, intervalHigh)}
                  </g>
                );
              });
            })()}

            {/* During hover isolation, render the signal segment above the isolated active plane so it physically pierces through it too */}
            {isStageHovered && renderSignalSegment(activeStage.z, Infinity)}
          </svg>
        </div>

        {/* Right: Fused Interactive Pipeline Inspector */}
        <div className="flex flex-col border-t border-[#ececef] bg-[#ffffff] lg:border-t-0 lg:border-l">
          <div
            role="tablist"
            aria-label="Inspect pipeline layer"
            className="grid grid-cols-4 border-b border-[#ececef]"
          >
            {STAGES.map((stage) => {
              const isActive = stage.id === activeStage.id;
              return (
                <button
                  key={stage.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveId(stage.id)}
                  className={`cursor-pointer border-b-2 px-1.5 py-2.5 text-center text-[11px] font-medium whitespace-nowrap transition-colors duration-150 sm:px-2.5 sm:py-3 sm:text-[12px] ${
                    isActive
                      ? "border-[#111113] bg-[#fafafa] text-[#111113]"
                      : "border-transparent text-[#71717a] hover:bg-[#fafafa]/60 hover:text-[#111113]"
                  }`}
                >
                  {stage.shortLabel}
                </button>
              );
            })}
          </div>

          <div className="flex flex-1 flex-col justify-between p-6">
            <div>
              <p className="text-[13px] font-medium text-[#71717a]">
                {activeStage.system}
              </p>
              <p className="mt-2.5 text-[15px] leading-relaxed text-[#111113]">
                {activeStage.summary}
              </p>
              <p className="mt-4 border-t border-[#ececef] pt-3.5 text-[13px] leading-relaxed text-[#52525b]">
                <span className="font-medium text-[#111113]">Fail-safe: </span>
                {activeStage.guarantee}
              </p>
            </div>

            <div className="mt-5 overflow-hidden rounded-md border border-[#ececef] bg-[#fafafa]">
              <div className="border-b border-[#ececef] px-3.5 py-1.5 font-mono text-[11px] text-[#71717a]">
                {activeStage.snippetTitle}
              </div>
              <pre className="overflow-x-auto p-3.5 font-mono text-[11.5px] leading-relaxed text-[#18181b]">
                {activeStage.snippet}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
