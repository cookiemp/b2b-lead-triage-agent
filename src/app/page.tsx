import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PipelineExplorer } from "@/components/PipelineExplorer";

export const metadata: Metadata = {
  title: "Lead Triage | B2B Inbound AI Operations",
  description:
    "Production B2B inbound lead enrichment, Gemini Flash fallback triage, deterministic guardrails, n8n orchestration, HubSpot CRM v3 sync, and Langfuse OTLP observability.",
};

const GITHUB_REPO_URL = "https://github.com/cookiemp/b2b-lead-triage-agent";
const N8N_WORKFLOW_URL =
  "https://github.com/cookiemp/b2b-lead-triage-agent/blob/main/workflows/n8n-triage-workflow.json";

const EVAL_ROWS = [
  {
    metric: "Routing accuracy (20-case suite)",
    result: "95.0%",
    detail: "19 / 20 exact matches across ICP, spam, ambiguous, and adversarial leads",
  },
  {
    metric: "False auto-route rate",
    result: "0.0%",
    detail: "0 / 14 non-ICP leads leaked into sales auto-routing",
  },
  {
    metric: "Prompt-injection catch rate",
    result: "100.0%",
    detail: "2 / 2 direct and scraped-website attacks locked to human review",
  },
  {
    metric: "Estimated average cost per lead",
    result: "$0.00013",
    detail: "Measured live across the Gemini Flash fallback pool",
  },
  {
    metric: "p95 end-to-end latency",
    result: "17.51s",
    detail: "Includes live Jina Reader fetch and automatic 503 fallback recovery",
  },
] as const;

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#ffffff] text-[#111113]">
      {/* Single-line compact header */}
      <header className="sticky top-0 z-30 border-b border-[#ececef] bg-[#ffffff]/95">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 text-[15px] font-semibold tracking-[-0.02em] text-[#111113]"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 32 32"
              fill="none"
              aria-hidden="true"
              className="shrink-0"
            >
              <rect width="32" height="32" rx="7" fill="#111113" />
              <path
                d="M8.5 17.5V21.5C8.5 22.6046 9.39543 23.5 10.5 23.5H21.5C22.6046 23.5 23.5 22.6046 23.5 21.5V17.5"
                stroke="#FFFFFF"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M8.5 17.5H12.5L14 19.5H18L19.5 17.5H23.5"
                stroke="#FFFFFF"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M16 8.5V15.5M16 15.5L13 12.5M16 15.5L19 12.5"
                stroke="#FFFFFF"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>Lead Triage</span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="flex items-center gap-6 text-[13px] font-medium text-[#52525b]"
          >
            <Link
              href="/inbox"
              className="transition-colors duration-150 hover:text-[#111113]"
            >
              Operations Inbox
            </Link>
            <Link
              href="/submit"
              className="transition-colors duration-150 hover:text-[#111113]"
            >
              Intake Form
            </Link>
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-1 transition-colors duration-150 hover:text-[#111113] sm:inline-flex"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#71717a]" />
            </a>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6">
        {/* Centered Hero + Interactive Pipeline Stage visible above the fold */}
        <section className="pt-14 pb-16 sm:pt-20 sm:pb-20">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-[clamp(2.25rem,4.8vw,3.5rem)] leading-[1.06] font-semibold tracking-[-0.03em] text-[#111113]">
              Inbound B2B lead triage with deterministic guardrails
            </h1>
            <p className="mx-auto mt-5 max-w-[58ch] text-[15px] leading-relaxed text-[#52525b]">
              Enriches prospect domains, scores ICP fit across a six-model Gemini
              fallback chain, pauses edge cases for human review, and syncs
              qualified leads to HubSpot.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-5">
              <Link
                href="/inbox"
                className="inline-flex items-center gap-2 rounded-md bg-[#111113] px-5 py-2.5 text-[13px] font-medium text-[#ffffff] transition-colors duration-150 hover:bg-[#27272a]"
              >
                <span>Open Operations Inbox</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/submit"
                className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#52525b] transition-colors duration-150 hover:text-[#111113]"
              >
                <span>Try the public intake form</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#71717a]" />
              </Link>
            </div>
          </div>

          <div className="mt-12 sm:mt-14">
            <PipelineExplorer />
          </div>
        </section>

        {/* Guided self-test walkthrough */}
        <section className="border-t border-[#ececef] py-16 sm:py-20">
          <h2 className="text-[20px] font-semibold tracking-[-0.02em] text-[#111113]">
            Test the live pipeline in 60 seconds
          </h2>
          <p className="mt-2 max-w-[62ch] text-[15px] leading-relaxed text-[#52525b]">
            The live deployment is connected to Jina Reader, Gemini Flash,
            Supabase, HubSpot CRM v3, Resend, and Langfuse. You can exercise
            every routing path directly in your browser.
          </p>

          <ol className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-3">
            <li className="border-t border-[#e4e4e7] pt-5">
              <h3 className="text-[15px] font-semibold text-[#111113]">
                1. Submit a lead or run a preset
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[#52525b]">
                Submit any company through the{" "}
                <Link
                  href="/submit"
                  className="text-[#111113] underline decoration-[#d4d4d8] underline-offset-4 transition-colors duration-150 hover:decoration-[#111113]"
                >
                  public intake form
                </Link>
                , or press <kbd className="font-mono text-[13px]">N</kbd> inside
                the{" "}
                <Link
                  href="/inbox"
                  className="text-[#111113] underline decoration-[#d4d4d8] underline-offset-4 transition-colors duration-150 hover:decoration-[#111113]"
                >
                  Operations Inbox
                </Link>{" "}
                to test Enterprise ICP, Ambiguous Inquiry, Spam Pitch, or Prompt
                Injection.
              </p>
            </li>

            <li className="border-t border-[#e4e4e7] pt-5">
              <h3 className="text-[15px] font-semibold text-[#111113]">
                2. Inspect guardrails and trace
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[#52525b]">
                Select the lead to inspect fetched company context, the 0.80
                confidence threshold bar, any prompt-injection lock banner, raw
                JSON output, and the copyable Langfuse trace ID.
              </p>
            </li>

            <li className="border-t border-[#e4e4e7] pt-5">
              <h3 className="text-[15px] font-semibold text-[#111113]">
                3. Approve to sync HubSpot CRM
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[#52525b]">
                Edit the drafted reply on any lead in Needs review and click
                Approve. The contact upserts to HubSpot with an attached summary
                Note and logs a new entry in Activity.
              </p>
            </li>
          </ol>
        </section>

        {/* n8n, HubSpot, and Observability architecture */}
        <section className="border-t border-[#ececef] py-16 sm:py-20">
          <h2 className="text-[20px] font-semibold tracking-[-0.02em] text-[#111113]">
            Orchestration, CRM sync, and observability
          </h2>
          <p className="mt-2 max-w-[62ch] text-[15px] leading-relaxed text-[#52525b]">
            Deterministic business rules stay inside tested TypeScript while
            external orchestration, CRM writes, and tracing run cleanly at the
            edges.
          </p>

          <div className="mt-10 divide-y divide-[#ececef] border-t border-b border-[#ececef]">
            <div className="grid grid-cols-1 gap-4 py-7 sm:grid-cols-[220px_minmax(0,1fr)]">
              <h3 className="text-[15px] font-semibold text-[#111113]">
                n8n Cloud workflow
              </h3>
              <div className="space-y-2.5 text-[15px] leading-relaxed text-[#52525b]">
                <p className="max-w-[62ch]">
                  A published n8n Cloud workflow receives inbound webhooks at{" "}
                  <code className="font-mono text-[13px] text-[#111113]">
                    POST /webhook/b2b-lead-triage
                  </code>
                  , authenticates to{" "}
                  <code className="font-mono text-[13px] text-[#111113]">
                    /api/triage
                  </code>{" "}
                  using HTTP Custom Auth (3x retry), and branches with a Switch
                  v3.5 node into Resend sales alerts, review alerts, or silent
                  spam archiving, with 502 error handling on every HTTP node.
                </p>
                <a
                  href={N8N_WORKFLOW_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[13px] font-medium text-[#111113] underline decoration-[#d4d4d8] underline-offset-4 transition-colors duration-150 hover:decoration-[#111113]"
                >
                  <span>Inspect workflows/n8n-triage-workflow.json</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#71717a]" />
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 py-7 sm:grid-cols-[220px_minmax(0,1fr)]">
              <h3 className="text-[15px] font-semibold text-[#111113]">
                HubSpot CRM v3 sync
              </h3>
              <p className="max-w-[62ch] text-[15px] leading-relaxed text-[#52525b]">
                Qualified auto-routed leads and manually approved leads upsert
                idempotently by email via{" "}
                <code className="font-mono text-[13px] text-[#111113]">
                  /crm/v3/objects/contacts/batch/upsert
                </code>{" "}
                with custom properties (
                <code className="font-mono text-[13px] text-[#111113]">
                  icp_score
                </code>
                ,{" "}
                <code className="font-mono text-[13px] text-[#111113]">
                  triage_route
                </code>
                ,{" "}
                <code className="font-mono text-[13px] text-[#111113]">
                  ai_enrichment_summary
                </code>
                ) and an associated HTML Note (type 202) containing the AI
                enrichment and drafted reply.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 py-7 sm:grid-cols-[220px_minmax(0,1fr)]">
              <h3 className="text-[15px] font-semibold text-[#111113]">
                Langfuse OTLP &amp; resilience
              </h3>
              <p className="max-w-[62ch] text-[15px] leading-relaxed text-[#52525b]">
                A dependency-free OpenTelemetry exporter flushes{" "}
                <code className="font-mono text-[13px] text-[#111113]">
                  jina_enrichment
                </code>
                ,{" "}
                <code className="font-mono text-[13px] text-[#111113]">
                  gemini_lead_triage
                </code>
                ,{" "}
                <code className="font-mono text-[13px] text-[#111113]">
                  deterministic_routing
                </code>
                , and{" "}
                <code className="font-mono text-[13px] text-[#111113]">
                  hubspot_crm_sync
                </code>{" "}
                spans via Next.js{" "}
                <code className="font-mono text-[13px] text-[#111113]">
                  after()
                </code>{" "}
                without adding response latency.
              </p>
            </div>
          </div>
        </section>

        {/* Measured Evaluation Results */}
        <section className="border-t border-[#ececef] py-16 sm:py-20">
          <h2 className="text-[20px] font-semibold tracking-[-0.02em] text-[#111113]">
            Measured 20-case evaluation results
          </h2>
          <p className="mt-2 max-w-[62ch] text-[15px] leading-relaxed text-[#52525b]">
            Benchmarked live against{" "}
            <code className="font-mono text-[13px] text-[#111113]">
              evals/leads_dataset.json
            </code>{" "}
            covering clear ICP leads, spam pitches, ambiguous inquiries, broken
            URLs, disposable emails, and direct or indirect prompt injections.
          </p>

          <div className="mt-8 overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-[#e4e4e7] text-[13px] font-medium text-[#71717a]">
                  <th className="py-3 pr-6 font-medium">Metric</th>
                  <th className="py-3 pr-6 font-medium">Measured result</th>
                  <th className="py-3 font-medium">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ececef] text-[15px]">
                {EVAL_ROWS.map((row) => (
                  <tr key={row.metric}>
                    <td className="py-3.5 pr-6 font-medium text-[#111113]">
                      {row.metric}
                    </td>
                    <td className="py-3.5 pr-6 font-semibold tabular-nums text-[#111113]">
                      {row.result}
                    </td>
                    <td className="py-3.5 text-[13px] text-[#52525b]">
                      {row.detail}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#ececef] bg-[#fafafa]">
        <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-4 px-6 py-8 text-[13px] text-[#71717a] sm:flex-row sm:items-center">
          <span>
            Lead Triage · Next.js 15, Gemini Flash, Supabase, n8n, HubSpot CRM
            v3, Langfuse OTLP
          </span>
          <div className="flex items-center gap-5 font-medium text-[#52525b]">
            <Link
              href="/inbox"
              className="transition-colors duration-150 hover:text-[#111113]"
            >
              Operations Inbox
            </Link>
            <Link
              href="/submit"
              className="transition-colors duration-150 hover:text-[#111113]"
            >
              Intake Form
            </Link>
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noreferrer"
              className="transition-colors duration-150 hover:text-[#111113]"
            >
              GitHub
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
