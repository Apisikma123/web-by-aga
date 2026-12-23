# PHASE 2 AUDIT — Web by Aga Global

**Branch:** `feat/phase2-trust-conversion` (branched from `main` at `071e22e`)  
**Production Baseline:** `https://web-by-aga.vercel.app/` (root `/` English, `/id` Indonesian, `/en` -> `/` 308 redirect)  
**Audit Date:** 2026-12-23

---

## 1. Existing Assets, Routes & Architecture

### English Routes (Live from Phase 1 + Root Alignment)
- `/` -> `EnHomePage` (`lang="en"`, `og:locale="en_US"`, `hreflang`: `id-ID` -> `/id`, `en` -> `/`, `x-default` -> `/`)
- `/en/about` -> `EnAboutPage` (reciprocal with `/tentang`)
- `/en/services` -> `EnServicesPage`
- `/en/services/business-websites` -> `EnServiceDetailPage` (reciprocal with `/jasa-website-company-profile`)
- `/en/services/industrial-product-catalogs` -> `EnServiceDetailPage` (reciprocal with `/jasa-website-katalog-produk`)
- `/en/services/equipment-rental-websites` -> `EnServiceDetailPage`
- `/en/services/custom-business-web-applications` -> `EnServiceDetailPage`
- `/en` -> `308` redirect to `/` (`vercel.json` + React Router `<Navigate>`)
- `/en/*` unknown -> `EnNotFound` (`dist/en/404.html`, `noindex, nofollow`)

### Indonesian Routes (Strict Freeze — Must Remain Untouched)
- `/id`, `/jasa-website-umkm`, `/jasa-website-company-profile`, `/jasa-website-katalog-produk`, `/jasa-landing-page`, `/harga-pembuatan-website`, `/tentang`, `/panduan`, `/panduan/:slug`, `/404`, and 20 `/demo/*` routes (`noindex, follow`).

### Design System & Component Inventory
- **Tokens (`src/styles/globals.css`):** Deep Petrol `#06181e`, Forest Teal `#0a343f`, Accent Champagne Gold `#e7c37e` (dark) / `#8d5818` (light), Paper `#faf9f6`, Mist `#eef3f4`, Line `#d6e0e2`, Ink `#0b1e24` / `#465b62`.
- **Fonts (self-hosted `.woff2`):** `Bricolage Grotesque` (display), `Manrope` (body).
- **Icons (EN tree):** `@phosphor-icons/react` (no raw emojis, no mixed icon libraries).
- **Shared Visual Assets (`public/images/`):**
  - Hero scroll sequence: `/images/hero/seq-hd/` (94 frames) & `/images/hero/seq-mob/` (64 frames).
  - Verified project screenshots: `fastclean.webp`, `pratama-tehnik.webp`, `waja-mulia-indah.webp`, `wilmarbuku.webp`.
  - Concept demo assets: `demos/industrial-catalog/hero.webp`, `demos/alat-berat/hero.webp`, `demos/contractor/hero.webp`, `demos/contractor/renovation.webp`, `demos/contractor/team.webp`.

---

## 2. Portfolio Classification Audit (`src/data/portfolio.ts`)

| Project | Classification | Publication Status | Verified Facts Only |
|---|---|---|---|
| **PT. Waja Mulia Indah** | Commercial Client | `PUBLIC` | Medan B2B metal supplier (`wajamedan.com`). Recovered abandoned HTML/PHP/CSS site, built product catalog (Stainless Steel, Aluminium, Brass, Copper), WebP optimization, updated B2B sales routing. |
| **Fastclean Cleaning Service** | Commercial Client | `PUBLIC` | Semarang residential & commercial cleaning (`fastclean.my.id`). Next.js, TypeScript, Tailwind CSS on Cloudflare Pages static hosting; service tiers, coverage area, mobile inquiry flow. |
| **Pratama Tehnik Service** | Commercial Client | `PUBLIC` | DKI Jakarta field technical repair (`pratama-tehnik.com`). Next.js 16, React 19, TypeScript, Tailwind CSS, Schema.org LocalBusiness; issue diagnostics & 5-municipality coverage. |
| **Wilmar Buku** | Institutional / Academic Project | `PUBLIC` | Politeknik Wilmar Bisnis Indonesia (`donasi-buku.wbi.ac.id`, `.ac.id`). Laravel 13, Tailwind CSS, Alpine.js, Laravel Reverb (WebSocket), MySQL; Google OAuth 2.0, real-time tracking, automated PDF reports. |
| BKJ Group, WBI Inventaris, GEN LABS, Grow a Garden | Internal Projects | `INTERNAL_ONLY` | Excluded from public international portfolio. |
| CINTA Konseling, FOODIFY | Unverified Projects | `UNVERIFIED` | Excluded from public international portfolio. |
| 20 Indonesian `/demo/*` pages | Concept Demonstrations | `PUBLIC` (`noindex`) | Clearly labeled `Demo Konsep`. 3 industrial/B2B tracks (`industrial-catalog`, `alat-berat`, `contractor`) will have dedicated English interactive concept demos in Phase 2 (`/en/demos/*`). |

---

## 3. Missing Content, Infrastructure & Evidence Gaps

1. **Case Study Depth:** Phase 1 only renders short summaries (`enVerifiedProjects`). Phase 2 needs dedicated structured case study breakdowns (`Challenge`, `Scope & Decisions`, `Architecture & Stack`, `Outcome`, `Live Verification Link`) using strictly verified facts from `portfolio.ts` (zero invented ROI/traffic numbers or testimonials).
2. **English Interactive Concept Demos:** Currently clicking concept previews on `/` routes to service pages rather than interactive English demos. Phase 2 needs 3 interactive English demos (`/en/demos/industrial-catalog`, `/en/demos/equipment-rental`, `/en/demos/contractor`) clearly marked `Concept Demonstration · Sample Data`.
3. **Service Scope Boundaries & Exclusions:** Phase 1 service pages lack explicit `Deliverables` vs `Out of Scope / Exclusions`, `Client Inputs Needed`, `Optional Add-ons`, and `Estimated Delivery Process`.
4. **Trust, Workflow & Agreement Explanation:** Phase 1 `/en/about` mentions founder and remote base, but lacks detailed sections for: Why Work With Web by Aga, How We Work, Project Process, Project Scope, Revisions & Scope Changes, Ownership & Handover, Support & Warranty, and Client Agreement Process.
5. **Inquiry Delivery Infrastructure (CRITICAL BLOCKER AUDIT):**
   - Inspected `package.json`, `vercel.json`, `src/config/site.ts`, `src/lib/analytics.ts`, and `.env*`:
     - **No `.env` files**, **no `/api/` directory**, **no email/SMTP/Resend/Formspree dependency**, **no public studio email address** configured in codebase.
     - `vercel.json` CSP sets `connect-src 'self' https://www.google-analytics.com https://region1.google-analytics.com https://vitals.vercel-insights.com; form-action 'self';`.
   - **Result:** Automated server-side email delivery is **currently unconfigured**. In Phase 2:
     - Never fake a `"Sent!"` email state.
     - Build the full validated accessible Project Inquiry Form (with optional `VITE_INQUIRY_ENDPOINT` support if an endpoint is configured), and when no email backend is configured, generate a verified **Structured Project Brief** (copy-to-clipboard + optional WhatsApp / Instagram DM handoff) while honestly stating that direct automated email delivery awaits Phase 3 email/SMTP setup.
6. **USD Pricing:** No approved international USD pricing exists yet (`PHASE2_PRICING_RESEARCH.md` keeps proposed USD prices in `DRAFT` until owner approval; public UI uses transparent scope & custom quotation language unless approved).

---

## 4. Recommended Phase 2 Page Structure & Routes

- `/` — English Home (keep Phase 1 photo sequence hero; link cleanly to `/en/work`, `/en/services`, `/en/pricing`, `/en/inquiry`)
- `/en/work` (or `/en/portfolio`) — International Portfolio & Case Studies (3 distinct tabs/sections: Commercial Clients, Institutional Project, Concept Demonstrations)
- `/en/services` & `/en/services/:slug` — Updated with full Deliverables, Scope Boundaries/Exclusions, Optional Add-ons, Delivery Process, and Client Inputs Required
- `/en/pricing` — Scope & Pricing Overview (Draft-safe: explains fixed-scope vs custom app model, milestone structure 50/50, what affects pricing, and approved USD prices *only* if approved before build, otherwise inquiry-based transparent tiers)
- `/en/process` (or integrated cleanly across `/en/about` + `/en/process`) — Trust, Remote Workflow, Agreement Process, Revisions, Ownership & Handover, 14-day Bug Warranty, and FAQ
- `/en/inquiry` — Dedicated English Project Inquiry Page (Name, Business Name, Email, Country, Service Required, Project Description, Optional Budget Range, Optional Timeline, Privacy Notice, Spam Honeypot + Submission/Brief Fallback)
- `/en/demos/industrial-catalog`, `/en/demos/equipment-rental`, `/en/demos/contractor` — 3 Interactive English Concept Demos (`noindex, follow`)
- `docs/templates/` (internal repo files only, not public routes):
  - `01_PROJECT_PROPOSAL_DRAFT.md`
  - `02_STATEMENT_OF_WORK_DRAFT.md`
  - `03_PROJECT_AGREEMENT_DRAFT.md`
  - `04_INVOICE_DRAFT.md`
  - `05_HANDOVER_CHECKLIST_DRAFT.md`

---

## 5. Technical Risks & Dependencies

1. **CSP (`vercel.json`):** If an external form endpoint (e.g., Formspree) is added later, `connect-src` in `vercel.json` must explicitly allowlist that domain, or a same-origin Vercel Function (`/api/inquiry`) must be used.
2. **Prerendering (`scripts/prerender.mjs` & `src/data/seo.ts`):** Every new public English route (`/en/work`, `/en/pricing`, `/en/process`, `/en/inquiry`) must be added to `prerenderRoutes` and `sitemap.xml`; `/en/demos/*` must carry `noindex, follow` and `sitemapPriority: null`.
3. **Indonesian Route Isolation:** Zero edits to Indonesian route paths, pricing numbers (`pricing.ts`), or existing `/demo/*` files.
4. **Unapproved Pricing Guard:** Never render draft USD prices in public JSX until human owner explicitly approves `PHASE2_PRICING_RESEARCH.md`.
