# PRODUCTION CONSISTENCY & TRUST FIX REPORT

**Project:** `web-by-aga` (`https://web-by-aga.vercel.app`)
**Branch:** `main`
**Scope:** Focused production consistency & trust hotfix (no redesign, no Phase 3 features).

---

## 1. Inconsistencies Found

1. **Katalog Produk Pricing Mismatch (`Rp490.000` vs `Rp540.000`)**
   - `PKG_KATALOG_PRODUK` in `src/data/pricing.ts` had `price: 450000` (`Rp490.000` year-1 total, `DP Rp225.000`) instead of `price: 500000` (`Rp540.000` year-1 total, `DP Rp270.000`).
   - Duplicate/hardcoded `Rp490.000` or `Rp225.000` references appeared in `src/data/content.ts`, `src/data/guides.ts`, `src/data/servicePages.ts`, `src/data/seo.ts`, `src/pages/AboutPage.tsx`, and `src/pages/PricingOverviewPage.tsx`.
2. **Payment Terms / DP Calculation Wording**
   - Public Indonesian copy contained stale wording stating the 50% deposit was calculated only from the service fee (`DP 50% jasa`, `DP 50% murni dari jasa`, `DP tetap 50% murni dari investasi jasa pembuatan`, `DP 50% murni dari harga jasa`, `50% dari kesepakatan jasa`) across `index.html`, `src/data/pricing.ts`, `src/components/sections/OverviewBento.tsx`, `src/components/sections/Pricing.tsx`, and `src/components/sections/Faq.tsx`.
3. **Unconfirmed Add-On Prices**
   - `Website Care Lite` (`ADD_SERVER_CARE`) had a conflicting `Rp100.000/bulan` amount in `src/data/pricing.ts`, `src/data/content.ts`, `src/data/guides.ts`, `src/pages/PricingOverviewPage.tsx`, `src/pages/ServiceLandingPage.tsx`, and `src/components/sections/Pricing.tsx`.
   - `Video Animasi Storytelling` (`ADD_VIDEO_STORY_1/3/5/10`) had conflicting `Rp25.000–Rp200.000` amounts in `src/data/pricing.ts`.
4. **AgaOps Portal Dashboard Sample Data Disclosure**
   - `AgaOps Portal` in `src/components/sections/OverviewBento.tsx` and `src/pages/demos/CustomApp.tsx` displayed revenue, growth, target, and active branch numbers without the explicit `"Concept Dashboard · Sample Data · Not Actual Client Results"` disclosure.
5. **Wilmar Buku Portfolio Classification Accuracy**
   - `src/data/portfolio.ts` and `src/data/en/site.ts` needed explicit non-commercial academic / PKL institutional context wording without implying paid commercial client status or institutional endorsement.

---

## 2. Files Changed

- `web-by-aga/index.html`
- `web-by-aga/src/data/pricing.ts`
- `web-by-aga/src/lib/calculator.ts`
- `web-by-aga/src/components/sections/AddOns.tsx`
- `web-by-aga/src/components/sections/Pricing.tsx`
- `web-by-aga/src/components/sections/OverviewBento.tsx`
- `web-by-aga/src/components/sections/Faq.tsx`
- `web-by-aga/src/pages/PricingOverviewPage.tsx`
- `web-by-aga/src/pages/AboutPage.tsx`
- `web-by-aga/src/pages/ServiceLandingPage.tsx`
- `web-by-aga/src/pages/demos/CustomApp.tsx`
- `web-by-aga/src/data/content.ts`
- `web-by-aga/src/data/guides.ts`
- `web-by-aga/src/data/servicePages.ts`
- `web-by-aga/src/data/seo.ts`
- `web-by-aga/src/data/portfolio.ts`
- `web-by-aga/src/data/en/site.ts`

---

## 3. Before / After Price Values

| Item | Before | After |
| :--- | :--- | :--- |
| **Website Mini (Year 1 Total)** | `Rp200.000` | `Rp200.000` (preserved) |
| **Profil Usaha (Year 1 Total)** | `Rp490.000` | `Rp490.000` (preserved) |
| **Katalog Produk (Year 1 Total)** | `Rp490.000` (`price: 450000`) | `Rp540.000` (`price: 500000` + `.my.id` `Rp40.000`) |
| **Paket Digital Lengkap (Year 1 Total)** | `Rp700.000` | `Rp700.000` (preserved) |
| **Kost & Rental (Year 1 Total)** | `Rp490.000` | `Rp490.000` (preserved) |
| **Website Care Lite (`ADD_SERVER_CARE`)** | `Rp100.000/bulan` | `By Request` (`priceByRequest: true`, excluded from numeric total) |
| **Video Animasi Storytelling (1/3/5/10)** | `Rp25.000–Rp200.000` | `By Request` (`priceByRequest: true`, excluded from numeric total) |

---

## 4. Payment Calculation Verification

All public Indonesian fixed-scope package tables, FAQs, calculator totals, and WhatsApp prefilled messages now calculate the **50% deposit from the total agreed first-year project investment** and **50% remaining before launch/handover**:

| Package | Year-1 Total | DP 50% (Awal) | Pelunasan 50% (Sebelum Live) |
| :--- | :--- | :--- | :--- |
| **Website Mini** | `Rp200.000` | `Rp100.000` | `Rp100.000` |
| **Profil Usaha** | `Rp490.000` | `Rp245.000` | `Rp245.000` |
| **Katalog Produk** | `Rp540.000` | `Rp270.000` | `Rp270.000` |
| **Paket Digital Lengkap** | `Rp700.000` | `Rp350.000` | `Rp350.000` |

- `buildCalculatorWaMessage` in `src/lib/calculator.ts` excludes `priceByRequest` add-ons from numeric totals and outputs `${a.name} (By Request)`.
- Custom Web Application milestones remain governed by written quotation/SOW.

---

## 5. Portfolio & Demo Wording Corrections

1. **AgaOps Portal (`OverviewBento.tsx` & `demos/CustomApp.tsx`):**
   - Added prominent `"Concept Dashboard · Sample Data · Not Actual Client Results"` disclosure banner/badge readable on desktop and mobile; replaced `"Live"` badge in the iPhone preview scene with `"Sample Data"`.
2. **Wilmar Buku (`src/data/portfolio.ts` & `src/data/en/site.ts`):**
   - Indonesian entry retains `Proyek Institusi / Akademik (PKL)` status with explicit non-commercial academic/PKL context and no implication of paid commercial client status or institutional endorsement.
   - English entry states non-commercial academic/PKL institutional portal context and role performed without claiming paid commercial engagement or endorsement.

---

## 6. Test & Verification Results

- **ESLint (`node ./node_modules/eslint/bin/eslint.js .`):** Passed (`LINT_OK`, exit code 0).
- **TypeScript (`node ./node_modules/typescript/bin/tsc --noEmit`):** Passed (`TSC_OK`, exit code 0).
- **Production Build (`node ./node_modules/vite/bin/vite.js build`):** Passed (`VITE_OK`, exit code 0).
- **Prerender (`node scripts/prerender.mjs`):** Passed — `Prerendered 56 routes (31 in sitemap.xml, external cached CSS) -> https://web-by-aga.vercel.app`.
- **Hotfix Audit (`verify_hotfix.mjs`):** All checks passed:
  - `Prerendered HTML Count | count=57`
  - `No stale Katalog Produk Rp490.000 across dist`
  - `No stale DP-only-on-service-fee wording across dist`
  - `No conflicting Website Care Lite Rp100.000 across dist`
  - `Katalog Rp540.000` verified in `id/index.html`, `harga-pembuatan-website/index.html`, `jasa-website-katalog-produk/index.html`, and `panduan/katalog-produk-vs-toko-online/index.html`
  - `AgaOps sample disclosure` verified in `id/index.html` and `demo/custom-app/index.html`
  - `Wilmar Buku ID` & `Wilmar Buku EN` accurate non-commercial PKL context verified
  - Preserved routes verified: `index.html` (`lang=en`, `index, follow`), `id/index.html` (`lang=id`, `index, follow`), `en/work`, `en/pricing`, `en/process`, `en/inquiry`, and 3 EN demos (`noindex, follow`)
- **Headless Browser QA (`verify_phase2_qa.mjs`):** All checks passed:
  - SSR & sitemap exclusions verified
  - Desktop refresh & mobile `390px` layout checks passed (`overflow=false`, `broken=0`, `header=73`, `navWraps=false`)
  - Work classification tabs, Industrial Catalog demo filter, Inquiry brief builder, and Indonesian route preservation passed
  - `Zero Failed Assets & Console Errors | failedReqs=0 console=0 page=0`

---

## 7. Remaining Blockers (Out of Hotfix Scope / Phase 3)

- **Automated Email Delivery:** `/en/inquiry` continues to operate as a local Validated Project Brief Builder with honest disclosure until Phase 3 email/SMTP/API infrastructure is configured.
- **Draft USD Pricing:** International USD pricing remains in draft research status (`PHASE2_PRICING_RESEARCH.md`) and is not published on `/en/pricing` pending owner approval.
- **By Request Add-On Pricing:** `Website Care Lite` and `Video Animasi Storytelling` remain labeled `By Request` until single owner-approved prices are finalized.
