import type { Metadata } from "next";
import { WorkspaceShell } from "@/components/WorkspaceShell";

export const metadata: Metadata = {
  title: "Operations Inbox | Lead Triage",
  description:
    "Live B2B lead triage queue with domain enrichment, prompt-injection guardrails, human-in-the-loop approval, and HubSpot CRM sync.",
};

export default function InboxPage() {
  return <WorkspaceShell />;
}
