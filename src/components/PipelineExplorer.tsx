"use client";

import { useState } from "react";

interface PipelineStage {
  readonly id: string;
  readonly label: string;
  readonly system: string;
  readonly summary: string;
  readonly guarantee: string;
  readonly snippetTitle: string;
  readonly snippet: string;
}

const STAGES: readonly PipelineStage[] = [
  {
    id: "ingest",
    label: "1. Ingest",
    system: "Public Intake Form, Operations Inbox, or n8n Webhook",
    summary:
      "Every inbound lead is validated with Zod v4, checked for public http(s) URL hygiene, authenticated via constant-time X-Webhook-Secret for n8n/webhook callers, and deduplicated across a 10-minute SHA-256 window.",
    guarantee:
      "Concurrent retries and double-clicks collapse cleanly without creating duplicate leads or duplicate CRM notes.",
    snippetTitle: "POST /api/triage",
    snippet: `{
  "name": "Elena Rostova",
  "email": "elena.rostova@linear.app",
  "company_url": "https://linear.app",
  "message": "85 AEs looking to automate inbound routing before Q2.",
  "source": "n8n"
}`,
  },
  {
    id: "enrich",
    label: "2. Enrich",
    system: "Jina Reader (r.jina.ai) with 5.5s timeout",
    summary:
      "Fetches live company website copy before classification so the model scores ICP fit against real product context rather than guessing from a short form message.",
    guarantee:
      "If the prospect website times out or blocks scraping, the pipeline never crashes. It marks enrichment unavailable and forces manual review.",
    snippetTitle: "enrichment.ts",
    snippet: `{
  "ok": true,
  "sourceUrl": "https://linear.app",
  "summaryChars": 4015,
  "durationMs": 1420
}`,
  },
  {
    id: "triage",
    label: "3. Triage",
    system: "Gemini Flash 6-model fallback chain + injection tripwire",
    summary:
      "Scans both user input and scraped site copy for prompt-injection patterns, wraps untrusted text in XML delimiters, and scores intent, ICP fit, urgency, confidence, and a tailored reply across six Gemini Flash models.",
    guarantee:
      "On 429 quota limits, 503 overload, or 6s timeouts, the failing model enters cooldown and the next healthy model takes over automatically.",
    snippetTitle: "llm.ts (structured output)",
    snippet: `{
  "model_used": "gemini-3.5-flash",
  "icp_score": 95,
  "confidence_score": 0.95,
  "suggested_route": "sales_enterprise",
  "prompt_injection_detected": false
}`,
  },
  {
    id: "route",
    label: "4. Route & Review",
    system: "7-priority deterministic policy + Supabase Postgres (RLS)",
    summary:
      "Routing lives in tested TypeScript outside the LLM. High-confidence ICP leads auto-route, high-confidence spam auto-rejects silently, and ambiguous, injected, disposable-email, or degraded leads pause in the Human Approval Queue.",
    guarantee:
      "Even if every LLM model is unavailable, the lead is persisted to needs_human_review with zero dropped inquiries.",
    snippetTitle: "router.ts (decision)",
    snippet: `{
  "status": "auto_routed",
  "routing_reason": "high_confidence_verified",
  "threshold": 0.80,
  "audit_action": "triage_auto_routed"
}`,
  },
  {
    id: "sync",
    label: "5. Sync & Alert",
    system: "HubSpot CRM v3, n8n + Resend email, Langfuse OTLP",
    summary:
      "Auto-routed and human-approved leads upsert idempotently into HubSpot by email with custom properties and an attached HTML Note. n8n routes Resend alerts by status, and Langfuse captures full OTLP spans via Next.js after().",
    guarantee:
      "Spam and rejected leads never touch HubSpot or trigger inbox alerts, keeping the CRM and sales notifications clean.",
    snippetTitle: "downstream side effects",
    snippet: `{
  "hubspot": { "status": "synced", "associationTypeId": 202 },
  "n8n_branch": "auto_routed -> Email Sales Alert (Resend)",
  "langfuse_trace": "lead_triage_pipeline (OTLP/JSON)"
}`,
  },
] as const;

export function PipelineExplorer() {
  const [activeId, setActiveId] = useState<string>(STAGES[0]!.id);
  const activeStage = STAGES.find((stage) => stage.id === activeId) ?? STAGES[0]!;

  return (
    <div className="overflow-hidden rounded-lg border border-[#ececef] bg-[#fafafa]">
      {/* Connected segmented tab bar */}
      <div
        role="tablist"
        aria-label="Lead triage pipeline stages"
        className="grid grid-cols-2 border-b border-[#ececef] bg-[#ffffff] sm:grid-cols-5"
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
              className={`cursor-pointer border-b-2 px-4 py-3 text-left text-[13px] font-medium transition-colors duration-150 ${
                isActive
                  ? "border-[#111113] bg-[#fafafa] text-[#111113]"
                  : "border-transparent text-[#71717a] hover:bg-[#fafafa]/60 hover:text-[#111113]"
              }`}
            >
              {stage.label}
            </button>
          );
        })}
      </div>

      {/* Stage detail + structured payload preview */}
      <div className="grid grid-cols-1 gap-8 p-6 sm:p-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-start">
        <div>
          <p className="text-[13px] font-medium text-[#71717a]">
            {activeStage.system}
          </p>
          <p className="mt-3 max-w-[60ch] text-[15px] leading-relaxed text-[#111113]">
            {activeStage.summary}
          </p>
          <p className="mt-4 max-w-[60ch] border-t border-[#ececef] pt-4 text-[13px] leading-relaxed text-[#52525b]">
            <span className="font-medium text-[#111113]">Fail-safe rule: </span>
            {activeStage.guarantee}
          </p>
        </div>

        <div className="overflow-hidden rounded-md border border-[#ececef] bg-[#ffffff]">
          <div className="flex items-center justify-between border-b border-[#ececef] px-3.5 py-2 text-[13px] text-[#71717a]">
            <span className="font-mono text-[12px] text-[#52525b]">
              {activeStage.snippetTitle}
            </span>
          </div>
          <pre className="overflow-x-auto p-4 font-mono text-[12px] leading-relaxed text-[#18181b]">
            {activeStage.snippet}
          </pre>
        </div>
      </div>
    </div>
  );
}
