> **DRAFT — INTERNAL IMPLEMENTATION & QA RECORD**  
> Summarizes the technical legal-risk audit, documentation suite under `docs/legal/`, public draft pages, and production verification results for Web by Aga (`2026-12-23`).

# 14 — LEGAL RISK & BUSINESS PROTECTION IMPLEMENTATION & QA REPORT

---

## 1. Documentation & Template Deliverables (`docs/legal/`)
| File | Scope Covered | Review Status |
|---|---|---|
| `01_LEGAL_RISK_REGISTER.md` | 14 verified findings (`RR-01`–`RR-14`) across routes, contracts, pricing, privacy, IP, and security | Internal Audit (`counsel + adult sign-off required`) |
| `02_MASTER_SERVICES_AGREEMENT_DRAFT.md` | 29-clause MSA (`contracting capacity, SOW precedence, 50/50 payment, proportionate refund, IP, bounded 14d warranty, capped liability w/ mandatory-law carve-out`) | `DRAFT — REQUIRES COUNSEL & ADULT REVIEW` |
| `03_STATEMENT_OF_WORK_TEMPLATE_DRAFT.md` | Reusable SOW form + complete verified scope matrix (`9 ID packages`, `5 Global tiers`, exact caps & exclusions) | `DRAFT — REQUIRES COUNSEL & ADULT REVIEW` |
| `04_CHANGE_REQUEST_TEMPLATE_DRAFT.md` | Written Change Request form recording scope, fee, schedule & deliverable impact | `DRAFT — REQUIRES COUNSEL & ADULT REVIEW` |
| `05_PAYMENT_AND_REFUND_POLICY_DRAFT.md` | Payment verification, invoices, third-party fees, late suspension, proportionate cancellation refund, chargeback evidence, FX/currency procedure | `DRAFT — REQUIRES COUNSEL & ADULT REVIEW` |
| `06_PRIVACY_AND_DATA_PROTECTION_DRAFT.md` | Full technical data inventory (`EnInquiryPage` -> `wa.me/6285169084136`, Vercel logs, off-by-default GA4, `CustomApp` `localStorage`), retention & DSAR | `DRAFT — REQUIRES COUNSEL & ADULT REVIEW` |
| `07_WEBSITE_TERMS_EN_DRAFT.md` | English Website Terms source draft matching `/en/terms` | `DRAFT — REQUIRES COUNSEL & ADULT REVIEW` |
| `08_WEBSITE_TERMS_ID_DRAFT.md` | Indonesian Website Terms source draft matching `/id/terms` | `DRAFT — REQUIRES COUNSEL & ADULT REVIEW` |
| `09_IP_AND_THIRD_PARTY_ASSET_POLICY_DRAFT.md` | 8-category asset matrix (`Client`, `Custom`, `Background IP`, `OSS`, `Paid Commercial`, `Stock/Fonts/Icons`, `APIs`, `Demos/Portfolio`) + takedown SOP | `DRAFT — REQUIRES COUNSEL & ADULT REVIEW` |
| `10_ACCEPTANCE_AND_HANDOVER_TEMPLATE_DRAFT.md` | Milestone logs, Client approval sign-off, repo/domain handover, `<=7d` credentials rotation, open issues & warranty start | `DRAFT — REQUIRES COUNSEL & ADULT REVIEW` |
| `11_OPERATIONAL_CHECKLISTS_DRAFT.md` | Mandatory Gate 0 pre-work stop rule + 19 lifecycle operational checklists (`explicitly marked SOP, not binding contract`) | `Internal SOP` |
| `12_COMPLAINT_AND_INCIDENT_RESPONSE_DRAFT.md` | Complaint escalation, refund/chargeback evidence, DSAR handling & security/takedown response | `DRAFT — REQUIRES COUNSEL & ADULT REVIEW` |
| `13_JURISDICTION_REVIEW_MATRIX.md` | 8-row legal & cross-border jurisdiction review matrix + unresolved adult/counsel decisions register | `Pending Counsel & Adult Review` |

Also aligned `docs/global/` (`PRIVACY_POLICY_DRAFT.md`, `PROJECT_AGREEMENT_DRAFT.md`, `TERMS_OF_SERVICE_DRAFT.md`), `docs/templates/` (`02`, `03`, `05`), and `public/llms.txt` (`fixed stale DP wording, Kost & Rental Rp490.000, Form Booking Rp100.000, and Care Lite By Request`).

---

## 2. Public Website Safeguards Implemented (`Draft Disclosure Infrastructure`)
- **Routes Added (`src/App.tsx`, `src/entry-server.tsx`, `src/data/seo.ts`, `src/data/i18n.ts`):**
  - `/en/terms` (`Terms of Service (Draft)`, reciprocal `hreflang` <-> `/id/terms`)
  - `/en/privacy` (`Privacy Notice (Draft)`, reciprocal `hreflang` <-> `/id/privacy`)
  - `/id/terms` (`Syarat & Ketentuan (Draf)`, reciprocal `hreflang` <-> `/en/terms`)
  - `/id/privacy` (`Kebijakan Privasi (Draf)`, reciprocal `hreflang` <-> `/en/privacy`)
- **Shared Architecture:** `src/data/legalDocuments.ts` + `src/pages/LegalDocumentPage.tsx` matching dark teal `#06181e` hero, `bg-paper` `#faf9f6`, version/audit stamps (`Draft v1.0 · 2026-12-23`), unambiguous Draft notice banner, table-of-contents jump navigation, and related policy links.
- **Footer & Inquiry Disclosures:**
  - Added `/terms` & `/privacy` links in `EnLayout.tsx` (EN footer) and `Footer.tsx` (ID footer).
  - Updated `EnInquiryPage.tsx`, `EnPricingPage.tsx`, `EnProcessPage.tsx`, `Pricing.tsx`, and `PricingOverviewPage.tsx` with plain-language disclosures explaining data scope, manual WhatsApp handoff, privacy/terms links, and that inquiry briefs or estimate calculators create no binding contract or automatic booking.

---

## 3. QA & Security Audit Results (`PASS — failures=0`)
- **Security Audit:** Verified zero `.env` secrets, zero `fetch()`/`XMLHttpRequest` form submission endpoints, zero `dangerouslySetInnerHTML`, zero cookies, zero internal `docs/` files copied into `dist/` or bundled into `dist/assets/*.js`, and strict HTTP headers preserved in `vercel.json`.
- **ESLint (`npm run lint`) & TypeScript + Build + Prerender (`npm run build`):** `0` errors/warnings, `tsc --noEmit` clean, main bundle `478.31 kB` (`122.45 kB` gzip), `60` prerendered routes (`35` in `sitemap.xml`).
- **Headless Chromium CDP Verification (`verify_legal_qa.mjs` across `1440px` & `390px`):**
  - All 4 new routes + `/`, `/id`, `/en/inquiry`, `/en/pricing`, `/en/process`, `/harga-pembuatan-website`: `overflow <= 0`, `h1Count = 1`, `footerLegal = true`, `emDashes = 0` on EN routes, `consoleErrors = 0`, `pageErrors = 0`, `failedReqs = 0`.
  - Preserved IDR prices (`Rp200.000`, `Rp490.000`, `Rp540.000`, `Rp700.000`) & USD benchmarks (`$350`, `$750`, `$1,100`, `$1,000`, `From $2,500`).
  - Inquiry WhatsApp handoff verified (`wa.me/6285169084136?text=...` + `Copy Project Brief` exact match, privacy/terms links present, zero real WA messages sent).
  - Visually inspected rendered screenshots (`en_terms-1440`, `en_terms-390`, `id_privacy-1440`, `id_privacy-390`, `en_inquiry-1440`).
