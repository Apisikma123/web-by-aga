> **DRAFT — REQUIRES QUALIFIED LEGAL REVIEW — NOT APPROVED FOR EXECUTION.**  
> Operational project schedule attached to `[MSA-YYYY-XXX]`, `[SOW-YYYY-XXX]`, and `[HND-YYYY-XXX]` per `docs/legal/09_IP_AND_THIRD_PARTY_ASSET_POLICY_DRAFT.md`. Records ownership and license terms across all asset classes shipped inside a client deliverable. Never grant exclusive copyright ownership over open-source or paid third-party assets.

# 17 — IP AND THIRD-PARTY ASSET SCHEDULE TEMPLATE — DRAFT

- **Document Title:** Project Intellectual Property & Third-Party Asset Schedule (`Schedule B`)
- **Unique Reference No.:** `[IPS-YYYY-XXX]` | **Project Reference:** `[PRJ-YYYY-XXX]`
- **Parent MSA / SOW / Handover:** `[MSA-YYYY-XXX]` / `[SOW-YYYY-XXX]` / `[HND-YYYY-XXX]`
- **Document Version:** `Draft v1.2` | **Schedule Date:** `[YYYY-MM-DD]`
- **Provider:** `[Authorized Adult Legal Name / Entity]`, operating **Web by Aga**
- **Client:** `[Client Full Legal Name / Business Entity]`, `[Country]`
- **Attached Evidence:** `[Client Asset Confirmation Message | Paid Stock/Font Receipt PDFs | package.json License Snapshot]`

---

## 1. Custom Project Deliverables & Background IP Separation
| Component Type | Included Files / Modules (`Exact Paths or Summary`) | Owner & Transfer Rule (`Per MSA Clauses 14–16`) |
|---|---|---|
| **Client-Owned Materials** | `[Client logos, facility/product photos, copy, CSV specs, trademarks]` | **Client retains `100%` ownership.** Client confirms valid copyright/trademark usage rights prior to kickoff. |
| **Custom SOW Deliverables** | `[Custom composed pages, project styles, tailored business logic authored solely for Client]` | **Assigned to Client strictly upon `100%` cleared payment** (`Receipt RCT-FIN-XXX`). |
| **Web by Aga Background IP** | `[Reusable layout utilities, build configs, validation scripts, calculator helpers]` | **Provider retains `100%` ownership.** Client holds perpetual, non-exclusive, royalty-free license solely inside this project. |

## 2. Third-Party Open-Source Software (`OSS`) Register
| Library / Tool | Version | Upstream License | Notes / Restrictions |
|---|---|---|---|
| `React` / `React DOM` | `[e.g., 19.x]` | `MIT` | Upstream notice preserved; no exclusivity claimed |
| `Vite` / `TypeScript` | `[e.g., 6.x / 5.x]` | `MIT` / `Apache-2.0` | Build & type tooling |
| `Tailwind CSS` | `[e.g., 4.x]` | `MIT` | Utility CSS framework |
| `Lucide` / `Phosphor Icons` | `[e.g., latest]` | `ISC` / `MIT` | Vector UI icons |
| `[Additional Approved OSS Packages]` | `[x.y]` | `[MIT / Apache-2.0 / BSD]` | `[Check GPL/AGPL strictly BEFORE adding — avoid copyleft unless approved]` |

## 3. Fonts, Photography, Paid Commercial Licenses & External APIs
| Asset / Font / API | Source / Vendor | License Type & Verified Ref | License Holder (`Client vs Studio`) | Restrictions / Renewal Notes |
|---|---|---|---|---|
| `[e.g., Plus Jakarta Sans]` | `[Google Fonts / Self-Hosted .woff2]` | `SIL Open Font License 1.1` | Upstream Foundry | Permissive web embedding (`no standalone font resale`) |
| `[Product / Team Photography]` | `[Client Supplied Archive]` | `[Client-Owned / Commercial License #]` | **Client** | `[Verified Client warranty on YYYY-MM-DD]` |
| `[Paid API / Hosting / SaaS]` | `[e.g., Cloudflare Pages / cPanel / WA Link]` | `[Provider ToS]` | **Client Account** | External uptime & rate limits sit outside Provider control |

## 4. Public Portfolio Display Permission Record *(Optional — Requires Client Permission)*
- **Permission Granted to Display Domain & Non-Confidential Screenshots Factual Only (`No Metrics/Endorsement Claimed`)?** `[ ] YES (`Signed below / Written Ref: ___`)   [ ] NO (Keep strictly confidential)`
- **Revocation Rule:** Client may revoke public portfolio display permission in writing at any time; Provider removes the reference within `48` hours (`09_IP_POLICY §2.4`).

---
- **Verified By (Provider / Lead Engineer):** `_______________________` Date: `__________`
- **Confirmed By (Client Authorized Signatory):** `___________________` Date: `__________`
