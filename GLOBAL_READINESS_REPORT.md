# GLOBAL BUSINESS READINESS REPORT — WEB BY AGA

**Branch:** `feat/phase3-global-launch`  
**Production `main`:** Untouched (`no merge or deployment executed`)  
**Release Status:** `DRAFT & PRE-REVIEW HOLD — NOT PUBLISHED TO PUBLIC SITE`

---

## 1. USD Pricing Rate Card (Draft — Unpublished)

Prepared in [GLOBAL_PRICING_DECISION.md](GLOBAL_PRICING_DECISION.md) using the revised international launch proposal (unpublished on `/en/pricing` pending owner approval and cross-border currency/tax legal review under Indonesian Bank Indonesia & tax regulations):

| Package Tier | Proposed USD (Draft) | Est. Hours & Gross Rate | Scope Caps & Revisions | Exclusions & Third-Party Fees |
|---|---|---|---|---|
| **Business Launch Website** | **`$450`** | `~10 hrs` (`$45.00/hr`) | `1` landing route (`<= 4` sections, `<= 6` services), `2` minor revision rounds | Excludes multi-page, catalog/DB, copywriting. Domain & static host paid directly by Client (`$0/mo` Cloudflare free tier). |
| **Business Growth Website** | **`$990`** | `~20 hrs` (`$49.50/hr`) | `<= 5` static routes, `<= 12` projects, Schema/OG/SSG, `3` minor revision rounds | Excludes login/DB, booking locks, translation, custom brand logo design. |
| **Industrial Catalog & RFQ** | **`$1,450`** | `~28 hrs` (`$51.79/hr`) | `<= 5` routes + static searchable catalog (`<= 25` SKUs, `<= 5` categories), RFQ brief flow, `3` minor revision rounds | Excludes ERP sync, self-service CMS admin (`requires Custom App`), card checkout, raw PDF scraping. |
| **Equipment Rental Website** | **`$1,350`** | `~26 hrs` (`$51.92/hr`) | `<= 5` routes + fleet directory (`<= 20` units, `<= 4` categories), spec cards, availability brief, `3` minor revision rounds | Excludes real-time DB calendar slot locking, GPS telematics, online deposits. |
| **Custom Business Web App** | **`From $3,500`** | `~65–75+ hrs` (`$46.67–$53.85/hr`) | Strictly quoted via Functional Spec & SOW (`1` core workflow, `<= 4` DB entities, `<= 2` roles, `2` spec + `2` UAT passes) | Excludes ongoing feature creep, VPS/DB hosting (`$15–$80+/mo` client-paid), paid SaaS APIs, `24/7` SLA. |

- **Public Website Guard:** Verified `usd=false` across `/` and all `/en/*` public routes; `/en/pricing` remains inquiry-based until owner and cross-border legal/tax review pass.

---

## 2. Global Legal Drafts (`docs/global/`)

Removed all `19` over-engineered Phase 3 files (`docs/legal/*` + excess root governance docs) while preserving all Phase 1 and Phase 2 documentation (`PHASE2_AUDIT.md`, `PHASE2_PRICING_RESEARCH.md`, `PHASE2_QA_REPORT.md`, `PRODUCTION_CONSISTENCY_FIX_REPORT.md`, `docs/templates/*`).

Created 3 concise internal drafts, each explicitly marked **`DRAFT — REQUIRES LEGAL REVIEW`**:
- `docs/global/PROJECT_AGREEMENT_DRAFT.md` — Covers scope boundaries, `50/50` payment, proportionate refund/cancellation, revision & CR caps, IP transfer upon `100%` cleared payment, background IP, third-party OSS licenses, confidentiality, personal data/rotation rules, bounded `14`-day scope warranty, fair liability cap preserving mandatory law, and dispute escalation.
- `docs/global/PRIVACY_POLICY_DRAFT.md` — Reflects actual site mechanics (`/en/inquiry` local brief builder until live email API is enabled, Vercel edge logs, default-disabled `analytics.ts`), UU PDP principles, `12`-month unconverted inquiry retention, and honest zero unverified-certification claims.
- `docs/global/TERMS_OF_SERVICE_DRAFT.md` — Distinguishes informational browsing from paid contracts, preserves Concept Demo sample-data truthfulness, IP protections, and non-waivable statutory rights.

---

## 3. International Payment Evaluation (Indonesia-Based Studio)

No payment credentials or fake checkouts exist in source code (`SECRET_HITS=0`). Any live payout account and contracting signature must be verified and owned by an **authorized adult (`18+`)**:

| Option | Indonesia Availability & Account Eligibility | Fees & Currency Conversion | Settlement Time | Refund & Dispute Handling |
|---|---|---|---|---|
| **Direct International SWIFT / TT Wire** | **Available** via major Indonesian banks (`KTP` + `NPWP` in contracting party's legal name; commercial SOW/invoice required for compliance checks). | Sender fee (`$15–$40`) + intermediary bank fee (`$15–$35` unless client selects **`OUR`**) + bank FX spread (`~0.5%–2%`). | `1–4` business days | Non-reversible once cleared; refunds sent outbound via wire only under MSA terms to originating account. |
| **Payoneer (Global Payment Service)** | **Available** (`18+`, KYC `KTP`/passport + matching Indonesian bank account). Supplies USD/EUR/GBP receiving details. | `~1%` US ACH receiving (`$0` Payoneer-to-Payoneer; up to `3%` client card) + up to **`~3%` FX markup** withdrawing to IDR bank. | `1–3` days inbound; `1–2` days to ID bank | Holds fraud review; card-funded payments carry chargeback exposure (`prefer ACH / local bank transfer`). |
| **Wise Business / Personal (Indonesia)** | **SEND-ONLY in Indonesia** (cannot hold USD balances or issue local USD routing accounts inside Wise ID due to local rules). Overseas clients *can* send Wise directly into Web by Aga's IDR bank account. | Client pays `~0.4%–0.8%` Wise send fee -> settles directly in studio IDR bank account at near mid-market rate. | Minutes to `1` business day | Standard non-card inbound bank transfer (`low dispute risk`). Do **not** advertise Wise multi-currency USD wallet details. |
| **PayPal Business (Indonesia)** | **Available** (`18+`, exact ID + matching bank account). | High cross-border merchant fee + **`3%–4%` FX spread** USD->IDR (`IDR 16,000` fee if withdrawal `< IDR 1.5M`; `$0` `>= IDR 1.5M`). | Instant (`21`-day new-account holds possible); `2–4` days bank pull | **High `$15–$30` chargeback dispute risk** on custom software services; avoid for major milestones. |
| **Stripe** | **Restricted / Invite-Only in Indonesia** (unavailable to standard solo Indonesian studios without eligible foreign entity). | N/A (`~2.9%–3.9%+` if foreign entity exists). | N/A | **Not usable directly from Indonesia.** Do not integrate or promise Stripe checkout. |

---

## 4. Indonesian Website Preservation (`Do Not Touch`)

Verified via `git diff main -- src/ index.html vercel.json scripts/` (`empty diff`):
- `/id`, homepage Indonesian prices (`Website Mini Rp200.000`, `Profil Usaha Rp490.000`, `Katalog Produk Rp540.000`, `Paket Digital Lengkap Rp700.000`, `Kost & Rental Rp490.000`), calculator, DP `50%` total rules, SEO tags, and Indonesian CTAs remain **100% untouched**.

---

## 5. Verification & QA Results (Executed After Cleanup)

- **ESLint (`eslint`):** `LINT_OK` (exit `0`)
- **TypeScript (`tsc --noEmit`):** `TSC_OK` (exit `0`)
- **Vite Production Build (`vite build`):** `VITE_OK` (exit `0`)
- **Prerender (`scripts/prerender.mjs`):** `56` routes prerendered (`57` HTML files including `404`), `31` sitemap URLs
- **Hotfix & Consistency Audit (`verify_hotfix.mjs`):** All checks passed (zero stale IDR pricing/DP wording, `AgaOps` sample disclosure intact, `Wilmar Buku` non-commercial academic/PKL wording intact, EN & ID routes preserved)
- **Headless Browser QA (`verify_phase2_qa.mjs`):** Desktop & mobile `390px` viewports passed across all EN routes and `/id` + `/harga-pembuatan-website` (`overflow=false`, `broken=0`, `usd=false`, `failedReqs=0`, `console=0`, `page=0`).

---

## 6. Next Gate Before Merging to `main`
1. Authorized adult legal/bank account verification (`SWIFT` / `Payoneer`) and qualified legal review of `docs/global/*` + cross-border BI/tax rules.
2. Owner sign-off on [GLOBAL_PRICING_DECISION.md](GLOBAL_PRICING_DECISION.md) (`$450 / $990 / $1,450 / $1,350 / From $3,500`) prior to publishing on `/en/pricing`.
