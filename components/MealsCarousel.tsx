"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Plus } from "./icons";
import { DISHES, PROTEINS, type Dish } from "@/lib/menu";

type Props = {
  onAdd: (item: { id: string; name: string }) => void;
};

const FILTERS = ["All", "Rice", "Pasta", "Snacks", "Yoghurt"] as const;

export default function MealsCarousel({ onAdd }: Props) {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [progress, setProgress] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const [added, setAdded] = useState<string | null>(null);

  const viewportRef = useRef<HTMLDivElement>(null);
  const drag = useRef({ active: false, startX: 0, startScroll: 0, moved: false, pointerId: -1 });

  const list: Dish[] = useMemo(
    () => (filter === "All" ? DISHES : DISHES.filter((d) => d.category === filter)),
    [filter]
  );

  const measure = useCallback(() => {
    const el = viewportRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const p = max > 0 ? el.scrollLeft / max : 1;
    setProgress(max > 0 ? Math.min(1, Math.max(0, p)) : 1);
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(max <= 4 || el.scrollLeft >= max - 4);
  }, []);

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    el.scrollTo({ left: 0, behavior: "smooth" });
    measure();
  }, [filter, measure]);

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    el.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    measure();
    return () => {
      el.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, [measure, list.length]);

  const step = (dir: 1 | -1) => {
    const el = viewportRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>(".dish");
    const w = card ? card.offsetWidth + 20 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * w, behavior: "smooth" });
  };

  /* ---- pointer drag (desktop) ---- *
   * Capture is taken only once a real drag starts. Capturing on pointerdown
   * retargets the follow-up mouse events to the viewport, which swallowed the
   * click on the Add button: tapping Add did nothing. Presses that begin on a
   * button or link are left entirely to the browser.
   */
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === "touch") return; // native touch scrolling handles it
    const el = viewportRef.current;
    if (!el) return;
    if ((e.target as HTMLElement).closest("button, a")) return;
    drag.current = { active: true, startX: e.clientX, startScroll: el.scrollLeft, moved: false, pointerId: e.pointerId };
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const el = viewportRef.current;
    const d = drag.current;
    if (!el || !d.active) return;
    const dx = e.clientX - d.startX;
    if (!d.moved) {
      if (Math.abs(dx) <= 5) return;
      d.moved = true;
      el.setPointerCapture?.(e.pointerId);
    }
    el.scrollLeft = d.startScroll - dx;
  };

  const endDrag = (e: React.PointerEvent) => {
    const el = viewportRef.current;
    const d = drag.current;
    if (el && d.pointerId >= 0 && el.hasPointerCapture?.(d.pointerId)) {
      el.releasePointerCapture(d.pointerId);
    }
    d.active = false;
    d.pointerId = -1;
    // Let the click that follows pointerup run before clearing the drag flag.
    window.setTimeout(() => { drag.current.moved = false; }, 0);
  };

  const handleAdd = (d: Dish) => {
    onAdd({ id: d.id, name: d.name });
    setAdded(d.id);
    window.setTimeout(() => setAdded((v) => (v === d.id ? null : v)), 1400);
  };

  return (
    <section className="section meals" id="meals">
      <div className="wrap">
        <div className="head">
          <div className="head__left">
            <span className="eyebrow">The prepared menu</span>
            <h2 className="h2">
              Plates already <span className="italic olive">plated.</span>
            </h2>
            <p className="lede" style={{ marginTop: "0.9rem" }}>
              Swipe through what is cooking this week. Every plate is made to order, and the
              kitchen quotes you on WhatsApp. Tap add and it lands in your order.
            </p>
          </div>

          <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
            {FILTERS.map((f) => (
              <button
                key={f}
                className="chip"
                onClick={() => setFilter(f)}
                style={
                  filter === f
                    ? { background: "var(--espresso)", color: "var(--cream)", borderColor: "var(--espresso)" }
                    : undefined
                }
                aria-pressed={filter === f}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="carousel">
          <div
            className="carousel__viewport"
            ref={viewportRef}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onPointerLeave={endDrag}
            role="region"
            aria-label="Prepared meals, scroll horizontally"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
              if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
            }}
          >
            <div className="carousel__track">
              {list.map((d) => (
                <article className="dish" key={d.id}>
                  <div className={`dish__media${d.image ? "" : " dish__media--type"}`}>
                    {d.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={d.image} alt={d.name} loading="lazy" draggable={false} />
                    ) : (
                      <span className="dish__type" aria-hidden="true">
                        {d.category}
                      </span>
                    )}
                    <span className="dish__cat">{d.category}</span>
                  </div>
                  <div className="dish__body">
                    <h3 className="dish__name">{d.name}</h3>
                    <p className="dish__tagline">{d.tagline}</p>
                    <p className="dish__note">{d.note}</p>
                    <div className="dish__foot">
                      <div className="dish__badges">
                        {(d.badges ?? []).slice(0, 2).map((b) => (
                          <span className="pill" key={b}>{b}</span>
                        ))}
                      </div>
                      <button
                        className="add-btn"
                        data-added={added === d.id}
                        onClick={() => handleAdd(d)}
                        aria-label={`Add ${d.name} to order`}
                      >
                        {added === d.id ? <Check size={14} /> : <Plus size={14} />}
                        {added === d.id ? "Added" : "Add"}
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="carousel__controls">
            <span className="carousel__hint">
              <ArrowLeft size={14} /> drag, swipe or use the arrows
            </span>
            <div className="progress" aria-hidden="true">
              <div className="progress__bar" style={{ width: `${Math.max(12, progress * 100)}%` }} />
            </div>
            <div className="carousel__nav">
              <button className="round-btn" onClick={() => step(-1)} disabled={atStart} aria-label="Previous meals">
                <ArrowLeft size={17} />
              </button>
              <button className="round-btn" onClick={() => step(1)} disabled={atEnd} aria-label="Next meals">
                <ArrowRight size={17} />
              </button>
            </div>
          </div>
        </div>

        <div className="protein">
          <span className="protein__label">Add a protein</span>
          <div className="protein__list">
            {PROTEINS.map((p) => (
              <button
                key={p.id}
                className="protein__chip"
                onClick={() => onAdd({ id: p.id, name: `${p.name} (protein)` })}
              >
                {p.name}
              </button>
            ))}
          </div>
          <span style={{ fontSize: "0.78rem", color: "var(--muted)", marginLeft: "auto" }}>
            Goes with any rice or pasta plate
          </span>
        </div>
      </div>
    </section>
  );
}
