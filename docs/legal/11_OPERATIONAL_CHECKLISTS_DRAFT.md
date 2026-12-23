> **DRAFT — REQUIRES QUALIFIED LEGAL REVIEW — NOT APPROVED FOR EXECUTION.**  
> **INTERNAL OPERATING SOP ONLY — NOT A LEGALLY BINDING CONTRACT.**  
> Complete 16-step client lifecycle operating procedure and 10 exception/incident workflows for Web by Aga. An internal checklist enforces discipline and traceable approvals; it does **not** create enforceable legal obligations by itself.

# 11 — 16-STEP LIFECYCLE OPERATING PROCEDURE & RISK CONTROLS — DRAFT

> **MANDATORY PRE-WORK STOP GATE (`NO EXCEPTIONS`):**  
> Engineering work **MUST NOT** begin until all five items are confirmed by appropriately authorized parties:  
> 1. Client & authorized contracting-party identity verified (`adult capacity / entity authority`);  
> 2. Written Quotation + SOW + Agreement reviewed & accepted;  
> 3. Scope caps, exclusions & regulated-feature assessments (`if applicable`) documented;  
> 4. Required Client initial materials collected & license-checked; and  
> 5. Initial deposit (`50%`) **settled** inside the authorized receiving account (`never start on chat promises or unverified screenshots`).

---

## PART A: 16-STEP CLIENT LIFECYCLE OPERATING PROCEDURE

| Step | Stage | Mandatory Actions & Record Kept (`docs/legal/15_SUPPORTING_OPERATIONAL_RECORDS_DRAFT.md`) |
|---|---|---|
| **01** | **Inquiry Received** | Log source (`/en/inquiry`, WhatsApp, IG), date, country, industry, and rough objective. Reply neutrally without promising rankings/sales or locking capacity. |
| **02** | **Client & Contracting-Party ID** | Record Client legal name / entity, country, archetype (`ID individual / ID business / Intl individual / Intl company`), and confirm authorized adult representative. Confirm authorized adult Provider signatory & receiving rail. |
| **03** | **Project Qualification** | Map request to one of the 10 Global Solution Categories (`03_SOW Part B.3`). Flag complex/regulated triggers (`live booking lock, online payments, user accounts, ecommerce, healthcare/wellness, finance, sensitive personal data`). |
| **04** | **Requirement & Material Review** | Inspect existing links, CSVs, photos, logos, third-party APIs, and copyright permissions. Decide static package vs Custom SQL Web App (`+ extra privacy/security/legal assessment if flagged`). |
| **05** | **Written Quotation** | Issue numbered Quotation (`Record A` in `15_SUPPORTING`) specifying exact package/custom estimate, currency, valid-until date (`14` days), separated third-party/domain/hosting costs, and explicit exclusions. |
| **06** | **SOW Preparation** | Draft project-specific SOW (`03_SOW`) with exact routes, SKU/unit caps, revision allowance (`2/3/4`), acceptance criteria, 3-context privacy note (`DPA trigger if needed`), and handover scope. |
| **07** | **Agreement & Authorization** | Share MSA (`02_MSA`) + SOW (`03_SOW`) for review & countersignature by authorized adult signatories (`Record B` Kickoff Authorization). Do **not** begin paid engineering on informal chat messages. |
| **08** | **Initial Payment Verification** | Issue deposit invoice (`Record D`). Verify `50%` cleared settlement in authorized receiving account (`+ 100% of any upfront Server Pro cPanel Rp400k or registrar purchase`). |
| **09** | **Development Commencement** | Log official kickoff date, verify asset provenance/licenses (`09_IP_POLICY`), build inside private non-indexed repo/staging branch (`no secrets in source`). |
| **10** | **Staging & Client Review** | Run lint, TypeScript, build, multi-viewport QA (`360px–1920px`), WhatsApp/link checks, and zero console errors. Deliver private staging URL + `Record C` Milestone Review (`Review Period: 5–7 business days`). |
| **11** | **Change Requests & Approvals** | Group minor edits inside SOW revision quota. Any new page/SKU batch/feature/redesign goes strictly through written `04_CHANGE_REQUEST_TEMPLATE_DRAFT.md` (`cost + deadline + signatures BEFORE coding`). |
| **12** | **Final Payment** | Upon written staging approval (`Record C`), issue `50%` Final Balance invoice (`Record D`) and confirm cleared funds before DNS cutover or repo transfer. |
| **13** | **Launch Authorization** | Confirm written Client launch green-light, verify domain DNS/SSL ownership under Client account, execute production cutover (`Cloudflare Pages / Client VPS / cPanel`). |
| **14** | **Handover** | Complete `10_ACCEPTANCE_AND_HANDOVER_TEMPLATE_DRAFT.md`: transfer source archive/repo, runbook, asset log, and rotate/remove all temporary developer staging credentials within **`7` calendar days**. |
| **15** | **Warranty & Support (`14` Days)** | Track handover + 14 calendar days end date. Triage claims via `Record F` (`Warranty Request`): fix reproducible SOW defects at zero fee; quote new features/post-launch edits separately. |
| **16** | **Complaint, Refund or Dispute Handling** | Freeze disputed out-of-scope edits, preserve full git/chat/invoice trail, execute `Record E` (`Refund Accounting`) or `Record G` (`Complaint & Dispute Log`), and follow `12_COMPLAINT_AND_INCIDENT_RESPONSE_DRAFT.md`. |

---

## PART B: 10 EXCEPTION & INCIDENT PROCEDURES

1. **Scope Disputes:** Pause contested addition immediately; cite exact SOW Section 2/3 line item; present neutral written options (`stay on SOW OR sign 04_CHANGE_REQUEST`).
2. **Unpaid Invoices (`> 7` Days Overdue):** Send polite written overdue notice (`48h` grace); pause engineering and disable temporary non-public staging previews if unresolved; do not withhold separately pre-paid Client-owned domains.
3. **Delayed Client Materials (`> 7` Days):** Send written dependency notice pausing milestone target dates day-for-day (`record in project thread`). After `30` days inactive, offer reschedule or orderly closeout under Clause 10/11.
4. **Refund Requests:** Stop active build immediately; compile itemized verified completed work + non-recoverable third-party receipts (`Record E`); route to Authorized Adult for settlement (`14` business days for unearned excess, subject to mandatory law).
5. **IP Complaints / Takedowns:** Log written notice (`24h`), temporarily hide/replace contested asset pending proof (`48h` removal for valid client portfolio-display revocation).
6. **Privacy Requests (`DSAR`):** Verify requester identity, search WhatsApp threads/invoices/staging (`note website itself stores zero DB`), fulfill access/correction/deletion within `14` calendar days target (`flag statutory invoice retention & Meta external copies`).
7. **Security Incidents:** Immediately revoke/rotate compromised tokens/passwords (`<2h`), disable affected preview build, audit git/deploy logs, alert Authorized Adult and affected Client (`<=48–72h` assessment with counsel for UU PDP/GDPR breach timelines).
8. **Third-Party Outages (`Cloudflare/Vercel/Registrar/Payment/WhatsApp`):** Verify upstream status page; notify Client factually with status link without falsely assuming unilateral uptime liability.
9. **Project Cancellation:** Require written notice (`MSA Clause 10`), stop code edits, issue `Record E` proportionate settlement, purge temporary credentials within `7` days, archive correspondence.
10. **Client Complaints:** Acknowledge neutrally within `24–48h` (`Record G`), separate verifiable defect from new request, escalate unresolved disputes to Authorized Adult & `14`-day good-faith written negotiation prior to external legal proceedings.
