# GLOBAL BUSINESS & INQUIRY SYSTEM RESET REPORT — WEB BY AGA

**Branch:** `fix/global-inquiry-whatsapp-first` (branched from latest `origin/main` `5f6584e`, which succeeded `914a8ab`)  
**Production `main`:** Untouched (`no merge or production deployment executed`)  
**Release Status:** `VERCEL PREVIEW FOR REVIEW — DO NOT MERGE OR DEPLOY PRODUCTION WITHOUT OWNER APPROVAL`

---

## 1. Pre-Edit Code & Production Audit Summary

| Area | Audited State Before Branch Fixes | Protection / Ownership & Fix Applied |
|---|---|---|
| **Email & Server Inquiry Endpoint (`api/inquiry.ts`, Resend)** | `api/inquiry.ts` and `RESEND_*` env references had already been removed in `5f6584e` on top of `914a8ab`; zero server submission endpoints or Resend dependencies remain in `package.json`, `src/`, or `api/`. | Removed leftover client-side fake honeypot (`inq-honeypot`) & timing checks (`< 800ms`) from `EnInquiryPage.tsx` so client validation never implies server spam protection. Zero `localStorage`/`sessionStorage` persistence or background `POST` calls. |
| **Form Fields (`EnInquiryPage.tsx`)** | `Contact Email` was still marked required (`*`) and `Prepared Locally` / em-dash phrasing appeared alongside single submit button. | Simplified to **Required:** Name, Country, Service, Project Description; **Optional:** Business Name, Work Email (validated only when non-empty), Budget, Expected Timeline. Added clear primary **`Continue to WhatsApp`** + secondary **`Copy Project Brief`** CTA and explicit WhatsApp handoff notice. |
| **Global Pricing Wording (`en/pricing.ts`, `en/services.ts`, `EnPricingPage.tsx`, `EnHomePage.tsx`, `EnServiceDetailPage.tsx`)** | Contained inconsistent buyer-facing staging labels (`Proposed Starting Price`, `Draft for Review`, `Pre-Release Pricing Note`, `Draft Launch Schedule`, `Proposed Launch`). | Preserved exact figures (`$350`, `$750`, `$1,100`, `$1,000`, `From $2,500`) and scope caps while standardizing wording to **`Introductory Starting Price`** / **`Fixed-Scope Package`** vs **`Custom Written Quotation`** / **`Custom SOW Quotation`**. |
| **Ordering Process (`en/process.ts`, `EnProcessPage.tsx`, `EnHomePage.tsx`)** | Described a 4-stage flow and did not explicitly frame the full 6-step WhatsApp ordering sequence. | Updated to explicit **6-step ordering & delivery flow**: (1) Send inquiry via WhatsApp, (2) Scope & material review, (3) Written quotation & SOW, (4) Agreement & initial payment, (5) Development & staging review, (6) Final payment, launch & handover. Clarified zero online card checkout or instant booking. |
| **Global CTAs & Service Query Retention (`EnDemoBar.tsx`, `EnWorkPage.tsx`)** | Concept demo top-bar CTAs (`EnDemoBar`) and commercial case-study links in `EnWorkPage` pointed to bare `/en/inquiry` without `?service=`. | Wired `serviceSlug` through `EnDemoBar` on all 3 EN demos (`business-websites`, `equipment-rental-websites`, `industrial-product-catalogs`) and per-project `?service=` params on `EnWorkPage`. |
| **SEO Prerender Backreference Bug (`scripts/prerender.mjs`, `src/data/seo.ts`)** | `String.prototype.replace(..., "$1${safeDesc}$2")` interpreted `$1` inside `$1,100` and `$1,000` descriptions as regex group `$1`, truncating `dist/en/services/*/index.html` meta descriptions into `,100 starting tier` and `,000 starting tier`. | Switched every meta/title/JSON-LD replacement in `scripts/prerender.mjs` to callback functions `(_, a, b) => ...`, restoring intact descriptions across all 56 prerendered HTML files. |
| **Performance & Mobile UX (`vite.config.ts`, `Hero.tsx`, `LanguageSwitcher.tsx`, `RealProjects.tsx`, `EnWorkPage.tsx`)** | Main JS chunk `545.95 kB` (>500 kB warning), `Hero` scroll height `h-[145svh] sm:h-[138vh]`, ID/EN pills & project filter tabs `32px–40px` (<44px touch target), and eager/lazy decode blanks on scrolled captures. | Split `icons-vendor` cleanly (`index.js` reduced to **`449.01 kB`** / `112.58 kB gzip`, zero chunk warning, zero circular chunks), tightened Hero scroll wrapper (`h-[116svh] sm:h-[114dvh]`), raised touch targets (`min-h-11`), removed `—` em-dashes in EN tree (`0` remaining). |

---

## 2. International Pricing Structure & Ordering Clarity

- **Business Launch Website — `$350` (Introductory Starting Price):** 1 landing page (max 6 sections), responsive layout, core business info, contact CTA, basic SEO baseline, 2 minor revision rounds.
- **Business Growth Website — `$750` (Introductory Starting Price):** Max 5 static pages, structured company profile & project showcase (max 12 projects), Schema/OG cards, 3 minor revisions, full source handover.
- **Industrial Catalog & RFQ — `$1,100` (Introductory Starting Price):** Max 25 SKUs across max 5 categories, search & filter, spec views, multi-item RFQ brief builder, 3 minor revisions. Excludes ERP sync, card checkout, self-service CMS login, or unlimited SKU import.
- **Equipment Rental Website — `$1,000` (Introductory Starting Price):** Max 20 units across max 4 categories, capacity & spec cards, rental terms, availability brief builder, 3 minor revisions. Excludes automated live calendar/inventory slot locking or online deposit checkout.
- **Custom Business Web Application — `From $2,500` (Custom Written Quotation):** Strictly scoped via written Functional Specification & SOW (minimum MVP floor: 1 workflow, max 2 auth roles, max 4 SQL entities); additional workflows or integrations expand solely via separate written quotes.
- **Indonesian Pricing & Terms:** Completely unchanged (`Website Mini Rp200.000`, `Profil Usaha Rp490.000`, `Katalog Produk Rp540.000`, `Paket Digital Lengkap Rp700.000`, 50/50 total package DP, Indonesian SEO pages & copy untouched).

---

## 3. QA, Browser E2E, SEO & WhatsApp Verification

- **ESLint (`npm run lint`):** Passed (`0` errors, `0` warnings).
- **TypeScript & Production Build + Prerender (`npm run build`):** Passed (`tsc --noEmit`, `vite build` `449.01 kB` main bundle, `56` prerendered HTML routes, `31` URLs in `sitemap.xml`).
- **Automated Headless Chromium CDP QA (`verify_reset_qa.mjs`):**
  - Viewports tested across 16 core EN & ID routes (`1440px`, `1024px`, `768px`, `390px`): **`64/64` pass**, `overflow <= 0`, `broken images = 0`, zero banned pricing/placeholder strings, zero console/page errors, zero POST requests.
  - **Inquiry Form (`/en/inquiry`):**
    - Preselected `?service=industrial-product-catalogs` verified.
    - Required validation triggers on empty Name/Country/Description while keeping Work Email optional.
    - Typing malformed email triggers email format error; leaving Email/Business/Timeline blank succeeds cleanly and omits optional blank lines from brief.
    - Clicking `Continue to WhatsApp` opens `https://wa.me/6285169084136?text=...` with `encodeURIComponent`-encoded Name (with `& +`), Country, Service, Budget, and Description; `Copy Project Brief` copies identical 293-char brief; post-click view displays `Review Your Message in WhatsApp` without false `Submitted`/`Sent`/`Inquiry Received` claims.
  - **Global CTA & Metadata Verification:**
    - `EnDemoBar` across all 3 EN demos passes `?service=equipment-rental-websites`, `?service=industrial-product-catalogs`, and `?service=business-websites`.
    - `EnWorkPage` passes tailored `?service=` targets.
    - Language switcher on `/en/pricing` resolves cleanly to `/harga-pembuatan-website`.
    - Dist SEO check verified full descriptions on `/en/services/*` (`$1,100`, `$1,000`, `$350 / $750`, `$2,500`) with zero regex truncation.

---

## 4. Remaining Blockers Before Production Merge

1. **Owner & Legal Sign-Off:** Final owner confirmation on USD introductory pricing publication and legal review of `docs/global/` drafts plus client portfolio display permissions.
2. **Cross-Border Payment Settlement Setup:** Authorized adult verification and payout channel setup (invoice issuer & international wire/transfer details) for manual milestone settlement before formal international SOW execution.
