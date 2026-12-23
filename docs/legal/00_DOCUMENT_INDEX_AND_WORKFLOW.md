> **DRAFT — REQUIRES QUALIFIED LEGAL REVIEW — NOT APPROVED FOR EXECUTION.**  
> Master Document Index, Sequence Validator, Folder Structure, International Jurisdiction Checklist, and Legal Approval Controls for Web by Aga (`docs/legal/`). Internal operations reference only; never expose internal templates via public website routes or automate binding contract/invoice execution without authorization.

# 00 — MASTER LEGAL & DOCUMENT WORKFLOW INDEX — DRAFT

---

## 1. Complete Document Inventory (Audited Baseline)

### A. Standalone Operational Workflow Templates (All 18 Required Items Mapped Cleanly)
| # | Workflow Document | Status Classification | File Path | Print/PDF Version Status |
|---|---|---|---|---|
| **01** | **Client Project Brief** | Created Now (Standalone) | `docs/legal/16_CLIENT_PROJECT_BRIEF_TEMPLATE_DRAFT.md` | PDF exported & tested (`docs/legal/pdf/16_CLIENT_PROJECT_BRIEF_TEMPLATE_DRAFT.pdf`) |
| **02** | **Formal Quotation** | Existing & Upgraded (`Record A`) | `docs/legal/15_SUPPORTING_OPERATIONAL_RECORDS_DRAFT.md#record-a` | Print/PDF ready (Client-facing pack: `docs/legal/pdf/15_SUPPORTING_OPERATIONAL_RECORDS_DRAFT.pdf`) |
| **03** | **Master Service Agreement (MSA)** | Existing & Upgraded (`Version/Buyer Type/Schedules`) | `docs/legal/02_MASTER_SERVICES_AGREEMENT_DRAFT.md` | PDF exported & tested (`docs/legal/pdf/02_MASTER_SERVICES_AGREEMENT_DRAFT.pdf`) |
| **04** | **Project-Specific SOW** | Existing & Upgraded (`Client Delay/Version`) | `docs/legal/03_STATEMENT_OF_WORK_TEMPLATE_DRAFT.md` | PDF exported & tested (`docs/legal/pdf/03_STATEMENT_OF_WORK_TEMPLATE_DRAFT.pdf`) |
| **05** | **Initial Payment Invoice** | Separated from Combined `Record D` (`Record D1`) | `docs/legal/15_SUPPORTING_OPERATIONAL_RECORDS_DRAFT.md#record-d1` | Covered in `15_SUPPORTING_...pdf` (unpaid due notice only) |
| **06** | **Final Payment Invoice** | Separated from Combined `Record D` (`Record D2`) | `docs/legal/15_SUPPORTING_OPERATIONAL_RECORDS_DRAFT.md#record-d2` | Covered in `15_SUPPORTING_...pdf` (unpaid balance notice only) |
| **07** | **Payment Receipt** | Separated from Combined `Record D` (`Record D3`) | `docs/legal/15_SUPPORTING_OPERATIONAL_RECORDS_DRAFT.md#record-d3` | Covered in `15_SUPPORTING_...pdf` (confirms cleared settlement only) |
| **08** | **Project Authorization & Kickoff Approval** | Existing & Upgraded (`Record B`) | `docs/legal/15_SUPPORTING_OPERATIONAL_RECORDS_DRAFT.md#record-b` | Covered in `15_SUPPORTING_...pdf` |
| **09** | **Change Request (CR)** | Existing & Upgraded (`Version/Attachments`) | `docs/legal/04_CHANGE_REQUEST_TEMPLATE_DRAFT.md` | PDF exported & tested (`docs/legal/pdf/04_CHANGE_REQUEST_TEMPLATE_DRAFT.pdf`) |
| **10** | **Milestone Approval** | Existing & Upgraded (`Record C`) | `docs/legal/15_SUPPORTING_OPERATIONAL_RECORDS_DRAFT.md#record-c` | Covered in `15_SUPPORTING_...pdf` |
| **11** | **Client Acceptance** | Separated cleanly in `Part I` (`ACC-YYYY-XXX`) | `docs/legal/10_ACCEPTANCE_AND_HANDOVER_TEMPLATE_DRAFT.md#part-i` | PDF exported & tested (`docs/legal/pdf/10_ACCEPTANCE_AND_HANDOVER_TEMPLATE_DRAFT.pdf`) |
| **12** | **Final Handover** | Separated cleanly in `Part II` (`HND-YYYY-XXX`) | `docs/legal/10_ACCEPTANCE_AND_HANDOVER_TEMPLATE_DRAFT.md#part-ii` | Covered in `10_ACCEPTANCE_AND_HANDOVER_...pdf` |
| **13** | **IP & Third-Party Asset Schedule** | Created Now (Standalone) | `docs/legal/17_IP_AND_THIRD_PARTY_ASSET_SCHEDULE_DRAFT.md` | PDF exported & tested (`docs/legal/pdf/17_IP_AND_THIRD_PARTY_ASSET_SCHEDULE_DRAFT.pdf`) |
| **14** | **Cancellation & Proportionate Refund** | Existing & Upgraded (`Record E`) | `docs/legal/15_SUPPORTING_OPERATIONAL_RECORDS_DRAFT.md#record-e` | Covered in `15_SUPPORTING_...pdf` |
| **15** | **Warranty Request** | Existing & Upgraded (`Record F`) | `docs/legal/15_SUPPORTING_OPERATIONAL_RECORDS_DRAFT.md#record-f` | Covered in `15_SUPPORTING_...pdf` |
| **16** | **Complaint & Dispute Record** | Existing & Upgraded (`Record G`) | `docs/legal/15_SUPPORTING_OPERATIONAL_RECORDS_DRAFT.md#record-g` | Covered in `15_SUPPORTING_...pdf` |
| **17** | **Privacy Incident Record** | Created Now (Standalone) | `docs/legal/18_PRIVACY_INCIDENT_RECORD_TEMPLATE_DRAFT.md` | Internal Markdown log (editable; print-ready on demand) |
| **18** | **Data Processing Agreement (DPA)** | Created Now (Standalone — Context 3 Only) | `docs/legal/19_DATA_PROCESSING_AGREEMENT_DPA_DRAFT.md` | PDF exported & tested (`docs/legal/pdf/19_DATA_PROCESSING_AGREEMENT_DPA_DRAFT.pdf`) |

### B. Governance Policies, SOPs, Public Policy Source Drafts & Audits (`docs/legal/` & `docs/global/`)
- `docs/legal/01_LEGAL_RISK_REGISTER.md` — Existing (`Requires Counsel + Adult Review`)
- `docs/legal/05_PAYMENT_AND_REFUND_POLICY_DRAFT.md` — Existing & Complete Draft (`Requires Counsel + Adult Decision`)
- `docs/legal/06_PRIVACY_AND_DATA_PROTECTION_DRAFT.md` — Existing & Updated to commit `b5a2f73` (`Requires Counsel Review`)
- `docs/legal/07_WEBSITE_TERMS_EN_DRAFT.md` & `08_WEBSITE_TERMS_ID_DRAFT.md` — Existing & Aligned to `/en/terms` & `/id/terms` (`Requires Counsel Review`)
- `docs/legal/09_IP_AND_THIRD_PARTY_ASSET_POLICY_DRAFT.md` — Existing & Complete Draft (`Requires Counsel Review`)
- `docs/legal/11_OPERATIONAL_CHECKLISTS_DRAFT.md` — Existing 16-Step SOP (`Internal Ops Only`)
- `docs/legal/12_COMPLAINT_AND_INCIDENT_RESPONSE_DRAFT.md` — Existing & Complete Draft (`Requires Counsel Review`)
- `docs/legal/13_JURISDICTION_REVIEW_MATRIX.md` — Existing 4-Archetype Matrix (`Pending Counsel + Adult Decisions`)
- `docs/legal/14_IMPLEMENTATION_AND_QA_REPORT.md` — Prior Implementation Snapshot
- `docs/global/` (`PROJECT_AGREEMENT_DRAFT.md`, `PRIVACY_POLICY_DRAFT.md`, `TERMS_OF_SERVICE_DRAFT.md`) — Aligned pointer summaries (`Require Counsel Review`)
- `docs/templates/` (`01`, `02`, `03`, `04`, `05`) — Legacy Phase 2 templates marked as superseded pointers to canonical `docs/legal/` (clause mismatches in `01`, `03`, `04` corrected)

---

## 2. Validated 14-Stage End-to-End Document Sequence & Mandatory Gates

| Stage | Document / Action | Mandatory Prerequisite Gate (`Must Be Satisfied First`) |
|---|---|---|
| **1. Inquiry** | Client submits brief via `/en/inquiry`, `/id/inquiry`, or direct WA (`16_CLIENT_PROJECT_BRIEF [PRB]`) | Non-binding notice shown; no capacity promised |
| **2. Quotation** | Studio issues `Record A — Formal Quotation [QT]` | Solution Category (`1–10`) & regulated-feature flag checked |
| **3. MSA** | Authorized adults review `02_MASTER_SERVICES_AGREEMENT [MSA]` | Buyer archetype (`ID/Intl · Individual/Company`) + counsel-approved version verified |
| **4. SOW** | Scope, caps, exclusions, milestones & schedule fixed in `03_STATEMENT_OF_WORK [SOW]` | `17_IP_ASSET_SCHEDULE` & (`19_DPA` if Context 3 live personal data applies) attached |
| **5. Authorization** | Both parties complete `Record B — Project Authorization [APR]` | MSA + SOW signed/approved + Jurisdiction Checklist below completed + Client Materials collected |
| **6. Initial Invoice** | Billing party issues `Record D1 — Initial Invoice [INV-DP]` (`amount due only`) | `APR` ready + verified receiving account inserted privately (never hardcoded) |
| **7. Initial Payment -> Kickoff** | Cleared `50%` Deposit verified -> `Record D3 — Official Receipt [RCT]` issued -> Coding begins | **STOP GATE:** Zero coding until cleared funds settle in authorized receiving account |
| **8. Review** | Staging URL (`noindex`) + `Record C — Milestone Review [MR]` | Lint, TS, build, 6-viewport responsive & a11y checks passed (`360px–1920px`) |
| **9. Approved Change Requests** | Out-of-scope additions documented in `04_CHANGE_REQUEST [CR]` | Signed cost + deadline approval & CR deposit cleared before extra coding |
| **10. Final Invoice** | Client signs `10_ACCEPTANCE Part I [ACC]` -> Studio issues `Record D2 — Final Invoice [INV-FIN]` | Staging conformity verified; any minor non-blocking items logged |
| **11. Final Payment** | Cleared `50%` Balance (+ CRs) -> `Record D3 — Official Receipt [RCT]` issued | Cleared funds confirmed before production DNS cutover or repo ownership transfer |
| **12. Acceptance -> Final Handover** | Complete `10_HANDOVER Part II [HND]` + signed `17_IP_ASSET_SCHEDULE` | Repo/ZIP transferred, domain under Client registrar, temporary tokens rotated (`<= 7d`) |
| **13. Warranty (`14` Days)** | Defect triage logged in `Record F — Warranty Request [WR]` | Reported within `14` calendar days + verifiable inside `SOW` scope |
| **14. Exceptions (`As Triggered`)** | Cancellation -> `Record E [REF]` · Complaint -> `Record G [DSP]` · Breach -> `18_INCIDENT [INC]` | Stop edits, preserve logs/git trail, escalate to Authorized Adult & Counsel where needed |

---

## 3. Executive PDF & Editable DOCX Production Suite (`docs/legal/templates/`)
- `docs/legal/templates/pdf/en/` (`11` A4 PDFs: `01_Quotation` through `11_IP_Schedule_and_DPA`)
- `docs/legal/templates/pdf/id/` (`10` A4 PDFs: `01_Penawaran_Harga` through `10_Catatan_Pembatalan_Garansi_dan_Keluhan`)
- `docs/legal/templates/docx/en/` (`11` editable Word `.docx` master files)
- `docs/legal/templates/docx/id/` (`10` editable Word `.docx` master files)
- `docs/legal/templates/qa/` (`CONTACT_SHEET_FIRST_PAGES.png`, `CONTACT_SHEET_INTERIOR_PAGES.png`, `pdf_manifest.json`, and `edge_cases/` covering US Letter, short IDR quote, 18-deliverable SOW repeating headers, long legal entity name, EUR invoice, and multi-CR scope)
- `docs/legal/00..19_*.md` — Canonical Markdown policies & checklists (`internal ops reference`)
- **Per-Client Private Project Archive Convention (`NEVER store inside public git repo`):**  
  `client-records/[YYYY]/[PRJ-YYYY-XXX]-[client-slug]/` containing filled `.docx` / signed `.pdf` copies (`never place plaintext passwords or private keys inside any PDF`).
- **Public Exposure Rule:** `docs/` sits strictly outside `public/` and `vite` bundle inputs (`verified absent from dist/`).

---

## 4. Per-Engagement International Jurisdiction Review Checklist
*Complete before issuing `[APR-YYYY-XXX]` for any cross-border engagement (`supplement to 13_JURISDICTION_REVIEW_MATRIX.md`):*
- [ ] **Customer Archetype Confirmed:** `[Intl Individual Business Owner / Sole Proprietor]` vs `[Intl Registered Company / Entity]`? *(Individual/sole-proprietor buyers may trigger non-waivable local consumer protection or cooling-off statutes.)*
- [ ] **Authorized Adult Signatory Verified:** Does both Client's and Provider's signatory possess full legal capacity & authority to contract and bind the named party?
- [ ] **Currency, Invoicing & Tax Check Completed:** Have invoice numbering, currency display (`USD`), bank transfer (`OUR` fees), and local/export tax reporting obligations been checked for both jurisdictions without fabricating tax IDs?
- [ ] **Payment Rail Approved:** Is the settlement rail held legally by an authorized adult / entity (`zero unauthorized accounts or code-embedded secrets`)?
- [ ] **Refund & Cancellation Check:** Does `Record E` proportionate refund accounting comply with mandatory buyer-country refund rules (`no unlawful deposit forfeiture`)?
- [ ] **Electronic Signature Standard Verified:** Is the chosen execution method (`PDF counterpart / qualified e-sign / written confirmation`) enforceable in Client's jurisdiction?
- [ ] **Privacy, DPA & Regulated Feature Gate:** Does project collect end-user personal data, health/finance data, accounts, online payments, or EU/UK/US/SG user data requiring `19_DPA`, counsel-reviewed notices, or cross-border transfer clauses?
- [ ] **Governing Law & Forum:** Has qualified counsel confirmed realistic governing law (`e.g., Indonesia vs mutually agreed arbitration`) and enforceability for contract size?

---

## 5. Master Unresolved Decisions Requiring Owner / Adult / Legal Counsel Action
1. **Contracting-Party & Authorized Adult Signatory:** Confirm legal name/entity operating commercial contracts, signatory legal capacity (`KUHPerdata Art. 1320/1330` & foreign equivalents), and verified physical business address.
2. **Payment Accounts & Cross-Border FX/Tax Rules:** Establish compliant bank/transfer receiving accounts under authorized adult/entity KYC and confirm `PBI 17/3/PBI/2015` public USD display & export-service invoicing rules with qualified Indonesian legal/tax counsel.
3. **B2C vs B2B Intake Policy:** Decide whether international sales accept individual sole-proprietor consumers (requiring tailored statutory consumer/cooling-off disclosures) or restrict cross-border contracts to registered business entities.
4. **Refund Terms Approval:** Confirm final pre-kickoff vs post-kickoff proportionate refund calculation & `14`-business-day settlement timeline with legal counsel.
5. **Governing Law, Forum & E-Signing:** Select and validate enforceable governing law, small-dispute resolution path, `Bea Meterai` applicability (`ID`), and electronic execution method (`UU ITE / UETA / eIDAS`).
6. **Data-Processing Roles & DPA Triggers:** Have privacy counsel review `06_PRIVACY`, `19_DPA`, `WhatsApp/Meta` + `Vercel` cross-border transfers, and EU/UK/foreign applicability.
7. **IP & Portfolio Permission Archive:** Confirm written archive of portfolio display consent for existing listed live sites (`Fastclean`, `Pratama Tehnik`, `Waja Mulia Indah`, `Wilmar Buku`) and legal validation of Background IP vs Custom Deliverable assignment clauses.
8. **Final Counsel Sign-Off:** Remove `DRAFT — REQUIRES QUALIFIED LEGAL REVIEW — NOT APPROVED FOR EXECUTION.` banners **only** after qualified legal counsel and an authorized adult formally approve each document for live commercial use.
