> **DRAFT — NOT APPROVED FOR EXECUTION — REQUIRES REVIEW BY QUALIFIED LEGAL COUNSEL AND AN AUTHORIZED ADULT.**  
> Intellectual Property, Third-Party Licensing, and Portfolio Permission Policy for Web by Aga. Never grant or promise exclusive copyright ownership over third-party or open-source software components.

# 09 — INTELLECTUAL PROPERTY & THIRD-PARTY ASSET POLICY — DRAFT

---

## 1. Eight-Category Asset & Ownership Classification

| Category | Examples in `web-by-aga` / Client Projects | Legal Owner | Transfer / Licensing Rule |
|---|---|---|---|
| **1. Client-Owned Materials** | Client company logo, brand trademarks, facility/product photography, company copy, SKU/fleet spreadsheets. | **Client (`100%`)** | Retained strictly by Client. Client warrants legal usage rights prior to submission (`no infringement of competitors' images/text`). |
| **2. Project-Specific Custom Deliverables** | Bespoke React/HTML/CSS page compositions, tailored UI copy layout, custom application business logic authored uniquely for Client SOW. | **Provider until full payment -> Client upon `100%` settlement** | Assigned to Client strictly after `100%` cleared final payment under the signed SOW (`excludes Categories 3–7`). |
| **3. Web by Aga Background IP & Reusable Components** | Build configs (`vite.config.ts`), CSS tokens, pricing calculator pattern, generic layout wrappers, validation helpers, static prerender scripts. | **Provider (`Web by Aga` retains `100%`)** | Client receives a non-exclusive, perpetual, worldwide license to use Background IP strictly as embedded in the Client project; Client cannot extract & resell Studio tooling as standalone agency SaaS. |
| **4. Open-Source Software (`OSS`)** | `React` (`MIT`), `React Router` (`MIT`), `Vite` (`MIT`), `Tailwind CSS` (`MIT`), `Lucide` (`ISC`), `Phosphor Icons` (`MIT`), Node packages in `package.json`. | **Upstream Maintainers / Community** | Governed by respective permissive OSS licenses (`MIT`/`ISC`/`Apache-2.0`). Client receives deliverables subject to those licenses; never claim sole copyright over React/Tailwind/etc. |
| **5. Paid Third-Party Commercial Licenses** | Client-requested premium fonts, commercial UI kits, paid SaaS plugins (`e.g., GSAP Club if commercial plugins are ever used; note base gsap 3.15 uses standard no-charge license`), paid API keys. | **Upstream Licensor / Client License Holder** | Client must purchase paid commercial licenses in Client's own name/billing account unless expressly itemized & licensed cleanly per vendor terms. |
| **6. Stock Images, Fonts & Icons** | Self-hosted fonts in `public/fonts/*.woff2` (`Archivo`, `Bricolage Grotesque`, `Cormorant Garamond`, `Manrope`, `Plus Jakarta Sans`, `Space Grotesk` — verify exact `SIL OFL` files), local `.webp` assets (`public/images/*`), SVG brand badges. | **Respective Creators / Font Foundries / Studio-Owned Assets** | Verify license of every font, photo, and SVG before shipping any client project; maintain Asset Log (`Section 2`). Never hotlink external stock sites into production. |
| **7. APIs & External Services** | `Google OAuth 2.0`, `Google Analytics 4`, `WhatsApp (wa.me)`, `Google Maps` pins, `Cloudflare Pages`, `Vercel`. | **External Service Providers** | Governed by third-party API Terms of Service (`subject to quota, deprecation, and policy changes outside Web by Aga control`). |
| **8. Demo Data & Public Portfolio Materials** | Prima/Apex/Pilar English demos (`/en/demos/*`), 20 ID concept demos (`/demo/*`), screenshots & case studies of `Fastclean`, `Pratama Tehnik`, `PT. Waja Mulia Indah`, `Wilmar Buku`. | **Studio (`Demo copy/UI`) / Client Marks (`Factual ID`)** | Concept demos strictly marked `Illustrative Sample Data`. Client names/screenshots displayed strictly factually with logged permission and zero implied endorsement or fake results. |

---

## 2. Operational IP Hygiene & Takedown Procedures
1. **No Competitor Copying Rule:** While studying competitor UX structure/conversion logic for inspiration is permitted (`e.g., public SaaS/catalog patterns`), copying competitor HTML/CSS code, verbatim copywriting, proprietary photography, or logos is **strictly prohibited**.
2. **Client Material Permission Check:** Before staging build begins, obtain written Client confirmation (`in SOW / WhatsApp written thread`) that supplied photos, technical PDFs, and brand marks are owned or licensed by Client (`never extract random Google Images for client launches`).
3. **Asset Provenance Log (Per Project):** Record source URL, license type (`SIL OFL`, `MIT`, `Client-Provided`, `Paid License Invoice #`), and attribution requirement (if any) in internal project notes before production deploy.
4. **Infringement Complaint / Takedown Response (`DMCA / UU Hak Cipta No. 28/2014`):**
   - If any third party or client raises an IP or unauthorized portfolio-display complaint (`via WhatsApp / Instagram / verified contact`), log receipt immediately (`within 24 hours`).
   - Temporarily unpublish or replace the contested asset/entry pending verification (`zero delay escalation if clear unlicensed stock/trademark misuse is confirmed`).
   - For valid client revocation of portfolio screenshot permission (`Section 1 Cat. 8`), remove the screenshot/case-study reference promptly (`within 48 hours`).
5. **Pre-Payment Code Control:** Never grant Client GitHub admin ownership or upload final client production build archives before `50%` Final Balance settles; staging previews remain behind temporary private/non-indexed links.
