> **INTERNAL DRAFT — NOT LEGALLY REVIEWED**  
> Data Processing Agreement (`DPA`) draft prepared strictly for **Client (Controller) -> Web by Aga (Processor)** engagements (typically **Custom Business Web Applications** or staging database maintenance involving real end-user personal data).  
> **Applicability Rule:** Do NOT attach this DPA to pure static marketing builds (`Business Launch`, `Growth`, `Static Catalog`, `Static Rental`) where Web by Aga builds solely using public/sample business copy and never accesses or processes Client end-user personal data.

# DATA PROCESSING AGREEMENT (DPA) — INTERNAL DRAFT

- **DPA Reference:** `[DPA-YYYY-XXX]` (Attaches to `MSA [MSA-YYYY-XXX]` & `SOW [SOW-YYYY-XXX]`)
- **Controller (Client):** `[Client Legal Entity Name]`, `[Jurisdiction / Country]`
- **Processor (Provider):** `[Authorized Adult Legal Name / Entity]`, trading as **Web by Aga**, Indonesia.

---

## 1. Purpose & Applicability Trigger
This DPA applies **solely** to the extent Provider accesses, hosts temporarily in staging, migrates, tests, or debugs **Personal Data** on behalf of Client while performing an executed SOW (such as a Custom Business Web Application database containing customer, tenant, employee, or inquiry records).

## 2. Processing Details (Annex I)
- **Subject Matter & Duration:** Engineering, staging QA, deployment, and bounded 14-day bug support under `[SOW-YYYY-XXX]` (terminates upon completion + deletion under Section 7).
- **Nature & Purpose:** Database schema setup, API integration, UAT bug diagnosis, and secure production migration solely per Client's written documented instructions.
- **Categories of Data Subjects:** `[e.g., Client customers, rental applicants, staff administrators]`.
- **Types of Personal Data:** `[e.g., Names, business emails, phone numbers, inquiry/booking logs — EXCLUDE payment card PANs, biometric, health, or government ID numbers unless explicitly scoped & approved]`.

## 3. Processor Obligations
Provider agrees to:
1. Process Personal Data **solely on Client's written documented instructions** (unless mandated by applicable law, with prior notice to Client where lawful).
2. Ensure only authorized personnel (`Founder / Authorized Signatory`) under binding written confidentiality access Client staging/admin environments.
3. Never sell, aggregate for unrelated AI training, or reuse Client Personal Data for third parties.
4. Provide reasonable technical assistance to Client in responding to Data Subject access/deletion requests during the active SOW period (`excessive post-handover requests quoted separately`).

## 4. Technical & Organizational Security Safeguards
- HTTPS/TLS in transit; encrypted storage/vaults for temporary project secrets; MFA/2FA enforced on GitHub, Vercel, Cloudflare, and database dashboards; zero credentials committed to Git source history; prompt rotation/revocation of developer credentials within `7` calendar days of handover.
- Client must supply **anonymized/synthetic seed data** for staging environments wherever real production PII is unnecessary for testing.

## 5. Subprocessors & Cross-Border Transfers
Client grants general written authorization for essential infrastructure subprocessors strictly required by the SOW:
- `[List exact SOW stack, e.g., GitHub Inc., Cloudflare Inc., Vercel Inc., Client-selected Cloud/DB Host, Resend/Transactional Mailer]`.  
Provider notifies Client `[14]` days prior to adding/replacing any subprocessor handling Personal Data. Where transfers cross borders from EEA/UK or Indonesia (`UU No. 27 Tahun 2022 Art. 56`), Parties verify appropriate legal transfer mechanisms (`vendor SCCs / binding safeguards / informed instructions`) with legal counsel prior to transmitting live PII.

## 6. Personal Data Breach Notification
Upon confirming an actual unauthorized access or security breach affecting Client Personal Data under Provider's control, Provider notifies Client in writing **without undue delay and no later than `[24–48]` hours** with known scope, affected records, and containment actions, supporting Client's statutory deadlines (including `72-hour` notices under GDPR Art. 33 / Indonesian UU PDP Art. 46).

## 7. Return & Deletion Upon Handover / Termination
Within `[7]` calendar days after Final Handover (`06_PROJECT_ACCEPTANCE_HANDOVER_DRAFT`) or termination of the SOW, Provider permanently deletes any temporary staging PII dumps or backups stored on developer devices and revokes temporary admin tokens, unless Client explicitly executes `13_SUPPORT_MAINTENANCE_SLA` requiring continued controlled access or mandatory Indonesian law requires record retention.

---

**Agreed *(Only Execute When SOW Involves Personal Data Processing & Following Legal Review)*:**
- **Controller (Client):** `___________________________` Date: `___________`
- **Processor (Web by Aga):** `_______________________` Date: `___________`
