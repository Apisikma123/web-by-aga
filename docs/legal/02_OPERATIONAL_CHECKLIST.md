> **DRAFT — REQUIRES QUALIFIED LEGAL REVIEW — NOT APPROVED FOR EXECUTION.**  
> **INTERNAL STUDIO SOP ONLY — NOT CLIENT-FACING MARKETING OR A BINDING CONTRACT.**  
> Practical operating procedure for Web by Aga as an independent web studio (`IDR` & `USD`).

# 02 — INDEPENDENT STUDIO OPERATIONAL CHECKLIST — DRAFT

## MANDATORY PRE-WORK GATE (`STOP RULE BEFORE CODING`)
Do not start development or buy third-party infrastructure until all 5 checks pass:
1. **Identity & Authority Verified:** Client name/entity and authorized adult contact logged; Provider contracting signatory & payout rail confirmed (`05_JURISDICTION_REVIEW_MATRIX.md` checked if international).
2. **Written Scope & Agreement Accepted:** Core `01_Quotation_and_Scope` + `02_Project_Service_Agreement` approved (`or Complex Track 08/09/10 if login, SQL DB, checkout, or sensitive data applies`).
3. **Licensed Client Materials Received:** Editable copy, CSV/specs, logos, and Client-owned/licensed photos supplied (`never copy competitor code, text, trademarks, or unverified web images`).
4. **Initial Deposit Cleared:** Invoice `03_Initial_Payment_Invoice` issued (`50%` of Year-1 agreed total for standard ID/Global tiers, or SOW deposit + upfront Server Pro `Rp400.000/yr` if custom app) and independently verified settled before issuing `05_Payment_Receipt`.
5. **Pricing & Scope Boundaries Preserved:** Verify exact caps (`ID: Mini Rp200k / Menu QR Rp290k / Booking WA Rp390k / Profil-Portofolio-Rental Rp490k / Katalog Rp540k / Digital Lengkap Rp700k / Custom Mulai Rp1.94M`; `EN: Launch $350 / Growth $750 / Rental $1,000 / Catalog $1,100 / Custom From $2,500`).

---

## 10-STEP LEAN STUDIO WORKFLOW
1. **Inquiry Intake (`/en/inquiry`, `/id/inquiry`, WhatsApp):** Reply neutrally; never promise `#1` Google rankings, sales, or locked dates from chat alone.
2. **Fit & Complexity Triage:** Route standard static builds to Core Pack `01–07`; route logins, live booking locks, ecommerce checkouts, health/finance, or live PII to Complex Track `08–10` (`extra security/privacy/legal review`).
3. **Quote, Agree & Gate 0:** Send `Doc 01` + `Doc 02` (`or 08/09/10`); once accepted, send `Doc 03` Invoice -> verify settlement -> issue `Doc 05` Receipt.
4. **Build Privately:** Build on non-indexed staging branch; keep zero `.env` secrets in git; keep zero plaintext bank/tax fabrications.
5. **Staging QA:** Run `npm run lint`, `tsc`, production build, `360px–1920px` responsive checks, accessibility label checks, and WhatsApp link tests.
6. **Staging Review & Revisions:** Client tests staging within `[5–7]` business days; consolidate edits inside included quota (`2 / 3 / 4` minor rounds). Any out-of-scope expansion goes through `Doc 06` (`Change Request`) before coding.
7. **Final Acceptance (`Doc 07 Part A`):** Client confirms staging acceptance in writing prior to final billing.
8. **Final Balance (`Doc 04` -> `Doc 05`):** Issue `50%` balance invoice; verify cleared funds before DNS production cutover or repo transfer; issue final `Doc 05` Receipt.
9. **Production Cutover & Handover (`Doc 07 Part B`):** Launch on Client-owned domain/host, hand over repository/archive, rotate/revoke temporary developer credentials within **`7` calendar days**, and **never** put plaintext passwords/private keys inside any PDF.
10. **14-Day Bug Warranty:** Track `handover + 14 calendar days`. Fix reproducible SOW defects at zero charge; route new features, post-launch copy swaps, or third-party outages cleanly per `03_COMPLAINT_AND_DISPUTE_PROCEDURE.md`.
