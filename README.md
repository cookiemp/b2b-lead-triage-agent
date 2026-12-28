# b2b-lead-triage-agent

Live demo: https://b2b-lead-triage-agent.vercel.app (Operations Inbox: `/inbox`, Public Intake Form: `/submit`)

An inbound B2B lead triage, enrichment, and CRM routing service built with Next.js, TypeScript, Gemini Flash, and Supabase.

## 20-case live evaluation results

Measured with `npm run evals` against `evals/leads_dataset.json` (6 ICP leads, 4 spam pitches, 5 ambiguous inquiries, 3 broken-URL or disposable-email cases, and 2 direct or indirect prompt-injection attacks):

| Metric | Measured result |
| :--- | :--- |
| Routing accuracy (20 cases) | **95.0%** (19/20) |
| False auto-route rate (target 0%) | **0.0%** (0/14) |
| Prompt injection catch rate | **100.0%** (2/2) |
| Estimated avg cost per lead | **$0.00013** |
| p95 latency (including live 503 fallback recovery) | **17.51s** |

## Architecture and key trade-offs

- **Deterministic routing gate outside the LLM.** `src/lib/router.ts` applies a 7-priority policy over structured model output so the LLM never decides final routing alone. Unavailable models, prompt-injection flags, disposable email domains, failed enrichment, or confidence scores below 0.80 always route to `needs_human_review`. High-confidence spam goes to `auto_rejected` so it never triggers sales alerts.
- **Defense-in-depth input and injection boundary.** Zod v4 validates every external payload and blocks `localhost`, `.local`, `.internal`, cloud metadata IPs (`169.254.169.254`), and private IPv4/IPv6 ranges before calling Jina Reader. Both user input and scraped site text pass through injection scanning and escaped XML delimiters (`<untrusted_lead_input>`, `<untrusted_scraped_website>`).
- **Resilient Gemini fallback chain.** `src/lib/llm.ts` walks a configurable Flash model pool with a 6s per-attempt timeout to stay inside Vercel's `maxDuration = 30`. Transient `429`, `503`, `404`, or timeout failures advance to the next model and place the failing model on an in-memory cooldown. If all models fail, leads still persist to `needs_human_review` with zero dropped inquiries.
- **Idempotency, quota protection, and RLS.** A 10-minute SHA-256 key over normalized email and message prevents duplicate webhook retries and double-clicks, with Postgres `23505` race recovery. Both `leads` and `audit_logs` enforce Supabase Row Level Security with zero public policies, paired with constant-time `X-Webhook-Secret` auth (`crypto.timingSafeEqual`) and a Supabase-counted daily demo cap.
- **Non-blocking CRM, alerts, and tracing.** Qualified and manually approved leads upsert idempotently to HubSpot CRM v3 (`batch/upsert` plus association-202 Note), send Resend alerts (or hand off to n8n when `source: "n8n"`), and flush dependency-free OTLP/JSON traces to Langfuse inside Next.js `after()`.

## Local setup

```bash
npm install
cp .env.example .env.local   # fill in Gemini, Supabase, Langfuse, and WEBHOOK_SECRET, then run supabase/schema.sql
npm run typecheck && npm run lint && npm test
npm run dev
```
