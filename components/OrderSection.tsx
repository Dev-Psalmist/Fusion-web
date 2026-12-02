"use client";

import { useState } from "react";
import { ArrowRight, Bag, Instagram, Minus, Phone, Plus, WhatsApp } from "./icons";
import { CONTACT, naira, whatsappLink } from "@/lib/menu";

export type CartLine = { id: string; name: string; price: number; qty: number };

type Props = {
  cart: CartLine[];
  setQty: (id: string, qty: number) => void;
  clear: () => void;
};

const AREAS = [
  "Lekki / Ajah",
  "Ikoyi / Victoria Island",
  "Yaba / Surulere",
  "Ikeja / Maryland",
  "Gbagada / Anthony",
  "Outside Lagos",
];

export default function OrderSection({ cart, setQty, clear }: Props) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [area, setArea] = useState(AREAS[0]);
  const [address, setAddress] = useState("");
  const [when, setWhen] = useState("");
  const [notes, setNotes] = useState("");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<{ ok: boolean; text: string; url?: string } | null>(null);

  const total = cart.reduce((s, l) => s + l.price * l.qty, 0);
  const count = cart.reduce((s, l) => s + l.qty, 0);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setResult(null);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          area,
          address,
          when,
          notes,
          items: cart.map(({ name, price, qty }) => ({ name, price, qty })),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setResult({ ok: false, text: data?.error ?? "Something went wrong. Please try again." });
      } else {
        setResult({
          ok: true,
          text: `Order ${data.code} is ready to send. Confirm it on WhatsApp and the kitchen takes it from there.`,
          url: data.whatsappUrl,
        });
        if (data.whatsappUrl) window.open(data.whatsappUrl, "_blank", "noopener,noreferrer");
        clear();
      }
    } catch {
      setResult({ ok: false, text: "We couldn't reach the kitchen. Please use WhatsApp below." });
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="section order" id="order">
      <div className="wrap">
        <div className="order__grid">
          <div className="order__aside">
            <span className="eyebrow">Place an order</span>
            <h2 className="h2" style={{ margin: "0.7rem 0 0.9rem" }}>
              No dining room. <span className="italic olive">Just your table.</span>
            </h2>
            <p className="lede">
              Fusion is delivery-first. Tell us what you want and where you are, we confirm on
              WhatsApp, cook it fresh, and bring it to you warm.
            </p>

            <div className="channel-list">
              <a
                className="channel"
                href={whatsappLink("Hi Fusion! I'd like to place an order.")}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="channel__icon">
                  <WhatsApp size={19} />
                </span>
                <span className="channel__text">
                  <strong>WhatsApp the kitchen</strong>
                  <span>{CONTACT.whatsappDisplay} · fastest</span>
                </span>
                <span className="channel__go">
                  <ArrowRight size={16} />
                </span>
              </a>

              <a className="channel" href={`tel:${CONTACT.phone}`}>
                <span className="channel__icon">
                  <Phone size={18} />
                </span>
                <span className="channel__text">
                  <strong>Call or text</strong>
                  <span>{CONTACT.phoneDisplay}</span>
                </span>
                <span className="channel__go">
                  <ArrowRight size={16} />
                </span>
              </a>

              <a
                className="channel"
                href={CONTACT.instagram}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="channel__icon">
                  <Instagram size={18} />
                </span>
                <span className="channel__text">
                  <strong>Slide into the DMs</strong>
                  <span>{CONTACT.instagramHandle}</span>
                </span>
                <span className="channel__go">
                  <ArrowRight size={16} />
                </span>
              </a>
            </div>

            <p style={{ fontSize: "0.78rem", color: "var(--muted)", marginTop: "1.2rem", lineHeight: 1.6 }}>
              There is no walk-in address. Every order is confirmed by message first, then
              delivered or collected by arrangement.
            </p>
          </div>

          <form className="form-card" onSubmit={submit}>
            <div className="cart">
              <div className="cart__head">
                <span>
                  <Bag size={13} style={{ verticalAlign: "-2px", marginRight: 6 }} />
                  Your order ({count})
                </span>
                {cart.length > 0 ? (
                  <button type="button" onClick={clear} style={{ fontSize: "0.72rem", color: "var(--brown-soft)" }}>
                    clear
                  </button>
                ) : null}
              </div>

              {cart.length === 0 ? (
                <p className="cart__empty">
                  Nothing here yet. Add dishes above, or a juice combo, and they will show up here.
                </p>
              ) : (
                <>
                  {cart.map((l) => (
                    <div className="cart__line" key={l.id}>
                      <span className="grow">
                        <b>{l.name}</b>
                      </span>
                      <span className="qty">
                        <button type="button" onClick={() => setQty(l.id, l.qty - 1)} aria-label={`Remove one ${l.name}`}>
                          <Minus size={11} />
                        </button>
                        <span>{l.qty}</span>
                        <button type="button" onClick={() => setQty(l.id, l.qty + 1)} aria-label={`Add one ${l.name}`}>
                          <Plus size={11} />
                        </button>
                      </span>
                      <span style={{ minWidth: 78, textAlign: "right", fontWeight: 700 }}>
                        {naira(l.price * l.qty)}
                      </span>
                    </div>
                  ))}
                  <div className="cart__total">
                    <span>Total</span>
                    <span>{naira(total)}</span>
                  </div>
                </>
              )}
            </div>

            <div className="field-row">
              <div className="field">
                <label htmlFor="o-name">Your name</label>
                <input
                  id="o-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Amaka O."
                  required
                  autoComplete="name"
                />
              </div>
              <div className="field">
                <label htmlFor="o-phone">Phone / WhatsApp</label>
                <input
                  id="o-phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="0806 000 0000"
                  required
                  inputMode="tel"
                  autoComplete="tel"
                />
              </div>
            </div>

            <div className="field-row">
              <div className="field">
                <label htmlFor="o-area">Delivery area</label>
                <select id="o-area" value={area} onChange={(e) => setArea(e.target.value)}>
                  {AREAS.map((a) => (
                    <option key={a} value={a}>
                      {a}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="o-when">When?</label>
                <input
                  id="o-when"
                  value={when}
                  onChange={(e) => setWhen(e.target.value)}
                  placeholder="Today, around 7pm"
                />
              </div>
            </div>

            <div className="field">
              <label htmlFor="o-address">Delivery address</label>
              <input
                id="o-address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Street, building, landmark"
                required
                autoComplete="street-address"
              />
            </div>

            <div className="field">
              <label htmlFor="o-notes">Anything the chef should know?</label>
              <textarea
                id="o-notes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Allergies, spice level, extra protein, gate code…"
              />
            </div>

            <button className="btn btn--olive btn--block" type="submit" disabled={busy || cart.length === 0}>
              {busy ? "Sending to the kitchen…" : "Send order on WhatsApp"}
              {!busy ? <ArrowRight size={17} /> : null}
            </button>

            {result ? (
              <div className={`form-msg ${result.ok ? "form-msg--ok" : "form-msg--err"}`}>
                {result.text}
                {result.url ? (
                  <>
                    {" "}
                    <a href={result.url} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "underline", fontWeight: 700 }}>
                      Open WhatsApp again
                    </a>
                  </>
                ) : null}
              </div>
            ) : null}

            <p className="form-note">
              Nothing is charged on this page. Your order opens in WhatsApp so you can confirm
              items, delivery fee and payment with the kitchen directly.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
