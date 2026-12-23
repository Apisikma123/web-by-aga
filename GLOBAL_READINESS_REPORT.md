# GLOBAL BUSINESS & CONVERSION REDESIGN REPORT — WEB BY AGA

**Branch:** `feat/phase3-global-launch`  
**Production `main`:** Untouched (`no merge or deployment executed`)  
**Release Status:** `PHASE 3 PREVIEW READY FOR OWNER REVIEW — DO NOT MERGE OR PUBLISH TO PRODUCTION WITHOUT APPROVAL`

---

## 1. Benchmark & Usability Research Summary

### A. Indonesian Website Provider Benchmarks (Public Verified Positioning)
| Provider & URL | Target Customer | Positioning & Pricing Presentation | Inquiry & Mobile Takeaways |
|---|---|---|---|
| **Sribu** (`https://www.sribu.com/`) | UMKM & SMEs seeking freelancers | Marketplace matching with tier packages & Nego Custom Offer | Shows transparent package price anchors and guarantees clear deliverable boundaries; avoids vague "contact for quote" black boxes. |
| **Niagahoster / Hostinger ID** (`https://www.hostinger.co.id/`) | DIY UMKM & beginners | Self-serve subscription + AI builder tiers billed multi-year | Clearly separates recurring infrastructure plans—highlighting Web by Aga's differentiator (`1x build fee + client-owned domain + Rp0 Cloudflare static`). |
| **WuzzWeb / Webuzz** (`https://wuzzweb.com/`) & **SWS Digital** (`https://sws.co.id/`) | Commercial & corporate B2B | Speed-optimized clean code & custom systems; quote by blueprint | Demonstrates how corporate/technical buyers respond to engineering rigor paired with direct WhatsApp + clear project process. |

### B. International B2B Studio Benchmarks (Public Verified Guidance)
| Studio & URL | Target Customer | Positioning & Pricing Presentation | Inquiry & Hierarchy Takeaways |
|---|---|---|---|
| **Parallel** (`https://www.parallelhq.com/`) & **Transmission** (`https://www.transmissionagency.com/`) | Technical B2B & SaaS/industrial teams | Outcomes & product/service infrastructure clarity | Places core buyer problem and clear capability index near top of page; avoids generic agency clichés. |
| **Emulent** (`https://www.emulent.com/`) | B2B industrial & manufacturing | Procurement/RFQ-oriented structure & technical spec readability | Shows industrial buyers need searchable specs, explicit scope inclusions/exclusions, and friction-light RFQ capture. |
| **Independent US/EU Studios (NN/g Reference Pattern)** (`https://www.nngroup.com/articles/b2b-website-usability/`) | Cross-border B2B evaluators | Fixed-scope diagnostic/entry starting tiers + transparent custom ranges | Confirms buyers vet vendor background, real live domains, and clear budget anchors before entering sales chats. |

### C. Applied UX & Search Architecture Standards
- **Nielsen Norman Group B2B Usability** (`https://www.nngroup.com/articles/b2b-website-usability/`): Clear above-the-fold value proposition, upfront pricing benchmarks/exclusions, separated real work vs. demos, and founder transparency.
- **Baymard Institute Inline Form Validation** (`https://baymard.com/blog/inline-form-validation`): Deferred `onBlur` validation (no premature red errors), subtle `OK` confirmation markers, immediate error clearing when corrected, and preservation of all typed inputs on error.
- **Google Search Central Multilingual & `hreflang`** (`https://developers.google.com/search/docs/specialty/international/localized-versions`): Self-referencing canonicals, strictly reciprocal `id-ID` <-> `en` pairs (`RECIPROCAL_ROUTE_PAIRS`), `x-default` pointing to global `/`, no fake translations, and `noindex, follow` demos excluded from `sitemap.xml`.

---

## 2. Usability & Conversion Audit Fixes Implemented

### A. Indonesian UX Redesign (`/id` + `/harga-pembuatan-website`)
- **Restructured `/` Indonesian Experience (`src/pages/Home.tsx`):** Replaced the bloated 11-section dump (which stacked all 20 demos, multi-tab calculator, 15 add-ons, and full bento scenes on the homepage) with a focused **10-section flow**:
  1. Clear Hero (`Informasi Usaha Lebih Jelas. Pelanggan Lebih Mudah Memahami Layanan Anda.`, starting `Rp200.000`, `Lihat Harga Paket` + `Konsultasi via WhatsApp`).
  2. 4 Relatable Business Problems.
  3. 5 Main Website Solutions (`Profil Usaha`, `Jasa & Layanan Panggilan`, `Katalog Produk`, `Rental & Portofolio`, `Aplikasi Web Custom`).
  4. 3 Curated Relevant Demo Previews (`Demo Konsep · Contoh Data`).
  5. Verified Real Client Projects (`PT. Waja Mulia Indah`, `Fastclean Cleaning Service`, `Pratama Tehnik Service`, separated institutional `Wilmar Buku`).
  6. Clean 4-Card Package Price Overview (`Rp200.000 / Rp490.000 / Rp540.000 / Rp700.000` + Custom App note) matching exact `50%` total DP values (`Rp100k / Rp245k / Rp270k / Rp350k`).
  7. Simple 3-Stage Process.
  8. Payment, Revisions, Ownership & 14-Day Bug Warranty Summary.
  9. Concise 5-Item FAQ.
  10. Direct WhatsApp CTA (`FinalCta`).
- **Fixed Broken Indonesian Root Hash Anchors:** Redirected `/#kalkulator`, `/#harga`, and `/#contoh` in `PricingOverviewPage.tsx`, `ServiceLandingPage.tsx`, `DemoBar.tsx`, and `BusinessSolutions.tsx` to `/harga-pembuatan-website#kalkulator`, `/id#harga`, and `/id#contoh`. Moved the full interactive calculator (`<Pricing />` + `<AddOns />`) onto `/harga-pembuatan-website`.
- **Preserved Indonesian Pricing Single Source of Truth:** Zero changes to `pricing.ts` / `calculator.ts` amounts (`Website Mini Rp200.000`, `Profil Usaha Rp490.000`, `Katalog Produk Rp540.000`, `Paket Digital Lengkap Rp700.000`, `Custom App` starting `Rp1.940.000`; DP = `50%` of agreed total investment). Zero tax calculators or domestic tax docs added.

### B. International UX Redesign (`/`, `/en/services*`, `/en/pricing`, `/en/work`, `/en/inquiry`, `/en/demos/*`)
- **Clear Above-the-Fold Value & Shorter Hero Scroll (`Hero.tsx`, `EnHomePage.tsx`):** Shortened scroll distance (`h-[145svh] sm:h-[138vh]`) with full static fallback for `prefers-reduced-motion: reduce`; upgraded headline to *"Websites and Product Catalogs That Make Buyers Understand What You Offer."* with `"Request a Project Quote"` and `"View Selected Work"` visible immediately in first viewport.
- **Reordered 10-Section English Homepage:** Hero -> Factual Trust Strip -> 4 Service Tracks -> Commercial Case Studies -> Institutional Work (`Wilmar Buku`) clearly separated -> 3 Interactive Concept Demos -> 4-Stage Workflow -> Starting-Price Overview -> Concise FAQ -> Final Inquiry CTA.
- **Service Pages (`EnServiceDetailPage.tsx` & `src/data/en/services.ts`):** Every track answers who it serves, problems solved, deliverables, exclusions, client materials needed, process, starting price boundaries, and scope-growth rules with direct demo links.
- **Language Switcher & Reciprocal `hreflang` (`src/data/i18n.ts`):** Added `/harga-pembuatan-website` <-> `/en/pricing` to reciprocal pairs and mapped un-paired routes (e.g., `/jasa-website-umkm` -> `/en/services/business-websites`) cleanly for switcher navigation without polluting `hreflang`.
- **Conversion Measurement (`src/lib/analytics.ts`):** Added privacy-safe typed events (`primary_cta_click`, `whatsapp_click`, `service_page_view`, `pricing_cta_click`, `inquiry_form_start`, `inquiry_submission_success`, `brief_copied_or_downloaded`) with zero PII.

---

## 3. Proposed International USD Pricing Presentation (Phase 3 Preview — Hold Before Production)

Staged on `/en/pricing` and `/` strictly with explicit boundaries (owner approval & legal/currency review required prior to merging to production `main`):

| Service Track | Proposed Starting Price | Strictly Bounded Scope & Caps | Sustainability & Commercial Verification |
|---|---|---|---|
| **Business Launch Website** | **`$350`** | `1` landing page, max `6` sections, responsive, core info, contact CTA, basic SEO, `2` minor revisions. | `~10 hrs` (`$35.00/hr` gross; `~$33/hr` net after ~5% FX/fee). Sustainable bounded starter build. |
| **Business Growth Website** | **`$750`** | Max `5` pages, structured company profile & project showcase (max `12` projects), `3` minor revisions, source handover. | `~20 hrs` (`$37.50/hr` gross). Covers Schema/OG/prerender cleanly within fixed page cap. |
| **Industrial Catalog & RFQ** | **`$1,100`** | Max `25` SKUs, max `5` categories, search & category filters, spec view, multi-item RFQ brief builder, `3` minor revisions. **No ERP sync, checkout, or unlimited SKUs.** | `~28 hrs` (`$39.29/hr` gross). Static JSON + WebP avoids recurring runtime costs. |
| **Equipment Rental Website** | **`$1,000`** | Max `20` rental units, max `4` categories, capacity/spec cards, rental terms, availability inquiry brief, `3` minor revisions. **No live calendar or inventory locking.** | `~26 hrs` (`$38.46/hr` gross). Dispatch-inquiry focus avoids backend database complexity. |
| **Custom Business Web Application** | **`From $2,500`** | Custom quote only after written Functional Spec & SOW. Minimum MVP floor: `1` core workflow, role auth (max `2` roles), SQL DB (max `4` entities). **No unlimited features/integrations.** | `~65–70 hrs` baseline (`$35.71–$38.46/hr` gross). Larger workflows expand strictly via separate written quotations. |

---

## 4. Inquiry Form & Serverless Delivery Status (`/en/inquiry` + `api/inquiry.ts`)

- **Required Fields:** Name, Work Email, Country, Service Required, Short Project Description (`>= 20` chars). **Optional:** Business Name, Budget, Expected Timeline.
- **Server Endpoint (`api/inquiry.ts`):** Reads `RESEND_API_KEY`, `INQUIRY_TO_EMAIL`, and `INQUIRY_FROM_EMAIL` strictly from environment variables (zero hardcoded secrets), enforces field validation, honeypot (`website_url`), timing check, and IP rate limits.
- **Delivery Status:** Resend API environment variables (`RESEND_API_KEY`, `INQUIRY_TO_EMAIL`, `INQUIRY_FROM_EMAIL`) are **not yet configured on Vercel**. Until provided and verified by the owner, the endpoint returns `configured: false` cleanly and `/en/inquiry` presents **"Prepared Locally — Automatic Email Not Connected"** alongside working **Copy Brief**, **Download Brief (.txt)**, optional WhatsApp, and Instagram DM without ever showing a false `"Sent"` claim.

---

## 5. QA, Browser E2E, Screenshots & Performance Results

All automated checks ran cleanly after the final edit on branch `feat/phase3-global-launch`:
- **ESLint:** Passed (`LINT_OK`, `0` errors)
- **TypeScript (`tsc --noEmit`):** Passed (`TSC_OK`, `0` errors)
- **Vite Production Build (`vite build`):** Passed (`VITE_OK`, main bundle `549.34 kB`)
- **Prerender (`scripts/prerender.mjs`):** `56` routes prerendered (`31` URLs in `sitemap.xml`, concept demos strictly `noindex, follow` & excluded)
- **API Unit Test (`test_api.mts`):** Invalid payload (`400`), honeypot (`400`), and unconfigured env fallback (`200 { ok: false, delivered: false, configured: false }`) verified.
- **Headless Chrome E2E & Persona Tests (`verify_phase3_redesign.mjs` — `40/40 PASS`):**
  - Viewports `1440x900` (`/` & `/id`), `1024x768` (`/en/pricing`), `768x1024` (`/en/inquiry`), and `390x844` (`/`, `/id`, `/harga-pembuatan-website`): **`overflow=false`**, **`broken=0`**, **`navWraps=false`**, **`ctaInFirstScreen=true`**.
  - `prefers-reduced-motion: reduce`: Hero collapses cleanly to static `900px` single-viewport section.
  - **Persona A (ID Owner):** Verified ID value prop (`Rp200.000`), calculator switch to `Katalog Produk` (`Rp540.000` / `DP Rp270.000` prefilled into `wa.me`), and demo disclosure.
  - **Persona B (EN Industrial Supplier):** Verified `$1,100` / `25 SKUs` scope, `PT. Waja Mulia Indah` & `Wilmar Buku` separation, live `Valve` catalog demo filter (`1` item), and exact `"Concept Demonstration · Sample Data · Not a Commercial Client Project"` label.
  - **Persona C (Equipment Rental):** Verified manual dispatch confirmation vs. live slot locking on service & demo pages, Baymard validation on `/en/inquiry` (`noPrematureErrors=true`, `liveClearedErrors=true`, `hasBrief=true`).
  - Language switcher (`ID <-> EN`) reciprocal checks & zero runtime console/network failures (`console=0 page=0 failed=0`).
- **Chrome Paint / A11y Audit (`verify_perf_a11y.mjs`):**
  - `/` (`FCP 308ms`, `load 293ms`), `/id` (`FCP 152ms`, `load 95ms`), `/en/pricing` (`FCP 128ms`, `load 108ms`), `/en/inquiry` (`FCP 64ms`, `load 52ms`), `/harga-pembuatan-website` (`FCP 112ms`, `load 87ms`); `h1Count=1`, `landmarksOk=true`, `missingAlts=0`, `imgsMissingDims=0`.
- **Visual Screenshots Captured & Inspected:** `en-home-1440.png`, `id-home-1440.png`, `en-pricing-1024.png`, `en-inquiry-768.png`, `en-home-390.png`, `id-home-390.png`, `id-harga-390.png`, `persona-a-id-home.png`, `persona-a-calculator.png`, `persona-c-rental-demo.png`, `persona-c-inquiry-ready.png` (under session artifacts `screenshots_redesign/`).

---

## 6. Remaining Owner Inputs Before Production Release (`main`)

1. **USD Launch Pricing Approval:** Explicit owner confirmation to keep `$350 / $750 / $1,100 / $1,000 / From $2,500` live on `/en/pricing` and `/` (plus pre-launch cross-border legal review of `docs/global/*`).
2. **Real Email Delivery Env Vars:** Provide & set `RESEND_API_KEY`, `INQUIRY_TO_EMAIL`, and verified `INQUIRY_FROM_EMAIL` in Vercel Project Settings so `/api/inquiry` switches cleanly from local brief mode to live email delivery.
3. **Authorized Adult & Payment Account Setup:** Confirm authorized adult contracting signatory and eligible payout channel (`Direct SWIFT` / `Payoneer`) prior to formalizing any paid overseas SOW.
4. **Portfolio Display Sign-Off:** Confirm written display permission for named client websites where archival record warrants formal confirmation.
