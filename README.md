# Fusion Bistro

Fusion Bistro is a food and hospitality website for a chef-led brand. It presents prepared meals, fresh juices, meal plans and services for restaurants, hotels and shortlets.

Customers can browse the menu, select items and send an order to the kitchen through WhatsApp. The site also provides information about the brand and its services.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build
npm start
```

## Project details

- Framework: Next.js and TypeScript
- Styling: CSS
- Order enquiries: WhatsApp
- Hosting: Vercel

Menu items, prices, meal plans and contact details are maintained in `lib/menu.ts`. Update the values there when the business information changes.

## Configuration

Copy `.env.example` to `.env.local`. Set the WhatsApp number and optional order-storage credentials when required.