"use client";

import { Instagram, Phone, WhatsApp } from "./icons";
import { CONTACT, whatsappLink } from "@/lib/menu";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__grid">
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/fusion-logo-crop.jpg" alt="Fusion Bistro" className="footer__logo" />
            <p>
              Where flavor meets wellness. Chef-made meals, cold-pressed juices and guided plans,
              cooked to order and delivered warm.
            </p>
            <p style={{ marginTop: "1rem", fontSize: "0.8rem" }}>
              Delivery-first. No walk-in address, every order is confirmed by message.
            </p>
          </div>

          <div>
            <div className="footer__h">Explore</div>
            <div className="footer__links">
              <a href="#meals">Prepared meals</a>
              <a href="#juice">Juices & combos</a>
              <a href="#plans">Weight loss & gain plans</a>
              <a href="#services">For restaurants & hotels</a>
              <a href="#order">Place an order</a>
            </div>
          </div>

          <div>
            <div className="footer__h">Reach the kitchen</div>
            <div className="footer__links">
              <a href={whatsappLink("Hi Fusion! I'd like to order.")} target="_blank" rel="noopener noreferrer">
                <WhatsApp size={14} style={{ verticalAlign: "-2px", marginRight: 6 }} />
                {CONTACT.whatsappDisplay}
              </a>
              <a href={`tel:${CONTACT.phone}`}>
                <Phone size={14} style={{ verticalAlign: "-2px", marginRight: 6 }} />
                {CONTACT.phoneDisplay}
              </a>
              <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer">
                <Instagram size={14} style={{ verticalAlign: "-2px", marginRight: 6 }} />
                {CONTACT.instagramHandle}
              </a>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} Fusion Bistro. Eat well, live well.</span>
          <span>Built for a kitchen that cares.</span>
        </div>
      </div>
    </footer>
  );
}
