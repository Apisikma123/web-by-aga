# GLOBAL BUSINESS READINESS REPORT — WEB BY AGA

**Branch:** `feat/phase3-global-launch`  
**Production `main`:** Untouched (`no merge or deployment executed`)  
**Release Status:** `DRAFT & PRE-REVIEW HOLD — NOT PUBLISHED TO PUBLIC SITE`

---

## 1. USD Pricing Rate Card (Draft — Unpublished)

Documented in [GLOBAL_PRICING_DECISION.md](GLOBAL_PRICING_DECISION.md) using the latest proposed international launch figures (held **unpublished** on `/en/pricing` pending explicit owner approval and prerequisite cross-border legal/payment readiness):

| Package Tier | Proposed USD (Draft) | Est. Hours & Gross Rate | Scope Caps & Revisions | Exclusions & Third-Party Fees |
|---|---|---|---|---|
| **Business Launch Website** | **`$350`** | `~10 hrs` (`$35.00/hr`) | `1` landing route (`<= 4` sections, `<= 6` services), `2` minor revision rounds | Excludes multi-page, catalog/DB, copywriting. Domain & static host paid directly by Client (`$0/mo` Cloudflare free tier). |
| **Business Growth Website** | **`$750`** | `~20 hrs` (`$37.50/hr`) | `<= 5` static routes, `<= 12` projects, Schema/OG/SSG, `3` minor revision rounds | Excludes login/DB, booking locks, translation, custom brand logo design. |
| **Industrial Catalog & RFQ** | **`$1,100`** | `~28 hrs` (`$39.29/hr`) | `<= 5` routes + static searchable catalog (`<= 25` SKUs, `<= 5` categories), RFQ brief flow, `3` minor revision rounds | Excludes ERP sync, self-service CMS admin (`requires Custom App`), card checkout, raw PDF scraping. |
| **Equipment Rental Website** | **`$1,000`** | `~26 hrs` (`$38.46/hr`) | `<= 5` routes + fleet directory (`<= 20` units, `<= 4` categories), spec cards, availability brief, `3` minor revision rounds | Excludes real-time DB calendar slot locking, GPS telematics, online deposits. |
| **Custom Business Web App** | **`From $2,500`** | `~65–70+ hrs` (`$35.71–$38.46/hr`) | Strictly quoted via Functional Spec & SOW (`1` core workflow, `<= 4` DB entities, `<= 2` roles, `2` spec + `2` UAT passes) | Excludes ongoing feature creep, VPS/DB hosting (`$15–$80+/mo` client-paid), paid SaaS APIs, `24/7` SLA. |

- **Public Website Guard:** Verified `usd=false` across `/` and all `/en/*` public routes; `/en/pricing` remains inquiry-based until explicit owner approval.

---

## 2. Global Legal Protection Drafts (`docs/global/`)

Kept strictly the 3 concise global drafts in `docs/global/` (all marked **`DRAFT — REQUIRES LEGAL REVIEW`**), with zero tax-advice claims, zero tax modules, and zero zero-liability or immunity claims:
- `docs/global/PROJECT_AGREEMENT_DRAFT.md` — Covers contracting parties & adult authority, scope/acceptance (`7`-day staging review), `50/50` deposits/milestones, late payment suspension, proportionate cancellation/refunds, revision limits & written Change Requests, IP transfer upon `100%` cleared payment, Background IP & open-source/third-party licenses, confidentiality & PII protection, neutral statutory responsibility clause, bounded `14`-day bug warranty & exclusions, reasonable liability limits subject to mandatory law, and dispute/governing law escalation.
- `docs/global/PRIVACY_POLICY_DRAFT.md` — Matches actual `/en/inquiry` local brief builder, default-disabled `analytics.ts`, Vercel security logs, `12`-month unconverted inquiry retention, `7`-day credential rotation, and statutory rights without false compliance claims.
- `docs/global/TERMS_OF_SERVICE_DRAFT.md` — Separates informational site browsing from adult-executed project contracts, preserves Concept Demo sample disclosures, defines IP/acceptable use boundaries, states neutral party obligations, and caps liability cleanly subject to mandatory law.

---

## 3. International Payment Evaluation (Future Launch Prerequisite)

No payment credentials or fake checkouts exist in source code (`SECRET_HITS=0`). Payment provider onboarding remains a future prerequisite requiring an **authorized adult (`18+`)** account holder and signatory:
- **Direct SWIFT / TT Wire (`OUR`):** Supported at Indonesian commercial banks in the authorized signatory's name (`$15–$40` sender fee + intermediary fees unless `OUR` + bank FX spread; `1–4` business days; non-reversible once cleared).
- **Payoneer:** Supported for `18+` verified residents with matching local bank account (`~1%` US ACH / up to `3%` card + up to `~3%` FX withdrawal markup; `1–3` days inbound; prefer ACH over card due to dispute risk).
- **Wise (Indonesia):** **Send-only** for Indonesian-registered accounts (cannot issue Wise USD multi-currency receiving wallets); international clients may push Wise transfers directly into a matching local bank account (`minutes–1 day`, low dispute risk).
- **PayPal Business (Indonesia):** Higher commercial cross-border fee + `3%–4%` FX spread (`$15–$30` chargeback dispute risk on custom services; unsuitable for major SOW milestones).
- **Stripe:** **Restricted / invite-only** in Indonesia for solo studios without an eligible foreign entity.

---

## 4. Indonesian Website Preservation (`Do Not Touch`)

Verified `git diff main -- src/ index.html vercel.json scripts/` is empty:
- Zero Indonesian tax modules, tax calculators, or domestic tax documentation added to the website.
- `/id`, homepage Rupiah packages (`Website Mini Rp200.000`, `Profil Usaha Rp490.000`, `Katalog Produk Rp540.000`, `Paket Digital Lengkap Rp700.000`, `Kost & Rental Rp490.000`), calculator, DP `50%` terms, SEO metadata, and Indonesian CTAs remain **100% untouched**.

---

## 5. Final Verification & QA Results

- **ESLint (`eslint`):** `LINT_OK` (exit `0`)
- **TypeScript (`tsc --noEmit`):** `TSC_OK` (exit `0`)
- **Vite Production Build (`vite build`):** `VITE_OK` (exit `0`)
- **Prerender (`scripts/prerender.mjs`):** `56` routes prerendered (`57` HTML files including `404`), `31` sitemap URLs
- **Hotfix & Consistency Audit (`verify_hotfix.mjs`):** All assertions passed (`Katalog Produk Rp540.000`, `DP 50%` on total, `AgaOps` sample disclosure, `Wilmar Buku` non-commercial PKL wording, EN & ID routes preserved)
- **Headless Chromium EN/ID QA (`verify_phase2_qa.mjs`):** All desktop & mobile `390px` route checks passed across `/` + `/en/*` + `/id` + `/harga-pembuatan-website` (`overflow=false`, `broken=0`, `usd=false`, `failedReqs=0`, `console=0`, `page=0`).

---

## 6. Release Gate
Held cleanly on branch `feat/phase3-global-launch` (do not merge or deploy to `main` until authorized adult review, qualified legal review of `docs/global/*`, payment readiness, and owner approval of USD pricing).
