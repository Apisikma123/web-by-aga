> **DRAFT — REQUIRES QUALIFIED LEGAL REVIEW — NOT APPROVED FOR EXECUTION.**  
> Three-context Privacy & Data Protection Reference aligned to verified `https://web-by-aga.vercel.app` architecture. Covers: (1) Web by Aga inquiry/client data, (2) client-supplied project materials, and (3) end-user data on client-built websites. Publishing a Privacy Policy alone does not establish legal compliance.

# 06 — PRIVACY & DATA PROTECTION DOCUMENTATION (EN & ID) — DRAFT

**Last Technical Audit Date:** `2026-12-23` (`Commit baseline: b5a2f73`)  
**Website Covered:** `https://web-by-aga.vercel.app` (`/` English homepage, `/en/*`, `/id`, `/id/inquiry`, `/harga-pembuatan-website`, `/jasa-*`, `/tentang`, `/panduan/*`, `/demo/*`, `/en/demos/*`)

---

## 1. Audited Data Collection Inventory (Actual Implementation)

| Touchpoint / Route | Fields / Data Collected | Required vs Optional | Purpose | Movement & Storage Behavior (`Verified Code Audit`) |
|---|---|---|---|---|
| **English & Indonesian Inquiry Brief Builders (`/en/inquiry`, `/id/inquiry`)** | **EN:** Name, Country, Service Track, Project Description, optional Business Name, Email, Budget, Timeline. **ID:** Nama, Kota/Wilayah, Paket/Kebutuhan, Cerita Usaha, optional Nama Usaha, Email, Anggaran, Target Waktu. | **Required:** Name/Nama, Country/Kota, Service/Paket, Description. **Optional:** Business Name, Email, Budget, Timeline. | Format a structured project scope summary so Web by Aga can evaluate project fit and reply with a quotation. | Stored **only** in ephemeral React component state (`useState`) inside visitor's browser memory. Zero cookies, zero `localStorage`, zero backend `/api/inquiry` POST. When visitor clicks **`Continue to WhatsApp`** / **`Lanjutkan ke WhatsApp`**, data is URL-encoded into `https://wa.me/6285169084136?text=...` (max `1950` chars) and opened in WhatsApp (`Meta`) for manual user review and manual pressing of Send. `Copy Project Brief` / `Salin Ringkasan` writes plain text to OS clipboard locally. |
| **English Interactive Concept Demos (`/en/demos/*`)** | Sample Buyer/Company/Contact name, site location, selected sample SKUs/units, optional notes | Illustrative brief builder inputs (`Name`, `Location` / `Scope` when submitting sample WhatsApp brief) | Demonstrate how interactive RFQ, availability, and site-survey briefs work cleanly with WhatsApp. | Local React state only; never posted to any database. Opening WhatsApp handoff formats a sample inquiry URL (`wa.me/6285169084136`) requiring manual Send click. |
| **Indonesian Package Calculator & WhatsApp CTAs (`/id`, `/harga-pembuatan-website`, `/jasa-*`)** | Package selection, domain/hosting option, add-on checkboxes (no personal PII inputs on calculator itself) | Optional interactive selection | Calculate Year-1 estimate and prefill Indonesian consultation message to WhatsApp. | Calculated locally in React state (`calculator.ts`). Clicking WhatsApp CTA opens `wa.me/6285169084136` over HTTPS for user-initiated chat. |
| **Indonesian Demo Custom App (`/demo/custom-app`)** | Interactive sample tasks/records inside demo | Sample placeholder rows only | Demonstrate CRUD/persistence UX in browser. | Saves sample placeholder data strictly inside visitor's local browser `localStorage` (`can be cleared anytime via Reset button`). |
| **Web Hosting (`Vercel`) & Optional GA4 (`analytics.ts`)** | Standard HTTP request headers (IP address, user-agent, URL, timestamp) + non-PII navigation/CTA click events if GA4 env var is configured | Automatic infrastructure metadata | Serve static assets, enforce HTTPS/security headers, and prevent abuse. GA4 (`VITE_GA_MEASUREMENT_ID`) is **OFF by default** unless set at deploy time (`anonymize_ip: true`, non-PII events only). | Logged by Vercel edge infrastructure per Vercel privacy/log retention policies. Zero ad-tech retargeting pixels run on the site. |

---

## 2. How Data Moves (`Browser -> WhatsApp` Truthfulness Statement)
1. **No Server-Side Inquiry Database:** There is no active `/api/inquiry` backend endpoint, no Resend email integration, and no studio database storing inquiry submissions from the website.
2. **Manual User Action Only:** Clicking **`Continue to WhatsApp`** / **`Konsultasi via WhatsApp`** passes the formatted text in a standard HTTPS URL parameter (`?text=...`) to `wa.me/6285169084136`. **We do NOT claim that WhatsApp chat transcripts are automatically deleted or stored solely on Web by Aga servers**; once you press Send inside WhatsApp, your message is processed under **WhatsApp / Meta Platforms' Terms and Privacy Policy** and received on the operator's WhatsApp business communication device.
3. **Zero Fictitious Checkboxes:** No deceptive consent checkboxes or fake unsubscribe buttons exist where no email marketing database exists.

---

## 3. Infrastructure, Subprocessors & Cross-Border Handling
- **Vercel Inc. (`Hosting / CDN / SSL`):** Hosts static prerendered HTML/assets globally (`vercel.json` enforces HTTPS, `X-Content-Type-Options: nosniff`, `SAMEORIGIN`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`, CSP).
- **Cloudflare (`DNS / Static Edge where used for client projects`):** Used for static domain/DNS management where applicable.
- **WhatsApp (`Meta Platforms`):** Primary voluntary inquiry handoff channel chosen by visitor (`wa.me/6285169084136`).
- **Google Analytics 4 (`Disabled by Default`):** Activated solely if `VITE_GA_MEASUREMENT_ID` is explicitly populated in build env, with `anonymize_ip: true` and zero form PII in custom events.
- **Cross-Border Transfer Note:** Because Vercel edge nodes and Meta/WhatsApp servers operate internationally while Web by Aga operates from Indonesia, voluntary WhatsApp inquiries or hosting HTTP requests may traverse international servers subject to those providers' infrastructure safeguards and applicable laws (`e.g., Indonesian Law No. 27/2022 on Personal Data Protection / UU PDP principles, and GDPR applicability assessment where targeting EU/EEA individuals`).

---

## 4. Retention, Security Controls, DSAR & Incident Escalation
- **Retention & Deletion:**
  - Website inquiry form memory clears automatically when the browser tab refreshes or closes.
  - Voluntary WhatsApp inquiry correspondence is retained only as long as reasonably needed to evaluate quotations or maintain agreed business records (`target manual review/cleanup at 12 months for unconverted chats`), or deleted earlier upon verified written request unless retention is legally required (`e.g., active SOW/invoice accounting`).
  - Temporary staging/server access tokens created during client builds are rotated or deleted within **`7` calendar days** after Final Handover.
- **Security Controls (`Actual`):** Static build architecture (minimal attack surface, zero public database credentials or `.env` secrets in git, zero `dangerouslySetInnerHTML`), strict security HTTP headers in `vercel.json`, and device/account MFA on GitHub/Vercel/WhatsApp operator accounts. We do **not** claim end-to-end backend encryption for plain URL query parameters prior to WhatsApp launch.
- **Data Subject Requests (`DSAR`) & Privacy Contact Channel:** Visitors may request access, correction, or deletion of past inquiry/project contact records by contacting the studio via **WhatsApp (`https://wa.me/6285169084136`)** or official Instagram (`@website_by_aga`) — `[replace with verified business email once dedicated custom email is provisioned and approved]`.
## 5. Three-Context Separation & Client-Built Website Responsibilities
1. **Context 1 — Web by Aga Website & Inquiries:** Governed directly by Sections 1–4 above (`local browser state -> voluntary WhatsApp handoff -> Vercel connection logs -> disabled-by-default GA4`).
2. **Context 2 — Client-Supplied Project Materials & Credentials:** Spreadsheets, brand assets, business records, and temporary staging/domain/cPanel logins supplied during development are restricted solely to SOW execution and rotated/removed within `7` calendar days post-handover.
3. **Context 3 — End-User Personal Data on Client-Built Websites:** For websites, booking flows, ecommerce stores, healthcare/wellness portals, financial apps, or user-account systems built for clients, the **Client** operates as the primary party responsible for personal data collected from its visitors/customers, including:
   - Accurate privacy notices & cookie disclosures tailored to Client's actual stack;
   - Lawful consent collection where required by applicable jurisdiction;
   - Form field minimization, retention/deletion schedules, and DSAR response handling;
   - Ongoing security controls, third-party SaaS/analytics/payment processor verification, and breach/incident reporting;
   - Executing a written **Data Processing Agreement (`DPA`)** and dedicated privacy assessment **before** Web by Aga touches live end-user personal data.
4. **Non-Overclaim Rule:** Having a Privacy Policy page alone never makes a website automatically compliant with UU PDP, GDPR, CCPA, or sector-specific health/finance regulations.
