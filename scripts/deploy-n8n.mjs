import fs from "node:fs";
import path from "node:path";

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return {};
  const out = {};
  const lines = fs.readFileSync(filePath, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq < 1) continue;
    const key = trimmed.slice(0, eq).trim();
    let val = trimmed.slice(eq + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    out[key] = val;
  }
  return out;
}

const b2bEnv = loadEnvFile(path.resolve(".env.local"));
const n8nEnv = loadEnvFile(path.resolve("../take_home/.env.local"));

const N8N_BASE_URL = (
  process.env.N8N_BASE_URL ||
  b2bEnv.N8N_BASE_URL ||
  n8nEnv.N8N_BASE_URL ||
  ""
)
  .trim()
  .replace(/\/+$/, "");
const N8N_API_KEY = (
  process.env.N8N_API_KEY ||
  b2bEnv.N8N_API_KEY ||
  n8nEnv.N8N_API_KEY ||
  ""
).trim();
const WEBHOOK_SECRET = (
  process.env.WEBHOOK_SECRET ||
  b2bEnv.WEBHOOK_SECRET ||
  ""
).trim();
const RESEND_API_KEY = (
  process.env.RESEND_API_KEY ||
  b2bEnv.RESEND_API_KEY ||
  ""
).trim();
const ALERT_EMAIL_TO = (
  process.env.ALERT_EMAIL_TO ||
  b2bEnv.ALERT_EMAIL_TO ||
  ""
).trim();
const ALERT_EMAIL_FROM = (
  process.env.ALERT_EMAIL_FROM ||
  b2bEnv.ALERT_EMAIL_FROM ||
  "Lead Triage <onboarding@resend.dev>"
).trim();

if (!N8N_BASE_URL || !N8N_API_KEY) {
  console.error("Missing N8N_BASE_URL or N8N_API_KEY.");
  process.exit(1);
}
if (!WEBHOOK_SECRET || !RESEND_API_KEY || !ALERT_EMAIL_TO) {
  console.error(
    "Missing WEBHOOK_SECRET, RESEND_API_KEY, or ALERT_EMAIL_TO in .env.local.",
  );
  process.exit(1);
}

async function n8nApi(method, apiPath, body) {
  const res = await fetch(`${N8N_BASE_URL}/api/v1${apiPath}`, {
    method,
    headers: {
      "X-N8N-API-KEY": N8N_API_KEY,
      "Content-Type": "application/json",
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  let json;
  try {
    json = text ? JSON.parse(text) : null;
  } catch {
    json = text;
  }
  if (!res.ok) {
    throw new Error(
      `n8n API ${method} ${apiPath} failed (${res.status}): ${typeof json === "string" ? json : JSON.stringify(json)}`,
    );
  }
  return json;
}

async function createHttpCustomAuthCredential(name, headersObj) {
  // n8n 1.x REST API creates credentials directly; if a credential with the same name
  // already exists we can't list via GET /credentials on all 1.x versions, so we check
  // existing workflows first or create fresh.
  const payload = {
    name,
    type: "httpCustomAuth",
    data: {
      json: JSON.stringify({ headers: headersObj }),
    },
  };
  const created = await n8nApi("POST", "/credentials", payload);
  console.log(`Created credential "${name}" (id=${created.id})`);
  return { id: String(created.id), name: created.name };
}

async function main() {
  // Wake Render if sleeping
  console.log(`Checking n8n health at ${N8N_BASE_URL}/healthz ...`);
  const health = await fetch(`${N8N_BASE_URL}/healthz`);
  if (!health.ok) {
    throw new Error(`n8n healthz returned ${health.status}`);
  }
  console.log("n8n is awake and healthy.");

  const existingList = await n8nApi("GET", "/workflows?limit=50");
  const workflows = existingList?.data ?? [];
  const existing = workflows.find(
    (w) => w.name === "Triage inbound B2B leads and send email alerts",
  );

  // Reuse credential IDs already attached to the existing workflow if present
  let triageCred = null;
  let resendCred = null;
  if (existing) {
    const full = await n8nApi("GET", `/workflows/${existing.id}`);
    for (const node of full.nodes ?? []) {
      const c = node.credentials?.httpCustomAuth;
      if (c?.id && c?.name === "Triage API Webhook Secret") triageCred = c;
      if (c?.id && c?.name === "Resend API Key") resendCred = c;
    }
  }

  if (!triageCred) {
    triageCred = await createHttpCustomAuthCredential(
      "Triage API Webhook Secret",
      { "X-Webhook-Secret": WEBHOOK_SECRET },
    );
  } else {
    console.log(
      `Reusing existing credential "${triageCred.name}" (id=${triageCred.id})`,
    );
  }

  if (!resendCred) {
    resendCred = await createHttpCustomAuthCredential("Resend API Key", {
      Authorization: `Bearer ${RESEND_API_KEY}`,
    });
  } else {
    console.log(
      `Reusing existing credential "${resendCred.name}" (id=${resendCred.id})`,
    );
  }

  const rawJson = fs.readFileSync(
    path.resolve("workflows/n8n-triage-workflow.json"),
    "utf8",
  );
  const wf = JSON.parse(rawJson);

  // Bind credential IDs and live alert email addresses (without touching the repo JSON)
  for (const node of wf.nodes) {
    if (node.credentials?.httpCustomAuth?.name === "Triage API Webhook Secret") {
      node.credentials.httpCustomAuth = triageCred;
    }
    if (node.credentials?.httpCustomAuth?.name === "Resend API Key") {
      node.credentials.httpCustomAuth = resendCred;
    }
    if (
      typeof node.parameters?.jsonBody === "string" &&
      node.parameters.jsonBody.includes("ops@yourcompany.com")
    ) {
      node.parameters.jsonBody = node.parameters.jsonBody
        .replaceAll("ops@yourcompany.com", ALERT_EMAIL_TO)
        .replaceAll("Lead Triage <onboarding@resend.dev>", ALERT_EMAIL_FROM);
    }
  }

  const body = {
    name: wf.name,
    nodes: wf.nodes,
    connections: wf.connections,
    settings: wf.settings ?? { executionOrder: "v1" },
  };

  let saved;
  if (existing) {
    saved = await n8nApi("PUT", `/workflows/${existing.id}`, body);
    console.log(`Updated workflow "${saved.name}" (id=${saved.id})`);
  } else {
    saved = await n8nApi("POST", "/workflows", body);
    console.log(`Created workflow "${saved.name}" (id=${saved.id})`);
  }

  await n8nApi("POST", `/workflows/${saved.id}/activate`);
  const verified = await n8nApi("GET", `/workflows/${saved.id}`);
  console.log(
    `Activated workflow "${verified.name}" (id=${verified.id}, active=${verified.active}, nodes=${verified.nodes?.length}, connections=${Object.keys(verified.connections ?? {}).length})`,
  );
  console.log(`Webhook URL: ${N8N_BASE_URL}/webhook/b2b-lead-triage`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
