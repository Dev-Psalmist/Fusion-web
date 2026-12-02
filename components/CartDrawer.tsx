"use client";

import { useEffect, useRef } from "react";
import { ArrowRight, Bag, Minus, Plus } from "./icons";
import type { CartLine } from "./OrderSection";

type Props = {
  cart: CartLine[];
  setQty: (id: string, qty: number) => void;
  clear: () => void;
  open: boolean;
  onClose: () => void;
};

/**
 * Slides in the moment something is added, so the item is visibly in the
 * order instead of silently landing in a form far down the page.
 */
export default function CartDrawer({ cart, setQty, clear, open, onClose }: Props) {
  const panelRef = useRef<HTMLDivElement>(null);
  const count = cart.reduce((s, l) => s + l.qty, 0);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.classList.add("is-drawer-open");
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.classList.remove("is-drawer-open");
    };
  }, [open, onClose]);

  return (
    <div className={`tray${open ? " tray--open" : ""}`} aria-hidden={!open}>
      <button className="tray__scrim" onClick={onClose} aria-label="Close your order" tabIndex={open ? 0 : -1} />

      <div
        className="tray__panel"
        ref={panelRef}
        role="dialog"
        aria-modal={open}
        aria-label="Your order"
        aria-hidden={!open}
      >
        <header className="tray__head">
          <span className="tray__title">
            <Bag size={15} /> Your order <b>{count}</b>
          </span>
          <button className="tray__close" onClick={onClose} aria-label="Close your order">
            <span aria-hidden="true">×</span>
          </button>
        </header>

        <div className="tray__body">
          {cart.length === 0 ? (
            <p className="tray__empty">
              Nothing here yet. Tap <b>Add</b> on a dish or a juice and it shows up here.
            </p>
          ) : (
            cart.map((line) => (
              <div className="tray__line" key={line.id}>
                <span className="tray__name">{line.name}</span>
                <span className="qty">
                  <button type="button" onClick={() => setQty(line.id, line.qty - 1)} aria-label={`Remove one ${line.name}`}>
                    <Minus size={11} />
                  </button>
                  <span>{line.qty}</span>
                  <button type="button" onClick={() => setQty(line.id, line.qty + 1)} aria-label={`Add one ${line.name}`}>
                    <Plus size={11} />
                  </button>
                </span>
              </div>
            ))
          )}
        </div>

        <footer className="tray__foot">
          {cart.length > 0 ? (
            <button type="button" className="tray__clear" onClick={clear}>
              Clear
            </button>
          ) : null}
          <a className="btn btn--olive tray__go" href="#order" onClick={onClose}>
            Send order <ArrowRight size={16} />
          </a>
        </footer>
      </div>
    </div>
  );
}
