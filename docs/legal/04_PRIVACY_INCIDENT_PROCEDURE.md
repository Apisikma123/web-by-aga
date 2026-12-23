> **DRAFT — REQUIRES QUALIFIED LEGAL REVIEW — NOT APPROVED FOR EXECUTION.**  
> **INTERNAL STUDIO PROCEDURE ONLY.** Handles data-subject requests (DSAR), IP takedowns, temporary credential leaks, and UU PDP (`Art. 46`) / GDPR (`Art. 33`) breach assessment.

# 04 — PRIVACY & SECURITY INCIDENT PROCEDURE — DRAFT

## 1. Security Incident & Breach Containment (`Immediate < 2 Hours`)
1. **Contain Immediately:** Revoke/rotate compromised GitHub PATs, Vercel deploy tokens, Cloudflare API keys, staging logins, or Client cPanel passwords (`log timestamp`). Disable exposed staging preview builds if needed.
2. **Audit Scope:** Inspect `git log`, deploy logs, `vercel.json` headers, and confirm public repository contains zero pushed `.env` secrets or live customer dumps.
3. **Notify Authorized Adult & Evaluate Lawful Notice (`<= 24–72 Hours`):**
   - Notify Authorized Adult Contracting Party immediately.
   - If verified Client credentials or live personal data (`Context 2 or Context 3`) were exposed, notify Client in plain language and consult qualified privacy counsel immediately regarding mandatory notification windows (`UU PDP No. 27/2022 Art. 46: 3x24 hours` / `GDPR Art. 33: 72 hours` where applicable).

## 2. Data Subject Request (`DSAR`) Handling (`Target <= 14 Calendar Days`)
1. Verify requester identity matches the WhatsApp number, email, or business account on file.
2. Search verified sources (`confirm web-by-aga.vercel.app itself holds zero inquiry database; check studio WhatsApp chat history, active staging, and project invoicing archives`).
3. Provide requested copy, correction, or deletion (`noting statutory invoice recordkeeping retention and Meta Platforms control over external WhatsApp servers`).

## 3. IP / Portfolio Takedown Handling
- Log copyright/trademark notice within `24` hours; immediately hide contested asset pending license verification; honor any written client request to remove portfolio screenshots/domain references within `48` hours (`01_LEGAL_RISK_REGISTER.md RR-13`).

## 4. Internal Incident Log Template
- **Incident Ref:** `[INC-YYYY-XXX]` | **Date/Time Detected:** `[YYYY-MM-DD HH:MM UTC+7]` | **Affected Context:** `[1 / 2 / 3]`
- **Summary & Affected Records:** `[Verified facts only]` | **Containment Time (`<2h`):** `[HH:MM]`
- **Counsel & Client Notice Log:** `[Notice timestamp + counsel recommendation]` | **Closed By (Authorized Adult):** `[Sign & Date]`
