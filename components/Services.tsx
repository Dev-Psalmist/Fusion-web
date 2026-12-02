"use client";

import { ArrowRight, Check, WhatsApp } from "./icons";
import { whatsappLink } from "@/lib/menu";

const BUILDS = [
  {
    title: "Menu development",
    body: "A full food and drink menu built around your kitchen, your cost per plate and your guests. Recipes, plating notes and pricing included.",
  },
  {
    title: "Kitchen set-up & training",
    body: "We help your team cook it the same way every time, from prep lists to portion control.",
  },
  {
    title: "Private chef service",
    body: "The chef comes to you: an intimate dinner, a birthday, a quiet Sunday. Shopped, cooked, plated, cleared.",
  },
];

export default function Services() {
  return (
    <section className="section services" id="services">
      <div className="wrap">
        <div className="head">
          <div className="head__left">
            <span className="eyebrow">Work with the chef</span>
            <h2 className="h2">
              We build menus for <span className="italic olive">other kitchens</span> too.
            </h2>
            <p className="lede" style={{ marginTop: "0.9rem" }}>
              Fusion is not only a kitchen, it is a chef for hire. Restaurants, hotels, shortlets
              and private hosts across Jos and Plateau bring us in to build something guests remember.
            </p>
          </div>
        </div>

        <div className="svc-grid">
          <article className="svc">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/service-menu-66d73ce0.jpg" alt="A Fusion pizza, built for a client menu" loading="lazy" />
            <span className="svc__kicker">For restaurants · hotels · shortlets</span>
            <h3>Your menu, built by a chef who cooks it.</h3>
            <p>
              A shortlet with no food story is just a room. We design menus that fit your kitchen,
              your staff and your price point, then train the team to execute it.
            </p>
            <div className="svc__tags">
              <span className="svc__tag">Menu design</span>
              <span className="svc__tag">Costing & portions</span>
              <span className="svc__tag">Staff training</span>
              <span className="svc__tag">Shortlet welcome menus</span>
            </div>
            <a
              className="btn btn--light svc__cta"
              href={whatsappLink(
                "Hi Fusion! I run a restaurant/hotel/shortlet and I'd like to talk about building a menu with you. Here's a bit about my place:"
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              Book a menu consultation <ArrowRight size={16} />
            </a>
          </article>

          <article className="svc">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/service-private-ca99bbfd.jpg" alt="A fresh plate from the Fusion private chef service" loading="lazy" />
            <span className="svc__kicker">Private chef · at your table</span>
            <h3>Professional private service.</h3>
            <p>
              Small dinners, milestone birthdays, quiet anniversaries. We arrive, cook, plate and
              leave your kitchen cleaner than we found it.
            </p>
            <div className="svc__tags">
              <span className="svc__tag">2–20 guests</span>
              <span className="svc__tag">Custom menu</span>
              <span className="svc__tag">Full service</span>
            </div>
            <a
              className="btn btn--light svc__cta"
              href={whatsappLink(
                "Hi Fusion! I'd like to book a private chef for an occasion. Details:"
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsApp size={16} /> Enquire privately
            </a>
          </article>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
            gap: "1rem",
            marginTop: "1.2rem",
          }}
        >
          {BUILDS.map((b) => (
            <div
              key={b.title}
              style={{
                padding: "1.5rem 1.4rem",
                borderRadius: "var(--r)",
                border: "1px solid var(--line-soft)",
                background: "var(--cream-2)",
              }}
            >
              <span
                style={{
                  display: "grid",
                  placeItems: "center",
                  width: 32,
                  height: 32,
                  borderRadius: "50%",
                  background: "rgba(110,128,56,0.14)",
                  color: "var(--olive-deep)",
                  marginBottom: "0.8rem",
                }}
              >
                <Check size={16} />
              </span>
              <strong style={{ display: "block", fontFamily: "var(--display)", fontSize: "1.08rem", marginBottom: "0.4rem" }}>
                {b.title}
              </strong>
              <span style={{ fontSize: "0.84rem", color: "var(--muted)", lineHeight: 1.55 }}>{b.body}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
