"use client";

import { Check, Plus, Sparkle } from "./icons";
import { COMBOS, JUICE_INTRO, JUICES } from "@/lib/menu";
import { useState } from "react";

type Props = {
  onAdd: (item: { id: string; name: string }) => void;
};

export default function JuiceSection({ onAdd }: Props) {
  const [added, setAdded] = useState<string | null>(null);

  const add = (id: string, name: string) => {
    onAdd({ id, name });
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

        <div className="juice__row">
          {JUICES.map((j) => (
            <article className="jtile" key={j.id}>
              <figure className="jtile__media">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={j.image} alt={`${j.name}, cold-pressed`} loading="lazy" />
                <span className="jtile__swatch" style={{ background: j.accent }} aria-hidden="true" />
              </figure>
              <div className="jtile__foot">
                <h3 className="jtile__name">{j.name}</h3>
                <button
                  className="add-btn"
                  data-added={added === j.id}
                  onClick={() => add(j.id, j.name)}
                  aria-label={`Add ${j.name} to order`}
                >
                  {added === j.id ? <Check size={13} /> : <Plus size={13} />}
                  {added === j.id ? "Added" : "Add"}
                </button>
              </div>
            </article>
          ))}
        </div>

        <p className="juice__intro">{JUICE_INTRO}</p>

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
                    onClick={() => add(c.id, c.name)}
                  >
                    {added === c.id ? <Check size={13} /> : <Plus size={13} />}
                    {added === c.id ? "Added" : "Add combo"}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
