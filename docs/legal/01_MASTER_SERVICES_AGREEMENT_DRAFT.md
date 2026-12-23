> **INTERNAL DRAFT — NOT LEGALLY REVIEWED**  
> Prepared solely for internal operational planning and review by qualified Indonesian and cross-border legal counsel. Do NOT present or execute this document as an approved legal contract until reviewed and approved by qualified legal counsel and an authorized adult signatory.

# MASTER SERVICES AGREEMENT (MSA) — INTERNAL DRAFT

**Agreement Reference:** `[MSA-YYYY-XXX]`  
**Effective Date:** `[YYYY-MM-DD]`

**Between:**
1. **Service Provider:** `[Full Legal Name of Authorized Adult Signatory / Registered Legal Entity]`, trading as **Web by Aga**, domiciled in `[City, Province, Republic of Indonesia]`, Tax/Identity Reference `[NPWP / NIB Placeholder]` (**"Provider"**), and
2. **Client:** `[Client Full Registered Legal Entity Name]`, organized under the laws of `[Client Jurisdiction / Country]`, registered at `[Client Principal Business Address]`, Registration/Tax ID `[EIN / VAT / ABN / Company No.]`, represented by its authorized signatory `[Representative Full Name & Title]` (**"Client"**).

*(Each a **"Party"** and collectively the **"Parties"**.)*

---

## 1. Definitions & Order of Precedence
1.1 **Definitions:**
- **"Deliverables"** means the specific website source code, configuration files, documentation, and digital outputs expressly identified in an executed Statement of Work (`"SOW"`).
- **"Client Materials"** means all text, photographs, trademarks, logos, datasets, specifications, and third-party credentials provided by Client.
- **"Background IP"** means pre-existing utilities, boilerplate templates, build scripts, styling tokens, and non-client-specific engineering know-how owned or developed by Provider independently of Client.
- **"Change Request"** (`"CR"`) means a written amendment signed or confirmed in writing by both Parties modifying SOW scope, timeline, or fees.

1.2 **Order of Precedence:** If conflict arises between documents, the following priority applies from highest to lowest:
1. Executed **Data Processing Agreement (`DPA`)** (strictly regarding personal data protection obligations),
2. Executed **Statement of Work (`SOW`)** or **Change Request (`CR`)** (regarding project scope, schedule, caps, and fees),
3. **Master Services Agreement (`MSA`)** (general commercial and legal terms).

---

## 2. Scope, Contracting Authority & Statements of Work
2.1 **Authorized Representation:** Each Party represents that its signing representative possesses full legal capacity and authority under applicable law to bind that Party to this Agreement.  
2.2 **Statements of Work:** Services are rendered exclusively under mutually agreed written SOWs. Informal chat messages, calls, or verbal discussions do not modify SOW scope unless documented in a written SOW or CR.  
2.3 **Acceptance Criteria:** Deliverables are tested against objective criteria listed in the SOW (target viewports, evergreen browsers, technical build pass, and functional requirements). Client shall complete staging UAT within `[7]` business days of staging delivery (`"Review Period"`). If Client neither submits a written defect notice detailing reproducible non-conformities with the SOW nor requests review extension during the Review Period, staging Deliverables are deemed ready for Final Acceptance invoicing per SOW dispute procedures (`pending legal review`).

---

## 3. Client Responsibilities & Dependency Delays
3.1 Client shall provide complete, accurate Client Materials, domain/hosting access (via least-privilege collaborator access where possible), and timely feedback.  
3.2 **Dependency Delays:** Project delivery timelines pause and extend **day-for-day** without penalty to Provider for delays caused by late Client Materials, delayed staging feedback (`> 5` business days), or Client third-party vendor delays. Extended dormancy exceeding `[30]` calendar days may require re-scheduling upon Provider's availability or termination per Section 6.

---

## 4. Fees, Currency, Bank Charges, Taxes & Milestones
4.1 **Payment Milestones:** Unless specified differently in an SOW:
- **Standard Fixed-Scope SOW:** `50%` Deposit upon MSA + SOW acceptance (prior to engineering kickoff); `50%` Final Balance upon staging sign-off (prior to production launch and full source handover).
- **Custom Web Application SOW:** Divided into explicit milestones in the SOW (typically `40% / 30% / 30%`).
4.2 **Currency & Cross-Border Transfer Charges:** Fees are stated in the agreed SOW currency (`[USD / IDR per applicable cross-border regulatory eligibility]`). Client shall remit full net invoiced amounts using `OUR` wire instructions (or bear applicable payment-provider transfer fees) so intermediary bank deductions do not reduce net fees received by Provider.
4.3 **Tax Treatment (`Pending Konsultan Pajak Verification`):**
- Fees exclude Client-side foreign taxes, import GST/VAT reverse-charge obligations, or foreign withholding unless expressly stated otherwise.
- Where applicable under Indonesian law (e.g., `PMK 32/PMK.010/2019` for PKP export of IT services, or Non-PKP status), Provider supplies commercial invoices referencing the SOW and foreign service utilization; Client provides requested tax residency/entity details (`VAT ID / ABN / W-8BEN acknowledgment`) for compliance documentation.
4.4 **Invoice Requirements:** Invoices state invoice number, SOW reference, milestone, due date (`[7–14]` calendar days), contracting party legal names, and verified payment channel details.

---

## 5. Deposit, Late Payment & Suspension Procedures
5.1 **Clearance Before Progression:** Engineering commences only after Deposit funds settle as cleared funds (`not merely payment proof screenshot`). Production launch and final source code transfer occur only after `100%` cleared Final Balance.  
5.2 **Late Payment & Suspension:** If undisputed invoices remain unpaid `[7]` days past due date after written notice, Provider may pause active development, suspend access to Provider-hosted private staging URLs, and adjust delivery dates without liability for resulting delay. Reasonable late-payment fee (`[e.g., 1.5% per month or maximum allowed by governing law — for legal review]`) may apply only if enforceable under governing law.

---

## 6. Cancellation, Termination & Proportionate Refunds
6.1 **Termination for Cause:** Either Party may terminate an SOW upon `[14]` calendar days' written notice of a material breach that remains uncured after notice.  
6.2 **Client Cancellation Without Cause:**
- If Client cancels **after kickoff**, Provider ceases work immediately and provides an itemized accounting of completed discovery, design, and engineering work (`hours / milestone %`).
- The initial Deposit covers discovery, schedule reservation, and completed early engineering; any documented work completed exceeding the Deposit is invoiced pro-rata, while unexecuted future work is waived. Any unearned prepaid milestone funds exceeding verified completed work shall be refunded proportionately within `[14]` business days.
6.3 **Provider Non-Delivery:** If Provider becomes unable to complete the SOW due to Provider's fault (not Force Majeure or Client delay), Provider refunds any unearned portion of fees already paid for uncompleted milestones.

---

## 7. Revisions & Written Change-Control Process
7.1 Minor consolidated revision rounds included in the SOW cover copy updates, image swaps, and layout spacing refinements within the approved structure.  
7.2 New routes, structural redesigns, extra SKU/unit batches above SOW caps, third-party API integrations, or logic changes after milestone sign-off require a written **Change Request (`05_CHANGE_REQUEST_DRAFT`)** approved by both Parties before implementation.

---

## 8. Intellectual Property, Background IP & Third-Party Licenses
8.1 **Client Materials:** Client retains all IP rights in Client Materials and warrants it possesses all licenses and permissions for Provider to use them.  
8.2 **Deliverable Assignment Timing:** **Conditioned strictly upon full `100%` cleared payment** of all fees due under the relevant SOW, Provider assigns to Client ownership rights in the custom Deliverables authored specifically for Client under that SOW. Prior to full payment, Provider retains all title to staging code and unreleased deliverables.  
8.3 **Background IP License:** Provider retains exclusive ownership of Background IP (reusable UI primitives, helper functions, build configs). Upon full payment, Provider grants Client a **non-exclusive, perpetual, worldwide, royalty-free license** to use Background IP solely as embedded within the Deliverables.  
8.4 **Open-Source & Third-Party Licenses:** Deliverables incorporate open-source packages and webfonts governed by their respective third-party licenses (`MIT`, `ISC`, `Apache-2.0`, `SIL OFL`, etc., itemized in `12_IP_AND_THIRD_PARTY_LICENSE_SCHEDULE_DRAFT`). Client agrees to comply with applicable open-source attribution/license notices and separately license any paid commercial third-party fonts, media, or APIs requested by Client.  
8.5 **Portfolio Reference Permission:** Provider displays Deliverables publicly in Provider's portfolio ONLY with Client's explicit written consent (`opt-in toggle in SOW`).

---

## 9. Confidentiality & Permitted Disclosures
9.1 **Confidential Information** includes non-public business data, pricing, source logic prior to public launch, credentials, and financial records. Each Party protects the other's Confidential Information using at least reasonable care (`standard cryptographic/access controls`) for `[3]` years post-termination.  
9.2 **Permitted Disclosures:** Information that becomes public without breach, was independently known, or must be disclosed pursuant to mandatory court/tax/regulatory order (with prompt prior notice where lawful).

---

## 10. Personal Data Processing, Security, Subprocessors & Retention
10.1 **Independent Websites vs. Processor Apps:**
- For static sites where Provider handles no end-user personal data, each Party independently complies with privacy laws regarding its own corporate business contacts (`B2B contact records`).
- Where Provider processes personal data on Client's behalf (e.g., staging/admin access to a Custom Web Application database), the Parties shall execute `10_DATA_PROCESSING_AGREEMENT_DRAFT` alongside the SOW.
10.2 **Security Safeguards & Incident Notice:** Provider applies least-privilege access, MFA on developer accounts, encrypted secret storage, and zero hardcoded credentials. In any confirmed unauthorized access or personal data breach affecting Client systems under Provider's control, Provider notifies Client **without undue delay and within `[24–48]` hours** to enable timely regulatory notice (including `3 x 24 hours` under Indonesian Law No. 27/2022 where applicable).  
10.3 **Subprocessors:** Approved infrastructure/tooling vendors (e.g., GitHub, Cloudflare, Vercel, email provider) are disclosed in the SOW/DPA.  
10.4 **Retention, Return & Deletion:** Temporary developer admin credentials and client staging PII backups are rotated or deleted within `[7]` calendar days after Final Handover (`unless covered by active Support SLA`). Executed contracts and financial tax records are retained up to `[10]` years as required by Indonesian tax law.

---

## 11. Warranty, Support Boundaries & Third-Party Dependencies
11.1 **14-Day Bug-Fix Warranty:** For `14` calendar days after Final Handover, Provider remedies reproducible defects deviating from the signed SOW spec at no additional charge.  
11.2 **Warranty Exclusions:** Excludes (a) new features, scope additions, or post-launch content edits; (b) defects caused by edits made by Client or third parties after handover; (c) third-party hosting outages, registrar DNS propagation delays, browser vendor deprecations, or external API breaking changes.  
11.3 **Ongoing Support:** Maintenance or updates outside the 14-day scope window require a separate Change Request or `13_SUPPORT_MAINTENANCE_SLA_DRAFT`.  
11.4 **No Commercial Outcome Guarantees:** Provider builds functional software per SOW spec and never warrants specific sales revenue, conversion metrics, uptime SLAs of external hosts, or search engine ranking positions.

---

## 12. Liability Limitations & Indemnification *(Subject to Mandatory Law)*
12.1 **No Zero-Liability / Unlawful Waiver:** Nothing in this Agreement excludes or limits liability that cannot legally be excluded or limited under applicable mandatory law (including fraud, intentional misconduct, gross negligence, or non-waivable statutory consumer/data-protection rights).  
12.2 **Exclusion of Indirect Damages:** Subject to Section 12.1, neither Party is liable for indirect, consequential, lost-profit, or loss-of-business damages arising out of this Agreement.  
12.3 **Reasonable Liability Cap:** Subject to Section 12.1 and Section 12.4, each Party's aggregate cumulative liability for claims under an SOW shall not exceed **the total fees paid or payable by Client under that specific SOW** (`[Alternative cap e.g. 1x SOW fees — confirm enforceability with Indonesian & cross-border legal counsel]`).  
12.4 **Mutual Indemnification:**
- **Client Indemnity:** Client indemnifies Provider against third-party claims arising strictly from Client Materials (copyright/trademark infringement or unlawful content supplied by Client) or Client's illegal operation of the launched application.
- **Provider Indemnity:** Provider indemnifies Client against third-party IP infringement claims arising directly from original custom Deliverables authored by Provider (excluding Client Materials and properly disclosed open-source packages).

---

## 13. Force Majeure
Neither Party is liable for delays caused by events beyond reasonable control (natural disasters, war, government regulatory freezes, nationwide internet/telecommunications blackouts, or major upstream cloud provider outages), provided the affected Party gives written notice within `[5]` business days and resumes work promptly once resolved. If Force Majeure persists beyond `[30]` days, either Party may terminate undelivered milestones cleanly under Section 6.3.

---

## 14. Dispute Escalation, Governing Law & Contract Language
14.1 **Escalation Step:** Parties shall attempt good-faith written executive negotiation between authorized representatives for `[14]` calendar days before initiating legal action.  
14.2 **Governing Law & Venue (`For Legal Counsel Selection`):** `[Insert agreed governing law — e.g., Laws of the Republic of Indonesia; disputes not resolved by negotiation submitted to BANI arbitration / District Court of [City], OR mutually agreed neutral cross-border arbitration — must be reviewed by qualified counsel prior to cross-border use]`.  
14.3 **Contract Language:** Drafted in English for international engagements (`paired with Bahasa Indonesia translation if mandated under Indonesian Law No. 24/2009 for Indonesian domestic counterparties — verify with Indonesian legal counsel regarding Art. 31 Law No. 24/2009 requirements`).

---

## 15. Execution Block *(Do Not Execute Prior to Legal Review)*

| For Provider (**Web by Aga**) | For Client |
|---|---|
| Legal Name / Signatory: `________________________` | Legal Name / Entity: `________________________` |
| Capacity / Adult Authority: `______________________` | Representative & Title: `_____________________` |
| Signature: `____________________________________` | Signature: `_________________________________` |
| Date: `_________________________________________` | Date: `______________________________________` |
