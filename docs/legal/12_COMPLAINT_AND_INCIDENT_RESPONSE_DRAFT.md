> **DRAFT — NOT APPROVED LEGAL ADVICE — REQUIRES REVIEW BY QUALIFIED LEGAL COUNSEL AND AN AUTHORIZED ADULT.**  
> Step-by-step response workflow for client complaints, billing/refund disputes, IP takedowns, privacy requests (`DSAR`), and security incidents.

# 12 — COMPLAINT, DISPUTE & INCIDENT RESPONSE PROCEDURE — DRAFT

---

## 1. Client Complaint & Commercial Dispute Escalation
- **Step 1 — Written Intake & Freeze (`0–24 hours`):** Log the complaint date, SOW reference, exact issue, and pause disputed out-of-scope edits while preserving all signed quotes, chat screenshots, and staging timestamps (`do not delete project chats or git history`).
- **Step 2 — Fact & SOW Comparison (`24–72 hours`):** Compare complaint strictly against signed SOW Section 2 (`quantitative deliverables`), Section 3 (`explicit exclusions`), and `10_ACCEPTANCE_AND_HANDOVER_TEMPLATE_DRAFT` (`staging approval`).
- **Step 3 — Good-Faith Settlement Proposal (`<= 7 business days`):**
  - If defect is genuinely inside signed SOW and within `14` days: fix immediately at `$0 / Rp0` fee.
  - If request is new/out-of-scope: explain politely with exact SOW clause citation and offer an optional Change Request (`04_CHANGE_REQUEST`).
  - If fee/refund dispute persists: involve the Authorized Adult contracting party and seek `14`-day written negotiation before external escalation (`legal counsel consulted prior to formal dispute notices or chargeback rebuttals`).

---

## 2. Refund & Chargeback Evidence Package
When evaluating any refund demand or payment dispute:
1. Pull signed MSA + SOW + Change Requests.
2. Calculate documented engineering hours/milestones completed + verifiable receipts (`domain registration`, `paid cPanel server activation`).
3. Apply proportionate settlement math (`05_PAYMENT_AND_REFUND_POLICY_DRAFT.md`): unearned prepaid excess refunded via original payment channel within `14` business days (`zero arbitrary forfeitures conflicting with mandatory law`).
4. For payment processor chargebacks/inquiries, assemble SOW signature, staging URL timestamps, revision completion messages, and Handover Checklist (`never alter dates or fabricate logs`).

---

## 3. Privacy Request (`DSAR`) Handling Procedure
1. **Verify Identity:** Confirm requester owns the WhatsApp number, email, or business profile tied to the inquiry/project record.
2. **Locate Data (`Verified Sources Only`):**
   - Check website (`confirms zero database storage on web-by-aga.vercel.app; form data clears on tab close`).
   - Check operator WhatsApp business chat history, project invoicing records, or staging/GitHub access permissions.
3. **Execute Request (`Target <= 14 Calendar Days`):** Provide factual copy of stored records, correct inaccuracies, or delete non-essential correspondence (`explaining statutory invoice accounting retention where applicable and third-party WhatsApp/Meta control over copies held outside studio devices`).

---

## 4. Security Incident & IP Takedown Procedure
1. **Containment (`Immediate, < 2 hours`):**
   - Revoke or rotate compromised GitHub PATs, Vercel deploy tokens, Cloudflare API keys, staging passwords, or Client cPanel credentials.
   - Take down compromised staging builds or contested assets immediately (`for copyright/trademark takedowns, hide contested material within 24h while investigating license proof`).
2. **Root-Cause Audit (`2–24 hours`):** Inspect Git commit history (`git log`), Vercel deploy logs, `vercel.json` CSP/headers, and environment variables (`confirm zero secrets pushed`).
3. **Notification & Legal Counsel (`<= 48–72 hours`):**
   - Notify Authorized Adult signatory immediately.
   - If real Client credentials or personal data were exposed on an active Client system/staging host, notify Client promptly in plain language describing what happened, what credentials were rotated, and recommended Client actions (`note: UU PDP Art. 46 / GDPR Art. 33 impose strict breach notification timelines — consult qualified legal counsel immediately if confirmed personal data breach occurs`).
4. **Post-Incident Hardening:** Patch vulnerability, verify MFA/token hygiene, document root cause without deleting audit trail.
