> **DRAFT — NOT APPROVED FOR EXECUTION — REQUIRES REVIEW BY QUALIFIED LEGAL COUNSEL AND AN AUTHORIZED ADULT.**  
> Milestone Acceptance, Client Sign-Off, Credentials Transfer, and Final Handover template aligned to `02_MSA` and `03_SOW`.

# 10 — ACCEPTANCE & PROJECT HANDOVER RECORD TEMPLATE — DRAFT

- **Project Title:** `[Project Name]`
- **MSA / SOW Reference:** `[MSA-YYYY-XXX]` / `[SOW-YYYY-XXX]`
- **Client Legal Name & Authorized Contact:** `[Client Name]`, `[Representative]`
- **Production URL:** `[https://client-domain.example]`
- **Handover Date:** `[YYYY-MM-DD]`
- **14-Day SOW Bug-Fix Warranty Ends:** `[YYYY-MM-DD — Handover + 14 calendar days]`

---

## 1. Milestone & QA Verification Log
| Check / Milestone | Acceptance Benchmark | Date Verified | Status |
|---|---|---|---|
| **M1 Pre-Build** | Signed MSA + SOW, complete materials, `50%` Initial Deposit cleared | `[YYYY-MM-DD]` | `[PASS / HOLD]` |
| **M2 Staging Build** | All SOW routes, quantitative caps (`SKUs/units`), responsive `360–1440px` layouts, zero broken assets/console errors | `[YYYY-MM-DD]` | `[PASS / HOLD]` |
| **M3 Revisions** | Consolidated minor revision rounds (`Round 1..X`) verified complete on staging | `[YYYY-MM-DD]` | `[PASS / HOLD]` |
| **M4 SEO & Legal Checks** | Metadata, canonical, `robots.txt`/`sitemap.xml`, WhatsApp link encoding verified (where included in SOW) | `[YYYY-MM-DD]` | `[PASS / HOLD]` |

## 2. Client Written Approval Record
> By confirming below (`or confirming in writing via agreed formal project channel`), Client approves the staging deliverables as conforming to the written Statement of Work (`[SOW-YYYY-XXX]`), triggering Final Balance settlement (`50%`) prior to production launch and source transfer.
- **Client Approver Name:** `[Authorized Contact Name]`
- **Approval Channel & Timestamp:** `[Email / Confirmed Written WhatsApp Message · YYYY-MM-DD HH:MM]`
- **Client Signature (`if signed PDF`):** `_________________________`

## 3. Final Payment & Source/Asset Handover Record
- **Final Balance Invoice (`INV-YYYY-XXX`):** `[Amount & Currency]` — **Cleared Date:** `[YYYY-MM-DD]`
- **Source Code Archive / Repository:** `[GitHub Private Transfer URL or ZIP SHA-256 Checksum delivered on YYYY-MM-DD]`
- **Included Build Documentation:** `README.md` runbook, package build command, env var list (`without secrets`), verified asset license list.
- **IP Transfer Effect:** Upon `100%` cleared payment above, custom Deliverables under `[SOW-YYYY-XXX]` assign per MSA Clause 14 (`Background IP & OSS licenses remain governed by MSA Clauses 15–16`).

## 4. Domain, Hosting & Credentials Transfer Procedure
- [ ] **Domain Ownership:** Domain (`[domain.example]`) verified registered under Client's own registrar account (`Client retains full registrar control`).
- [ ] **DNS & SSL:** Production DNS (`A`/`CNAME`) and HTTPS certificate active on live host (`[Cloudflare Pages / cPanel / Client VPS]`).
- [ ] **Hosting Access Rule:** `[Static Cloudflare: build files & repo transferred, no Studio Cloudflare account access / Paid cPanel: cPanel login handed over to Client]`.
- [ ] **Credentials Rotation (`Security Gate <= 7 Days`):** All temporary staging passwords, SSH keys, or developer admin tokens rotated or revoked cleanly by Client/Developer on `[YYYY-MM-DD]` (verified within `7` calendar days).

## 5. Outstanding / Post-Handover Minor Items Log *(If Any)*
*List only minor non-blocking items mutually agreed to be finalized within the 14-day warranty window, or state `None`.*
1. `[Item / Target Fix Date / Status — or "None"]`

---
- **Completed By (Provider / Engineer):** `_____________________` Date: `__________`
- **Confirmed Received By (Client):** `__________________________` Date: `__________`
