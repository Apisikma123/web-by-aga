> **DRAFT — REQUIRES QUALIFIED LEGAL REVIEW — NOT APPROVED FOR EXECUTION.**  
> Bilingual-ready Client Acceptance (`PART I`) and Final Handover (`PART II`) records aligned strictly to `02_MSA` Clauses 12–15 & 19–21 and `03_SOW`. Can be executed together at project close or sequentially (Client Acceptance prior to Final Balance settlement, followed by Final Handover after cleared payment).

# 10 — CLIENT ACCEPTANCE & FINAL HANDOVER TEMPLATES — DRAFT

---

## PART I — FORMAL CLIENT ACCEPTANCE CERTIFICATE (`[ACC-YYYY-XXX]`)

- **Document Title:** Client Staging Acceptance Certificate (`Pre-Launch Sign-Off`)
- **Unique Reference No.:** `[ACC-YYYY-XXX]` | **Project Reference:** `[PRJ-YYYY-XXX]`
- **Parent MSA / SOW:** `[MSA-YYYY-XXX]` / `[SOW-YYYY-XXX]`
- **Document Version:** `Draft v1.2` | **Acceptance Date:** `[YYYY-MM-DD]`
- **Provider:** `[Authorized Adult Legal Name / Entity]`, operating **Web by Aga**
- **Client:** `[Client Full Legal Name / Business Entity]`, `[Country]`, `[Authorized Signatory Name & Title]`
- **Staging Preview URL (`noindex`):** `[https://staging-url.example]`

### 1. SOW Verification Summary
| Verification Item | Acceptance Criterion | Date Checked | Result |
|---|---|---|---|
| **Routes & Structure** | All SOW routes, pages, and sections built (`[Count]`) | `[YYYY-MM-DD]` | `[PASS / HOLD]` |
| **Quantitative Caps & Content** | Supplied Client Materials (`[SKUs / units / projects]`) accurately loaded | `[YYYY-MM-DD]` | `[PASS / HOLD]` |
| **Responsive & Accessibility** | Zero horizontal overflow (`360px–1920px`), keyboard/label checks, `0` console errors | `[YYYY-MM-DD]` | `[PASS / HOLD]` |
| **Revisions & Open CRs** | Included minor rounds (`[1..X]`) & approved Change Requests (`[CR-XXX or None]`) complete | `[YYYY-MM-DD]` | `[PASS / HOLD]` |

### 2. Formal Client Acceptance Declaration
By signing or confirming in writing through the authorized SOW channel, Client confirms that the staging deliverables conform materially to `[SOW-YYYY-XXX]` (subject only to any minor non-blocking items logged in Section 3 below) and authorizes issuance of Final Balance Invoice (`[INV-FIN-YYYY-XXX]`) prior to production launch and source transfer.

### 3. Minor Non-Blocking Items Agreed for Post-Acceptance Follow-Up *(If Any)*
`[List any minor items mutually agreed for resolution before launch or within 14-day warranty, or state "None".]`

- **Client Authorized Approver:** `___________________________` Name/Title: `________________` Date: `__________`
- **Approval Channel (`if written WhatsApp/Email`):** `[Channel, Handle/Email, UTC/WIB Timestamp]`

---

## PART II — FINAL HANDOVER & CREDENTIALS TRANSFER CERTIFICATE (`[HND-YYYY-XXX]`)

- **Document Title:** Final Project Handover & Credentials Transfer Record
- **Unique Reference No.:** `[HND-YYYY-XXX]` | **Project Reference:** `[PRJ-YYYY-XXX]`
- **Linked Acceptance / Final Receipt:** `[ACC-YYYY-XXX]` / `[RCT-YYYY-XXX]`
- **Document Version:** `Draft v1.2` | **Handover Date:** `[YYYY-MM-DD]`
- **Production Live URL:** `[https://client-domain.example]`
- **14-Day SOW Bug-Fix Warranty Period:** `[Handover Date]` through `[Handover + 14 calendar days]`
- **Attached Schedules:** `[IP & Third-Party Asset Schedule IPS-YYYY-XXX | README Runbook | Final Payment Receipt RCT-YYYY-XXX]`

### 1. Financial Clearance & IP Transfer Confirmation
- **Final Balance Cleared (`100%` Settled):** Receipt Ref `[RCT-YYYY-XXX]`, Amount `[Currency & Amount]`, Cleared `[YYYY-MM-DD]`.
- **IP Effect:** Upon cleared final payment above, custom project Deliverables authored specifically under `[SOW-YYYY-XXX]` assign to Client per MSA Clause 14 (`Web by Aga Background IP remains licensed non-exclusively inside Deliverables; open-source & commercial third-party software remain governed by Schedule IPS-YYYY-XXX`).

### 2. Domain, Hosting & Repository Transfer Verification
- [ ] **Domain Ownership:** Domain (`[domain.example]`) verified active under Client's own registrar account (`Year-2+ renewal deadline: YYYY-MM-DD`).
- [ ] **Production DNS & SSL:** Live HTTPS confirmed active on `[Cloudflare Pages / Vercel / Client cPanel / Client VPS]`.
- [ ] **Source Repository / Build Archive:** Delivered at `[GitHub Private Transfer URL or Offline Archive Filename + SHA-256 Checksum]` on `[YYYY-MM-DD]`.
- [ ] **Hosting Mode Confirmed:** `[Static edge hosting (excludes cPanel mailboxes) OR cPanel/VPS access delivered to Client]`.
- [ ] **Credentials Rotation (`Security Gate <= 7 Days`):** All temporary staging passwords, deploy tokens, SSH keys, and developer admin logins rotated or revoked cleanly on `[YYYY-MM-DD]`.

### 3. Warranty Boundary & Handover Sign-Off
- Covered for `14` calendar days (`ending [YYYY-MM-DD]`): reproducible functional or layout defects deviating from `[SOW-YYYY-XXX]`.
- Excluded: new features, post-launch text/image changes, Client/third-party code modifications, or external registrar/Cloudflare/Vercel/API/WhatsApp outages. Ongoing maintenance is not included unless separately contracted.
- **Delivered By (Provider / Lead Engineer):** `_____________________` Name: `______________` Date: `__________`
- **Confirmed Received By (Client Authorized Rep):** `________________` Name: `______________` Date: `__________`
