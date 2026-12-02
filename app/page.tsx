"use client";

import { useCallback, useEffect, useState } from "react";
import Splash from "@/components/Splash";
import SiteNav from "@/components/SiteNav";
import Hero, { Marquee, PromiseStrip } from "@/components/Hero";
import MealsCarousel from "@/components/MealsCarousel";
import JuiceSection from "@/components/JuiceSection";
import MealPlans from "@/components/MealPlans";
import Services from "@/components/Services";
import OrderSection, { type CartLine } from "@/components/OrderSection";
import LiveChat from "@/components/LiveChat";
import Footer from "@/components/Footer";
import { Bag } from "@/components/icons";
import { PROMISES } from "@/lib/menu";

export default function Page() {
  const [cart, setCart] = useState<CartLine[]>([]);

  const addToCart = useCallback(
    (item: { id: string; name: string; price: number }) => {
      setCart((prev) => {
        const found = prev.find((l) => l.id === item.id);
        if (found) {
          return prev.map((l) => (l.id === item.id ? { ...l, qty: l.qty + 1 } : l));
        }
        return [...prev, { ...item, qty: 1 }];
      });
    },
    []
  );

  const setQty = useCallback((id: string, qty: number) => {
    setCart((prev) =>
      qty <= 0
        ? prev.filter((l) => l.id !== id)
        : prev.map((l) => (l.id === id ? { ...l, qty: Math.min(99, qty) } : l))
    );
  }, []);

  const clear = useCallback(() => setCart([]), []);

  const count = cart.reduce((s, l) => s + l.qty, 0);

  /* scroll reveals */
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("section:not(.hero)"));
    if (!("IntersectionObserver" in window)) return;

    sections.forEach((s) => s.classList.add("reveal"));

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-in", "true");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.04 }
    );

    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <Splash />
      <SiteNav cartCount={count} />

      <main>
        <Hero />
        <Marquee items={PROMISES} />
        <PromiseStrip />
        <MealsCarousel onAdd={addToCart} />
        <JuiceSection onAdd={addToCart} />
        <MealPlans />
        <Services />
        <OrderSection cart={cart} setQty={setQty} clear={clear} />
      </main>

      <Footer />

      {count > 0 ? (
        <a className="cart-fab" href="#order" aria-label={`View your order, ${count} items`}>
          <Bag size={20} />
          <span className="cart-fab__count">{count}</span>
        </a>
      ) : null}

      <LiveChat />
    </>
  );
}
