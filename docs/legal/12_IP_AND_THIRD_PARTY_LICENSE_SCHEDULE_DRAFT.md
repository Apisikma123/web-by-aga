> **INTERNAL DRAFT — NOT LEGALLY REVIEWED**  
> Schedule of Intellectual Property ownership, Background IP boundaries, and verified third-party/open-source licenses derived from `web-by-aga/package.json` and `public/` font/media inventory.

# IP & THIRD-PARTY LICENSE SCHEDULE — INTERNAL DRAFT

- **Schedule Reference:** `[IP-SCHED-YYYY-XXX]` (Attaches to `MSA [MSA-YYYY-XXX]` & `SOW [SOW-YYYY-XXX]`)

---

## 1. Intellectual Property Ownership Matrix

| Asset Class | Examples | Ownership & License Status | Transfer Trigger |
|---|---|---|---|
| **A. Custom Client Deliverables** | Client-specific layout assembly, React/Laravel pages authored uniquely for SOW, bespoke SVG product illustrations, JSON SKU tables prepared for Client | **Assigned cleanly to Client (`100%` transfer)** | **Strictly upon cleared `100%` SOW payment** (MSA Section 8.2) |
| **B. Client-Supplied Materials** | Client brand logo, product spec sheets, factory photography, trade copy | **Always retained `100%` by Client** | Client grants temporary SOW use right & warrants third-party clearance |
| **C. Provider Background IP** | Generic utility helpers (`calculator.ts` patterns, SEO/meta helper wrappers, reusable CSS utility tokens, build/prerender scripts) | **Retained by Provider**; Client receives non-exclusive, perpetual, worldwide royalty-free license strictly as embedded inside Deliverables | Upon cleared `100%` SOW payment |
| **D. Third-Party Open Source & Fonts** | `react`, `tailwindcss`, icon packs, webfonts | **Governed by upstream licenses** (`MIT`, `ISC`, `SIL OFL`, `GSAP Standard`) — never reassigned exclusively | Delivered cleanly with license attribution preserved |

---

## 2. Standard Open-Source & Font Manifest (Current Verified Stack)

*Must be re-audited per client build (`package.json`) prior to issuing Handover Checklist (`06`).*

| Package / Asset | Declared Version / Source | License Type | Commercial Client Website Status | Attribution / Restriction Notes |
|---|---|---|---|---|
| **React / React DOM** | `19.0.0` (`package.json`) | `MIT` | Permitted (`no viral copyleft`) | Retain copyright notice in bundle/source. |
| **React Router DOM** | `7.0.0` (`package.json`) | `MIT` | Permitted | Retain MIT license notice. |
| **Tailwind CSS** | `4.0.0` (`package.json`) | `MIT` | Permitted | Compiled CSS carries no viral obligation. |
| **Vite / TypeScript / ESLint** | `6.0.0 / 5.7.2 / 9.0.0` | `MIT / Apache-2.0` | Build-time tooling only | Apache-2.0 patent/notice compliance if shipped in custom app runtime. |
| **@phosphor-icons/react** | `2.1.10` (`package.json`) | `MIT` | Permitted | MIT icon vector pack. |
| **Lucide React** | `0.511.0` (`package.json`) | `ISC` | Permitted | Permissive (`ISC`, functionally equivalent to MIT). |
| **GSAP** | `3.15.1` (`package.json`) | `GSAP Standard No-Charge License` *(Webflow/GreenSock post-3.13 terms)* | Permitted for custom client websites | **Prohibits** building competing no-code visual web/animation builders; verify exact terms for any SaaS builder tool. |
| **Bricolage Grotesque & Manrope Fonts** | Self-hosted `.woff2` (`public/fonts/`) | `SIL Open Font License (OFL 1.1)` | Permitted free for web embedding | Fonts cannot be resold standalone; preserve OFL license metadata. |

---

## 3. Prohibited Unlicensed Dependencies (Studio Policy)
- **Strict Copyleft Ban (`GPL / AGPL`)** on client proprietary deliverables unless explicitly requested and approved by Client in writing.
- **Commercial Fonts / Stock Photography:** Paid commercial typefaces or stock media are never embedded unless purchased directly under **Client's own license seat**, with proof of receipt stored in the SOW folder.
- **Proprietary CMS / Backend Projects (`Custom Business Web Application`):** Any additional Laravel/PHP/Python/Postgres dependencies added per SOW must be appended to this schedule prior to Stage 12 Handover.
