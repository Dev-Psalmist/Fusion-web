import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const WHATSAPP_NUMBER = process.env.WHATSAPP_NUMBER ?? "2348065913819";

type IncomingItem = { name?: unknown; price?: unknown; qty?: unknown };

function naira(n: number) {
  return "\u20A6" + n.toLocaleString("en-NG");
}

function makeCode() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let out = "";
  for (let i = 0; i < 4; i += 1) {
    out += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return `FSN-${out}`;
}

function clean(value: unknown, max = 400) {
  return String(value ?? "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Could not read that order. Please try again." }, { status: 400 });
  }

  const name = clean(body.name, 80);
  const phone = clean(body.phone, 30);
  const area = clean(body.area, 80);
  const address = clean(body.address, 220);
  const when = clean(body.when, 80);
  const notes = clean(body.notes, 500);

  const rawItems = Array.isArray(body.items) ? (body.items as IncomingItem[]) : [];
  const items = rawItems
    .map((i) => ({
      name: clean(i.name, 80),
      price: Math.max(0, Math.round(Number(i.price) || 0)),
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

  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const code = makeCode();

  const lines = [
    `*New Fusion order · ${code}*`,
    "",
    ...items.map((i) => `• ${i.qty} × ${i.name} — ${naira(i.price * i.qty)}`),
    "",
    `*Total: ${naira(total)}*`,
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

  // Optional durable storage: works automatically if Vercel KV / Upstash is connected.
  let stored = false;
  const kvUrl = process.env.KV_REST_API_URL;
  const kvToken = process.env.KV_REST_API_TOKEN;
  if (kvUrl && kvToken) {
    try {
      const res = await fetch(`${kvUrl}/set/order:${code}`, {
        method: "POST",
        headers: { Authorization: `Bearer ${kvToken}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          code,
          name,
          phone,
          area,
          address,
          when,
          notes,
          items,
          total,
          createdAt: new Date().toISOString(),
        }),
      });
      stored = res.ok;
    } catch {
      stored = false;
    }
  }

  return NextResponse.json({ ok: true, code, total, whatsappUrl, stored });
}
