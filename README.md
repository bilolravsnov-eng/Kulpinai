# Kulpinai · STRAWBERRY UZ

React and Vite strawberry storefront. The current folder is the project root. Use Node 24 and npm 11.

The storefront opens without an account. Previous login URLs redirect to the home page. Optional Firebase Analytics uses the existing environment configuration.

## Local demo

Install dependencies with `npm install`. With registry access, check that `npm ls i18next react-i18next react-hot-toast` lists all three packages. If missing, run `npm install -O i18next@25 react-i18next@16 react-hot-toast@2`. Vite uses small local translation and notification fallbacks when these optional packages are missing. Restart Vite after installing.

Run each command in its own terminal from the project root.

```sh
npm run server
```

```sh
npm run dev
```

Open the address printed by Vite, typically http://localhost:5173. JSON Server uses http://localhost:7075 with /products, /orders, /reviews and /messages. Keep the server on a private development machine. It has no authentication and may listen on all network interfaces. Use fictional contact and delivery details. Orders and messages persist in db.json. Review and order lists start empty. Order history is filtered by a random browser-specific guest ID in the UI. This does not enforce server-side access control.

If the server is offline, browsing uses a snapshot of the products from the last build or Vite startup. Orders and messages require the server. Retry after starting it. The snapshot includes only the products array.

## Configuration

- Edit prices in UZS and availability in db.json. Keep IDs stable. Products support optional oldPrice and rating fields. Use ratings and reviews only with verified data. Review records need id, author and text with uz, ru and en translations.
- Product photos are generated illustrations stored in public/images. Replace with accurate product photography before commercial use.
- Demo delivery costs are 15,000 UZS for Tashkent city and 30,000 UZS for Tashkent region. Edit src/delivery.js to change them. Box weights are unspecified and excluded from kilograms.
- Checkout records a pending demo order and displays the returned ID. No payment is processed. No card or bank credentials are requested. The paid count excludes demo orders. Real transactions require a secure backend and an authorized provider with verified payment events.
- The phone cards are hidden behind configuration until each owner authorizes display. Set VITE_PHONE_1 and VITE_PHONE_2 in .env.local only for approved public numbers, then restart Vite. VITE_ values are public. Address and map await verification.
- Uzbek is the default. Locale files are under src/locales. Cart, favorites, language and theme are stored locally. The app uses browser history routing. A static host needs an index.html fallback for deep links.

## Checks

- `npm run lint` checks JavaScript and JSX.
- `npm run build` produces dist.
- `npm test` builds and exercises the five pages in jsdom with in-memory API responses. It checks guest access and redirects from former login routes. It covers language and theme, filters, favorites, modal, cart, checkout failure and retry, totals, Buy Now, and contact validation and submission. It does not write test orders to db.json or verify browser layout, live networking or real payments.

## Store assistant

The sparkle button opens the three-language shop assistant. It uses local text matching and catalog calculations. No key is needed for product prices, weight estimates, delivery, hours, gifts and cart totals. Messages stay in memory until reset or refresh.

For optional generative replies to unrecognized questions, set CHAT_URL (full OpenAI-compatible chat completions endpoint), CHAT_MODEL and CHAT_KEY in .env.local. Use a trusted HTTPS endpoint. Never prefix the key with VITE_. Restart Vite and rebuild after changes. Only unmatched questions, the language and public catalog context are sent to this provider. Do not include personal data in questions.

The optional server route /api/assistant works in local Vite dev and preview. Static hosting needs a separate protected backend with authentication, request limits and secret storage. Keep the demo local.
