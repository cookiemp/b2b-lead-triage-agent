import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { HairlinePipelineFigure } from "@/components/HairlinePipelineFigure";
import { HeroRotatingPhrase } from "@/components/HeroRotatingPhrase";
import { StageshowVignette } from "@/components/StageshowVignette";

export const metadata: Metadata = {
  title: "Lead Triage | B2B Inbound AI Operations",
  description:
    "Inbound B2B lead enrichment, six-model Gemini fallback triage, deterministic guardrails, n8n workflow orchestration, HubSpot CRM sync, and Langfuse tracing.",
};

const GITHUB_REPO_URL = "https://github.com/cookiemp/b2b-lead-triage-agent";
const N8N_WORKFLOW_URL =
  "https://github.com/cookiemp/b2b-lead-triage-agent/blob/main/workflows/n8n-triage-workflow.json";

const EVAL_ROWS = [
  {
    metric: "Routing accuracy (20-case suite)",
    result: "95.0%",
    ratio: 95,
    detail: "19 / 20 exact matches across ICP, spam, ambiguous, and adversarial leads",
  },
  {
    metric: "False auto-route rate",
    result: "0.0%",
    ratio: 100,
    detail: "0 / 14 non-ICP leads leaked into sales auto-routing (target: 0%)",
  },
  {
    metric: "Prompt-injection catch rate",
    result: "100.0%",
    ratio: 100,
    detail: "2 / 2 direct and scraped-website attacks locked to human review",
  },
  {
    metric: "Estimated average cost per lead",
    result: "$0.00013",
    ratio: null,
    detail: "Measured live across the Gemini Flash fallback pool",
  },
  {
    metric: "p95 end-to-end latency",
    result: "17.51s",
    ratio: null,
    detail: "Includes live Jina Reader fetch and automatic 503 fallback recovery",
  },
] as const;

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#ffffff] text-[#111113]">
      {/* Compact single-line header */}
      <header className="sticky top-0 z-30 border-b border-[#ececef] bg-[#ffffff]/95">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 sm:px-6">
          <Link
            href="/"
            className="inline-flex shrink-0 items-center gap-2 text-[15px] font-semibold tracking-[-0.02em] text-[#111113]"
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
            className="flex items-center gap-4 text-[13px] font-medium text-[#52525b] sm:gap-6"
          >
            <Link
              href="/inbox"
              className="transition-colors duration-150 hover:text-[#111113]"
            >
              <span className="hidden sm:inline">Operations </span>Inbox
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

      <main className="mx-auto max-w-5xl px-4 sm:px-6">
        {/* Hero + Fused Isometric Hairline Architecture Workbench */}
        <section className="pt-10 pb-14 sm:pt-20 sm:pb-20">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-[clamp(1.6rem,6.2vw,3.5rem)] leading-[1.12] font-semibold tracking-[-0.03em] text-[#111113]">
              <span className="block">Inbound B2B lead triage with</span>
              <HeroRotatingPhrase />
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
            <HairlinePipelineFigure />
          </div>
        </section>

        {/* Guided self-test + Choreographed HITL -> HubSpot Vignette */}
        <section className="border-t border-[#ececef] py-16 sm:py-20">
          <h2 className="text-[20px] font-semibold tracking-[-0.02em] text-[#111113]">
            Test the live pipeline in 60 seconds
          </h2>
          <p className="mt-2 max-w-[62ch] text-[15px] leading-relaxed text-[#52525b]">
            This app runs live against Jina Reader, Gemini Flash, Supabase,
            HubSpot, Resend, and Langfuse. You can test every routing path in
            your browser.
          </p>

          <ol className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-3">
            <li className="border-t border-[#e4e4e7] pt-5">
              <h3 className="text-[15px] font-semibold text-[#111113]">
                1. Submit a lead or run a preset
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[#52525b]">
                Send any company through the{" "}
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
                to try the Enterprise, Ambiguous, Spam, or Prompt Injection
                examples.
              </p>
            </li>

            <li className="border-t border-[#e4e4e7] pt-5">
              <h3 className="text-[15px] font-semibold text-[#111113]">
                2. Check guardrails and trace
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[#52525b]">
                Open the lead to read the fetched website context, the 0.80
                confidence bar, any prompt-injection warning, and the copyable
                Langfuse trace ID.
              </p>
            </li>

            <li className="border-t border-[#e4e4e7] pt-5">
              <h3 className="text-[15px] font-semibold text-[#111113]">
                3. Approve to sync HubSpot
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[#52525b]">
                Edit the drafted reply on any lead in Needs review and click
                Approve. The contact updates in HubSpot with an attached summary
                note and a new audit entry.
              </p>
            </li>
          </ol>

          <div className="mt-10">
            <StageshowVignette />
          </div>
        </section>

        {/* Visual n8n Workflow Topology + Integrations Breakdown */}
        <section className="border-t border-[#ececef] py-16 sm:py-20">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-[20px] font-semibold tracking-[-0.02em] text-[#111113]">
                Orchestration, CRM sync, and tracing
              </h2>
              <p className="mt-2 max-w-[62ch] text-[15px] leading-relaxed text-[#52525b]">
                Core routing logic stays in tested application code, while n8n
                handles webhook intake and email alerts.
              </p>
            </div>
            <a
              href={N8N_WORKFLOW_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-1 text-[13px] font-medium text-[#111113] underline decoration-[#d4d4d8] underline-offset-4 transition-colors duration-150 hover:decoration-[#111113]"
            >
              <span>View n8n workflow</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#71717a]" />
            </a>
          </div>

          <div className="mt-8 rounded-lg border border-[#ececef] bg-[#fafafa] p-4 sm:p-6">
            <div className="grid grid-cols-1 items-center gap-2 text-[12px] md:grid-cols-[1fr_24px_1.15fr_24px_1.05fr_24px_1.35fr]">
              <div className="rounded-md border border-[#e4e4e7] bg-[#ffffff] px-3 py-2.5">
                <div className="font-medium text-[#111113]">
                  Inbound Webhook
                </div>
                <div className="mt-0.5 text-[11px] text-[#71717a]">
                  Self-hosted n8n trigger
                </div>
              </div>

              <div className="text-center font-mono text-[#a1a1aa]">
                <span className="md:hidden">↓</span>
                <span className="hidden md:inline">→</span>
              </div>

              <div className="rounded-md border border-[#111113] bg-[#ffffff] px-3 py-2.5">
                <div className="font-medium text-[#111113]">
                  Call Triage API
                </div>
                <div className="mt-0.5 text-[11px] text-[#71717a]">
                  Authenticated · 3x retry
                </div>
              </div>

              <div className="text-center font-mono text-[#a1a1aa]">
                <span className="md:hidden">↓</span>
                <span className="hidden md:inline">→</span>
              </div>

              <div className="rounded-md border border-[#e4e4e7] bg-[#ffffff] px-3 py-2.5">
                <div className="font-medium text-[#111113]">
                  Route by Status
                </div>
                <div className="mt-0.5 text-[11px] text-[#71717a]">
                  4-way switch
                </div>
              </div>

              <div className="text-center font-mono text-[#a1a1aa]">
                <span className="md:hidden">↓</span>
                <span className="hidden md:inline">→</span>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between rounded border border-[#e4e4e7] bg-[#ffffff] px-3 py-1.5">
                  <span className="inline-flex items-center gap-1.5 font-medium text-[#111113]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#16a34a]" />
                    Email Sales Alert
                  </span>
                  <span className="text-[11px] text-[#71717a]">Resend</span>
                </div>
                <div className="flex items-center justify-between rounded border border-[#e4e4e7] bg-[#ffffff] px-3 py-1.5">
                  <span className="inline-flex items-center gap-1.5 font-medium text-[#111113]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#d97706]" />
                    Email Review Alert
                  </span>
                  <span className="text-[11px] text-[#71717a]">Resend</span>
                </div>
                <div className="flex items-center justify-between rounded border border-[#ececef] bg-[#ffffff] px-3 py-1.5 text-[#71717a]">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#a1a1aa]" />
                    Silent Spam Archive
                  </span>
                  <span className="text-[11px]">No alert</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 divide-y divide-[#ececef] border-t border-[#ececef]">
            <div className="grid grid-cols-1 gap-4 py-6 sm:grid-cols-[220px_minmax(0,1fr)]">
              <h3 className="text-[15px] font-semibold text-[#111113]">
                HubSpot CRM sync
              </h3>
              <p className="max-w-[62ch] text-[15px] leading-relaxed text-[#52525b]">
                Qualified leads and human-approved leads sync to HubSpot by
                email without creating duplicates. Each contact receives custom
                ICP score, routing destination, and company summary fields, plus
                an attached note containing the full enrichment and drafted
                reply.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 py-6 sm:grid-cols-[220px_minmax(0,1fr)]">
              <h3 className="text-[15px] font-semibold text-[#111113]">
                Langfuse tracing and fallbacks
              </h3>
              <p className="max-w-[62ch] text-[15px] leading-relaxed text-[#52525b]">
                Every lead emits a full OpenTelemetry trace to Langfuse covering
                website enrichment, Gemini model calls and token counts, routing
                decisions, and HubSpot sync latency. Traces flush in the
                background so they do not slow down API responses.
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
            Tested live against 20 benchmark leads covering clear ICP buyers,
            spam pitches, vague inquiries, broken websites, disposable emails,
            and prompt-injection attempts.
          </p>

          <div className="mt-8">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-[#e4e4e7] text-[13px] font-medium text-[#71717a]">
                  <th className="py-3 pr-4 font-medium sm:pr-6">Metric</th>
                  <th className="py-3 text-right font-medium sm:pr-6 sm:text-left">
                    Measured result
                  </th>
                  <th className="hidden py-3 font-medium sm:table-cell">
                    Notes
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ececef] text-[15px]">
                {EVAL_ROWS.map((row) => (
                  <tr key={row.metric}>
                    <td className="py-3.5 pr-4 align-top font-medium text-[#111113] sm:pr-6 sm:align-middle">
                      <div>{row.metric}</div>
                      <div className="mt-1 text-[12px] font-normal leading-snug text-[#71717a] sm:hidden">
                        {row.detail}
                      </div>
                    </td>
                    <td className="py-3.5 text-right align-top sm:pr-6 sm:text-left sm:align-middle">
                      <div className="flex items-center justify-end gap-3 sm:justify-start">
                        <span className="min-w-[72px] font-semibold tabular-nums text-[#111113]">
                          {row.result}
                        </span>
                        {row.ratio !== null && (
                          <div className="hidden h-1.5 w-20 overflow-hidden rounded-full bg-[#ececef] md:block">
                            <div
                              className="h-full bg-[#111113]"
                              style={{ width: `${row.ratio}%` }}
                            />
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="hidden py-3.5 text-[13px] text-[#52525b] sm:table-cell">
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
            Lead Triage · Next.js 15, Gemini Flash, Supabase, n8n, HubSpot CRM,
            Langfuse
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
