> **INTERNAL DRAFT — NOT LEGALLY REVIEWED**  
> Cookie & Storage Policy draft for `https://web-by-aga.vercel.app`. Do NOT publish until optional analytics/consent controls are verified against active scripts and reviewed by qualified counsel.

# COOKIE & BROWSER STORAGE POLICY — INTERNAL DRAFT

**Last Updated (Draft):** `[Pending Legal Review & Publication Date]`  
**Website:** `https://web-by-aga.vercel.app`

---

## 1. Current Technical Reality (Transparent Disclosure)
Web by Aga operates primarily as a fast static informational website.
- **Zero Authentication or Tracking Ads:** We do NOT use advertising pixels, cross-site retargeting cookies, behavioral profiling, or login session cookies on the public marketing website.
- **Local Form State (`/en/inquiry`):** The project inquiry builder holds typed inputs strictly in volatile React page memory (cleared immediately upon closing or refreshing the tab).
- **Analytics Status (`analytics.ts`):** Google Analytics 4 (`gtag.js`) is **disabled by default** in code unless explicitly enabled via `VITE_GA_MEASUREMENT_ID` at build time. When disabled, no GA4 cookies are placed on your device.

## 2. Categories Planned for Post-Review Analytics (If Enabled in Step 8)

| Storage / Cookie | Provider | Purpose | Trigger Condition | Retention |
|---|---|---|---|---|
| **Consent Preference** (`e.g. wba_cookie_consent`) | Web by Aga (`1st-party localStorage`) | Remembers visitor's choice to accept or decline optional analytics | Saved only when visitor interacts with consent banner | `6–12 months` |
| **`_ga` / `_ga_*`** *(Optional — disabled by default)* | Google Analytics 4 (`anonymize_ip: true`) | Aggregate traffic volume and inquiry-button click diagnostics | **Fires ONLY AFTER explicit Accept click** (in EEA/UK & consent-gated regions) | Up to `14 months` |

## 3. Managing Your Choices
- When optional analytics are enabled, visitors will be able to **Accept** or **Decline** non-essential analytics cookies via the consent banner without losing access to any site pages, pricing info, or project inquiry forms.
- Visitors may also clear or block cookies directly via browser settings (`Chrome`, `Safari`, `Firefox`, `Edge`) at any time.
