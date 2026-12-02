"use client";

import { useEffect, useState } from "react";

export default function Splash() {
  const [pct, setPct] = useState(0);
  const [skip, setSkip] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);

  // ?nosplash=1 skips the intro (handy for previews and embeds)
  useEffect(() => {
    if (typeof window !== "undefined" && new URLSearchParams(window.location.search).has("nosplash")) {
      setSkip(true);
    }
  }, []);

  useEffect(() => {
    if (skip) return;
    document.body.classList.add("is-locked");

    let raf = 0;
    const start = performance.now();
    const DURATION = 1700;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / DURATION);
      // ease-out for a natural deceleration
      const eased = 1 - Math.pow(1 - t, 2.2);
      setPct(Math.round(eased * 100));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setLeaving(true);
        window.setTimeout(() => {
          setGone(true);
          document.body.classList.remove("is-locked");
        }, 760);
      }
    };

    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      document.body.classList.remove("is-locked");
    };
  }, [skip]);

  if (skip || gone) return null;

  return (
    <div className={`splash${leaving ? " splash--out" : ""}`} aria-hidden={leaving}>
      <div className="splash__glow" />
      <div className="splash__card">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/brand/fusion-logo-crop.jpg"
          alt="Fusion Bistro"
          className="splash__logo"
          width={910}
          height={410}
        />
        <p className="splash__tag">Where Flavor Meets Wellness</p>
        <div className="splash__bar">
          <span className="splash__fill" style={{ width: `${pct}%` }} />
        </div>
        <span className="splash__pct">{pct < 100 ? `Plating up · ${pct}%` : "Ready to serve"}</span>
      </div>
    </div>
  );
}
