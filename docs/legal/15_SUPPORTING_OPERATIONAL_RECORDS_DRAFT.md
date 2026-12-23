> **DRAFT — REQUIRES QUALIFIED LEGAL REVIEW — NOT APPROVED FOR EXECUTION.**  
> Consolidated operational records pack (**Records A, B, C, D1, D2, D3, E, F, G**) covering the full client lifecycle without duplicate files. Invoices (`D1`, `D2` = amounts due) are strictly separated from Payment Receipts (`D3` = amounts received). Tax, currency, numbering, and legal issuer fields must be verified against applicable jurisdiction prior to live issuance. Never fabricate entity registrations, tax IDs, addresses, or bank accounts.

# 15 — SUPPORTING OPERATIONAL RECORDS PACK (RECORDS A–G) — DRAFT

---

## RECORD A — FORMAL PROJECT QUOTATION (`[QT-YYYY-XXX]`)

- **Document Title:** Formal Project Quotation (`Penawaran Harga Resmi — Indonesian / English`)
- **Unique Reference No.:** `[QT-YYYY-XXX]` | **Project Reference:** `[PRJ-YYYY-XXX]` | **Linked Brief:** `[PRB-YYYY-XXX]`
- **Document Version:** `Draft v1.2` | **Issue Date:** `[YYYY-MM-DD]` | **Valid Until:** `[YYYY-MM-DD — e.g., 14 calendar days]`
- **Customer Type:** `[Indonesian Individual | Indonesian Business | Intl Individual Business Owner | Intl Company / Organization]`
- **Issuer ("Provider"):** `[Authorized Adult Full Legal Name / Registered Entity]`, operating **Web by Aga** (`Lead Engineer: Muhammad Aga Putra`), `[Provider Address Placeholder, Indonesia]`, `[Verified Channel]`
- **Quoted To ("Client"):** `[Client Full Legal Name / Company]`, `[Registration No. if any]`, `[Country & Physical Address]`, Attn: `[Authorized Contact Name & Title]`
- **Attached Schedules:** `[Project Brief PRB-YYYY-XXX | Package Scope Extract]`

### Quotation Details
- **Solution Category (`1–10`) & Service Track / Package:** `[e.g., 05 Product Catalog / Katalog Produk OR Industrial Catalog & RFQ]`
- **Complex / Regulated Assessment Flag:** `[Yes / No — Required before kickoff if booking locks, payments, accounts, ecommerce, health, finance, or sensitive data apply]`
- **Proposed Scope & Quantitative Caps:** `[Exact routes/sections/SKUs/units, included minor revision rounds (2/3/4), browser/device targets]`
- **Explicit Exclusions:** `[Features NOT included — live DB lock, online checkout, ERP sync, SEO #1/revenue guarantees, paid third-party fees]`
- **Commercial Breakdown:**
  - Development / Package Service Fee: `[Amount & Currency]`
  - Domain / Hosting (`if separate Year-1 or Pro cPanel`): `[Amount & Currency / Client-Owned]`
  - **Total Quoted Investment:** **`[Amount & Currency]`** *(Taxes/bank transfer fees noted per jurisdiction check)*
- **Milestone Schedule:** `[50% Initial Deposit upon signed MSA/SOW + 50% Final Balance prior to launch & handover | OR SOW Custom Milestones]`
- **Non-Binding Notice:** *This Quotation is an invitation to agree on written scope and creates no binding contract or reserved production slot until `[MSA-YYYY-XXX]` and `[SOW-YYYY-XXX]` are approved and initial deposit clears.*
- **Prepared By (Provider Authorized Rep):** `_______________________` Name: `_______________` Date: `__________`
- **Client Written Acceptance of Quote (Proceeds to SOW):** `[Written Confirmation Ref / Signature & Date]`

---

## RECORD B — PROJECT AUTHORIZATION & KICKOFF APPROVAL (`[APR-YYYY-XXX]`)

- **Document Title:** Project Authorization & Kickoff Approval (`Gate 0 Release`)
- **Unique Reference No.:** `[APR-YYYY-XXX]` | **Project Reference:** `[PRJ-YYYY-XXX]`
- **Document Version:** `Draft v1.2` | **Authorization Date:** `[YYYY-MM-DD]`
- **Parent Quotation / MSA / SOW:** `[QT-YYYY-XXX]` / `[MSA-YYYY-XXX]` / `[SOW-YYYY-XXX]`
- **Provider Signatory:** `[Authorized Adult Legal Name / Entity]` | **Client Signatory:** `[Client Legal Name & Authorized Rep]`
- **Attached Schedules:** `[Signed MSA | Signed SOW | Initial Payment Receipt RCT-YYYY-XXX | Client Materials Inventory]`

### Mandatory Gate 0 Checklist *(All 5 Must Be Checked Before Coding Begins)*
- [ ] **Identity & Adult Capacity:** Both contracting parties verified as legally capable adults / valid corporate representatives.
- [ ] **Written Agreements Executed:** `[MSA-YYYY-XXX]` and `[SOW-YYYY-XXX]` reviewed and approved (`plus DPA-YYYY-XXX if Context 3 live personal data applies`).
- [ ] **Jurisdiction & Tax Check Passed (`Intl only`):** `docs/legal/13_JURISDICTION_REVIEW_MATRIX.md` international engagement checklist completed.
- [ ] **Client Materials Complete:** Copy, CSVs, logos, photos supplied cleanly with rights confirmation logged in `[IPS-YYYY-XXX]`.
- [ ] **Initial Payment Verified:** Receipt `[RCT-YYYY-XXX]` issued confirming `50%` Deposit settled inside authorized receiving account.
- **Authorized Kickoff Date:** `[YYYY-MM-DD]` | **Target M2 Staging Date:** `[YYYY-MM-DD]`
- **Provider Authorized Signatory:** `_______________________` Date: `__________`
- **Client Authorized Contact:** `_________________________` Date: `__________`

---

## RECORD C — MILESTONE APPROVAL RECORD (`[MR-YYYY-XXX]`)

- **Document Title:** Milestone Review & Staging Approval Record
- **Unique Reference No.:** `[MR-YYYY-XXX]` | **Project Reference:** `[PRJ-YYYY-XXX]`
- **Parent MSA / SOW:** `[MSA-YYYY-XXX]` / `[SOW-YYYY-XXX]`
- **Document Version:** `Draft v1.2` | **Review Date:** `[YYYY-MM-DD]`
- **Provider:** `[Authorized Adult Legal Name / Entity]` | **Client:** `[Client Name & Authorized Reviewer]`
- **Milestone Covered:** `[M2 Staging Delivery | Revision Round X | Custom App UAT Pass X]`
- **Private Staging URL (`noindex`):** `[https://staging-preview.example]` | **Review Period Ends:** `[YYYY-MM-DD]`
- **Attached Evidence:** `[QA Screenshots / Build Checklist / Consolidated Revision Log]`

### Consolidated Feedback & Triage
1. `[Route / Component] — [Requested edit] — [ ] In-Scope Minor Revision  [ ] Out-of-Scope (requires Change Request CR-XXX)`
2. `[Route / Component] — [Requested edit] — [ ] In-Scope Minor Revision  [ ] Out-of-Scope (requires Change Request CR-XXX)`
- **Milestone Determination:** `[ ] Approved to Next Stage  [ ] Minor Revisions Approved Inside Quota  [ ] Held Pending CR-XXX`
- **Client Authorized Reviewer:** `_________________________` Name: `______________` Date: `__________`
- **Provider Lead Engineer:** `_____________________________` Name: `______________` Date: `__________`

---

## RECORD D1 — INITIAL PAYMENT INVOICE (`[INV-DP-YYYY-XXX]`) *(AMOUNT DUE — NOT A RECEIPT)*

- **Document Title:** Initial Payment Invoice (`50% Deposit / Tagihan DP Awal — UNPAID UNTIL RECEIPT ISSUED`)
- **Unique Reference No.:** `[INV-DP-YYYY-XXX]` | **Project Reference:** `[PRJ-YYYY-XXX]`
- **Parent MSA / SOW / Approval:** `[MSA-YYYY-XXX]` / `[SOW-YYYY-XXX]` / `[QT-YYYY-XXX]`
- **Document Version:** `Draft v1.2` | **Issue Date:** `[YYYY-MM-DD]` | **Due Date:** `[YYYY-MM-DD]`
- **Customer Type:** `[Indonesian Individual | Indonesian Business | Intl Sole Prop | Intl Company]`
- **Invoice Issuer:** `[Authorized Adult Legal Name / Entity]`, Web by Aga, `[Address Placeholder, Indonesia]`, `[Tax/Reg Note: Check local rules before issue; never invent tax ID]`
- **Bill To:** `[Client Full Legal Name / Entity]`, `[Registration/Tax ID if provided]`, `[Country & Physical Address]`, `[Contact Email/WA]`
- **Attached Schedules:** `[Signed SOW-YYYY-XXX Summary]`

| Line | Description | Quantitative Basis | Amount Due |
|---|---|---|---|
| 1 | `[Service Package / SOW Track — 50% Initial Deposit]` | `[50% of agreed Year-1 total or SOW fee]` | `[Currency & Amount]` |
| 2 | `[Separated Infrastructure if handled by Provider, e.g., Server Pro cPanel 100% upfront / Domain]` | `[100% upfront per SOW]` | `[Currency & Amount]` |
| **Total Initial Amount Due** | *(Transfer charges: Client selects `OUR` / covers sending & intermediary fees unless agreed otherwise)* | **Subtotal + Applicable Jurisdiction Taxes `[TBD after legal/tax check]`** | **`[Total Currency & Amount]`** |

- **Settlement Instructions *(Populate verified account privately at issue only; NEVER store bank numbers in source)*:** `[Verified Bank Wire / Wise / Authorized Account Details]` · **Transfer Reference:** `[INV-DP-YYYY-XXX]`
- **Jurisdiction Reminder:** Currency (`IDR`/`USD`), issuer legal details, numbering sequence, and any tax/withholding lines must be verified against Client & Provider jurisdictions prior to live issuance.
- **Issued By (Authorized Billing Signatory):** `_________________________` Date: `__________`

---

## RECORD D2 — FINAL PAYMENT INVOICE (`[INV-FIN-YYYY-XXX]`) *(AMOUNT DUE — NOT A RECEIPT)*

- **Document Title:** Final Payment Invoice (`50% Final Balance / Tagihan Pelunasan — UNPAID UNTIL RECEIPT ISSUED`)
- **Unique Reference No.:** `[INV-FIN-YYYY-XXX]` | **Project Reference:** `[PRJ-YYYY-XXX]`
- **Parent MSA / SOW / Acceptance:** `[MSA-YYYY-XXX]` / `[SOW-YYYY-XXX]` / `[ACC-YYYY-XXX]` / Approved CRs: `[CR-XXX or None]`
- **Document Version:** `Draft v1.2` | **Issue Date:** `[YYYY-MM-DD]` | **Due Date:** `[YYYY-MM-DD]`
- **Customer Type:** `[Indonesian Individual | Indonesian Business | Intl Sole Prop | Intl Company]`
- **Invoice Issuer:** `[Authorized Adult Legal Name / Entity]`, Web by Aga, `[Address Placeholder, Indonesia]`
- **Bill To:** `[Client Full Legal Name / Entity]`, `[Country & Physical Address]`, `[Contact Email/WA]`
- **Attached Schedules:** `[Client Acceptance Certificate ACC-YYYY-XXX | Approved CR-XXX if applicable | Initial Payment Receipt RCT-YYYY-XXX]`

| Line | Description | Quantitative Basis | Amount Due |
|---|---|---|---|
| 1 | `[Service Package / SOW Track — Remaining 50% Final Balance]` | `[Total SOW Fee less Initial Deposit Receipt RCT-XXX]` | `[Currency & Amount]` |
| 2 | `[Approved Change Requests Final Balance, if any]` | `[Per CR-YYYY-XXX]` | `[Currency & Amount]` |
| **Total Final Balance Due** | *(Production launch, DNS cutover & full source IP transfer trigger upon cleared funds)* | **Subtotal + Applicable Jurisdiction Taxes `[TBD]`** | **`[Total Currency & Amount]`** |

- **Settlement Instructions *(Populate privately at issue only)*:** `[Verified Receiving Account]` · **Transfer Reference:** `[INV-FIN-YYYY-XXX]`
- **Issued By (Authorized Billing Signatory):** `_________________________` Date: `__________`

---

## RECORD D3 — OFFICIAL PAYMENT RECEIPT (`[RCT-YYYY-XXX]`) *(CONFIRMS FUNDS RECEIVED)*

- **Document Title:** Official Payment Receipt (`Kuitansi Pembayaran Resmi — Confirms Cleared Funds Received`)
- **Unique Reference No.:** `[RCT-YYYY-XXX]` | **Project Reference:** `[PRJ-YYYY-XXX]`
- **Pays Invoice No.:** `[INV-DP-YYYY-XXX OR INV-FIN-YYYY-XXX]` | **Linked SOW / CR:** `[SOW-YYYY-XXX]`
- **Document Version:** `Draft v1.2` | **Receipt Issue Date:** `[YYYY-MM-DD]`
- **Customer Type:** `[Indonesian Individual | Indonesian Business | Intl Sole Prop | Intl Company]`
- **Issued By (Recipient):** `[Authorized Adult Legal Name / Registered Entity]`, operating **Web by Aga**
- **Received From (Payer):** `[Client Full Legal Name / Entity]`, `[Country]`
- **Attached Schedules:** `[Bank / Transfer Settlement Confirmation Reference]`

### Payment Settlement Confirmation
- **Milestone Settled:** `[50% Initial Deposit | Approved CR | 50% Final Balance | Full Settlement]`
- **Actual Amount Received & Cleared:** **`[Currency & Exact Net Amount Settled]`**
- **Date Funds Cleared:** `[YYYY-MM-DD]` | **Payment Rail & Reference ID:** `[Bank Wire / QRIS / Wise / Bank Transfer — Masked Last-4 or Ref #]`
- **Remaining Unpaid Contract Balance After This Receipt:** **`[Currency & Amount — e.g., $0 / Rp0 PAID IN FULL]`**
- **Effect:** `[Initial Deposit clears Gate 0 for kickoff | OR Final Balance clears MSA Clause 14 source transfer & Handover HND-YYYY-XXX]`.
- **Confirmed Received By (Authorized Adult Signatory):** `_____________________` Name: `______________` Date: `__________`

---

## RECORD E — CANCELLATION & PROPORTIONATE REFUND RECORD (`[REF-YYYY-XXX]`)

- **Document Title:** Project Cancellation & Proportionate Refund Settlement
- **Unique Reference No.:** `[REF-YYYY-XXX]` | **Project Reference:** `[PRJ-YYYY-XXX]`
- **Parent MSA / SOW / Receipts:** `[MSA-YYYY-XXX]` / `[SOW-YYYY-XXX]` / `[RCT-YYYY-XXX]`
- **Document Version:** `Draft v1.2` | **Notice & Settlement Date:** `[YYYY-MM-DD]`
- **Customer Type & Jurisdiction:** `[Archetype & Country — verify mandatory consumer refund laws first]`
- **Provider:** `[Authorized Adult Legal Name / Entity]` | **Client:** `[Client Legal Name & Authorized Rep]`
- **Initiated By:** `[Client Convenience | Client Breach | Provider Fault | Mutual Agreement]`
- **Attached Schedules:** `[Written Cancellation Notice | Verified Engineering Timesheet/Commit Log | Non-Recoverable Third-Party Invoices]`

### Itemized Financial Accounting *(Subject to Applicable Mandatory Law)*
- Total Cleared Payments Received (`Per Receipt(s)`): `[Currency & Amount]`
- Less Verified Engineering & Scoping Work Completed (`[Hours/Milestones]`): `-[Currency & Amount]`
- Less Non-Recoverable Third-Party Costs Already Disbursed (`[e.g., Domain registered in Client name]`): `-[Currency & Amount]`
- **Net Settlement Result:** `[ ] Refund Owed to Client: [Amount]  [ ] Pro-Rata Balance Due: [Amount]  [ ] Settled $0`
- **Refund Deadline & Channel:** `[Within 14 business days to originating payment rail — subject to mandatory law]`
- **Authorized Adult Provider Sign-Off:** `____________________` Date: `__________`
- **Client Settlement Acknowledgment:** `_____________________` Date: `__________`

---

## RECORD F — 14-DAY WARRANTY REQUEST RECORD (`[WR-YYYY-XXX]`)

- **Document Title:** Post-Handover 14-Day Bug-Fix Warranty Request
- **Unique Reference No.:** `[WR-YYYY-XXX]` | **Project Reference:** `[PRJ-YYYY-XXX]`
- **Parent SOW / Handover Ref:** `[SOW-YYYY-XXX]` / `[HND-YYYY-XXX]`
- **Document Version:** `Draft v1.2` | **Reported Date:** `[YYYY-MM-DD]`
- **Handover Date:** `[YYYY-MM-DD]` | **Warranty Expiry (`+14 Calendar Days`):** `[YYYY-MM-DD]`
- **Provider:** `[Authorized Adult Legal Name / Entity]` | **Client Reporter:** `[Authorized Contact Name]`
- **Attached Evidence:** `[Screenshot / Viewport / Console Error / Steps to Reproduce]`

### Technical Triage & Resolution
- **Affected URL & Reproduction Steps:** `[Exact URL, device/browser, observed vs expected behavior]`
- **Warranty Eligibility:**
  - `[ ] COVERED IN-SCOPE DEFECT` (`Reported <= 14 days, violates signed SOW Section 2 -> repaired at $0 / Rp0`)
  - `[ ] EXCLUDED OUT-OF-SCOPE` (`New feature, post-launch content change, Client/3rd-party code edit, or external host/DNS/API/WA outage -> quote via Change Request CR-XXX`)
- **Fix Summary & Deployment Date:** `[Commit/Deploy Note + YYYY-MM-DD]`
- **Verified Resolved (Provider / Client Confirmation):** `_________________` / `_________________` Date: `__________`

---

## RECORD G — CLIENT COMPLAINT & DISPUTE RECORD (`[DSP-YYYY-XXX]`)

- **Document Title:** Formal Complaint & Commercial Dispute Resolution Log
- **Unique Reference No.:** `[DSP-YYYY-XXX]` | **Project Reference:** `[PRJ-YYYY-XXX]`
- **Parent MSA / SOW:** `[MSA-YYYY-XXX]` / `[SOW-YYYY-XXX]`
- **Document Version:** `Draft v1.2` | **Opened Date:** `[YYYY-MM-DD]`
- **Customer Type & Country:** `[Archetype & Country]`
- **Provider Rep:** `[Authorized Adult Signatory]` | **Client Rep:** `[Client Authorized Contact]`
- **Category:** `[Scope | Quality | Billing | Refund | IP | Third-Party Outage | Communication]`
- **Attached Evidence:** `[Signed SOW, Written Approvals, Git Logs, Staging URLs, Invoices/Receipts]`

### Fact Log & 14-Day Good-Faith Negotiation
- **Neutral Statement of Concern:** `[Factual summary of Client issue + date/channel received]`
- **Applicable Contract Clause / Evidence:** `[Exact MSA/SOW/Change Request/Receipt citation]`
- **Proposed Resolution (`within 7 business days`):** `[Cure fix / Quote CR / Proportionate Refund REF-XXX / Factual Clause Explanation]`
- **14-Day Negotiation Window Outcome:** `[ ] Resolved Amicably  [ ] Escalated to Authorized Adult & Independent Legal Counsel`
- **Closure Sign-Off (`Date & Terms`):** `[Agreed terms + closure date]` · Provider: `___________` Client: `___________`
