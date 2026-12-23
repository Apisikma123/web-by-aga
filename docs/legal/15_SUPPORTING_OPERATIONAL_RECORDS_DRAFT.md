> **DRAFT — REQUIRES QUALIFIED LEGAL REVIEW — NOT APPROVED FOR EXECUTION.**  
> Consolidated pack of **7 reusable operational record templates** supporting the full 16-step lifecycle (`paired with 04_CHANGE_REQUEST_TEMPLATE_DRAFT.md and 10_ACCEPTANCE_AND_HANDOVER_TEMPLATE_DRAFT.md`). These are internal drafting templates, **not** automated billing, contract, or payment systems. Never fabricate entity IDs, tax registrations, or bank account numbers.

# 15 — SUPPORTING OPERATIONAL RECORDS PACK — DRAFT

---

## RECORD A — PROJECT QUOTATION (`[QT-YYYY-XXX]`)
- **Date:** `[YYYY-MM-DD]` | **Valid Until:** `[YYYY-MM-DD — e.g., 14 calendar days]`
- **From:** `[Authorized Adult Legal Name / Entity]`, operating **Web by Aga**, Indonesia
- **To:** `[Client Legal Name / Entity]`, `[Country]`, `[Contact Name & Channel]`
- **Solution Category (`1–10`) & Package/Track:** `[e.g., 05 Product Catalog / Katalog Produk OR Global Industrial Catalog & RFQ]`
- **Summary of Proposed Scope & Caps:** `[Exact routes/pages, SKU/unit caps, revision rounds, integrations]`
- **Explicit Exclusions:** `[Features NOT included — e.g., live DB locks, checkout, ERP sync, SEO guarantees, paid licenses]`
- **Complex / Regulated Assessment Needed?** `[Yes / No — specify if booking locks, payments, health, finance, or accounts apply]`
- **Quoted Fee & Currency:** `[Amount + IDR/USD]` *(Separated: Domain / Hosting / Third-Party / FX fees)*
- **Payment Terms:** `[50% Deposit upon SOW execution + 50% Final Balance prior to launch/handover — Custom Apps per SOW]`
- **Notice:** *This Quotation is an invitation to agree on scope and is non-binding until a written SOW & Agreement are approved by authorized adult signatories.*

---

## RECORD B — PROJECT APPROVAL & KICKOFF AUTHORIZATION (`[APR-YYYY-XXX]`)
- **Linked MSA / SOW / Quotation:** `[MSA-XXX]` / `[SOW-XXX]` / `[QT-XXX]`
- **Gate 0 Confirmation Checklist (`all 5 required before coding`):**
  - [ ] Client identity & adult contracting authority verified
  - [ ] Written MSA + SOW approved (`signed PDF / confirmed written approval by authorized contacts`)
  - [ ] Scope caps, exclusions & regulated-feature review (`if any`) acknowledged
  - [ ] Required Client Materials collected & license-checked (`09_IP_POLICY`)
  - [ ] Initial `50%` Deposit settled inside authorized receiving account (`Ref: [INV-XXX / Settlement Date]`)
- **Authorized Kickoff Date:** `[YYYY-MM-DD]` | **Approved Target Staging Date:** `[YYYY-MM-DD]`
- **Approved By (Provider Authorized Adult / Client Authorized Rep):** `[Name, Channel, Timestamp]`

---

## RECORD C — MILESTONE REVIEW RECORD (`[MR-YYYY-XXX]`)
- **SOW Ref:** `[SOW-XXX]` | **Milestone:** `[M2 Staging Delivery / Revision Round X / UAT Pass X]`
- **Staging Preview URL (`noindex`):** `[Private URL]` | **Delivered Date:** `[YYYY-MM-DD]`
- **Review Period Ends:** `[YYYY-MM-DD — 5–7 business days]`
- **Consolidated Feedback List *(max included items/round)*:**
  1. `[Screen/Route] — [Observed item] — [In-Scope Minor Edit OR Out-of-Scope -> Route to CR-XXX]`
- **Outcome:** `[ ] Accepted  [ ] Minor Edits Requested (In-Scope)  [ ] CR Required (Out-of-Scope)`
- **Reviewer Confirmation:** `[Authorized Client Contact Name, Channel, Timestamp]`

---

## RECORD D — PAYMENT RECEIPT & INVOICE RECORD (`[INV-YYYY-XXX]`)
- **Issue Date:** `[YYYY-MM-DD]` | **Due Date:** `[YYYY-MM-DD]` | **Status:** `[DRAFT / ISSUED / PARTIAL / SETTLED]`
- **Linked SOW / CR:** `[SOW-XXX / CR-XXX]` | **Milestone:** `[50% Deposit / 50% Final Balance / CR / Upfront Hosting]`
- **From:** `[Authorized Adult Legal Name / Entity]`, Web by Aga, Indonesia *(Populate verified receiving account details privately ONLY before issue — NEVER store bank numbers in public code.)*
- **Bill To:** `[Client Legal Name / Entity]`, `[Country]`, `[Contact]`
- **Line Items:**
  - `[1]` `[Description & Milestone]` — `[Currency & Amount]`
  - `[2]` `[Separated Third-Party Domain / Server Pro cPanel if paid through Provider]` — `[Currency & Amount]`
- **Total Due:** `[Amount & Currency]` | **Transfer Fee Rule:** `[Client covers sending/intermediary OUR fees for international wires]`
- **Statutory Note:** `[Each party remains responsible for statutory obligations legally imposed on that party; never invent tax registration IDs]`
- **Receipt Confirmation (`when settled`):** Settled Amount `[Amount]` on `[YYYY-MM-DD]` via `[Rail]`, Ref `[Transaction ID]`, Remaining Balance `[Amount]`.

---

## RECORD E — CANCELLATION & PROPORTIONATE REFUND RECORD (`[REF-YYYY-XXX]`)
- **SOW Ref:** `[SOW-XXX]` | **Termination Notice Date:** `[YYYY-MM-DD]` | **Initiated By:** `[Client / Provider / Mutual]`
- **Reason Summary:** `[Concise factual summary]`
- **Itemized Accounting *(Subject to Mandatory Law)*:**
  - Total Funds Received to Date: `[Currency & Amount]`
  - Less Verified Completed Work (`documented hours/milestones`): `-[Amount]`
  - Less Non-Recoverable Third-Party Costs Already Paid (`receipt attached, e.g. domain registered`): `-[Amount]`
  - **Net Result:** `[Refund Owed to Client: Amount  |  OR Balance Due from Client: Amount]`
- **Refund Rail & Target Deadline:** `[Originating payment channel — within 14 business days]`
- **Authorized Adult Sign-Off:** `[Name, Signature/Written Approval, Date]` | **Settlement Proof Ref:** `[Ref]`

---

## RECORD F — 14-DAY WARRANTY REQUEST RECORD (`[WR-YYYY-XXX]`)
- **SOW Ref:** `[SOW-XXX]` | **Handover Date:** `[YYYY-MM-DD]` | **Warranty Window Ends:** `[YYYY-MM-DD]`
- **Reported Date:** `[YYYY-MM-DD]` | **Reporter:** `[Authorized Client Contact]`
- **Defect Summary & Reproduction Steps:** `[URL, device/browser, exact error]`
- **Triage Classification:**
  - `[ ] COVERED` (Reproducible defect within original SOW, reported within `14` days -> fix at `$0 / Rp0`)
  - `[ ] EXCLUDED — New Feature / Copy Edit / Post-Launch Alteration / Third-Party Outage` -> offer optional Change Request `[CR-XXX]`
- **Resolution Note & Closure Date:** `[Fix commit/deploy notes + YYYY-MM-DD + Client confirmation]`

---

## RECORD G — CLIENT COMPLAINT & DISPUTE LOG (`[DSP-YYYY-XXX]`)
- **Opened Date:** `[YYYY-MM-DD]` | **SOW Ref:** `[SOW-XXX]` | **Category:** `[Scope / Billing / Refund / IP / Privacy / Outage / Quality]`
- **Complaint Summary (`Factual, Neutral`):** `[Client's stated concern without editorializing]`
- **Supporting Evidence Preserved:** `[SOW PDF, staging screenshots, git commit IDs, invoices, approval chat timestamps]`
- **SOW / Policy Reference Checked:** `[Clause citation]`
- **14-Day Good-Faith Negotiation Status:** `[Pending / Proposal Sent YYYY-MM-DD / Resolved / Escalated to Authorized Adult & Legal Counsel]`
- **Final Resolution & Sign-Off:** `[Agreed action, refund/fix/CR if any, closure date]`
