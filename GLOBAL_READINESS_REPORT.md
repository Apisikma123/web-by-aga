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

## 4. Inquiry Form & WhatsApp-First Delivery (`/en/inquiry`)

- **WhatsApp-First Contact Decision:** Removed `/api/inquiry.ts` and all `RESEND_API_KEY` server dependencies so there is zero dead mail code or active-email claim. Email remains solely a future option if later desired.
- **Required Fields:** Name, Contact Email, Country, Service Required, Short Project Description (`>= 20` chars). **Optional:** Business Name, Budget, Expected Timeline.
- **UX & Validation:** Preserved Baymard `onBlur` inline validation, honeypot (`website_url`), timing check, zero premature red errors, clean **"Continue to WhatsApp"** primary CTA, pre-CTA explanation stating WhatsApp opens with prefilled text and the visitor presses **Send** inside WhatsApp, and a **Copy Project Brief** button alongside optional Instagram DM. Never shows false `"sent"` or `"submitted"` badges before visitor sends.
- **URL Safety (`buildWhatsAppUrl`):** All inputs reuse the existing `siteConfig` / obfuscated WhatsApp number (`628...`), properly encode special characters/spaces/newlines via `encodeURIComponent`, and cap raw URL messages safely (`<= 1,950` chars with clear truncation pointer to **Copy Project Brief** for oversized 3,000-char descriptions).

---

## 5. QA, Browser E2E, Screenshots & Performance Results

All automated checks ran cleanly after the final edit on branch `main`:
- **ESLint:** Passed (`LINT_OK`, `0` errors)
- **TypeScript (`tsc --noEmit`):** Passed (`TSC_OK`, `0` errors)
- **Vite Production Build (`vite build`):** Passed (`VITE_OK`, `56` routes prerendered via `scripts/prerender.mjs`, `31` URLs in `sitemap.xml`)
- **Headless Chrome E2E & WhatsApp-First QA (`verify_phase3_redesign.mjs`):**
  - Viewports `1440x900` (`/` & `/id`), `1024x768` (`/en/pricing`), `768x1024` (`/en/inquiry`), and `390x844` (`/`, `/id`, `/harga-pembuatan-website`, `/en/inquiry`): **`overflow=false`**, **`broken=0`**, **`navWraps=false`**, **`ctaInFirstScreen=true`**.
  - Verified `/en/inquiry` WhatsApp handoff on desktop (`1440px`) and mobile (`390px`) including exact destination number (`wa.me/628...`), structured brief fields (`Name`, `Business`, `Reply Email`, `Country`, `Selected Service`, `Budget`, `Expected Timeline`, `Project Description`), special characters (`& ? # + /`), spaces, long message truncation safety, `Copy Project Brief`, and zero false `"sent"` / `"submitted"` text.
  - Verified Indonesian & Global CTAs (`Persona A`, `Persona B`, `Persona C`), language switcher reciprocal pairs, `prefers-reduced-motion`, and zero console/network errors (`console=0 page=0 failed=0`).
- **Chrome Paint / A11y Audit (`verify_perf_a11y.mjs`):** Verified fast FCP (`64ms–308ms`), single `<h1>` per route, landmarks, and image dimensions.

---

## 6. Remaining Owner Inputs & Future Options

1. **USD Launch Pricing Approval:** Owner review & cross-border legal review of `docs/global/` (`PROJECT_AGREEMENT_DRAFT.md`, `PRIVACY_POLICY_DRAFT.md`, `TERMS_OF_SERVICE_DRAFT.md`) and client portfolio publication permissions.
2. **Authorized Adult & Payout Setup:** Authorized adult signatory & cross-border payout channel onboarding (`Direct SWIFT` / `Payoneer`) prior to formalizing paid international agreements.
3. **Optional Future Email Path:** If direct automated email delivery is ever desired later, configure a verified transactional mail endpoint and domain credentials separately (not required under current WhatsApp-first routing).
