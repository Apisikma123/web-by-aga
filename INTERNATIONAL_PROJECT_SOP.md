# INTERNATIONAL PROJECT OPERATING PROCEDURE (SOP) — WEB BY AGA

**Status:** `INTERNAL OPERATIONAL STANDARD — PHASE 3`  
**Mandatory Policy:** Zero paid engineering or custom design work may begin on informal chat messages alone. Every cross-border engagement must pass Stages 1 through 14 in sequence.

---

## 14-Stage End-to-End International Workflow

| Stage | Activity | Mandatory Gate / Evidence Required | Owner |
|---|---|---|---|
| **01. Inquiry Received** | Prospective client submits structured brief via `/en/inquiry` (or verified business email). Log inquiry date, country, timezone, service track, and source. | Written structured project brief stored in inquiry log. | Studio Founder |
| **02. Client & Representative Verification** | Verify client legal entity name, registered business website/registry, country, and confirm the contact person holds authority to bind the client & approve payments. Reject high-risk anonymous/unverified buyers. | Confirmed legal entity name, business domain email, and authorized signatory title recorded. | Studio Founder + Authorized Signatory |
| **03. Requirements Reviewed** | Audit functional needs against service track caps (`Launch`, `Growth`, `Catalog`, `Rental`, or `Custom App`). Identify dependencies, APIs, sample data availability, and timeline realism. | Scope fit memo; flag any out-of-scope features requiring Custom SOW. | Studio Founder |
| **04. Written Proposal & Quotation Delivered** | Issue `03_PROJECT_PROPOSAL_QUOTATION_DRAFT` (localized per client) with explicit deliverable list, SKU/unit caps, exclusions, milestone schedule (`50/50`), currency (`USD` pending clearance / approved currency), FX fee responsibility, and `14-day` validity window. | Written PDF Proposal emailed with documented scope boundaries. | Studio Founder |
| **05. MSA & SOW Reviewed & Accepted** | Client reviews and executes `01_MASTER_SERVICES_AGREEMENT`, `02_STATEMENT_OF_WORK` (plus `10_DPA` / `11_NDA` if applicable). Clarify IP transfer on 100% payment, open-source licenses, and 14-day bounded bug warranty. | Countersigned MSA + SOW (+ DPA if processing PII) archived before invoicing. | Authorized Adult Signatory + Client Signatory |
| **06. Initial Payment Verified** | Issue Invoice #1 (`50%` kickoff deposit, or Milestone 1 per Custom SOW) using `04_INVOICE_PAYMENT_TERMS`. Wait for **cleared funds** (not merely a screenshot of transfer pending) in verified receiving account. | Bank/Payoneer settled-funds confirmation + payment ledger entry. | Authorized Account Holder |
| **07. Project Kickoff** | Confirm receipt of cleared deposit AND complete client kickoff kit (verified brand logo, factual copy, authentic photos, CSV SKU/fleet sheet, staging rules). Start calendar clock only after **both** deposit + core materials arrive. | Kickoff confirmation email sent with milestone calendar. | Studio Founder |
| **08. Development Milestones & Client Approvals** | Build against SOW spec on private staging preview URL (`noindex`). Collect client feedback per milestone in consolidated written lists (within included `2–3` minor revision rounds). | Written staging review confirmation per milestone. | Studio Founder + Client |
| **09. Change Requests Documented & Approved** | If client requests new pages, extra SKUs beyond cap, new logic, or layout overhaul after sign-off, pause that item and issue `05_CHANGE_REQUEST_DRAFT` quoting extra fee and timeline shift. Resume only after written CR sign-off. | Signed Change Request (+ CR deposit if material). | Studio Founder + Client |
| **10. Final Acceptance** | Complete pre-launch QA (cross-browser, desktop/tablet/mobile, broken links, console errors, metadata/canonical/robots, form delivery test). Client signs `06_PROJECT_ACCEPTANCE_HANDOVER` or confirms final staging UAT sign-off in writing. | Client written Final Acceptance / UAT sign-off. | Studio Founder + Client |
| **11. Final Payment Verified** | Issue Invoice #2 (final `50%` balance + any approved Change Requests). Verify cleared settlement before unlocking production domain switch or full source repository transfer. | Cleared final balance verified in bank/provider ledger. | Authorized Account Holder |
| **12. Secure Handover of Source Code, Assets & Credentials** | Transfer full repository ZIP/Git transfer, deployment guide, third-party license list, and confirm client owns production domain/hosting directly. Rotate/revoke any temporary developer admin tokens within `7 days`. Deliver signed `06_PROJECT_ACCEPTANCE_HANDOVER`. | Signed Handover Receipt + rotated developer credentials. | Studio Founder |
| **13. Support & Warranty Period Begins** | `14` calendar-day post-launch bug-fix window starts on production launch / handover date (covering reproducible SOW scope defects only; excluding new features, client code edits, or third-party host outages). Optional recurring care requires separate `13_SUPPORT_MAINTENANCE_SLA`. | Warranty end date logged in client record (`Handover Date + 14 days`). | Studio Founder |
| **14. Records Retained According to Policy** | Archive signed MSA, SOW, CRs, invoices, wire/FX settlement receipts (with KMK rates), handover confirmation, and project ledger cleanly for statutory Indonesian tax/commercial retention (`up to 10 years`), and purge unnecessary raw visitor/temp credentials per privacy schedule. | Complete archived project folder verified against closing checklist. | Authorized Account Holder |

---

## Anti-Risk Guardrails (Non-Negotiable)
1. **No Verbal / Informal Chat Kickoffs:** WhatsApp/DM chats are discovery only; scope, fees, and timeline become binding strictly inside signed SOW/Change Request PDFs.
2. **Client-Material Delay Clause:** If client delays core copy/CSV/photos by `> 7` business days, milestone dates shift automatically day-for-day without studio penalty.
3. **Never Surrender Final Repo Before Final Clearance:** Staging preview allows thorough inspection; production DNS cutover and repository ownership transfer require cleared `100%` final payment.
