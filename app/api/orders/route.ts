import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 10;

const WHATSAPP_NUMBER = process.env.WHATSAPP_NUMBER ?? "2348065913819";

/** Reject oversized payloads before they are parsed. A real order is ~1KB. */
const MAX_BODY_BYTES = 16 * 1024;
/** Lines in one order. Bounds the work done per request. */
const MAX_ITEMS = 60;
/**
 * Per-IP burst guard. Deliberately generous: many Lagos customers reach the
 * site through the same carrier NAT, so a tight limit would block real buyers
 * long before it blocked an attacker. 120/min is ~2 orders a second from one
 * address; a person ordering dinner never gets near it.
 */
const RATE_WINDOW_MS = 60_000;
const RATE_MAX = Number(process.env.ORDER_RATE_LIMIT_PER_MIN ?? 120);
/** Never let a slow KV hold a function slot open. */
const KV_TIMEOUT_MS = 1500;
/** How long a duplicate-submit key is remembered. */
const IDEMPOTENCY_TTL_SECONDS = 86_400;

type IncomingItem = { name?: unknown; qty?: unknown };

type Order = {
  code: string;
  name: string;
  phone: string;
  area: string;
  address: string;
  when: string;
  notes: string;
  items: { name: string; qty: number }[];
  createdAt: string;
};

type OrderResponse = { ok: true; code: string; whatsappUrl: string; stored: boolean };

const kvUrl = process.env.KV_REST_API_URL;
const kvToken = process.env.KV_REST_API_TOKEN;
const kvReady = Boolean(kvUrl && kvToken);

/**
 * 8 characters from a 32-letter alphabet: ~1.1e12 codes.
 * The previous 4-character code collided after a few thousand orders,
 * which silently overwrote stored orders at this volume.
 */
function makeCode() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = new Uint8Array(8);
  crypto.getRandomValues(bytes);
  let out = "";
  for (let i = 0; i < 8; i += 1) out += alphabet[bytes[i] % alphabet.length];
  return `FSN-${out}`;
}

function clean(value: unknown, max = 400) {
  return String(value ?? "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

/* ------------------------------------------------------------------ *
 * Rate limiting
 * In-memory per instance: cheap, no network hop, and it still stops a
 * single client hammering the endpoint. Falls back gracefully because
 * a miss here only means a flood spreads across instances.
 * ------------------------------------------------------------------ */

type Bucket = { count: number; resetAt: number };
const buckets = new Map<string, Bucket>();
const MAX_BUCKETS = 5_000;

function clientIp(req: Request) {
  const h = req.headers;
  // Vercel sets these at the edge and a client cannot forge them. A plain
  // x-forwarded-for can be spoofed, so it is only a last resort and we take
  // the hop closest to us, not the one the caller wrote.
  const vercel = h.get("x-vercel-forwarded-for");
  if (vercel) return vercel.split(",")[0]!.trim();
  const real = h.get("x-real-ip");
  if (real) return real.trim();
  const forwarded = h.get("x-forwarded-for");
  if (forwarded) {
    const hops = forwarded.split(",").map((h) => h.trim()).filter(Boolean);
    if (hops.length) return hops[hops.length - 1]!;
  }
  return "unknown";
}

function takeToken(ip: string): { allowed: boolean; retryAfter: number } {
  const now = Date.now();
  if (buckets.size > MAX_BUCKETS) {
    for (const [key, bucket] of buckets) if (bucket.resetAt <= now) buckets.delete(key);
    if (buckets.size > MAX_BUCKETS) buckets.clear();
  }
  const bucket = buckets.get(ip);
  if (!bucket || bucket.resetAt <= now) {
    buckets.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return { allowed: true, retryAfter: 0 };
  }
  if (bucket.count >= RATE_MAX) {
    return { allowed: false, retryAfter: Math.max(1, Math.ceil((bucket.resetAt - now) / 1000)) };
  }
  bucket.count += 1;
  return { allowed: true, retryAfter: 0 };
}

/* ------------------------------------------------------------------ *
 * Durable storage (optional, enabled when Vercel KV / Upstash is set)
 * ------------------------------------------------------------------ */

function kvFetch(path: string, init?: RequestInit) {
  return fetch(`${kvUrl}${path}`, {
    ...init,
    headers: { Authorization: `Bearer ${kvToken}`, "Content-Type": "application/json", ...(init?.headers ?? {}) },
    signal: AbortSignal.timeout(KV_TIMEOUT_MS),
    cache: "no-store",
  });
}

async function readDuplicate(key: string): Promise<OrderResponse | null> {
  if (!kvReady) return memoryDuplicates.get(key) ?? null;
  try {
    const res = await kvFetch(`/get/idem:${encodeURIComponent(key)}`);
    if (!res.ok) return null;
    const data = (await res.json()) as { result?: string | null };
    return data.result ? (JSON.parse(data.result) as OrderResponse) : null;
  } catch {
    return null;
  }
}

async function claimDuplicate(key: string, payload: OrderResponse): Promise<boolean> {
  if (!kvReady) {
    if (memoryDuplicates.has(key)) return false;
    if (memoryDuplicates.size > 2_000) memoryDuplicates.clear();
    memoryDuplicates.set(key, payload);
    return true;
  }
  try {
    // NX = only set if absent. false back means this key was already used.
    const res = await kvFetch(
      `/set/idem:${encodeURIComponent(key)}/${encodeURIComponent(JSON.stringify(payload))}?NX=true&EX=${IDEMPOTENCY_TTL_SECONDS}`,
      { method: "POST" }
    );
    if (!res.ok) return true;
    const data = (await res.json()) as { result?: string | null };
    return data.result === "OK";
  } catch {
    // Storage is down: never fail a real order because of it.
    return true;
  }
}

const memoryDuplicates = new Map<string, OrderResponse>();

async function persist(order: Order): Promise<boolean> {
  if (!kvReady) return false;
  try {
    const res = await kvFetch(`/set/order:${order.code}`, {
      method: "POST",
      body: JSON.stringify(order),
    });
    if (!res.ok) return false;
    // Index by day so the kitchen can list a service without scanning every key.
    await kvFetch(`/sadd/orders:${order.createdAt.slice(0, 10)}/${order.code}`, { method: "POST" }).catch(() => null);
    return true;
  } catch {
    return false;
  }
}

/* ------------------------------------------------------------------ *
 * Handler
 * ------------------------------------------------------------------ */

export async function POST(req: Request) {
  const ip = clientIp(req);
  const limit = takeToken(ip);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "That is a lot of orders at once. Give it a minute and try again." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter), "Cache-Control": "no-store" } }
    );
  }

  const declaredLength = Number(req.headers.get("content-length") ?? 0);
  if (declaredLength > MAX_BODY_BYTES) {
    return NextResponse.json({ error: "That order is too large to send." }, { status: 413 });
  }

  let raw: string;
  try {
    raw = await req.text();
  } catch {
    return NextResponse.json({ error: "Could not read that order. Please try again." }, { status: 400 });
  }
  if (raw.length > MAX_BODY_BYTES) {
    return NextResponse.json({ error: "That order is too large to send." }, { status: 413 });
  }

  let body: Record<string, unknown>;
  try {
    body = JSON.parse(raw) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Could not read that order. Please try again." }, { status: 400 });
  }

  // Replayed submits (double tap, flaky network retry) return the first result.
  const idemKey = clean(body.idempotencyKey, 80);
  if (idemKey) {
    const existing = await readDuplicate(idemKey);
    if (existing) {
      return NextResponse.json(existing, { headers: { "Cache-Control": "no-store", "X-Idempotent-Replay": "1" } });
    }
  }

  const name = clean(body.name, 80);
  const phone = clean(body.phone, 30);
  const area = clean(body.area, 80);
  const address = clean(body.address, 220);
  const when = clean(body.when, 80);
  const notes = clean(body.notes, 500);

  const rawItems = Array.isArray(body.items) ? (body.items as IncomingItem[]).slice(0, MAX_ITEMS) : [];
  const items = rawItems
    .map((i) => ({
      name: clean(i.name, 80),
      qty: Math.min(99, Math.max(1, Math.round(Number(i.qty) || 0))),
    }))
    .filter((i) => i.name.length > 0 && i.qty > 0);

  if (name.length < 2) {
    return NextResponse.json({ error: "Please add your name." }, { status: 400 });
  }
  if (!/^[+()\-\s\d]{7,20}$/.test(phone)) {
    return NextResponse.json({ error: "Please add a valid phone number." }, { status: 400 });
  }
  if (address.length < 5) {
    return NextResponse.json({ error: "Please add a delivery address." }, { status: 400 });
  }
  if (items.length === 0) {
    return NextResponse.json({ error: "Your order is empty. Add a dish first." }, { status: 400 });
  }

  const code = makeCode();

  const lines = [
    `*New Fusion order · ${code}*`,
    "",
    ...items.map((i) => `• ${i.qty} × ${i.name}`),
    "",
    "Prices to be confirmed by the kitchen.",
    "",
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Area: ${area}`,
    `Address: ${address}`,
    when ? `When: ${when}` : "",
    notes ? `Notes: ${notes}` : "",
    "",
    "Sent from fusionbistro site",
  ].filter(Boolean);

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;

  const order: Order = {
    code,
    name,
    phone,
    area,
    address,
    when,
    notes,
    items,
    createdAt: new Date().toISOString(),
  };

  // Storage is best-effort and time-boxed: the customer's order must never
  // fail or stall because a database is slow.
  const stored = await persist(order);

  const payload: OrderResponse = { ok: true, code, whatsappUrl, stored };
  if (idemKey) await claimDuplicate(idemKey, payload);

  return NextResponse.json(payload, { headers: { "Cache-Control": "no-store" } });
}

export async function GET() {
  return NextResponse.json(
    { error: "Use POST to place an order." },
    { status: 405, headers: { Allow: "POST", "Cache-Control": "no-store" } }
  );
}
