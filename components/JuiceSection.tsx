"use client";

import { Check, Plus, Sparkle } from "./icons";
import { COMBOS, JUICES, naira } from "@/lib/menu";
import { useState } from "react";

type Props = {
  onAdd: (item: { id: string; name: string; price: number }) => void;
};

export default function JuiceSection({ onAdd }: Props) {
  const [added, setAdded] = useState<string | null>(null);

  const add = (id: string, name: string, price: number) => {
    onAdd({ id, name, price });
    setAdded(id);
    window.setTimeout(() => setAdded((v) => (v === id ? null : v)), 1400);
  };

  return (
    <section className="section juice" id="juice">
      <div className="wrap">
        <div className="head">
          <div className="head__left">
            <span className="eyebrow">Cold-pressed daily</span>
            <h2 className="h2">
              Juices, and the <span className="italic olive">combos</span> built around them.
            </h2>
            <p className="lede" style={{ marginTop: "0.9rem" }}>
              Pressed the morning you order, bottled cold, never from concentrate. Take one, or
              take a set built for a purpose: a cleanse, a reset, a small party.
            </p>
          </div>
        </div>

        <div className="juice__grid">
          {JUICES.map((j) => (
            <article className="jcard" key={j.id}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={j.image} alt={j.name} loading="lazy" draggable={false} />
              <div className="jcard__veil" />
              <div className="jcard__body">
                <h3 className="jcard__name">{j.name}</h3>
                <p className="jcard__ing">{j.ingredients}</p>
                <div className="jcard__row">
                  <span className="jcard__price">{naira(j.price)}</span>
                  <button
                    className="add-btn"
                    data-added={added === j.id}
                    onClick={() => add(j.id, j.name, j.price)}
                    aria-label={`Add ${j.name} to order`}
                  >
                    {added === j.id ? <Check size={13} /> : <Plus size={13} />}
                    {added === j.id ? "Added" : "Add"}
                  </button>
                </div>
              </div>
              <span
                className="jcard__dot"
                style={{ position: "absolute", top: "0.9rem", right: "0.9rem", background: j.accent }}
                aria-hidden="true"
              />
            </article>
          ))}
        </div>

        <div className="combos">
          <div className="head" style={{ marginBottom: "1.4rem" }}>
            <div className="head__left">
              <span className="eyebrow">
                <Sparkle size={12} /> Juice combos
              </span>
              <h3 className="h3" style={{ marginTop: "0.6rem" }}>
                Bundled, because good habits come in sets.
              </h3>
            </div>
            <span style={{ fontSize: "0.78rem", color: "var(--muted)" }}>
              Free delivery on any combo within Lagos mainland
            </span>
          </div>

          <div className="combos__grid">
            {COMBOS.map((c, i) => (
              <article className="combo" key={c.id}>
                <span className="combo__num">{String(i + 1).padStart(2, "0")}</span>
                <div style={{ flex: 1 }}>
                  <h4 className="combo__name">{c.name}</h4>
                  <span className="combo__serves">{c.serves}</span>
                  <p className="combo__inc">{c.includes.join(" · ")}</p>
                  <p className="combo__best">Best for: {c.best}</p>
                  <button
                    className="add-btn"
                    style={{ marginTop: "0.9rem" }}
                    data-added={added === c.id}
                    onClick={() => add(c.id, c.name, c.price)}
                  >
                    {added === c.id ? <Check size={13} /> : <Plus size={13} />}
                    {added === c.id ? "Added" : "Add combo"}
                  </button>
                </div>
                <div className="combo__price">
                  <strong>{naira(c.price)}</strong>
                  {c.was ? <s>{naira(c.was)}</s> : null}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
