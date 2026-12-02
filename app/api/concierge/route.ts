import { NextResponse } from "next/server";
import { COMBOS, JUICES } from "@/lib/menu";

/**
 * The kitchen concierge. Answers two things well: which set suits you, and
 * when to drink it. It runs on the menu itself so it can never invent a
 * dish, a price or a promise, and it stays fast under load (no network).
 * If an OPENAI_API_KEY is present the same facts are handed to a model for
 * a more conversational answer, with this advisor as the fallback.
 */

type Turn = { role: "user" | "assistant"; content: string };

type Suggestion = {
  name: string;
  serves: string;
  includes: string[];
  best: string;
  note?: string;
};

type Answer = { reply: string; suggestion?: Suggestion };

const combo = (id: string): Suggestion => {
  const c = COMBOS.find((x) => x.id === id)!;
  return { name: c.name, serves: c.serves, includes: c.includes, best: c.best };
};

const juiceName = (id: string) => JUICES.find((j) => j.id === id)?.name ?? id;

// When each bottle does its best work. Kept as plain language because that is
// how the kitchen says it.
const TIMING: Record<string, { window: string; why: string }> = {
  "pineapple-twist": {
    window: "Mid-morning, around 9 to 11am",
    why: "the ginger settles the stomach and the lime wakes you up without coffee",
  },
  "beetroot-detox": {
    window: "First thing, on an empty stomach, 20 to 30 minutes before breakfast",
    why: "beetroot nitrates are absorbed best with nothing else in the way, and they peak a couple of hours later",
  },
  watermelon: {
    window: "Hot afternoons, or 30 minutes either side of training",
    why: "it is water and electrolytes, so it works hardest when you are losing them",
  },
  carrot: {
    window: "Late afternoon, around 3 to 5pm, with a little fat",
    why: "the vitamin A in carrot needs fat to absorb, so pair it with yoghurt or a handful of nuts",
  },
};

const PAIRING: Record<string, string> = {
  "asun-rice": "Pineapple Twist",
  "native-rice": "Watermelon",
  "pineapple-rice": "Pineapple Twist",
  "rice-stew": "Watermelon",
  "cinnamon-rice": "Carrot",
  "native-pasta": "Beetroot Detox",
  "asparagus-bolognese": "Beetroot Detox",
  "stir-fry-spaghetti": "Pineapple Twist",
  shawarma: "Watermelon",
  "burger-fries": "Beetroot Detox",
  parfait: "Carrot",
  "plain-yoghurt": "Carrot",
};

const has = (q: string, ...words: string[]) => words.some((w) => q.includes(w));
const cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);

function pickCombo(q: string): { id: string; because: string } | null {
  if (has(q, "party", "guests", "guest", "birthday", "shortlet", "event", "wedding", "crowd", "group", "friends", "10 people", "eight", "ten"))
    return { id: "party-pack", because: "you are pouring for a room, not a person" };
  if (has(q, "cleanse", "detox", "hangover", "heavy", "bloat", "bloated", "after the weekend", "weekend", "overdid", "too much", "greasy"))
    return { id: "deep-cleanse", because: "beetroot and watermelon are the ones that flush a heavy week" };
  if (has(q, "reset", "3 day", "three day", "week", "plan", "habit", "routine", "programme", "program", "consistent"))
    return { id: "reset-box", because: "one set a day is easier to keep than a bottle here and there" };
  if (has(q, "morning", "energy", "breakfast", "tired", "wake", "start", "work", "focus", "alert"))
    return { id: "sunrise-duo", because: "pineapple and carrot is the gentlest way to start" };
  return null;
}

function pickJuice(q: string): { id: string; because: string } | null {
  if (has(q, "skin", "glow", "eye", "eyes", "sight", "complexion")) return { id: "carrot", because: "carrot and turmeric is the skin and eye one" };
  if (has(q, "workout", "gym", "train", "training", "run", "sport", "sweat", "hydrate", "hydration", "hot")) return { id: "watermelon", because: "it is the hydration bottle, nothing added" };
  if (has(q, "immun", "sick", "cold", "flu", "iron", "blood", "pressure")) return { id: "beetroot-detox", because: "beetroot is the blood and iron one" };
  if (has(q, "ginger", "sweet", "sour", "sharp", "pineapple", "morning")) return { id: "pineapple-twist", because: "sweet, sharp and easy to drink" };
  if (has(q, "sugar", "sugar-free", "sweet tooth", "low sugar")) return { id: "watermelon", because: "it is the lightest of the four on sugar" };
  return null;
}

function dishPairing(q: string): Answer | null {
  const dish = Object.keys(PAIRING).find((d) => q.includes(d.replace(/-/g, " ")));
  if (!dish) return null;
  const juice = PAIRING[dish];
  const j = JUICES.find((x) => x.name === juice)!;
  return {
    reply: `${juice} with that: ${j.ingredients}. ${cap(TIMING[j.id].why)}.`,
    suggestion: { name: juice, serves: "1 bottle", includes: [j.ingredients], best: TIMING[j.id].window, note: j.tagline },
  };
}

function timingAnswer(q: string): Answer | null {
  const named = JUICES.find((j) => q.includes(j.name.toLowerCase().split(" ")[0]));
  if (named) {
    const t = TIMING[named.id];
    return {
      reply: `${named.name} is best ${t.window.toLowerCase()}, because ${t.why}.`,
      suggestion: { name: named.name, serves: "1 bottle", includes: [named.ingredients], best: t.window, note: named.tagline },
    };
  }
  return {
    reply:
      "Rough order for a day: Beetroot Detox first thing on an empty stomach, Pineapple Twist mid-morning, Watermelon in the hot afternoon or around training, Carrot late afternoon with something fatty so the vitamin A lands. Two bottles a day is plenty for most people.",
  };
}

function advise(raw: string): Answer {
  const q = raw.toLowerCase().trim();

  if (!q) return { reply: "Ask me anything about the juices or the plates and I'll point you right." };

  if (has(q, "price", "cost", "how much", "rate", "naira", "₦")) {
    return {
      reply:
        "Prices are quoted by the kitchen, because they move with the market and your portion. Send what you want through the order form or tap WhatsApp below and you'll have a quote in minutes.",
    };
  }

  if (has(q, "deliver", "delivery", "area", "where", "location", "jos", "plateau", "address")) {
    return {
      reply:
        "We deliver across Jos and Plateau, Rayfield, Lamingo, Bukuru, Tudun Wada, Farin Gada and the University area. Free delivery on any combo. There's no walk-in address, every order is confirmed by message first.",
    };
  }

  if (has(q, "thank", "thanks", "nice", "great", "love it")) {
    return { reply: "Any time. If you want the chef to build something specific, tap WhatsApp below and it goes straight to the kitchen." };
  }

  if (has(q, "hi", "hello", "hey", "good morning", "good afternoon", "good evening") && q.length < 22) {
    return {
      reply:
        "Hello. I can build a juice set around your week, or tell you when each bottle is best drunk. What are you after: energy, a cleanse, or something for a crowd?",
    };
  }

  const pair = dishPairing(q);
  if (pair) return pair;

  if (has(q, "when", "time", "best time", "what time", "before or after", "empty stomach", "morning or")) {
    const t = timingAnswer(q);
    if (t) return t;
  }

  const c = pickCombo(q);
  if (c) {
    const s = combo(c.id);
    return {
      reply: `For that I'd put you on ${s.name}: ${s.serves.toLowerCase()}, ${s.includes.slice(0, 3).join(", ")}. Best ${s.best.toLowerCase()}, because ${c.because}.`,
      suggestion: s,
    };
  }

  const j = pickJuice(q);
  if (j) {
    const juice = JUICES.find((x) => x.id === j.id)!;
    return {
      reply: `${juice.name} is the one. ${juice.tagline} Best ${TIMING[j.id].window.toLowerCase()}, because ${TIMING[j.id].why}.`,
      suggestion: { name: juice.name, serves: "1 bottle", includes: [juice.ingredients], best: TIMING[j.id].window, note: juice.tagline },
    };
  }

  if (has(q, "combo", "set", "bundle", "recommend", "suggest", "best", "which", "what should")) {
    return {
      reply:
        "Depends on the week you're having. Morning energy: The Sunrise Duo. Heavy weekend behind you: the Deep Cleanse Trio. Wanting a habit rather than a treat: the 3-Day Reset Box. Feeding a room: the Wellness Party Pack. Tell me which sounds like you and I'll narrow it.",
    };
  }

  return {
    reply:
      "I can help with two things best: which set suits your week, and when each bottle should be drunk. Tell me how your week looks, or tap WhatsApp below and the chef will answer directly.",
  };
}

async function withModel(message: string, history: Turn[], fallback: Answer): Promise<Answer> {
  const key = process.env.OPENAI_API_KEY;
  if (!key) return fallback;

  const facts = [
    "JUICES: " +
      JUICES.map((j) => `${j.name} (${j.ingredients}) - ${j.tagline}. Best: ${TIMING[j.id].window}; ${TIMING[j.id].why}.`).join(" "),
    "COMBOS: " + COMBOS.map((c) => `${c.name}, ${c.serves}, includes ${c.includes.join(", ")}. Best: ${c.best}.`).join(" "),
    "PAIRINGS: " + Object.entries(PAIRING).map(([d, j]) => `${d.replace(/-/g, " ")} with ${j}`).join("; "),
  ].join("\n");

  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 7000);
  try {
    const r = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      signal: ctrl.signal,
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
      body: JSON.stringify({
        model: process.env.CONCIERGE_MODEL || "gpt-4o-mini",
        temperature: 0.6,
        max_tokens: 220,
        messages: [
          {
            role: "system",
            content:
              "You are the Fusion Bistro kitchen concierge in Jos, Plateau State, Nigeria. " +
              "Recommend a juice or combo and say when it is best to drink it. " +
              "Use only these facts, never invent dishes, prices or promises. Prices are always quoted by the kitchen on WhatsApp. " +
              "Keep it to two or three warm, plain sentences. No emoji, no bullet lists.\n\n" + facts,
          },
          ...history.slice(-6).map((t) => ({ role: t.role, content: t.content })),
          { role: "user", content: message },
        ],
      }),
    });
    if (!r.ok) return fallback;
    const data = await r.json();
    const text = data?.choices?.[0]?.message?.content?.trim();
    return text ? { reply: text, suggestion: fallback.suggestion } : fallback;
  } catch {
    return fallback;
  } finally {
    clearTimeout(timer);
  }
}

export async function POST(req: Request) {
  let message = "";
  let history: Turn[] = [];
  try {
    const body = await req.json();
    message = String(body?.message ?? "").slice(0, 600);
    history = Array.isArray(body?.history) ? body.history.slice(-6) : [];
  } catch {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }

  const local = advise(message);
  const answer = await withModel(message, history, local);
  return NextResponse.json(answer);
}
