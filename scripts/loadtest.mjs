#!/usr/bin/env node
/**
 * Load test for POST /api/orders.
 *
 *   node scripts/loadtest.mjs --url https://example.com --rate 50 --seconds 60
 *   node scripts/loadtest.mjs --url http://localhost:3000 --burst 100
 *   node scripts/loadtest.mjs --url https://example.com --rate 50 --same-ip   # abuse check
 *
 * Reports throughput, latency percentiles and every non-200 response.
 * Exits non-zero if anything failed, so it can gate a release.
 */

const args = Object.fromEntries(
  process.argv.slice(2).reduce((acc, arg, i, all) => {
    if (arg.startsWith("--")) acc.push([arg.slice(2), all[i + 1]?.startsWith("--") ? "true" : all[i + 1] ?? "true"]);
    return acc;
  }, [])
);

const base = (args.url ?? "http://localhost:3000").replace(/\/$/, "");
const rate = Number(args.rate ?? 50); // orders per minute
const seconds = Number(args.seconds ?? 60);
const burst = Number(args.burst ?? 0);
// Real traffic arrives from many customers. --same-ip instead hammers from one
// address to prove the burst guard works.
const sameIp = args["same-ip"] === "true";
let ipCounter = 0;

const order = (n) => ({
  name: `Load Test ${n}`,
  phone: "08060000000",
  area: "Lekki / Ajah",
  address: `12 Admiralty Way, Lekki Phase 1, order ${n}`,
  when: "Today, 7pm",
  notes: "Load test, please ignore",
  items: [
    { name: "Asun Rice", qty: 2 },
    { name: "Pineapple Rice", qty: 1 },
    { name: "Chapman", qty: 3 },
  ],
});

const results = [];
let sent = 0;
let stopAt = 0;

async function send() {
  const n = (sent += 1);
  const started = performance.now();
  let status = 0;
  let note = "";
  const headers = { "Content-Type": "application/json" };
  if (!sameIp) {
    ipCounter += 1;
    headers["x-forwarded-for"] = `10.${(ipCounter >> 16) & 255}.${(ipCounter >> 8) & 255}.${ipCounter & 255}`;
  }
  try {
    const res = await fetch(`${base}/api/orders`, {
      method: "POST",
      headers,
      body: JSON.stringify({ ...order(n), idempotencyKey: `load-${Date.now()}-${n}` }),
    });
    status = res.status;
    if (status !== 200) note = (await res.text()).slice(0, 160);
    else await res.json();
  } catch (err) {
    status = -1;
    note = err instanceof Error ? err.message : String(err);
  }
  results.push({ status, ms: performance.now() - started, note });
}

function percentile(values, p) {
  if (!values.length) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  return sorted[Math.min(sorted.length - 1, Math.floor((p / 100) * sorted.length))];
}

function report(label) {
  const ok = results.filter((r) => r.status === 200);
  const failed = results.filter((r) => r.status !== 200);
  const latencies = results.map((r) => r.ms);
  const byStatus = {};
  for (const r of failed) byStatus[r.status] = (byStatus[r.status] ?? 0) + 1;

  console.log(`\n${label}`);
  console.log(`  requests   ${results.length}`);
  console.log(`  succeeded  ${ok.length}`);
  console.log(`  failed     ${failed.length}${failed.length ? ` ${JSON.stringify(byStatus)}` : ""}`);
  console.log(
    `  latency    p50 ${percentile(latencies, 50).toFixed(0)}ms · p95 ${percentile(latencies, 95).toFixed(0)}ms · max ${Math.max(...latencies).toFixed(0)}ms`
  );
  if (failed.length) {
    const samples = new Map();
    for (const f of failed) if (!samples.has(f.status)) samples.set(f.status, f.note);
    for (const [status, note] of samples) console.log(`  first ${status}: ${note}`);
  }
  return failed.length;
}

async function runSustained() {
  const interval = 60_000 / rate;
  stopAt = Date.now() + seconds * 1000;
  console.log(`Sustained: ${rate} orders/min for ${seconds}s against ${base}`);
  const timers = [];
  for (let i = 0; i * interval < seconds * 1000; i += 1) {
    timers.push(new Promise((resolve) => setTimeout(resolve, i * interval)).then(send));
  }
  await Promise.all(timers);
  return report(`Sustained ${rate}/min for ${seconds}s`);
}

async function runBurst() {
  console.log(`Burst: ${burst} orders at once against ${base}`);
  const started = performance.now();
  await Promise.all(Array.from({ length: burst }, () => send()));
  const elapsed = (performance.now() - started) / 1000;
  const failures = report(`Burst ${burst} concurrent (${elapsed.toFixed(1)}s)`);
  return failures;
}

const failures = burst > 0 ? await runBurst() : await runSustained();
console.log(failures === 0 ? "\nPASS: no failed orders.\n" : `\nFAIL: ${failures} requests did not succeed.\n`);
process.exit(failures === 0 ? 0 : 1);
