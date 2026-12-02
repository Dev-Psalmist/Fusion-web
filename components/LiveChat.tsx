"use client";

import { useEffect, useRef, useState } from "react";
import { Chat, Close, Send, WhatsApp } from "./icons";
import { CONTACT, whatsappLink } from "@/lib/menu";

type Suggestion = { name: string; serves: string; includes: string[]; best: string; note?: string };

type Msg = {
  id: number;
  from: "bot" | "user";
  text: string;
  suggestion?: Suggestion;
};

const OPENER: Msg = {
  id: 0,
  from: "bot",
  text: "Hello, I'm the Fusion kitchen concierge. I can build a juice set around your week and tell you when each bottle is best drunk. How does your week look?",
};

const CHIPS = [
  "Best combo for me",
  "When should I drink it?",
  "Cleanse after a heavy weekend",
  "Juice for a party",
  "What pairs with Asun Rice?",
];

const WHATSAPP_MESSAGE = "Hi Fusion! I was chatting on your website and I'd like to order.";

export default function LiveChat() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([OPENER]);
  const [value, setValue] = useState("");
  const [typing, setTyping] = useState(false);
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const nextId = useRef(1);

  useEffect(() => {
    if (!open) return;
    const el = bodyRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [msgs, typing, open]);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  async function send(text: string) {
    const clean = text.trim();
    if (!clean || typing) return;

    const mine: Msg = { id: nextId.current++, from: "user", text: clean };
    const history = msgs.map((m) => ({ role: m.from === "bot" ? "assistant" : "user", content: m.text }));

    setMsgs((m) => [...m, mine]);
    setValue("");
    setTyping(true);

    try {
      const res = await fetch("/api/concierge", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: clean, history }),
      });
      if (!res.ok) throw new Error("bad status");
      const data = await res.json();
      setMsgs((m) => [
        ...m,
        {
          id: nextId.current++,
          from: "bot",
          text: String(data?.reply ?? "").trim() || "I lost that one. Tap WhatsApp below and the chef will pick it up.",
          suggestion: data?.suggestion,
        },
      ]);
    } catch {
      setMsgs((m) => [
        ...m,
        {
          id: nextId.current++,
          from: "bot",
          text: `I couldn't reach the kitchen just now. Tap WhatsApp below and you'll reach ${CONTACT.whatsappDisplay} directly.`,
        },
      ]);
    } finally {
      setTyping(false);
    }
  }

  return (
    <>
      {open ? (
        <div className="chat-panel" role="dialog" aria-label="Fusion kitchen concierge" aria-modal="false">
          <div className="chat-head">
            <span className="chat-head__avatar">F</span>
            <div className="chat-head__who">
              <strong>Fusion Concierge</strong>
              <span>Combo advice · best time to drink</span>
            </div>
            <button className="chat-head__close" onClick={() => setOpen(false)} aria-label="Close chat">
              <Close size={18} />
            </button>
          </div>

          <div className="chat-body" ref={bodyRef}>
            {msgs.map((m) => (
              <div key={m.id} className={`bubble ${m.from === "bot" ? "bubble--bot" : "bubble--user"}`}>
                {m.text}
                {m.suggestion ? (
                  <div className="chat-card">
                    <strong>{m.suggestion.name}</strong>
                    <span>{m.suggestion.serves}</span>
                    <ul>
                      {m.suggestion.includes.slice(0, 3).map((i) => (
                        <li key={i}>{i}</li>
                      ))}
                    </ul>
                    <em>{m.suggestion.best}</em>
                  </div>
                ) : null}
              </div>
            ))}
            {typing ? (
              <div className="bubble bubble--bot bubble--typing" aria-live="polite">
                <i /><i /><i />
              </div>
            ) : null}
          </div>

          <div className="chat-chips">
            {CHIPS.map((c) => (
              <button key={c} className="chip" onClick={() => send(c)} disabled={typing}>
                {c}
              </button>
            ))}
          </div>

          <form
            className="chat-input"
            onSubmit={(e) => {
              e.preventDefault();
              send(value);
            }}
          >
            <input
              ref={inputRef}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="Ask about a combo, or when to drink it…"
              aria-label="Message the concierge"
            />
            <button type="submit" aria-label="Send message" disabled={typing || !value.trim()}>
              <Send size={16} />
            </button>
          </form>

          <a
            className="chat-wa"
            href={whatsappLink(WHATSAPP_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsApp size={15} /> Talk to the chef on WhatsApp
          </a>
        </div>
      ) : null}

      <button
        className="chat-fab"
        data-open={open}
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close chat" : "Chat with the kitchen"}
        aria-expanded={open}
      >
        {open ? <Close size={18} /> : <Chat size={18} />}
        {!open ? <span>Chat with us</span> : null}
        {!open ? <i className="chat-fab__dot" /> : null}
      </button>
    </>
  );
}
