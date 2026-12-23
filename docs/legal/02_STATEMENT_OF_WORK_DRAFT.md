> **INTERNAL DRAFT — NOT LEGALLY REVIEWED**  
> Operational Statement of Work template governed by `01_MASTER_SERVICES_AGREEMENT_DRAFT.md`. Must be reviewed by qualified legal counsel and completed with exact project numbers prior to sending to international clients.

# STATEMENT OF WORK (SOW) — INTERNAL DRAFT

- **SOW Reference:** `[SOW-YYYY-XXX]`
- **Governing MSA Reference:** `[MSA-YYYY-XXX]`
- **Effective Date:** `[YYYY-MM-DD]`
- **Provider Signatory:** `[Authorized Adult Signatory / Entity Name]`, trading as **Web by Aga** (Indonesia)
- **Client Legal Entity:** `[Client Legal Name]`, `[Registered Address, Country, Tax/Reg ID]`
- **Client Authorized Representative:** `[Full Name, Title, Verified Business Email]`

---

## 1. Service Track & Quantitative Scope Caps
- **Selected Service Track:** `[Business Launch / Business Growth / Industrial Catalog & RFQ / Equipment Rental / Custom Business Web App]`
- **Routes / Pages Included:** `[List exact routes, e.g., /, /services, /work, /about, /contact — total count: X]`
- **Data / Item Seeding Cap:**
  - Max Showcase Projects / Case Studies: `[e.g., 15]`
  - Max SKUs (Catalog Track): `[e.g., 30 SKUs across max 6 categories, client-provided CSV]`
  - Max Equipment Units (Rental Track): `[e.g., 25 units across max 5 categories, client-provided CSV]`
  - Language Scope: `[English only / Bilingual — client supplies reviewed translations]`
- **Technical & Functional Deliverables:**
  - `[List exact components, filters, inquiry form endpoint, SEO schema, WebP pipeline, build & staging setup]`
- **Explicit Out-of-Scope Items:**
  - `[Features not listed above; e.g., card checkout, ERP sync, user login unless Custom Web App SOW, custom photography, SEO ranking promises, continuous content administration]`

---

## 2. Client Responsibilities & Supplied Materials
Client must deliver the following **Kickoff Kit** before active engineering begins:
1. `[Approved company bio, service copy, and legal footer text]`
2. `[Original high-resolution product/project photos + vector/PNG logo owned by Client]`
3. `[Clean CSV/spreadsheet for SKUs or fleet units if applicable]`
4. `[Delegated collaborator/DNS access to Client-owned domain registrar & hosting account (Cloudflare/Vercel/VPS)]`
5. **Material Delay Rule:** Timeline targets pause day-for-day if Kickoff Kit items are delayed beyond `[YYYY-MM-DD]`.

---

## 3. Acceptance Criteria & Quality Benchmarks
Deliverables satisfy acceptance when verified on private staging preview URL against:
- Responsive rendering across desktop (`1280px–1440px`), tablet (`768px`), and mobile (`375px–390px`) with zero horizontal overflow.
- Current evergreen versions of Chrome, Edge, Safari, and Firefox.
- Zero runtime console errors, zero broken local assets, verified form/inquiry validation & delivery test.
- Verified self-referencing canonical, `meta description`, `robots` directive, and clean TypeScript/production build.
- **Review Window:** Client provides written UAT acceptance or consolidated defect list within `[7]` business days of Milestone staging notice.

---

## 4. Revision Limits & Change Control
- **Included Revisions:** `[2 or 3]` consolidated minor revision rounds during staging review (text edits, color/spacing tweaks, replacing client images within approved wireframes).
- **Change Control:** Additions beyond caps (extra pages, extra SKUs/units, new features, or structural redesign after milestone approval) require a signed `05_CHANGE_REQUEST_DRAFT` detailing added fee & timeline before work starts.

---

## 5. Milestone Payment Schedule, Currency & Tax Note
- **Total SOW Fee:** `[Currency & Exact Figure]` *(net of sender/intermediary transfer fees)*
- **Payment Channel:** `[Direct SWIFT Bank Wire (`OUR`) / Verified Payoneer Account in Authorized Legal Name]`
- **Client Tax Details (if applicable):** `[Client Tax/VAT/ABN ID + B2B Reverse Charge / W-8BEN notation per tax review]`

| Milestone | Deliverable Trigger | Status Gate | Fee Due | Target Date |
|---|---|---|---|---|
| **M1 — Kickoff Deposit** | Signed MSA + SOW issued | Must clear before engineering starts | `50%` (`[Amount]`) | `[YYYY-MM-DD]` |
| **M2 — Staging Preview** | Complete SOW scope deployed to private staging URL + UAT review | Client consolidated feedback rounds | `—` | `[YYYY-MM-DD]` |
| **M3 — Final Acceptance & Launch** | Written UAT approval + cleared final payment | Production DNS switch & full source handover | `50%` (`[Amount]`) | `[YYYY-MM-DD]` |

*(For Custom Business Web Applications, split into M1 40% Kickoff, M2 30% Backend/Staging Alpha, M3 30% Final UAT & Handover.)*

---

## 6. Intellectual Property, Open-Source & Security Addendum
- **IP Assignment:** Custom Deliverables transfer cleanly to Client **strictly upon 100% cleared payment** (`MSA Section 8.2`).
- **Pre-Existing / OSS Licenses:** Governed by attached `12_IP_AND_THIRD_PARTY_LICENSE_SCHEDULE_DRAFT`.
- **Portfolio Permission Toggle:** `[ ] Approved to display anonymized/public project screenshot in Web by Aga portfolio` / `[ ] Keep confidential`.
- **DPA Requirement:** `[ ] Not required (static marketing build without PII storage)` / `[ ] Attached `10_DATA_PROCESSING_AGREEMENT_DRAFT` required (Custom App / DB processing end-user personal data)`.
- **Credential Rotation:** Developer collaborator/staging secrets rotated or revoked within `7` calendar days post-handover.

---

## 7. Bounded 14-Day Post-Launch Bug-Fix Window
- **Window:** `14` calendar days starting on Final Handover date (`[YYYY-MM-DD]`).
- **Covered:** Reproducible functional/layout defects violating this signed SOW spec.
- **Excluded:** New features, content edits, Client/third-party code modifications, hosting/CDN outages, registrar DNS changes, or third-party API changes.

---

**Signed by Authorized Representatives *(Do Not Execute Without MSA & Legal Review)*:**
- **Provider (Web by Aga):** `_______________________` Date: `___________`
- **Client:** `_____________________________________` Date: `___________`
