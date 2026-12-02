"use client";

import { useEffect, useRef, useState } from "react";
import { Chat, Close, Send, WhatsApp } from "./icons";
import { CONTACT, whatsappLink } from "@/lib/menu";

type Msg = { from: "bot" | "user"; text: string };

const OPENER: Msg = {
  from: "bot",
  text: "Hi, welcome to Fusion 🌿 I'm the kitchen concierge. Ask me about the menu, juices, meal plans or delivery, or I can pass you straight to the chef.",
};

const CHIPS = ["See the menu", "Meal plans", "Juice combos", "Delivery areas", "Talk to the chef"];

function reply(input: string): string {
  const q = input.toLowerCase();

  if (/(human|chef|person|call|talk|speak|whatsapp|agent)/.test(q)) {
    return `Of course. The fastest route is WhatsApp: ${CONTACT.whatsappDisplay}. Tap the button below and the chef picks it up personally.`;
  }
  if (/(plan|weight|loss|gain|bulk|slim|diet)/.test(q)) {
    return "Two guided plans: Weight Loss and Weight Gain, in 7, 14 and 30 day lengths. Each starts with a short call about allergies and your week, and the chef quotes you from there. Scroll to Meal plans to pick one.";
  }
  if (/(juice|combo|detox|cleanse|drink)/.test(q)) {
    return "Juices: Pineapple Twist, Beetroot Detox, Watermelon, Carrot, plus combos from the Sunrise Duo up to the Wellness Party Pack for 8 to 10 guests. All pressed the morning you order, and the kitchen confirms the price on WhatsApp.";
  }
  if (/(deliver|area|location|where|address|lagos|send)/.test(q)) {
    return "We deliver across Lagos: Lekki/Ajah, Ikoyi/VI, Yaba/Surulere, Ikeja/Maryland, Gbagada/Anthony. There is no walk-in address, every order is confirmed by message first. Outside Lagos? Ask the chef and we will quote it.";
  }
  if (/(price|cost|how much|rate|budget)/.test(q)) {
    return "Prices are quoted by the kitchen, because they move with the market and with your portion. Put what you want in your order and tap send, or message the chef on WhatsApp and you will have a quote in minutes.";
  }
  if (/(menu|food|eat|dish|meal|rice|pasta|shawarma|burger)/.test(q)) {
    return "This week: Native Pasta (our signature), Asun Rice, Pineapple Rice, Native Rice, Spaghetti Bolognese, Stir Fry Spaghetti, Shawarma, Burger & Fries, Parfait and fresh yoghurt. Swipe through the Meals section, or tell me a dish and I'll point you to it.";
  }
  if (/(hotel|restaurant|shortlet|business|menu design|consult|corporate)/.test(q)) {
    return "Yes, we build menus for restaurants, hotels and shortlets, plus private chef service for 2–20 guests. Scroll to 'For businesses' and tap through, or I can put you on WhatsApp with the chef to talk scope.";
  }
  if (/(open|time|hour|today|available|when)/.test(q)) {
    return "The kitchen runs from 9am to 8pm daily. Orders placed before 4pm usually land the same evening. Tell me what you are craving and when you need it.";
  }
  if (/(pay|transfer|card|cash|account)/.test(q)) {
    return "Payment is settled with the kitchen on WhatsApp after you confirm the order, bank transfer or card. Nothing is charged on this page.";
  }
  if (/(thank|thanks|nice|cool|great|love)/.test(q)) {
    return "Any time 🌿 If you want, I can open WhatsApp so the chef has your order in front of them.";
  }

  return `Good question, and one the chef should answer properly. Tap "Chat on WhatsApp" below and you'll reach ${CONTACT.whatsappDisplay} directly. In the meantime I can tell you about the menu, juices, meal plans or delivery.`;
}

export default function LiveChat() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([OPENER]);
  const [value, setValue] = useState("");
  const [typing, setTyping] = useState(false);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const el = bodyRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [msgs, typing, open]);

  const send = (text: string) => {
    const clean = text.trim();
    if (!clean) return;
    setMsgs((m) => [...m, { from: "user", text: clean }]);
    setValue("");
    setTyping(true);
    window.setTimeout(() => {
      setTyping(false);
      setMsgs((m) => [...m, { from: "bot", text: reply(clean) }]);
    }, 650);
  };

  return (
    <>
      {open ? (
        <div className="chat-panel" role="dialog" aria-label="Fusion kitchen concierge">
          <div className="chat-head">
            <span className="chat-head__avatar">F</span>
            <div>
              <strong>Fusion Concierge</strong>
              <span>Replies instantly · chef joins when needed</span>
            </div>
            <button className="chat-head__close" onClick={() => setOpen(false)} aria-label="Close chat">
              <Close size={18} />
            </button>
          </div>

          <div className="chat-body" ref={bodyRef}>
            {msgs.map((m, i) => (
              <div key={i} className={`bubble ${m.from === "bot" ? "bubble--bot" : "bubble--user"}`}>
                {m.text}
              </div>
            ))}
            {typing ? (
              <div className="bubble bubble--bot" aria-live="polite">
                typing…
              </div>
            ) : null}
          </div>

          <div className="chat-chips">
            {CHIPS.map((c) => (
              <button key={c} className="chip" onClick={() => send(c)}>
                {c}
              </button>
            ))}
            <a
              className="chip"
              href={whatsappLink("Hi Fusion! I was chatting on your website and I'd like to speak to the chef.")}
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: "inline-flex", alignItems: "center", gap: 5 }}
            >
              <WhatsApp size={12} /> WhatsApp
            </a>
          </div>

          <form
            className="chat-input"
            onSubmit={(e) => {
              e.preventDefault();
              send(value);
            }}
          >
            <input
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="Ask about a dish, plan or delivery…"
              aria-label="Message"
            />
            <button type="submit" aria-label="Send message">
              <Send size={16} />
            </button>
          </form>
        </div>
      ) : null}

      <button
        className="chat-fab"
        data-open={open}
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close live chat" : "Open live chat"}
        aria-expanded={open}
      >
        {open ? <Close size={18} /> : <Chat size={18} />}
        {!open ? <span>Chat with us</span> : null}
        {!open ? <i className="chat-fab__dot" /> : null}
      </button>
    </>
  );
}
