> **DRAFT — REQUIRES QUALIFIED LEGAL REVIEW — NOT APPROVED FOR EXECUTION.**  
> Internal implementation & QA record for Web by Aga's Global Business Expansion & Complete Legal Risk Protection update (`2026-12-23`).

# 14 — GLOBAL EXPANSION, LEGAL RISK & QA REPORT

---

## 1. Documentation & Template Deliverables (`docs/legal/`)
| File | Scope Covered | Review Status |
|---|---|---|
| `01_LEGAL_RISK_REGISTER.md` | 19 verified findings (`RR-01`–`RR-19`) + fresh `21a24bb` audit snapshot | Internal Audit (`counsel + adult sign-off required`) |
| `02_MASTER_SERVICES_AGREEMENT_DRAFT.md` | 29-clause MSA across all industries/sizes (`regulated-feature gate, 3 data contexts, SOW precedence, 50/50 payment, proportionate refund, IP, bounded 14d warranty, lawful liability cap`) | `DRAFT — REQUIRES QUALIFIED LEGAL REVIEW` |
| `03_STATEMENT_OF_WORK_TEMPLATE_DRAFT.md` | Cross-industry SOW template + 10 Global Solution Categories + verified matrix (`9 ID packages`, `5 Global tiers`, exact caps & exclusions) | `DRAFT — REQUIRES QUALIFIED LEGAL REVIEW` |
| `04_CHANGE_REQUEST_TEMPLATE_DRAFT.md` | Written Change Request form recording scope, fee, schedule & deliverable impact | `DRAFT — REQUIRES QUALIFIED LEGAL REVIEW` |
| `05_PAYMENT_AND_REFUND_POLICY_DRAFT.md` | Payment verification, invoices, third-party fees, late suspension, proportionate cancellation refund, chargeback evidence, FX/currency procedure | `DRAFT — REQUIRES QUALIFIED LEGAL REVIEW` |
| `06_PRIVACY_AND_DATA_PROTECTION_DRAFT.md` | Full 3-context privacy documentation (`Web by Aga inquiries`, `Client materials/credentials`, `Client-built website end-user data` + non-compliance disclaimer) | `DRAFT — REQUIRES QUALIFIED LEGAL REVIEW` |
| `07_WEBSITE_TERMS_EN_DRAFT.md` | English Website Terms source draft matching `/en/terms` (`Draft v1.1`) | `DRAFT — REQUIRES QUALIFIED LEGAL REVIEW` |
| `08_WEBSITE_TERMS_ID_DRAFT.md` | Indonesian Website Terms source draft matching `/id/terms` (`Draft v1.1`) | `DRAFT — REQUIRES QUALIFIED LEGAL REVIEW` |
| `09_IP_AND_THIRD_PARTY_ASSET_POLICY_DRAFT.md` | 8-category asset matrix + takedown SOP | `DRAFT — REQUIRES QUALIFIED LEGAL REVIEW` |
| `10_ACCEPTANCE_AND_HANDOVER_TEMPLATE_DRAFT.md` | Milestone logs, Client approval sign-off, repo/domain handover, `<=7d` credentials rotation, open issues & warranty start | `DRAFT — REQUIRES QUALIFIED LEGAL REVIEW` |
| `11_OPERATIONAL_CHECKLISTS_DRAFT.md` | Mandatory Gate 0 pre-work stop rule + 16-step client lifecycle SOP + 10 exception/incident workflows | `Internal SOP (not a binding contract)` |
| `12_COMPLAINT_AND_INCIDENT_RESPONSE_DRAFT.md` | Complaint escalation, refund/chargeback evidence, DSAR handling & security/takedown response | `DRAFT — REQUIRES QUALIFIED LEGAL REVIEW` |
| `13_JURISDICTION_REVIEW_MATRIX.md` | 4-archetype customer matrix (`ID individual, ID business, Intl individual, Intl company`) + 8 legal topics + unresolved decisions register | `Pending Counsel & Adult Review` |
| `15_SUPPORTING_OPERATIONAL_RECORDS_DRAFT.md` | 7 reusable records (`Quotation, Kickoff Approval, Milestone Review, Payment Receipt/Invoice, Cancellation/Refund, 14-Day Warranty Request, Complaint/Dispute`) | `DRAFT — REQUIRES QUALIFIED LEGAL REVIEW` |

Also aligned `docs/global/` (`PRIVACY_POLICY_DRAFT.md`, `PROJECT_AGREEMENT_DRAFT.md`, `TERMS_OF_SERVICE_DRAFT.md`), `docs/templates/` (`02`, `03`, `05`), and `public/llms.txt`.

---

## 2. Global Positioning & Public Website Updates
- **Global All-Industry Identity (`src/data/en/site.ts`, `src/data/seo.ts`, `EnHomePage.tsx`, `EnServicesPage.tsx`, `EnAboutPage.tsx`, `EnWorkPage.tsx`, `AboutPage.tsx`, `public/llms.txt`):** Repositioned Web by Aga to serve businesses worldwide across industries and sizes (`solo owners, SMBs, startups, retail, hospitality, healthcare/wellness regulated, professional services, ecommerce, specialized B2B/industrial, and enterprises`), keeping Indonesia as one core market and specialized demos clearly framed as capability examples.
- **10 Solution Categories (`/en/services`, `/`):** Added structured 10-category architecture + Complex & Regulated Functionality Assessment notice box.
- **Inquiry & Policy Links (`EnInquiryPage.tsx`, `EnServiceDetailPage.tsx`, `ServiceLandingPage.tsx`, `EnPricingPage.tsx`):** Expanded `/en/inquiry` options (preserving all legacy `?service=` params and adding `landing-campaign`, `portfolio-showcase`, `ecommerce-store`); aligned `EnPricingPage.tsx` `"4-stage"` -> `"6-step"`; linked `/terms` & `/privacy` on ID & EN service pages.
- **Public Draft Policy Pages (`src/data/legalDocuments.ts` v1.1):** Standardized Draft banners (`DRAFT - REQUIRES QUALIFIED LEGAL REVIEW - NOT APPROVED FOR EXECUTION.` / `DRAF - MEMERLUKAN TINJAUAN HUKUM BERKUALIFIKASI - BELUM DISETUJUI UNTUK EKSEKUSI.`) and expanded `/en/privacy` & `/id/privacy` to cover all 3 data contexts.

---

## 3. Verification Results (`PASS — failures=0`)
- **`npm run lint` & `npm run build`:** `0` ESLint errors/warnings, `tsc --noEmit` clean, main bundle `488.01 kB` (`125.12 kB` gzip), `60` prerendered HTML routes (`35` in `sitemap.xml`).
- **Local Headless Chromium CDP QA (`1440px` & `390px` across 14 routes):**
  - `ovf <= 0`, `h1Count === 1`, footer `/terms` & `/privacy` links present, `0` EN em-dashes, `console=0`, `pageErrors=0`, `failedReqs=0`.
  - All 10 solution categories rendered + regulated assessment notice present on `/en/services`.
  - All 3 privacy contexts + non-compliance disclaimer rendered on `/en/privacy` & `/id/privacy`.
  - Approved IDR (`Rp200.000`, `Rp490.000`, `Rp540.000`, `Rp700.000`, `50/50`) & USD (`$350`, `$750`, `$1,100`, `$1,000`, `From $2,500`) prices preserved untouched.
  - Backward-compatible `?service=industrial-product-catalogs` + new `?service=ecommerce-store` preselection & WhatsApp URL (`wa.me/6285169084136`) + Copy Brief exact match verified.
  - Internal `docs/` verified absent from `dist/` and `dist/assets/*.js`.
  - Visually inspected rendered screenshots (`en_home-1440`, `en_services-1440`, `en_services-390`, `en_privacy-1440`, `id_privacy-390`).
