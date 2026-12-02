# Fusion Bistro — website

Where flavor meets wellness. A chef brand site with prepared meals, cold-pressed juice combos,
guided weight-loss and weight-gain plans, an order flow, a live concierge, and a services
section for restaurants, hotels and shortlets.

Built with **Next.js (App Router) + TypeScript**, plain CSS design tokens, and Next API routes
for the backend. Deploys to **Vercel** with zero configuration.

---

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
```

```bash
npm run build      # production build
npm start          # serve the build
```

Preview without the splash animation: `http://localhost:3000/?nosplash=1`

---

## Brand palette (sampled from the logo)

| Token        | Hex       | Use                                   |
| ------------ | --------- | ------------------------------------- |
| `--cream`    | `#FFF8F2` | Page background, logo backdrop        |
| `--cream-2`  | `#FDF3E7` | Cards, form fields                    |
| `--sand`     | `#F7E7D3` | Juice section gradient                |
| `--espresso` | `#3F1D0C` | Headings, primary buttons, dark bands |
| `--brown`    | `#5C2C14` | Logo brown, secondary text            |
| `--olive`    | `#6E8038` | Leaves, accents, add-to-order actions |
| `--olive-light` | `#A8B878` | Highlights on dark backgrounds     |
| `--amber`    | `#C4763A` | Warm accent (prices, warnings)        |

All tokens live at the top of `app/globals.css`. Change one value and the whole site follows.

---

## What is on the site

- **Splash screen** — glassy card, brand logo, animated progress line (`components/Splash.tsx`).
- **Hero** — warm editorial headline, parallax plate photo, WhatsApp CTA.
- **Promise strip + marquee** — Fresh ingredients · Made with love · Healthy choices · Great taste.
- **Prepared meals** — swipeable / draggable carousel with category filters, add to order.
- **Juices & combos** — four cold-pressed juices plus four bundled combos.
- **Meal plans** — toggle between weight loss and weight gain, three durations each.
- **For businesses** — advert for menu development (restaurants, hotels, shortlets) and private chef service.
- **Order section** — builds a cart, validates, then hands the order to WhatsApp with an order code.
- **Live chat** — a concierge widget that answers common questions and escalates to WhatsApp.
- **Footer** — Instagram, WhatsApp, phone. No physical address: delivery-first.

---

## Content to edit

Everything the client might want to change is in one file: **`lib/menu.ts`**

- `DISHES` — prepared meals (name, price, tagline, note, image, category)
- `PROTEINS` — add-on proteins
- `JUICES` — the four juices
- `COMBOS` — juice bundles
- `PLANS` — weight loss / weight gain tiers
- `CONTACT` — Instagram, WhatsApp, phone numbers

Images live in `public/images/` and the logo in `public/brand/`.

> **Prices and plan tiers** are set from the menu photo supplied, plus sensible defaults for
> the juice combos and meal plans (which were not on the menu card). Adjust them in `lib/menu.ts`.

---

## Backend

### `POST /api/orders`

Validates an order, generates an order code (`FSN-XXXX`), totals it, and returns a WhatsApp
deep link with the whole order pre-written. The client opens it so the customer confirms with
the kitchen directly.

```json
{
  "name": "Amaka O.",
  "phone": "08060000000",
  "area": "Lekki / Ajah",
  "address": "12 Admiralty Way",
  "when": "Today, 7pm",
  "notes": "Extra pepper",
  "items": [{ "name": "Asun Rice", "price": 6500, "qty": 2 }]
}
```

Response:

```json
{ "ok": true, "code": "FSN-6WXU", "total": 13000, "whatsappUrl": "https://wa.me/...", "stored": false }
```

**Optional durable storage.** If you connect Vercel KV (Upstash Redis) to the project, the route
automatically writes each order to `order:<code>` and returns `"stored": true`. No code change
needed — it detects `KV_REST_API_URL` and `KV_REST_API_TOKEN`.

### `GET /api/health`

Simple uptime check.

---

## Environment variables

Copy `.env.example` to `.env.local` for local work. All are optional.

| Variable                 | Purpose                                            |
| ------------------------ | -------------------------------------------------- |
| `WHATSAPP_NUMBER`        | Kitchen WhatsApp in international format, no `+`. Default `2348065913819` |
| `KV_REST_API_URL`        | Vercel KV / Upstash URL (enables order storage)    |
| `KV_REST_API_TOKEN`      | Vercel KV / Upstash token                          |

---

## Capacity and load

The site is static except for `POST /api/orders`, so order volume is the only thing that
loads the backend. It is built to take well over 50 orders a minute.

**Measured** (single local instance, 1 CPU, `npm run build && npm start`):

| Test | Result |
| --- | --- |
| 50 orders/min for 60s | 50/50 succeeded, p95 8ms |
| 200 orders at once (burst) | 200/200 succeeded in 0.5s |
| 160 from one IP in a burst | 120 accepted, 40 rejected with `429` |

Vercel runs the route on as many instances as needed, so production headroom is higher
than a single local process.

What keeps it up:

- **Duplicate protection.** The form sends an `idempotencyKey`; a double tap or a network
  retry returns the original order code instead of creating a second order.
- **Bounded work per request.** 16KB body cap, 60 line items, 1.5s cap on any storage call.
  A slow database can never stall an order.
- **8-character order codes.** The old 4-character code collided after a few thousand
  orders, which would have silently overwritten stored orders.
- **Per-IP burst guard.** 120 orders/min per address, in memory. Generous because many
  customers share a carrier IP. Tune with `ORDER_RATE_LIMIT_PER_MIN`.
- **Kitchen concierge.** `/api/concierge` answers two questions well: which set suits
  your week, and when each bottle is best drunk. It reads `lib/menu.ts`, so it can never
  invent a dish or a price, and it runs without a network call. Set `OPENAI_API_KEY`
  (optionally `CONCIERGE_MODEL`, default `gpt-4o-mini`) to have the same facts answered
  by a model instead; the built-in advisor stays as the fallback.
- **CDN caching on photography.** `/images/*` and `/brand/*` are cached for a week with
  `stale-while-revalidate`, so a traffic spike does not hit the origin for photos.
- **Best-effort storage.** Order storage is optional and never blocks or fails an order.

Run the load test yourself:

```bash
node scripts/loadtest.mjs --url https://fusion-web-teal.vercel.app --rate 50 --seconds 60
node scripts/loadtest.mjs --url https://fusion-web-teal.vercel.app --burst 100
node scripts/loadtest.mjs --url https://fusion-web-teal.vercel.app --burst 160 --same-ip
```

The last one is the abuse check: it should start returning `429` once the per-IP guard trips.

## Deploying to Vercel

### Option A — Git integration (recommended, auto-deploys on every push)

1. Push this repo to GitHub (already done if you cloned it from there).
2. Go to <https://vercel.com/new>, import `Dev-Psalmist/Fusion-web`.
3. Framework preset: **Next.js**. Build command `next build`, output `.next` (defaults are correct).
4. Add environment variables if you have them, then **Deploy**.

Every push to `main` then ships automatically.

### Option B — Vercel CLI

```bash
npm i -g vercel
vercel link
vercel --prod
```

### Optional: order storage

In the Vercel project → **Storage** → create a **KV** database → connect it to the project.
Redeploy. Orders now persist and are readable with `GET` on the KV keys.

---

## Project structure

```
app/
  layout.tsx          metadata, fonts, root shell
  page.tsx            page composition + cart state
  globals.css         design tokens and all styling
  api/orders/route.ts order validation + WhatsApp handoff (+ optional KV)
  api/health/route.ts uptime check
components/
  Splash.tsx          glassy loading screen
  SiteNav.tsx         sticky nav + mobile drawer
  Hero.tsx            hero, marquee, promise strip
  MealsCarousel.tsx   swipeable meal cards + filters
  JuiceSection.tsx    juices and combos
  MealPlans.tsx       weight loss / gain toggle
  Services.tsx        business advert
  OrderSection.tsx    cart + order form
  LiveChat.tsx        concierge widget
  Footer.tsx
  icons.tsx           inline SVG icons
lib/menu.ts           all menu, plan and contact content
public/brand/         logo
public/images/        food photography
```
