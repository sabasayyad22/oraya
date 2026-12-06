https://oraya-silk.vercel.app

# ORAYA — Fine Jewellery

ORAYA is a React 19 + TypeScript + Vite storefront. It retains the original scroll-driven 481-frame cinematic film, 12-piece Atelier catalogue, tactile interactive Archives book, supplied product photographs, product pages, persistent shopping bag, and editorial styling.

## Run locally (macOS)

Requirements: Node.js 20.19+ or 22.12+, and npm.

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

For a production build and local preview:

```bash
npm run lint
npm run build
npm run preview
```

## Site sections

- `/` — original scroll-driven film landing page.
- `/atelier` — all 12 products from `shared/catalog.ts`.
- `/archives` — six-piece editorial book with 3D page turns.
- `/product/:id`, `/checkout`, `/order/:id` — product, demo checkout, and saved demo order receipt routes.
- `/policy/:slug` — shipping, returns, privacy, terms, and contact information.

## Original media

The project includes the desktop and mobile film frames in `public/frames/` and the supplied original product photographs in `public/media/`.

## Demo checkout — no real payments

Checkout is intentionally simulated. There is no Razorpay, Stripe, PayPal, UPI, card, net-banking, bank-account, or external payment integration.

The browser simulates payment processing, creates a unique ORAYA order reference and DEMO transaction reference, and saves the order to `localStorage`.

Every confirmation and receipt states: **DEMO PAYMENT COMPLETED — NO REAL MONEY COLLECTED**.

Orders are stored only in the current browser's local storage. They do not synchronize across browsers or devices. This is a demonstration, not a genuine payment or proof of bank transfer.

## Business details

Review `src/business.ts` and `src/policies.ts` before public deployment. Verify legal, tax, shipping, refund, privacy, support, address, and GST information.

## Environment

No `.env` file or payment credentials are required for demo checkout.

## Project scripts

- `npm run dev` — local development server
- `npm run lint` — TypeScript check
- `npm run build` — production build
- `npm run preview` — serve the production build locally
