> **DRAFT — REQUIRES QUALIFIED LEGAL REVIEW — NOT APPROVED FOR EXECUTION.**  
> **USE ONLY WHERE APPLICABLE (`CONTEXT 3`).** Execute this Data Processing Agreement (`"DPA"`) strictly for engagements where Provider (`Web by Aga`) actively stores, migrates, accesses, or processes live end-user personal data on behalf of Client (`e.g., custom database apps, live member/patient/order CSV imports, or managed staging/server access`). Do **not** attach to pure static showcase websites where Provider never touches end-user personal data.

# 19 — DATA PROCESSING AGREEMENT (DPA) TEMPLATE — DRAFT

- **Document Title:** Data Processing Agreement (`Schedule C to MSA`)
- **Unique Reference No.:** `[DPA-YYYY-XXX]` | **Project Reference:** `[PRJ-YYYY-XXX]`
- **Parent MSA / SOW:** `[MSA-YYYY-XXX]` / `[SOW-YYYY-XXX]`
- **Document Version:** `Draft v1.2` | **Effective Date:** `[YYYY-MM-DD]`
- **Controller ("Client"):** `[Client Full Legal Name / Registered Entity]`, `[Country & Address]`, represented by `[Authorized Adult Signatory Name]`
- **Processor ("Provider"):** `[Authorized Adult Full Legal Name / Registered Entity]`, operating **Web by Aga**, Indonesia
- **Attached Schedules:** `[Annex 1: Processing Details | Annex 2: Technical & Organizational Security Measures | Annex 3: Approved Infrastructure Providers]`

---

## 1. Roles, Applicability & Precedence
1.1 Client acts as **Data Controller** (`Pengendali Data Pribadi` under Indonesian Law No. 27/2022 `UU PDP` and/or Controller under `GDPR / UK GDPR / applicable privacy laws`) and retains sole authority to determine the lawful basis, purpose, notices, consents, and retention periods for End-User Personal Data collected via Client's website or web application.  
1.2 Provider acts strictly as **Data Processor** (`Prosesor Data Pribadi`) solely to the extent Provider accesses or processes live End-User Personal Data under `[SOW-YYYY-XXX]` upon Client's documented written instructions (`including initial database migration, staging debugging with Client authorization, or documented maintenance`).  
1.3 Parties shall use synthetic/anonymized test data inside development and staging previews whenever technically feasible and avoid loading regulated health, financial, or minor data onto staging unless expressly authorized with heightened safeguards.

## 2. Processor Obligations
Provider shall:  
(a) process End-User Personal Data solely in accordance with Client's documented written instructions in the SOW/DPA (`unless required by mandatory law, with advance notice where legally permitted`);  
(b) ensure any personnel or authorized contractors handling such data are bound by written confidentiality obligations;  
(c) implement appropriate technical and organizational security measures (`Annex 2`) proportional to the nature of processing;  
(d) never sell, repurpose, or train public models on Client End-User Personal Data;  
(e) promptly notify Client if, in Provider's reasonable judgment, a Client instruction appears to infringe applicable data-protection law (`without assuming the role of Client's legal counsel`).

## 3. Subprocessors & Infrastructure Dependencies
3.1 Client provides general written authorization solely for the project-specific infrastructure subprocessors explicitly disclosed in **Annex 3** (`e.g., Vercel, Cloudflare, Client-approved cPanel/VPS host`), and Provider notifies Client prior to adding or replacing any subprocessor handling live personal data so Client may reasonably object (`14` days window, triggering SOW alternative review if unresolved).  
3.2 Client acknowledges that Client-controlled third-party services (`WhatsApp/Meta integrations configured on Client's site, payment gateways, analytics scripts installed for Client`) operate under separate terms between Client and those vendors.

## 4. Data Subject Rights (`DSAR`) & Incident Notification
4.1 Taking into account the nature of processing, Provider will reasonably assist Client (`within SOW scope or mutually agreed time-and-materials support`) to fulfill verifiable data-subject requests (`access, correction, deletion, restriction`) that Client cannot execute directly via admin tools.  
4.2 Provider will notify Client **without undue delay** (and targeting within **`[24–48]` hours** of confirmation) after becoming aware of a verified Personal Data Breach affecting live End-User Personal Data processed by Provider (`logging details per 18_PRIVACY_INCIDENT_RECORD_TEMPLATE_DRAFT.md`), providing known factual information so Client can meet statutory notification duties (`e.g., UU PDP Art. 46 / GDPR Art. 33`).

## 5. Cross-Border Data Transfers *(Pending Counsel Confirmation)*
Where Client is located outside Indonesia or serves EU/UK/foreign individuals and transfers Personal Data to Indonesia or international cloud infrastructure, Client and Provider (`with qualified legal counsel`) shall attach any legally required cross-border transfer mechanism (`such as EU Standard Contractual Clauses, UK Addendum, or UU PDP Art. 56 adequacy/safeguard determination`) prior to live processing.

## 6. Return, Deletion & Verification on Termination
Upon Final Handover (`HND-YYYY-XXX`) or SOW termination, Provider rotates/revokes all temporary administrative credentials within **`7` calendar days** and permanently deletes or returns all copies of live End-User Personal Data held on studio devices/staging environments within `[14–30]` calendar days (`except copies required to be retained by mandatory law`), confirming deletion in writing upon request.

---

## ANNEX 1 — PROCESSING DETAILS
- **Subject Matter & Duration:** `[e.g., Custom App UAT Migration & Delivery under SOW-YYYY-XXX — Duration: Kickoff through Handover + 7-day cleanup]`
- **Nature & Purpose:** `[Database schema setup, CSV migration verification, bug troubleshooting]`
- **Categories of Data Subjects:** `[e.g., Client customers / portal staff / inquiry submitters]`
- **Categories of Personal Data:** `[e.g., Names, business emails, phone numbers, order/request references — SPECIFY EXPLICITLY IF SENSITIVE/HEALTH/FINANCIAL DATA EXISTS]`

## ANNEX 2 — TECHNICAL & ORGANIZATIONAL MEASURES (`ACTUAL BASELINE`)
- HTTPS/TLS transport encryption across staging and live hosts; strict browser security headers (`CSP`, `nosniff`, `SAMEORIGIN`).
- Least-privilege credentials shared outside public code repositories (`zero plaintext secrets in git`); mandatory credential rotation/revocation within `7` days post-handover.
- MFA enabled on Provider source-control and cloud deployment accounts; preference for synthetic sample data over live customer dumps during build.

## ANNEX 3 — AUTHORIZED SUBPROCESSORS FOR THIS PROJECT
- `[List exact host / cloud DB / CDN vendor used for this SOW — e.g., Client-owned VPS at Provider X / Vercel Inc. / Cloudflare]`

---
**Execution (`DO NOT EXECUTE WITHOUT QUALIFIED LEGAL COUNSEL REVIEW`):**
- **Client (Controller) Authorized Signatory:** `_____________________` Name/Title: `_______________` Date: `__________`
- **Provider (Processor) Authorized Signatory:** `___________________` Name/Title: `_______________` Date: `__________`
