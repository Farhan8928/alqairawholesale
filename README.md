# ALQAIRA Wholesale

B2B wholesale site for ALQAIRA — thobes, jubbas, kurta pajama, pathani suits, Nehru jackets, abayas and kids'
wear, sold to boutiques and resellers **by the size-set pack**.

Same stack and folder pattern as DuoStack: Vite + React (JSX) + Tailwind + framer-motion, no backend.
Orders and trade-account applications go to the wholesale desk as pre-filled WhatsApp messages.

```
alqaira-wholesale/
├── public/            real photos (products/, site/), stock video, wordmark, favicon, robots.txt, manifest
├── docs/seo/          keywords.md — keyword map, AEO questions, GEO notes, sources
├── scripts/           prerender.mjs (SSR the app routes) · generate-pages.mjs (guides, products, sitemap, llms.txt) · generate-icons.py
└── src/
    ├── App.jsx        routes + global drawers
    ├── main.jsx
    ├── components/    Nav, TopBar, Footer, Logo, Drawer, ProductCard, ProductDrawer,
    │                  OrderSheet, OrderDock, QtyStepper, TierMeter
    ├── context/       OrderContext — the order sheet (cart), tier maths, WhatsApp + CSV export
    ├── data/          business.js (terms, tiers, contact) · products.js · categories.js · faq.js · site.js (URL, GBP, geo, route meta) · seoPages.js (guides)
    ├── seo/           schema.js (JSON-LD builders) · head.js (meta tags) · useSeo.js (client head on navigation)
    ├── entry-server.jsx  SSR entry used by the prerender
    ├── pages/         Home, Catalogue, QuickOrder, Apply, NotFound
    ├── sections/      Hero, BuyerStrip, Categories, LineSheet, FromTheFloor, Process, Pricing,
    │                  PrivateLabel, Faq, Apply
    └── styles/        index.css
```

## Run

```bash
npm install
npm run dev        # http://localhost:5175
npm run build      # SPA → SSR prerender → static guides/products → sitemap + llms.txt
npm run pages      # regenerate only the static guide/product pages (after a build)
```

## How wholesale works on this site

Researched against B2B apparel practice (Faire, FashionGo, JOOR, RepSpark MOQ guides, Indian thobe wholesalers):

| Feature | Where |
|---|---|
| **Size-set packs** — 1 pack = 1 piece of every size in the run (jubba lengths 50–58, TR 52–58, kids 2Y–12Y) | `data/categories.js` → `sizeRuns` |
| **MOQ per style** = one pack; flagged in the order sheet if a style is short | `OrderContext.jsx` |
| **Order minimum** (₹ value) across mixed styles | `data/business.js` → `MIN_ORDER_VALUE` |
| **Volume tiers on the whole order** (not per style), with a "add N more for X% off" meter | `data/business.js` → `tiers`, `components/TierMeter.jsx` |
| **Wholesale price + printed MRP + reseller margin** on every card | `components/ProductCard.jsx` |
| **Order by pack or size-by-size** | `components/ProductDrawer.jsx` |
| **Quick order grid** — every style on one screen for repeat buyers | `pages/QuickOrderPage.jsx` |
| **Order sheet** with GST, tier discount, buyer GSTIN → WhatsApp message or CSV | `components/OrderSheet.jsx` |
| **Trade-account application** with GSTIN validation | `sections/Apply.jsx` |
| **Private label** from 100 pcs/design | `sections/PrivateLabel.jsx` |

The order sheet and buyer details persist in `localStorage` for the visitor only.

## ⚠️ Before this goes live

1. **Every number in `src/data/business.js` and every price in `src/data/products.js` is a placeholder.**
   Minimum order, tier discounts, GST rate, payment and dispatch terms, prices, GSM — confirm each with the client.
   A wholesale buyer will hold them to a printed term.
2. **Phone / WhatsApp is set to `+91 761 809 4118`.** The email `wholesale@alqaira.com` is still a placeholder —
   confirm it in `business.js`.
3. **Photos are the client's own** (WhatsApp shoot, Dec 2026) — no AI images remain. Product shots live in
   `public/products/<style>-<n>.jpg` (4:5, 1000px wide); section imagery and the 16 s stock walkthrough
   (`stock-walkthrough.mp4`, silent, H.264) in `public/site/`. Phone timestamps, caption text, marker numbers and
   feet were cropped out; EXIF/GPS is not carried over. Still to confirm with the client: what "1×12" means for the
   kids size run, the `details` line on each style, and whether **Aayat** (the woven neck label) is their own label.
   Kurta pajama, pathani suits and abayas were dropped from the line sheet until real photos exist; a WhatsApp tile
   on the home page covers them meanwhile.
4. There are **no testimonials, ratings or customer counts** on purpose. Add them only when real buyers wrote them.
5. Domain is **alqaira.com** (canonical, no www): `src/data/site.js` (`SITE_URL`), `index.html`, `public/robots.txt`.
   `vercel.json` 301-redirects `www.alqaira.com` → `alqaira.com`; add both domains to the Vercel project.
6. **Opening hours** (Mon–Sat 10:00–19:00) are assumed in `src/seo/schema.js` and `src/data/business.js`. Match them
   to the Google Business Profile, because Google compares the two.

## SEO, AEO and GEO

The setup follows the DuoStack/DevSolutions pattern. Keyword research is in [`docs/seo/keywords.md`](docs/seo/keywords.md).

`npm run build` runs four steps:

1. `vite build` builds the SPA.
2. `vite build --ssr src/entry-server.jsx` and `scripts/prerender.mjs` render `/`, `/catalogue`, `/quick-order`, `/apply` and
   `/404` to real HTML with React's server renderer (no headless browser). Each page gets its own title, description,
   canonical, OG/Twitter tags and a JSON-LD `@graph` between the `<!--SEO-->` markers. The build fails if a page doesn't have
   exactly one `<h1>`, or has too little text.
3. `scripts/generate-pages.mjs` writes plain static HTML:
   - **9 buyer-intent guides** from `src/data/seoPages.js`, each with:
     - a 40–60 word answer-first paragraph;
     - a key-points box;
     - real products, a table and FAQs;
     - related guides.
   - **9 product pages** at `/jubba/<slug>`, each with a gallery, tier prices, specs, FAQs and full `Product` + `Offer` schema.
   - The `/wholesale-guides` hub.
   - `sitemap.xml` with image entries.
   - `llms.txt`.
4. Vercel serves it all with `cleanUrls`. There is no SPA rewrite, so unknown paths return a real 404.

All facts come from `src/data/*` (business, products, categories, site), so the SPA, static pages, JSON-LD and llms.txt
always agree. To add a guide, add an object to `seoPages.js`. The generator checks product codes and related slugs.

`public/robots.txt` **allows** AI search crawlers (OAI-SearchBot, ChatGPT-User, PerplexityBot, Claude-SearchBot,
Google-Extended and others) so the site can be cited in AI answers. It blocks only Bytespider and CCBot.
This is the opposite of DuoStack's setup, on purpose: a wholesaler wants to be cited.

**Off-site, not in code:**
- Point the Google Business Profile ("Alqaira Official") at this site.
- Keep the name, address and phone identical on GBP, IndiaMART, Justdial and textileinfomedia.
- Verify the domain in Search Console and Bing, and submit `/sitemap.xml`.

## Design rules

Carried over from the retail build's `DESIGN.md`: navy + gold for chrome only, ivory product surfaces, Bodoni Moda +
Hanken Grotesk, 2px radius on controls, no card shadows, no decorative gradients, one gold element per screen.
