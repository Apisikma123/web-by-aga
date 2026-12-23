> **DRAFT — REQUIRES QUALIFIED LEGAL REVIEW — NOT APPROVED FOR EXECUTION.**  
> Operational security and personal-data incident record aligned with `06_PRIVACY_AND_DATA_PROTECTION_DRAFT.md` and `12_COMPLAINT_AND_INCIDENT_RESPONSE_DRAFT.md`. Consult qualified legal counsel immediately if confirmed personal data exposure occurs under UU PDP No. 27/2022 (`Art. 46`) or GDPR (`Art. 33`) strict notification windows.

# 18 — PRIVACY & SECURITY INCIDENT RECORD TEMPLATE — DRAFT

- **Document Title:** Privacy & Security Incident Assessment Log
- **Unique Reference No.:** `[INC-YYYY-XXX]` | **Project Reference (`if client-specific`):** `[PRJ-YYYY-XXX / Studio-Wide]`
- **Document Version:** `Draft v1.2` | **Incident Opened Date & Time:** `[YYYY-MM-DD HH:MM UTC+7]`
- **Data Context(s) Affected:** `[ ] Context 1 (Web by Aga Site/Inquiry)  [ ] Context 2 (Client Materials/Credentials)  [ ] Context 3 (End-User Data on Client App)`
- **Severity Classification:** `[Critical | High | Medium | Low]`
- **Recorder / Operator:** `[Muhammad Aga Putra / Authorized Adult Rep]`
- **Attached Evidence:** `[Git Commit Hash | Vercel/Server Logs | Revoked Token Confirmation | Client Notice Draft]`

---

## 1. Discovery & Factual Summary *(Preserve Timeline — Never Alter Logs)*
- **Date/Time Discovered & Reported By:** `[YYYY-MM-DD HH:MM — Source]`
- **What Happened (`Verified Facts Only`):** `[Describe affected URL/repo/credential/dataset without speculation]`
- **Categories of Personal Data / Credentials Involved (`if any`):** `[e.g., Temporary staging password, Client CSV contact column, or None — confirm whether hashed/encrypted or plaintext]`
- **Estimated Count of Affected Records / Individuals:** `[Exact verified count or "0 confirmed personal records"]`

## 2. Immediate Containment Actions (`Target < 2 Hours`)
- [ ] Revoked / rotated affected GitHub PATs, deploy keys, API tokens, cPanel/staging passwords at `[HH:MM]`
- [ ] Disabled or isolated affected staging preview / vulnerable endpoint at `[HH:MM]`
- [ ] Verified public repository contains zero pushed `.env` secrets or unencrypted client data
- [ ] Notified Authorized Adult contracting party at `[HH:MM]`

## 3. Regulatory & Client Notification Assessment *(Consult Counsel Before Sending External Statutory Notices)*
- **Client Notification Required (`Context 2 or Context 3 Processor Role`)?** `[ ] Yes (Undue delay target — send factual plain-language notice)  [ ] No`
- **Notice Sent to Client:** `[YYYY-MM-DD HH:MM via Channel]`
- **Statutory Breach Authority Trigger (`UU PDP Art. 46: 3x24h | GDPR Art. 33: 72h`):** `[Assess strictly with qualified counsel & Authorized Adult — record counsel advice date/outcome here]`

## 4. Root-Cause Fix, Verification & Closure
- **Root Cause & Remediation Patch:** `[Commit/config fix summary]`
- **Preventive Control Added:** `[SOP/QA gate improvement]`
- **Closed Date:** `[YYYY-MM-DD]` · **Authorized Adult Sign-Off:** `____________________` Date: `__________`
