"use client";

import { useEffect, useState } from "react";

const LINKS = [
  { href: "#meals", label: "Meals" },
  { href: "#juice", label: "Juices" },
  { href: "#plans", label: "Meal plans" },
  { href: "#services", label: "For businesses" },
  { href: "#order", label: "Order" },
];

export default function SiteNav({ cartCount }: { cartCount: number }) {
  const [stuck, setStuck] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav${stuck ? " nav--stuck" : ""}`}>
      <div className="wrap">
        <div className="nav__inner">
          <a href="#top" className="nav__brand" aria-label="Fusion Bistro home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/fusion-nav-45c87b2f.png" alt="Fusion Bistro" className="nav__logo" />
            <span className="nav__tagline">Where Flavour Meets Wellness</span>
          </a>

          <nav className="nav__links" aria-label="Primary">
            {LINKS.map((l) => (
              <a key={l.href} href={l.href} className="nav__link">
                {l.label}
              </a>
            ))}
          </nav>

          <div className="nav__actions">
            <a href="#order" className="btn btn--sm btn--olive">
              Order now{cartCount > 0 ? ` · ${cartCount}` : ""}
            </a>
            <button
              className="nav__burger"
              data-open={open}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>

        <div className="nav__drawer" data-open={open}>
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}
