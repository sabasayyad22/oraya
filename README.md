# ORAYA — Fine Jewellery

ORAYA is a React 19 + TypeScript + Vite storefront. It retains the original scroll-driven 481-frame cinematic film, 12-piece Atelier catalogue, tactile interactive Archives book, supplied product photographs, product pages, persistent shopping bag, and editorial styling.

## Run locally (macOS)

Requirements: Node.js 20.19+ or 22.12+, and npm.

```bash
cd oraya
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

- `/` — original scroll-driven film landing page. `src/components/Stage.tsx`, `src/lib/frames.ts`, `src/lib/scroll.ts`, and the film choreography are retained.
- `/atelier` — all 12 products from `shared/catalog.ts`.
- `/archives` — six-piece editorial book with 3D page turns, double-tap, pointer swipe/drag, keyboard arrows, and previous/next controls.
- `/product/:id`, `/checkout`, `/order/:id` — product, demo checkout, and saved demo order receipt routes.
- `/policy/:slug` — shipping, returns, privacy, terms, and contact information.

## Original media

The project includes the desktop and mobile film frames in `public/frames/` and the supplied original product photographs in `public/media/`. The landing film remains frame-based and has not been replaced with a video or generated imagery. The supplied photographs remain attached to their original catalogue entries.

## Demo checkout — no real payments

Checkout is intentionally simulated. There is no Razorpay, Stripe, PayPal, UPI, card, net-banking, bank-account, or external payment integration. No payment credentials are requested, transmitted, or stored.

When the customer submits valid details and accepts the existing terms, the browser simulates a short processing interval, creates a unique ORAYA order reference and DEMO transaction reference, and saves the complete order to `localStorage`. The bag is cleared only after the order record is written and read back successfully. A receipt is rendered only for a saved order with the `Demo Payment Completed` status.

Every confirmation and receipt states: **DEMO PAYMENT COMPLETED — NO REAL MONEY COLLECTED**.

Orders are stored only in the current browser's local storage. They are not server-side records, are not secure persistence, and do not synchronize across browsers or devices. Clearing site data or changing browsers can make a saved receipt unavailable. This demonstration must not be presented as a genuine payment or proof of bank transfer.

The receipt is designed as an Archives-inspired editorial document and can be printed or saved as PDF through the browser's print dialog. No PDF service is used.

## Business details

Replace and verify the sample business contact details in `src/business.ts` and review `src/policies.ts` before public deployment. Confirm legal, tax, shipping, refund, privacy, support email, phone, address, and GST information independently. Existing supplied contact details are retained from the source project and may be placeholders.

## Environment

No `.env` file or payment credentials are required for demo checkout. `.env.example` is retained only to explain that the demo flow uses browser local storage and requires no payment secrets.

## Project scripts

- `npm run dev` — local development server
- `npm run lint` — TypeScript check
- `npm run build` — production build
- `npm run preview` — serve the production build locally
