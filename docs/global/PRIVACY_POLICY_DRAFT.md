> **DRAFT — NOT APPROVED FOR EXECUTION — REQUIRES REVIEW BY QUALIFIED LEGAL COUNSEL AND AN AUTHORIZED ADULT.**  
> Aligned to actual technical behavior of `https://web-by-aga.vercel.app` (`WhatsApp-first manual brief builder, zero email server`). Full bilateral privacy documentation lives in `docs/legal/06_PRIVACY_AND_DATA_PROTECTION_DRAFT.md`.

# PRIVACY POLICY (GLOBAL) — DRAFT

**Status:** `DRAFT — REQUIRES AUTHORIZED ADULT & QUALIFIED LEGAL REVIEW`  
**Operator:** `[Authorized Adult Signatory / Entity Name]`, operating **Web by Aga**, Indonesia  
**Privacy Request Channel:** Official WhatsApp (`https://wa.me/6285169084136`) or Instagram (`@website_by_aga`) (`[replace with verified studio email once provisioned]`)

---

## 1. Scope & Non-Binding Inquiry Boundary
This notice covers international browsing and brief generation on `https://web-by-aga.vercel.app` (`/` and `/en/*`). Paid engagements are contracted separately by written agreement executed by authorized adult representatives.

## 2. Information Collected & Actual Technical Behavior
- **Project Brief Builder (`/en/inquiry`) & Concept Demo Forms (`/en/demos/*`):** `/en/inquiry` collects required Name, Country, Service Track, and Project Description, plus optional Business Name, Work Email, Budget, and Timeline. Values remain strictly in ephemeral React state inside your browser (`zero cookies, zero localStorage, zero server POST /api/inquiry endpoint`).
- **Manual WhatsApp Handoff (`Meta Platforms`):** Clicking **`Continue to WhatsApp`** encodes your prepared brief (`max 1950` chars) into a standard `https://wa.me/6285169084136?text=...` link. You review the text inside WhatsApp and manually choose whether to press Send. Once sent, correspondence is processed by **WhatsApp / Meta Platforms** under their terms and received by Web by Aga. `Copy Project Brief` copies plain text locally to your clipboard.
- **Infrastructure Connection Logs (`Vercel`):** Our static host (`Vercel Inc.`) logs standard HTTP request metadata (IP address, user-agent, URL, timestamp) for uptime, HTTPS delivery, and security defense (`vercel.json` enforces CSP & strict browser headers).
- **Analytics & Demo Storage:** Google Analytics 4 (`analytics.ts`) is **disabled by default** (`active only if VITE_GA_MEASUREMENT_ID is configured at build time, with anonymize_ip: true and zero form PII`). Note that Indonesian concept demo `/demo/custom-app` stores placeholder sample items locally in `localStorage` purely for demo UX.

## 3. Purpose, Retention, Cross-Border Handling & Rights
- Inquiry details are used solely to review project scope, prepare written quotations, deliver contracted SOW milestones, protect site security, and satisfy legal obligations.
- Browser state clears on reload/tab close; unconverted WhatsApp inquiry threads are targeted for periodic manual review (`up to 12 months` unless earlier deletion is requested or accounting/legal retention applies). Temporary staging credentials rotate/revoke within `7` days after project handover.
- Cross-border HTTPS traffic (`Vercel` / `WhatsApp`) is handled under applicable safeguards (`including Indonesian Law No. 27/2022 principles and GDPR applicability review per docs/legal/13_JURISDICTION_REVIEW_MATRIX.md`). We never sell personal data.
- Visitors may request access, correction, or deletion of personal correspondence via our Privacy Request Channel above. Nothing in this notice waives statutory rights that cannot legally be excluded.
