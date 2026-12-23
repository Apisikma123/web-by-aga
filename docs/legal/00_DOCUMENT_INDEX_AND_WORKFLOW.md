> **DRAFT — REQUIRES QUALIFIED LEGAL REVIEW — NOT APPROVED FOR EXECUTION.**  
> Master Architecture Index for **Web by Aga — Independent Web Studio**. Clearly separates Public Website Policies, 7 Core Client Documents (plus Complex Track 08–10 for custom apps/sensitive data), and 5 Internal Operational Documents.

# 00 — WEB BY AGA STUDIO DOCUMENT ARCHITECTURE & WORKFLOW — DRAFT

---

## 1. Public Website Policies (Informational Browsing & Privacy — Bilingual)
- **Website Terms of Use:** Live at `/en/terms` & `/id/terms` (`src/data/legalDocuments.ts` + `docs/global/TERMS_OF_SERVICE_DRAFT.md`) — covers website browsing, concept demos, published IP, external links, non-binding inquiries, and points to separate Pricing & Project Process pages (`never mixes full project MSA/payment/SOW clauses into website browsing terms`).
- **Privacy Notice:** Live at `/en/privacy` & `/id/privacy` (`src/data/legalDocuments.ts` + `docs/global/PRIVACY_POLICY_DRAFT.md`) — covers actual browser-to-WhatsApp handling (`wa.me/6285169084136`), zero `/api/inquiry` database, Vercel logs, disabled-by-default GA4, client materials (`Context 2`), and end-user controller duties on client-built sites (`Context 3`).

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
6. **Launch, Handover (`Doc 07 Part B`), Credential Rotation (`<=7d`) & 14-Day SOW Bug Warranty**.

---

## 5. Final Review Checklist for Authorized Adult & Qualified Legal Counsel
1. Confirm **Contracting Party Identity, Legal Capacity & Authorized Adult Signatory** (`who holds contracts & payout accounts — never fabricate entity/reg/address/tax ID`).
2. Approve **Currency, Invoicing & Tax Compliance** (`PBI 17/3/PBI/2015` public USD display & export-service rules, invoice numbering, withholding/VAT obligations).
3. Approve **Cancellation & Proportionate Refund Terms** (`14`-business-day unearned excess refund vs mandatory consumer law across buyer countries).
4. Set **Governing Law, Dispute Venue & E-Signature Method** (`UU ITE / UETA / eIDAS` & international enforcement vs cost of dispute).
5. Confirm **Privacy Controller/Processor Roles & Complex-Project Triggers** (`Context 3 DPA`, `WhatsApp/Meta`, `Vercel`, and EU/UK/foreign applicability).
6. Archive **Written Client Portfolio Display Consents** (`Fastclean`, `Pratama Tehnik`, `PT. Waja Mulia Indah`, `Wilmar Buku`) and remove `DRAFT` banners **only** after formal counsel & adult sign-off.
