> **DRAFT — INTERNAL OPERATIONAL SOP ONLY — NOT A LEGALLY BINDING CONTRACT.**  
> Actionable internal checklists governing all 19 Web by Aga project lifecycle controls. These internal checklists enforce discipline and audit trails; they do **not** create enforceable legal obligations by themselves.

# 11 — OPERATIONAL RISK CONTROL CHECKLISTS — DRAFT

> **HARD MANDATORY STOP RULE (`GATE 0`):**  
> **Engineering work MUST NOT begin** until all five prerequisites are confirmed by the authorized parties:  
> 1. **Client Identity & Authority** verified (`no anonymous or underage signatories`);  
> 2. **Written Agreement & SOW** confirmed (`signed/accepted by Authorized Adult Signatories`);  
> 3. **Scope Caps & Exclusions** acknowledged explicitly in writing (`no "unlimited" promises`);  
> 4. **Client Initial Materials** received and license-checked; and  
> 5. **Initial Deposit (`50%`)** settled and verified inside the authorized receiving account (`never start paid code on chat promises alone`).

---

## Pre-Kickoff Gates (1–7)
1. **New Client Qualification:** Confirm business type (`B2B supplier, contractor, rental fleet, UMKM, institutional`) fits static or custom SQL track; verify timeline expectation is realistic; state upfront no guaranteed SEO #1 ranking or sales growth.
2. **Identity & Authority Verification:** Record Client full legal name / company name, country, official domain/social presence, and confirm the contact person holds adult authority to sign SOW & approve payments (`check provider signatory is authorized adult / entity`).
3. **Project Acceptance:** Confirm technical feasibility (`static <=25 SKUs / <=20 fleet units vs Custom App spec`), studio bandwidth availability, and zero prohibited content (`fraud, pirated goods, illegal schemes`).
4. **Scope Confirmation:** Map exact route list, item limits, included revision rounds (`2/3/4`), exclusions (`e.g. NO live slot locking on Rental/Booking Lite`), and Year-2 renewal note (`Rp60k/yr .my.id` or Client registrar billing).
5. **Material Collection:** Collect editable company profile, clean CSV/product list, service areas, logos, and photographs BEFORE starting layout build (`flag missing content dates cleanly`).
6. **Payment Verification:** Issue written quotation/invoice with authorized adult receiving account details; confirm `50%` Deposit funds have **settled** (`not merely "pending screenshot"` without settlement verification) before starting build (`+ 100% of Server Pro cPanel Rp400k or paid registrar purchase if Provider handles registration`).
7. **Asset Licensing:** Verify Client owns/has permission for supplied images/logos; verify all fonts (`public/fonts/*.woff2`) & icons/code libraries carry verified permissive/commercial licenses; log every asset source cleanly.

## Build, Launch & Handover Gates (8–11)
8. **Development Review:** Build in isolated repo/staging preview (`noindex` enabled on staging); run TypeScript, lint, production build, 6-viewport responsive check (`360px–1920px`), WhatsApp URL encoding check, and zero console/network error check.
9. **Client Approval:** Send private staging link + structured review checklist; consolidate minor edits into `Round 1..X`; reject out-of-scope structural additions cleanly to written Change Request (`04_CHANGE_REQUEST_TEMPLATE_DRAFT.md`) BEFORE coding them.
10. **Launch Authorization:** Confirm **written staging acceptance** + **`50%` Final Balance settled in full** before pointing live DNS (`A`/`CNAME`) or publishing client site.
11. **Handover:** Deliver final `10_ACCEPTANCE_AND_HANDOVER_TEMPLATE_DRAFT.md`, GitHub/ZIP source code archive, domain ownership confirmation, and rotate/remove all temporary studio credentials within `7` calendar days.

## Post-Launch, Dispute & Risk Gates (12–19)
12. **Warranty Requests (`14` Days):** Verify defect claim arrives within `14` calendar days of Handover Date AND falls inside signed SOW deliverables (`reject new features/post-launch content swaps politely with Change Request option`).
13. **Complaints & Disputes:** Acknowledge receipt in writing within `24–48` hours, gather SOW + staging logs + approval timestamps, keep tone calm and factual, and escalate to Authorized Adult / `12_COMPLAINT_AND_INCIDENT_RESPONSE_DRAFT.md`.
14. **Refund Requests:** Freeze active engineering immediately, generate itemized completed-work + non-recoverable third-party cost ledger (`05_PAYMENT_AND_REFUND_POLICY_DRAFT.md`), route to Authorized Adult for decision/settlement (`never fabricate non-existent refund policies`).
15. **Privacy Requests (`DSAR`):** Verify requester identity, inspect WhatsApp thread/staging/local archives, confirm non-existence of website DB storage, fulfill access/correction/deletion promptly within statutory window (`14` days target) unless legal retention applies.
16. **Security Incidents:** Immediately revoke compromised API keys/staging credentials/tokens, disable affected preview URL, capture timestamps/logs, alert Authorized Adult & affected Client per `12_COMPLAINT_AND_INCIDENT_RESPONSE_DRAFT.md`.
17. **Third-Party Service Outages:** Verify issue origin (`Vercel status`, `Cloudflare status`, registrar WHOIS/DNS, Meta/WhatsApp status); communicate factual status transparently to Client without falsely accepting liability for upstream outages.
18. **Unpaid Invoices (`> 7` Days Overdue):** Send polite written overdue notice (`48h` grace); pause engineering & take down temporary private staging preview if unresolved; release paid Client-owned domain infrastructure cleanly if infrastructure fees were paid separately (`hold custom deliverables until build invoice clears`).
19. **Project Termination:** Issue formal written termination notice per MSA Clause 10, stop coding immediately, finalize proportional completion accounting, clean temporary secrets, and archive signed correspondence safely.
