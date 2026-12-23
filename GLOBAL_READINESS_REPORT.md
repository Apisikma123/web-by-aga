# GLOBAL BUSINESS, INQUIRY & DEMO REDESIGN REPORT — WEB BY AGA

**Branch:** `main` (direct release building on baseline `c02edc5`)  
**Production URL:** `https://web-by-aga.vercel.app/`  
**Release Scope:** English Concept Demo Redesign (`/en/demos/industrial-catalog`, `/en/demos/equipment-rental`, `/en/demos/contractor`) + prior WhatsApp-First Global Inquiry Reset (`c02edc5`)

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

## 4. English Concept Demo Redesign (Research-Led Art Direction)

Three independent English concept demonstrations were redesigned on `main` (building cleanly from baseline `c02edc5`) with zero shared template chrome, keeping `noindex, follow`, sitemap exclusion, single discreet top disclosure (`Concept Website · Illustrative Sample Data`), and concise footer disclosure:

### A. Reference Research Principles Applied
- **Industrial B2B Catalog (Jindal Industrial & Hardware via Harivar, Fairfax Plant Hire via Castlegate IT, Q Industrial via Code Web Barcelona):** Quote-first procurement without retail payment checkout, prominent SKU/specification search, structured category tree navigation, technical specification sheets, and multi-item RFQ shortlisting dispatched to WhatsApp.
- **Heavy Equipment Rental (DLM Plant Hire via Flow Cre8tive, Fairfax Plant Hire, Rental Depot via Skillful Antics):** High-contrast machinery photography upfront, category + duty/capacity filtering, explicit hire duration tiers, mobilization transparency, and manual dispatch availability confirmation without fake live inventory calendars.
- **Architectural & Engineering Contractor (AWW via Ten4 Design, Windmill Strategy engineering benchmarks):** Editorial whitespace and monograph pacing, dual-audience balance (executive clarity paired with technical discipline scope), staggered asymmetric photography galleries without SaaS card repetition, and structured site-assessment capture.

### B. Three Independent Demo Systems & Assets
| Demo Route | Brand & Visual Direction | Distinct Layout & Interactive Capabilities | WhatsApp & Service Context |
|---|---|---|---|
| `/en/demos/industrial-catalog` | **Prima Industrial Supply** — Technical Precision (`#F3F5F8` / `#FFFFFF` / `#111827` / `#1D4ED8`) | Independent top nav + live RFQ count, instant SKU lookup dropdown, desktop sidebar category tree, Grid/List view toggle, `Escape`-closable Spec Quick-View modal, working CSV/spec `.txt` export, multi-SKU RFQ quantity builder, dedicated `/images/demos/en-prima/*.webp` assets. | `wa.me/6285169084136` (Buyer Name, optional Company, SKUs + Qtys, Inquiry Message) + `/en/inquiry?service=industrial-product-catalogs`. |
| `/en/demos/equipment-rental` | **Apex Heavy Fleet Rental** — Heavy Industrial (`#121417` / `#1C2026` / `#F5F5F3` / `#F5B81D` safety yellow) | Cinematic dark machinery hero, safety-yellow operational capability bar (zero fake logos), Category + Capacity Class finder, full spec sheet modal, shift/weekly/monthly quotation table, mobilization coverage, manual-confirmation availability form (`<input type="date">`, operator, mobilization), dedicated `/images/demos/en-apex/*.webp` assets. | `wa.me/6285169084136` (Contact, Unit, Location, Duration, Start Date, Operator, Mobilization) + `/en/inquiry?service=equipment-rental-websites`. |
| `/en/demos/contractor` | **Pilar Civil & MEP Engineering** — Architectural Editorial (`#EFECE4` / `#F7F5F0` / `#181817` / `#78654C` bronze) | Minimalist architectural header, oversized editorial typography, hairline discipline rows (`I / II / III`), staggered asymmetric photography gallery, discipline filter, detailed Case Study modal with `Assess Similar Scope` handoff, methodology & documentation sections, Site Assessment form, oversized monograph footer, dedicated `/images/demos/en-pilar/*.webp` assets. | `wa.me/6285169084136` (Contact, Project Type, Location, Timeline, Required Scope) + `/en/inquiry?service=business-websites`. |

### C. Demo Redesign Verification Summary
- **Lint & Build (`npm run lint`, `npm run build`):** Passed (`0` ESLint errors/warnings, `tsc --noEmit` clean, `56` prerendered HTML routes, `31` indexable URLs in `sitemap.xml` with all 3 demos excluded and `noindex, follow` intact).
- **6-Viewport & Interactive QA (`360px`, `390px`, `768px`, `1024px`, `1440px`, `1920px`):** `0` failures across all 3 demos (`overflow <= 0`, `brokenImages = 0`, `h1Count = 1`, `console = 0`, `pageErrors = 0`, all filters/modals/CSV downloads/Copy Brief/WhatsApp URL handoffs verified against `wa.me/6285169084136` without sending messages).

### D. Global Business Expansion & Complete Legal Risk Protection (`docs/legal/01`–`15`, `/en/*`, `/terms`, `/privacy`)
- **Global All-Industry Identity & 10 Solution Categories:** Broadened `enSite`, `seo.ts`, `/`, `/en/services`, `/en/about`, `/en/work`, `/en/inquiry`, `AboutPage.tsx`, and `public/llms.txt` to serve businesses worldwide across industries and sizes (`solo owners, SMBs, startups, retail, hospitality, regulated healthcare, professional services, ecommerce, specialized B2B/industrial, and enterprises`), keeping Indonesia as one core market and demos as capability examples.
- **3-Context Privacy & Full Legal/SOP System:** Upgraded public `/en/terms`, `/en/privacy`, `/id/terms`, `/id/privacy` (`Draft v1.1` exact banners + 3 data contexts + non-compliance disclaimer), `docs/legal/` (`15` cohesive files incl. 16-step lifecycle SOP, 4-archetype customer jurisdiction matrix, and 7 consolidated supporting operational record templates), and `docs/global/`. Preserved approved IDR/USD pricing, caps, 50/50 terms, and `wa.me/6285169084136`.
- **Verification:** `npm run lint`, `npm run build` (`488.01 kB`, `60` prerendered routes, `35` in `sitemap.xml`), and headless Chromium QA across 14 routes × 2 viewports passed (`failures=0`, `docs/` absent from `dist/`).

### E. Remaining Owner & Operational Items

1. **Owner & Legal Sign-Off:** Final owner confirmation on USD introductory pricing publication and legal review of `docs/global/` drafts plus client portfolio display permissions.
2. **Cross-Border Payment Settlement Setup:** Authorized adult verification and payout channel setup (invoice issuer & international wire/transfer details) for manual milestone settlement before formal international SOW execution.

---

## 5. Solo-Studio Brand, Copy, Lucide Icon System & Visual Polish Refinement (`main`)

### Summary of Concrete Fixes Applied
- **Solo Developer Brand & Voice (`EN` & `ID`):** Standardized consistent first-person singular `I` across English routes (`/`, `/en/about`, `/en/services`, `/en/services/*`, `/en/work`, `/en/pricing`, `/en/process`, `/en/inquiry`) and natural first-person `Saya Muhammad Aga Putra...` copy across Indonesian routes (`/id`, `/tentang`, `/harga-pembuatan-website`, `/jasa-*`). Updated EN & ID hero headlines, removed industry keyword lists from hero containers, and eliminated agency plural wording (`we`, `our team`, `founder`, `lead developer`, `procurement teams`) and fear-driven phrasing.
- **Indonesian `50%` Deposit Parity & Global Mapping Fixes:** Corrected `downPaymentAmount()` in `src/data/pricing.ts` and fixed `src/components/sections/Pricing.tsx` so all package cards, tables, FAQs, calculator calculations, and WhatsApp briefs match `50%` of total first-year investment (`Mini Rp100.000`, `Profil/Portofolio/Rental Rp245.000`, `Katalog Rp270.000`, `Digital Lengkap Rp350.000`). Corrected EN category mappings so general retail/F&B catalogs are not routed into Industrial RFQ (`$1,100`) and manual appointment requests are scoped by requirement rather than tied to Equipment Rental (`$1,000`).
- **Unified Lucide Iconography & Grouped Visual Families:** Migrated shared components, layouts, sections, and all English pages from `@phosphor-icons/react` to uniform `lucide-react` (`24px` canvas / `2px` stroke) and grouped the 10 solution categories in `EnSolutionGrid` into 5 contextual visual families (`Business Websites`, `Product & Retail Catalogs`, `Services & Appointments`, `Portfolio & Company Websites`, `Custom Web Applications`). Replaced the 6 identical process cards on `/en/process` with a vertical visual timeline and rewrote `EnWorkPage` case studies into plain buyer-first storytelling.
- **Public Policy Separation & Legal Draft Integrity:** Removed `NOT APPROVED FOR EXECUTION` / `BELUM DISETUJUI UNTUK EKSEKUSI` from `/en/privacy` and `/id/privacy` (`Privacy Notice` is a factual disclosure, not an executed contract) while retaining pre-review `DRAFT` controls and updating the 6-item pre-contract adult verification list in `docs/legal/02_OPERATIONAL_CHECKLIST.md`.

---

## 6. Design Engineering & Original Asset Creation Pipeline (`main`)

- **Skills Verified & Applied (`.agents/skills/`):** `design-taste-frontend`, `taste-copywriting`, `imagegen-frontend-web`, `image-to-code`, and `brandkit`.
- **Visual Direction Board & Six Standalone Horizontal References:** Generated and analyzed a dedicated `3x3` Brand Direction Board plus six standalone horizontal UI references (`Hero`, `Business-Solution Families`, `Selected Portfolio`, `Project Workflow`, `Service Pricing`, `Final Project Inquiry`) before implementation.
- **Original Contextual Photography & Live Client Desktop/Mobile Captures (`src/data/assetManifest.ts`):**
  - Generated 4 clean, watermark-free, text-free original editorial images converted with `sharp` into responsive WebP pairs under `public/images/generated/` (`studio-workspace`, `fnb-bistro`, `retail-showroom`, `consulting-studio`). Never applied to commercial client cards.
  - Captured live desktop (`1200x750`) and mobile (`480x1038`) WebP screenshots directly from the verified client domains (`fastclean.my.id`, `www.pratama-tehnik.com`, `www.wajamedan.com`, `donasi-buku.wbi.ac.id`) and wired paired `BrowserFrame` + `PhoneFrame` showcases across `/`, `/en/work`, and `/id` (`RealProjects.tsx`).
- **Custom Architecture Diagrams & Visual Refactor (`src/components/ui/VisualDiagrams.tsx`):** Built `WorkflowProcessDiagram`, `StaticVsCustomDiagram`, and `HandoverOwnershipDiagram` in `#0a343f` / `#faf9f6` / `#e7c37e`; redesigned `EnSolutionGrid` into a 5-tile asymmetric editorial bento and refactored `EnHomePage` pricing into a compact fixed-scope tier list paired with a featured Custom Web App block.
- **Frontend Stack Unification:** Installed `motion` (`motion/react`) and `sharp` (devDependency), migrated all 50+ icon modules cleanly to **`@phosphor-icons/react`** (`weight="bold"`), replaced GSAP scroll triggers in `Process.tsx`, `EnHomePage.tsx`, and `Home.tsx` cleanly with reduced-motion-aware `motion/react` (`MotionPrimitives.tsx`), deleted `src/lib/gsap.ts`, and removed both `lucide-react` and `gsap` from `package.json`.
- **Commercial, Legal & Solo-Developer Safeguards Preserved:** IDR packages (`Mini Rp200.000`, `Profil/Portofolio/Rental Rp490.000`, `Katalog Rp540.000`, `Digital Lengkap Rp700.000`) & 50% Year-1 DP formula, USD starting tiers (`$350` to `From $2,500`), zero-em-dash copy compliance, WhatsApp destination (`wa.me/6285169084136`), and `DRAFT` legal disclosures remain intact.
