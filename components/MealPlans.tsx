"use client";

import { useState } from "react";
import { ArrowRight, Check } from "./icons";
import { PLANS, naira, whatsappLink } from "@/lib/menu";

export default function MealPlans() {
  const [mode, setMode] = useState<"loss" | "gain">("loss");
  const plans = PLANS[mode];

  return (
    <section className="section plans" id="plans">
      <div className="wrap">
        <div className="head">
          <div className="head__left">
            <span className="eyebrow">Guided meal plans</span>
            <h2 className="h2">
              Two plans. <span className="italic" style={{ color: "var(--olive-light)" }}>One kitchen.</span>
            </h2>
            <p className="lede" style={{ marginTop: "0.9rem" }}>
              You tell the chef your goal, the chef tells the kitchen. Meals arrive portioned,
              labelled by day, and adjusted as your body responds. No weighing, no guessing.
            </p>
          </div>

          <div className="toggle" role="tablist" aria-label="Choose a plan type">
            <button
              className="toggle__btn"
              role="tab"
              aria-selected={mode === "loss"}
              data-active={mode === "loss"}
              onClick={() => setMode("loss")}
            >
              Weight loss
            </button>
            <button
              className="toggle__btn"
              role="tab"
              aria-selected={mode === "gain"}
              data-active={mode === "gain"}
              onClick={() => setMode("gain")}
            >
              Weight gain
            </button>
          </div>
        </div>

        <div className="plan-grid">
          {plans.map((p) => (
            <article className={`plan${p.highlight ? " plan--hot" : ""}`} key={p.id}>
              {p.highlight ? <span className="plan__flag">{p.highlight}</span> : null}
              <span className="plan__days">{p.days} days</span>
              <h3 className="plan__name">{p.name}</h3>
              <div className="plan__price">{naira(p.price)}</div>
              <div className="plan__per">
                about {naira(Math.round(p.perDay))} per day · billed once
              </div>
              <ul className="plan__list">
                {p.includes.map((inc) => (
                  <li key={inc}>
                    <Check size={14} />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
              <a
                href={whatsappLink(
                  `Hi Fusion! I'd like to start the ${p.name} plan (${p.days} days, ${
                    mode === "loss" ? "weight loss" : "weight gain"
                  }) at ${naira(p.price)}. Can we talk it through?`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className={`btn btn--block ${p.highlight ? "btn--olive" : "btn--light"}`}
              >
                Start this plan <ArrowRight size={16} />
              </a>
            </article>
          ))}
        </div>

        <p className="plan__note">
          Every plan starts with a short call: allergies, dislikes, delivery area, and how your
          week actually runs. Prices above are per person.
        </p>
      </div>
    </section>
  );
}
