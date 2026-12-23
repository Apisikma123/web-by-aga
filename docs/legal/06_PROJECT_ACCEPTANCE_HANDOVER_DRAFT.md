> **INTERNAL DRAFT — NOT LEGALLY REVIEWED**  
> Completion, UAT acceptance, and secure handover record governed by MSA (`01`) and SOW (`02`). Executed at Stage 10–12 of the International Project Operating Procedure.

# PROJECT ACCEPTANCE & SECURE HANDOVER RECORD — INTERNAL DRAFT

- **Document Reference:** `[HANDOVER-YYYY-XXX]`
- **SOW Reference:** `[SOW-YYYY-XXX]`
- **Client Legal Entity:** `[Client Legal Name]`
- **Production Domain:** `[https://client-domain.com]`
- **Handover Date:** `[YYYY-MM-DD]`

---

## 1. Final UAT Acceptance Verification
Client confirms that staging Deliverables have been inspected and meet the functional, responsive (`desktop / tablet / mobile`), SEO metadata, and performance criteria specified in `[SOW-YYYY-XXX]` (and approved Change Requests `[List or None]`):
- `[ ]` Functional flows & form validation verified on staging
- `[ ]` Responsive layout checked across desktop, tablet, and mobile viewports
- `[ ]` Final `50%` SOW Balance (+ any CR fees) verified settled/cleared (`Invoice [INV-YYYY-XXX]`)

## 2. Secure Asset, Code & Ownership Transfer Checklist
Upon cleared `100%` payment verification, Provider completes and transfers:
- `[ ]` Complete source code repository transfer (`GitHub repository invite/transfer` OR verified `.zip` archive SHA-256)
- `[ ]` Technical build & deployment README (`Node/stack versions`, build commands, environment variable template without plaintext secrets)
- `[ ]` Third-party open-source & font license summary (`12_IP_AND_THIRD_PARTY_LICENSE_SCHEDULE`)
- `[ ]` Confirmation that production domain registrar (`[Registrar]`) and hosting (`[Cloudflare / Vercel / VPS]`) reside in **Client's own legal name & billing account**
- `[ ]` Temporary developer collaborator tokens / staging admin credentials revoked or scheduled for Client password rotation within `7` calendar days (`By [YYYY-MM-DD]`)
- `[ ]` Staging PII backup purged from developer local machine (`Custom Web App SOWs only`)

## 3. Intellectual Property Transfer & 14-Day Bug-Fix Warranty Notice
- **IP Transfer Effective:** Pursuant to MSA Section 8.2, full ownership of custom Deliverables under `[SOW-YYYY-XXX]` vests in Client as of `[Handover Date]` upon `100%` payment clearance.
- **14-Day Bug-Fix Window:** Starts **`[YYYY-MM-DD]`** and expires **`[YYYY-MM-DD + 14 days]`**. Covers reproducible defects within the original signed SOW scope only. Post-warranty maintenance requires separate written agreement (`13_SUPPORT_MAINTENANCE_SLA`).

---

**Signed Acknowledgement:**
- **Provider (Web by Aga):** `_______________________` Date: `___________`
- **Client Authorized Signatory:** `_______________` Date: `___________`
