const url =
  (process.env.N8N_BASE_URL || "https://lendloop-n8n-fo4o.onrender.com").replace(
    /\/+$/,
    "",
  ) + "/webhook/b2b-lead-triage";

const nonce = Date.now();

async function runCase(label, payload, expectStatus) {
  const t0 = Date.now();
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const text = await res.text();
  const ms = Date.now() - t0;
  let parsed = null;
  try {
    parsed = JSON.parse(text);
  } catch {
    parsed = text;
  }
  const ok = res.status === expectStatus;
  console.log(
    `${ok ? "PASS" : "FAIL"} [${label}] HTTP ${res.status} (expected ${expectStatus}, ${ms}ms): ${typeof parsed === "string" ? parsed : JSON.stringify(parsed)}`,
  );
  if (!ok) {
    process.exitCode = 1;
  }
  return parsed;
}

async function main() {
  console.log(`Testing live B2B n8n webhook: ${url}\n`);

  const qualified = await runCase(
    "1. Qualified B2B Lead",
    {
      name: "Jordan Avery",
      email: `jordan.avery.${nonce}@linear.app`,
      company_url: "https://linear.app",
      message:
        "We are evaluating workflow automation for our 45-person revops team and want to book a technical demo this week. Budget approved for Q1.",
    },
    200,
  );
  if (!qualified?.ok || !qualified?.lead_id) {
    console.error("FAIL: Qualified lead missing ok:true or lead_id");
    process.exitCode = 1;
  }

  const spam = await runCase(
    "2. Clear Spam Lead (Silent Archive)",
    {
      name: "SEO Blast",
      email: `promo.${nonce}@cheapbacklinks.xyz`,
      company_url: "https://example.com",
      message:
        "BUY 10,000 GUARANTEED #1 GOOGLE BACKLINKS TODAY!! CLICK NOW 90% OFF CRYPTO SEO SPECIAL!!!",
    },
    200,
  );
  if (!spam?.ok || spam?.status !== "auto_rejected") {
    console.error(`FAIL: Expected auto_rejected, got ${spam?.status}`);
    process.exitCode = 1;
  }

  const invalid = await runCase(
    "3. Invalid Payload (Error Branch 502)",
    {
      name: "",
      email: "not-an-email",
      company_url: "http://localhost:3000",
      message: "",
    },
    502,
  );
  if (invalid?.ok !== false) {
    console.error("FAIL: Expected ok:false on upstream validation error");
    process.exitCode = 1;
  }

  if (process.exitCode) {
    console.error("\nOne or more live B2B n8n webhook checks FAILED.");
  } else {
    console.log("\nAll live B2B n8n webhook checks PASSED.");
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
