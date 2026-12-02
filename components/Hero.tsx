"use client";

import { useEffect, useRef } from "react";
import { ArrowRight, Leaf, Sparkle, WhatsApp } from "./icons";
import { CONTACT, whatsappLink } from "@/lib/menu";

export default function Hero() {
  const artRef = useRef<HTMLDivElement>(null);

  // gentle parallax on the hero art
  useEffect(() => {
    const el = artRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const onMove = (e: MouseEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const x = (e.clientX / window.innerWidth - 0.5) * 14;
        const y = (e.clientY / window.innerHeight - 0.5) * 14;
        el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      });
    };
    window.addEventListener("mousemove", onMove);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="hero" id="top">
      <div className="hero__bg" />
      <div className="wrap">
        <div className="hero__grid">
          <div>
            <span className="eyebrow">Chef-made · Delivered warm</span>

            <h1 className="display hero__title">
              Food that feels
              <br />
              like <em>coming home.</em>
            </h1>

            <p className="lede">
              Fusion Bistro cooks honest, generous meals and cold-presses the juice to go with
              them. Order a plate, build a juice combo, or let the chef plan your week. No
              dining room needed, we bring the warmth to you.
            </p>

            <div className="hero__cta">
              <a href="#order" className="btn">
                Place an order <ArrowRight size={17} />
              </a>
              <a
                href={whatsappLink(
                  "Hi Fusion! I found you online and I'd like to order. Can you help me?"
                )}
                className="btn btn--ghost"
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsApp size={17} /> Chat on WhatsApp
              </a>
            </div>

            <div className="hero__meta">
              <div className="hero__stat">
                <strong>25+</strong>
                <span>Dishes & juices</span>
              </div>
              <div className="hero__stat">
                <strong>2</strong>
                <span>Guided plans</span>
              </div>
              <div className="hero__stat">
                <strong>100%</strong>
                <span>Cooked to order</span>
              </div>
            </div>
          </div>

          <div className="hero__art" ref={artRef}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/hero-handoff-1d5f489d.jpg" alt="A Fusion Bistro meal, packed and handed straight to you" />
            {/* Sits inside the photo frame so it never collides with the copy or the strip below. */}
            <div className="hero__badge hero__badge--inset">
              <i />
              Fresh from the kitchen
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Marquee({ items }: { items: string[] }) {
  const loop = [...items, ...items];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {loop.map((t, i) => (
          <span className="marquee__item" key={`${t}-${i}`}>
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

export function PromiseStrip() {
  return (
    <section className="section section--tight">
      <div className="wrap">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "1rem",
          }}
        >
          {[
            { icon: <Leaf size={18} />, t: "Fresh ingredients", d: "Bought the same morning, prepped by hand." },
            { icon: <Sparkle size={18} />, t: "Made with love", d: "Every plate leaves the kitchen checked twice." },
            { icon: <Leaf size={18} />, t: "Healthy choices", d: "Portions built with a nutritionist, not guesswork." },
            { icon: <Sparkle size={18} />, t: "Great taste", d: "Bold, familiar, unmistakably Nigerian." },
          ].map((f) => (
            <div
              key={f.t}
              style={{
                padding: "1.4rem 1.3rem",
                borderRadius: "var(--r)",
                background: "var(--cream-2)",
                border: "1px solid var(--line-soft)",
              }}
            >
              <span
                style={{
                  display: "grid",
                  placeItems: "center",
                  width: 38,
                  height: 38,
                  borderRadius: "50%",
                  background: "rgba(110,128,56,0.13)",
                  color: "var(--olive-deep)",
                  marginBottom: "0.8rem",
                }}
              >
                {f.icon}
              </span>
              <strong style={{ display: "block", fontFamily: "var(--display)", fontSize: "1.1rem" }}>
                {f.t}
              </strong>
              <span style={{ fontSize: "0.83rem", color: "var(--muted)" }}>{f.d}</span>
            </div>
          ))}
        </div>

        <p style={{ fontSize: "0.78rem", color: "var(--muted)", marginTop: "1.4rem" }}>
          Delivery across Jos and Plateau, orders confirmed on WhatsApp · {CONTACT.whatsappDisplay}
        </p>
      </div>
    </section>
  );
}
