# DATA INVENTORY & INTERNATIONAL PRIVACY REVIEW — WEB BY AGA

**Status:** `INTERNAL COMPLIANCE REVIEW — NOT A LEGAL CERTIFICATION`  
**Audit Basis:** Verified against actual production codebase on `main` (`src/pages/en/EnInquiryPage.tsx`, `src/lib/analytics.ts`, `src/config/site.ts`, `vercel.json`, `index.html`).  
**Effective Indonesian Law Reference:** Law No. 27 of 2022 on Personal Data Protection (**UU PDP**, fully effective **October 17, 2024**).

---

## 1. Exact Code-Verified Personal Data Inventory

No external CRM database, user login table, or server-side form API currently stores visitor submissions in `web-by-aga`.

| Flow / Surface | Data Collected | Storage Location (Current) | External Services Receiving Data | Who Can Access | Purpose & Legal Basis | Retention & Deletion Rule |
|---|---|---|---|---|---|---|
| **1. English Inquiry Brief Builder (`/en/inquiry`)** | Name, Business Name, Email Address, Country, Service Track, Project Description, Optional Budget Note, Optional Timeline, hidden anti-bot `honeypot` field | **Local browser React state only** (`EnInquiryPage.tsx`). No database write, no server `POST`, no `localStorage` persistence. | **None automatically.** User manually clicks `Copy Brief` or optionally opens WhatsApp (`wa.me`) or Instagram (`instagram.com`) externally. | Only the visitor's own browser until visitor voluntarily sends the brief to Web by Aga via WhatsApp/email/DM. | Pre-contractual inquiry preparation at visitor's explicit request. | Cleared from browser memory on tab close/refresh. Once voluntarily sent by client to Web by Aga, kept in studio project folder up to `12 months` (non-converted leads) or contractual/tax retention (`5–10 years` for active contracts). |
| **2. Optional Analytics (`src/lib/analytics.ts`)** | Aggregate page path & `whatsapp_click` custom event (`cta_label`, `cta_location`) | Disabled unless `VITE_GA_MEASUREMENT_ID` is explicitly set at build time. Currently `GA4` is configured with `anonymize_ip: true` when enabled; Vercel Web Analytics / CSP (`va.vercel-scripts.com`, `vitals.vercel-insights.com`) | Google Analytics 4 (only if env ID is set) & Vercel Insights / static edge logs (`vercel.com` HTTP access logs) | Studio owner (`Web by Aga`) inside Vercel / GA4 dashboards. | Measuring aggregate page availability, core web vitals, and button conversion events. | Vercel standard edge log retention; GA4 retention configured to minimum `2–14 months` upon activation. |
| **3. Direct Client Email / WhatsApp Onboarding (Phase 3 Active Projects)** | Authorized representative name, company name, legal address, tax ID (e.g. VAT/ABN/EIN), staging/domain/DNS credentials, project source files | Studio local encrypted workspace + provider inbox (upon Phase 3 email activation) + Git repository / client cloud accounts | Selected email provider (when connected in Phase 3), Git host (`GitHub`), hosting (`Vercel` / `Cloudflare`), payment processor (`Bank` / `Payoneer`) | Studio founder (`Muhammad Aga Putra`) & authorized adult contracting signatory only. | Performing written SOW, milestone invoicing, tax compliance, and deployment. | Credentials rotated/removed within `7 days` after final handover; contract & invoice records retained per Indonesian tax limitation (`up to 10 years`). |
| **4. Future Phase 3 Automated Inquiry Delivery (Planned Only)** | Same `/en/inquiry` form fields + server timestamp / anti-spam token | Server email relay / mailbox (e.g., Resend / Formspree / Vercel Function) **when enabled post-review** | Transactional email API / form processor (to be explicitly listed in live Privacy Policy before launch) | Studio owner mailbox only. | Receiving & responding to B2B project inquiries. | Non-converted inquiry emails purged after `12 months`; immediate deletion upon valid Data Subject request. |

---

## 2. Cookie & Tracking Audit (Actual Codebase)

- **Strictly Necessary Storage:** None currently required by Web by Aga application code for public visitors (no authentication cookies, no shopping-cart cookies).
- **Analytics / Consent Requirement:** If `VITE_GA_MEASUREMENT_ID` or marketing cookies are activated in the EU/UK/EEA or jurisdictions requiring prior opt-in consent, GA4 **must not fire prior to explicit visitor cookie consent** (to be wired before enabling GA4 on public EU/UK traffic alongside `09_COOKIE_POLICY_DRAFT.md`).

---

## 3. Indonesian Personal Data Protection Law (UU No. 27 Tahun 2022) Review

Fully effective since **October 17, 2024**, UU PDP applies to individuals and businesses in Indonesia processing personal data:
1. **Role Classification:**
   - For website visitor inquiries & client onboarding records, Web by Aga acts as **Personal Data Controller (*Pengendali Data Pribadi*)**.
   - If building a Custom Web Application hosting third-party end-user data on behalf of a client while retaining temporary staging/admin access, Web by Aga acts as **Personal Data Processor (*Pemroses Data Pribadi*)** during build/support — requiring a signed **Data Processing Agreement (`10_DATA_PROCESSING_AGREEMENT_DRAFT.md`)**.
2. **Core Statutory Obligations Requiring Compliance Procedures:**
   - **Lawful Basis (Art. 20):** Explicit consent (inquiries/cookies) or contractual necessity (SOW performance).
   - **Transparency (Art. 21):** Accurate Privacy Policy naming exact purposes, recipients, retention, and contact channel before collecting data.
   - **72-Hour Breach Notification (Art. 46):** Mandatory written notification within **3 x 24 hours** to affected Data Subjects and the supervisory authority if a personal data breach occurs.
   - **Cross-Border Data Transfers (Art. 56):** Sending client personal data to non-Indonesian cloud/email providers (e.g. Vercel, GitHub, Resend) requires equivalent-protection verification, binding contractual safeguards (e.g., vendor DPAs/SCCs), or explicit informed client consent.

---

## 4. EU / UK GDPR Applicability & Honest Non-Claim Rule

### When GDPR Applies to an Indonesian Studio
Under **GDPR Art. 3(2)**, processing personal data of individuals located in the EEA/UK can fall under GDPR even if Web by Aga operates from Indonesia **if** Web by Aga intentionally offers website development services or monitors behavior (e.g. analytics) of individuals in the EU/UK:
- **B2B Corporate Contacts vs. Natural Persons:** Even in B2B deals, an EU employee's named email (`john.doe@company.de`), phone number, and IP address count as **Personal Data** under GDPR.
- **When a DPA Is Required (`docs/legal/10_DATA_PROCESSING_AGREEMENT_DRAFT.md`):**
  - **NOT required** for standard static websites (`Launch`, `Growth`, `Catalog`, `Rental`) where Web by Aga only builds static frontend code on staging using public/sample data and hands the files to the Client without processing end-user personal data.
  - **REQUIRED** when Web by Aga builds, migrates, debugs, or maintains a **Custom Web Application** or database where Web by Aga has access to real personal data of the Client's customers or staff.

### Explicit Non-Compliance Warning
- **DO NOT claim "GDPR Certified", "GDPR Compliant", or "ISO 27001 Compliant"** on the public website. No independent third-party audit, EU Art. 27 Representative appointment, or external legal certification has been completed.
- Public privacy notices must honestly state what happens technically (`anonymize_ip`, no automated email currently active, consent gating before GA4 once enabled) and provide a real working privacy contact channel once configured in Step 8.
