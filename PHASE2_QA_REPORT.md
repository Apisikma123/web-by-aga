# PHASE 2 QA REPORT — Web by Aga Global

**Branch:** `feat/phase2-trust-conversion` (branched from `main` at `071e22e`, preserving Phase 1 `da87afa` + root-EN alignment)  
**Production Branch (`main`):** Untouched  
**QA Date:** 2026-12-23

---

## 1. Build, Type Check & Lint Results
- `eslint .` (`LINT_OK`): **PASS** (`0` errors, `0` warnings)
- `tsc --noEmit` (`TSC_OK`): **PASS** (`0` TypeScript errors)
- `vite build` (`VITE_OK`): **PASS** (`6271` modules transformed)
- `node scripts/prerender.mjs`: **PASS** (`56` prerendered routes, `31` indexable URLs in `dist/sitemap.xml`)

---

## 2. Static SEO, Canonical, `hreflang` & Safeguard Checks (`17/17 PASS`)
- Root `/` (`lang="en"`, self-canonical, `hreflang="id-ID,en,x-default"`): **PASS**
- Indonesian `/id` (`lang="id"`, self-canonical, `hreflang="id-ID,en,x-default"`): **PASS**
- Phase 2 English routes (`/en/work`, `/en/services`, `/en/services/*`, `/en/pricing`, `/en/process`, `/en/about`, `/en/inquiry`): **PASS** (`index, follow`, valid canonical & `hreflang`)
- 3 English Concept Demos (`/en/demos/industrial-catalog`, `/en/demos/equipment-rental`, `/en/demos/contractor`): **PASS** (`noindex, follow`, excluded from `sitemap.xml`)
- English 404 (`en/404.html`): **PASS** (`noindex, nofollow`, no canonical)
- **Pricing Safeguard:** `0` unapproved USD dollar amounts (`$450`, `$850`, `$1,100`, `$2,400`, etc.) present in any public HTML/UI (`usd=false` across all English routes).
- **Copy Safeguard:** `0` em dashes (`—`) across all English UI routes (`emDash=false`).

---

## 3. Headless Chromium QA Across Desktop (`1440px`) & Mobile (`390px`) (`20/20 PASS`)
- **Direct Load & Browser Refresh:** Tested `/`, `/en/work`, `/en/services`, `/en/pricing`, `/en/process`, `/en/about`, `/en/inquiry`, `/en/demos/industrial-catalog`, `/en/demos/equipment-rental`, `/en/demos/contractor` — all refreshed cleanly with `header=73px`, single-line nav (`navWraps=false`), `overflow=false`, `brokenImgs=0`.
- **Portfolio Classification Tabs (`/en/work`):** Verified `Commercial Clients (3)`, `Institutional (1)`, and `Concept Demos (3)` tabs isolate sections accurately (`commOnly=true`, `demosOnly=true`).
- **Interactive Concept Demo (`/en/demos/industrial-catalog`):** Search filter (`"Helmet"`) filtered SKU cards accurately (`cardCount=1`).
- **Validated Project Brief Builder (`/en/inquiry?service=industrial-product-catalogs`):**
  - Service dropdown preselected from `?service=` parameter (`industrial-product-catalogs`).
  - Empty submission triggered accessible validation alert (`role="alert"`).
  - Valid submission generated structured brief (`PROJECT INQUIRY BRIEF: WEB BY AGA`), labeled `Brief Prepared Locally (Not Auto-Sent)`, and disclosed honestly that automated email delivery is not connected yet.
- **Indonesian Regression Check:** `/id` (`lang="id"`, `overflow=false`) and `/harga-pembuatan-website` (`Rp200.000` pricing intact) verified untouched.
- **Mobile `390x844` Check:** `/en/work`, `/en/pricing`, `/en/process`, `/en/inquiry`, `/en/demos/equipment-rental` all passed with `overflow=false`, `brokenImgs=0`.
- **Runtime Hygiene:** `failedReqs=0`, `consoleErrors=0`, `pageErrors=0`.

---

## 4. Known Scope Boundaries & Phase 3 Handoff
- **Inquiry Email Delivery:** Intentionally runs as a local Validated Project Brief Builder (with Copy Brief + optional WhatsApp + Instagram DM handoff) until email/SMTP credentials are configured in Phase 3.
- **USD Pricing:** Kept in internal draft (`PHASE2_PRICING_RESEARCH.md`); `/en/pricing` uses inquiry-based quoting until explicit owner approval.
- **Business Templates:** Stored internally in `docs/templates/` (`INTERNAL DRAFT — NOT LEGALLY REVIEWED`) for legal review in Phase 3.
