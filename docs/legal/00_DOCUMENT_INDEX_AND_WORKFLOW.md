> **DRAFT — REQUIRES QUALIFIED LEGAL REVIEW — NOT APPROVED FOR EXECUTION.**  
> Master Architecture Index for **Web by Aga — Independent Web Studio**. Clearly separates Public Website Policies, 7 Core Client Documents (plus Complex Track 08–10 for custom apps/sensitive data), and 5 Internal Operational Documents.

# 00 — WEB BY AGA STUDIO DOCUMENT ARCHITECTURE & WORKFLOW — DRAFT

---

## 1. Public Website Policies (Informational Browsing & Privacy — Bilingual)
- **Website Terms of Use:** Live at `/en/terms` & `/id/terms` (`src/data/legalDocuments.ts` + `docs/global/TERMS_OF_SERVICE_DRAFT.md`) — covers website browsing, concept demos, published IP, external links, non-binding inquiries, and points to separate Pricing & Project Process pages (`never mixes full project MSA/payment/SOW clauses into website browsing terms`).
- **Privacy Notice:** Live at `/en/privacy` & `/id/privacy` (`src/data/legalDocuments.ts` + `docs/global/PRIVACY_POLICY_DRAFT.md`) — covers actual browser-to-WhatsApp handling (`wa.me/6285169084136`), zero `/api/inquiry` database, Vercel HTTP metadata, optional GA4 (`VITE_GA_MEASUREMENT_ID` only if set), demo `/demo/custom-app` `localStorage`, client materials (`Context 2`), and end-user controller duties on client-built sites (`Context 3`).
- **All-in-One Local Generator:** `docs/legal/studio-docs-generator.html` (`EN` & `ID` A4 print generator with Web by Aga header/footer, official IDR/USD presets, and Parent/Guardian or Authorized Adult signatory block; strictly local/offline and never exposed in `dist/`).

---

## 2. Client-Facing Project Documents (`docs/legal/templates/`)

### A. 7 Core Independent Studio Documents (`EN` & `ID` — PDF + Editable `.docx`)
| # | Document Name | EN PDF & DOCX (`templates/{pdf,docx}/en/`) | ID PDF & DOCX (`templates/{pdf,docx}/id/`) |
|---|---|---|---|
| **01** | **Project Quotation & Scope of Work** *(combined for lean studio builds)* | `01_Project_Quotation_and_Scope_EN_DRAFT` (`2p`) | `01_Penawaran_dan_Ruang_Lingkup_ID_DRAFT` (`2p`) |
| **02** | **Project Service Agreement** | `02_Project_Service_Agreement_EN_DRAFT` (`2p`) | `02_Perjanjian_Layanan_Proyek_ID_DRAFT` (`2p`) |
| **03** | **Initial Payment Invoice** *(Amount Due — 50%)* | `03_Initial_Payment_Invoice_EN_DRAFT` (`1p`) | `03_Tagihan_DP_Awal_ID_DRAFT` (`1p`) |
| **04** | **Final Payment Invoice** *(Amount Due — 50%)* | `04_Final_Payment_Invoice_EN_DRAFT` (`1p`) | `04_Tagihan_Pelunasan_Akhir_ID_DRAFT` (`1p`) |
| **05** | **Payment Receipt** *(Confirms Verified Funds Received)* | `05_Payment_Receipt_EN_DRAFT` (`1p`) | `05_Kuitansi_Pembayaran_ID_DRAFT` (`1p`) |
| **06** | **Change Request Approval** | `06_Change_Request_Approval_EN_DRAFT` (`1p`) | `06_Persetujuan_Perubahan_CR_ID_DRAFT` (`1p`) |
| **07** | **Project Handover & Acceptance** *(No Plaintext Passwords)* | `07_Project_Handover_and_Acceptance_EN_DRAFT` (`2p`) | `07_Serah_Terima_dan_Penerimaan_Proyek_ID_DRAFT` (`2p`) |

### B. Complex-Project Expansion Track (`templates/{pdf,docx}/{en,id}/complex/`)
*Used strictly for custom business web applications, user accounts/logins, live calendar/DB locks, ecommerce checkouts, or regulated/sensitive live personal data (`Context 3`):*
- **08:** `08_Complex_Master_Services_Agreement_EN_DRAFT` (`3p`) / `08_MSA_Aplikasi_Kompleks_ID_DRAFT` (`2p`)
- **09:** `09_Detailed_Statement_of_Work_EN_DRAFT` (`4p`, 16 sections) / `09_SOW_Rinci_Aplikasi_Kompleks_ID_DRAFT` (`3p`)
- **10:** `10_Conditional_DPA_and_IP_Schedule_EN_DRAFT` (`2p`) / `10_DPA_dan_Jadwal_HaKI_ID_DRAFT` (`2p`)

---

## 3. Internal Operational Documents ONLY (`Never Client-Facing Marketing`)
1. `docs/legal/01_LEGAL_RISK_REGISTER.md` — Audited legal & operational risks (`RR-01`–`RR-19`)
2. `docs/legal/02_OPERATIONAL_CHECKLIST.md` — Gate 0 stop rule & 10-step freelance SOP
3. `docs/legal/03_COMPLAINT_AND_DISPUTE_PROCEDURE.md` — Cancellation/refund accounting, 14-day warranty triage & dispute log
4. `docs/legal/04_PRIVACY_INCIDENT_PROCEDURE.md` — `<2h` credential containment, UU PDP/GDPR counsel trigger & DSAR workflow
5. `docs/legal/05_JURISDICTION_REVIEW_MATRIX.md` — Domestic vs international buyer archetypes & currency/law review checklist

---

## 4. Short Client-Document Workflow (`Standard Independent Studio`)
1. **Inquiry** (`/en/inquiry`, `/id/inquiry`, WhatsApp — non-binding) ->
2. **Send `Doc 01` + `Doc 02`** (or `08/09/10` if complex) + complete licensed Client Materials ->
3. **Send `Doc 03` Initial Invoice** (`amount due only`) -> Verify funds in authorized account -> Issue **`Doc 05` Receipt** -> **Kickoff** ->
4. **Build & Staging Review** -> Use **`Doc 06` Change Request** if extra features arise ->
5. **Acceptance (`Doc 07 Part A`)** -> **Send `Doc 04` Final Invoice** -> Verify funds -> Issue final **`Doc 05` Receipt** ->
6. **Launch, Handover (`Doc 07 Part B`), Prompt Credential Revocation/Rotation & 14-Day SOW Bug Warranty**.

---

## 5. Comprehensive Document Status Tracking Matrix

> Status taxonomy: `Content revised` -> `Operational facts verified` -> `Ready for authorized adult review` -> `Approved by authorized reviewer` -> `Final / ready for use` | `Internal template only`.  
> Zero documents below are marked `Approved by authorized reviewer` or `Final / ready for use` without verified owner/guardian/counsel sign-off.

| Document / Asset | Path(s) | Intended Usage & Audience | Current Status | Remaining Required Decision / Sign-Off |
|---|---|---|---|---|
| **Website Terms of Use (`EN` & `ID`)** | `/en/terms`, `/id/terms`, `src/data/legalDocuments.ts`, `docs/global/TERMS_OF_SERVICE_DRAFT.md` | Public website browsing, demos, IP & external links (Pending Review `Draft` notice active) | **Content revised · Operational facts verified · Ready for authorized adult review** | Legal counsel review + Authorized Adult / Guardian sign-off before removing `DRAFT` label |
| **Website Privacy Notice (`EN` & `ID`)** | `/en/privacy`, `/id/privacy`, `src/data/legalDocuments.ts`, `docs/global/PRIVACY_POLICY_DRAFT.md` | Public disclosure of browser state, WhatsApp handoff, Vercel logs, optional GA4, demo `localStorage` & Context 1–3 (`Draft` disclosure active) | **Content revised · Operational facts verified · Ready for authorized adult review** | Authorized Adult / Guardian + privacy counsel review prior to removing `DRAFT` label |
| **Unified HTML Document Generator (`01`–`10`)** | `docs/legal/studio-docs-generator.html` | Private studio A4 PDF generator (`EN` & `ID`) for `01`–`07` core & `08`–`10` complex docs w/ Parent/Guardian signatory fields | **Content revised · Operational facts verified · Ready for authorized adult review** | Authorized Adult / Guardian verification of legal signatory identity & private bank/Wise details before live client issuance |
| **`01` Quotation & Scope of Work** | `docs/legal/templates/{docx,pdf}/{en,id}/01_*_DRAFT.*` | Client-facing standard freelance quote + scope cap (`send only Doc 01–07 as needed, never all 10 unsolicited`) | **Internal template only · Ready for authorized adult review** | Confirm authorized contracting party & bank payout account; regenerate static PDF/DOCX if synced with Guardian signatory |
| **`02` Project Service Agreement** | `docs/legal/templates/{docx,pdf}/{en,id}/02_*_DRAFT.*` | Standard freelance agreement for fixed-scope static websites | **Internal template only · Ready for authorized adult review** | Legal review of governing law, cancellation refund & Parent/Guardian signatory authority |
| **`03` Initial Deposit Invoice (`50%`)** | `docs/legal/templates/{docx,pdf}/{en,id}/03_*_DRAFT.*` | Amount-due invoice prior to kickoff (`50%` Year-1 total) | **Internal template only · Ready for authorized adult review** | Authorized Adult KYC & receiving bank/Wise rail confirmation |
| **`04` Final Balance Invoice (`50%`)** | `docs/legal/templates/{docx,pdf}/{en,id}/04_*_DRAFT.*` | Amount-due invoice after staging review before launch | **Internal template only · Ready for authorized adult review** | Authorized Adult confirmation of tax/currency treatment (`IDR`/`USD`) |
| **`05` Payment Receipt** | `docs/legal/templates/{docx,pdf}/{en,id}/05_*_DRAFT.*` | Confirms verified funds received (`separate from invoice`) | **Internal template only · Ready for authorized adult review** | Authorized Adult verification of cleared funds per issuance |
| **`06` Change Request Approval** | `docs/legal/templates/{docx,pdf}/{en,id}/06_*_DRAFT.*` | Mid-project scope additions outside SOW | **Internal template only · Ready for authorized adult review** | Legal & Guardian review before paid commercial execution |
| **`07` Project Handover & Acceptance** | `docs/legal/templates/{docx,pdf}/{en,id}/07_*_DRAFT.*` | Completion sign-off, asset transfer & `14`-day defect warranty trigger | **Internal template only · Ready for authorized adult review** | Note: legacy DOCX `07` (`id`) & `09` retain `7 hari`/`7d`; `10` (`en/id`) retains legacy `Lucide/MFA` strings until regenerated or issued via `studio-docs-generator.html` |
| **`08` Complex MSA (`Optional`)** | `docs/legal/templates/{docx,pdf}/{en,id}/complex/08_*` | **Complex projects only** (auth, SQL, booking locks, ecommerce, sensitive data) | **Internal template only · Ready for authorized adult review** | Legal counsel review required before any complex/custom contract execution |
| **`09` Detailed SOW (`Optional`)** | `docs/legal/templates/{docx,pdf}/{en,id}/complex/09_*` | **Complex projects only** | **Internal template only · Ready for authorized adult review** | Scope & milestone counsel verification per project |
| **`10` Conditional DPA & IP Schedule** | `docs/legal/templates/{docx,pdf}/{en,id}/complex/10_*` | **Complex Context 3 projects only** (`legacy DOCX contains Lucide/MFA ref; use generator/revise before send`) | **Content revised in generator / Legacy DOCX needs regen · Internal template only** | Legal counsel privacy/DPA sign-off before processing live client end-user data |
| **Internal SOPs (`00`–`05` + Global Briefs)** | `docs/legal/00..05*.md`, `docs/global/PROJECT_AGREEMENT_DRAFT.md` | Internal developer risk register, workflow checklist, dispute/breach/jurisdiction SOPs | **Internal template only · Operational facts verified** | Authorized Adult & Legal Counsel review below |

---

## 6. Pending Authorized Adult & Professional Decisions Checklist
1. Confirm **Contracting Party Identity, Parent/Guardian Authority & Adult Signatory** (`never claim Muhammad Aga Putra holds solo contractual/payout capacity until legally confirmed; never invent PT/CV/NIB/NPWP/office address`).
2. Confirm **Authorized Bank / Wise Payout Account** (`adult/guardian KYC complete; inserted privately on issue only, never stored in git`).
3. Obtain **Qualified Legal & Tax Review** on cross-border `USD` display/invoicing (`BI PBI 17/3/PBI/2015`), consumer refund exceptions, `UU PDP`/`GDPR` triggers (`Context 3` DPA), e-signature formalities, and choice of law.
4. Confirm **Operational Retention & Incident Ownership** (manual WhatsApp inquiry cleanup, staging access revocation, and archived written portfolio display permissions for client projects) prior to removing public `DRAFT` notices.
