# PAYMENT & INTERNATIONAL FINANCIAL WORKFLOW — WEB BY AGA

**Status:** `INTERNAL OPERATIONAL EVALUATION — PHASE 3`  
**Mandatory Eligibility & Adult Authority Rule:**
- Never bypass age, KYC identity verification, residency, tax-ID, or provider eligibility terms.
- Any live cross-border commercial contract, merchant/payout account, commercial invoice issuer, tax filing, and contracting responsibility **must be reviewed, owned, and operated in the legal name of an authorized adult (`18+` / legally competent under Indonesian Civil Code)** or duly registered legal entity (`PT` / `PT Perorangan`).
- **Security Rule:** Payment account credentials, bank numbers, API keys, and tax numbers are NEVER hardcoded or committed into public `web-by-aga` website source code.

---

## 1. Provider & Cross-Border Receiving Evaluation (Indonesia-Based)

| Option | Indonesia Availability | Eligibility & Account-Holder Requirements | Fee & FX Conversion Structure | Settlement Timing | Refund / Chargeback / Dispute Handling | Operational Fit for Web by Aga |
|---|---|---|---|---|---|---|
| **1. Direct International SWIFT / TT Wire** (to Indonesian Commercial Bank IDR/USD Account) | **Available** across major Indonesian banks (BCA, Mandiri, BNI, BRI, CIMB Niaga) | Adult Indonesian national (`KTP` + `NPWP`), active bank account in exact contracting party's legal name; business invoices & SOW often requested by compliance for incoming B2B FX wires. | Sender bank wire fee (`$15–$40`) + intermediary bank fee (`$15–$35` if `SHA`/`BEN` instead of **`OUR`**) + bank FX buy-rate spread (`~0.5%–2%` unless received into local USD bank account). | `1–4` business days via SWIFT network. | Wire transfers cannot be unilaterally reversed via card chargeback once settled; refunds require outbound wire (`~$25–$45` bank fee deducted per fault party in MSA). | **Best Primary Option for `$1,500+` B2B & Custom SOWs** when paired with `OUR` wire instruction. |
| **2. Payoneer** (Global Payment Service: USD/EUR/GBP Local Receiving Accounts) | **Available** for Indonesian residents | Must be `18+`, verified `KTP`/passport, local Indonesian bank account in **identical legal name**, invoice/portfolio verification upon KYC review. Strictly prohibits third-party proxies. | Receiving via local US ACH / EU SEPA / UK bank transfer: **~`1%`** (or `$0` from another Payoneer balance); client card payment: up to **`3%`**; withdrawing to Indonesian IDR bank account carries up to **`~3%` FX markup above mid-market**. | `1–3` business days to Payoneer; `1–2` business days withdrawal to Indonesian bank. | Payoneer holds fraud/dispute review rights; card-funded Request-a-Payment carries card chargeback exposure unless client pays via bank transfer/ACH. | **Best Practical Option for `$650–$2,000` B2B Fixed Builds** (US/EU/UK/AU clients pay like a domestic bank transfer). |
| **3. Wise Business / Wise Personal (Indonesia)** | **SEND-ONLY** in Indonesia | Indonesian Wise Business & Personal accounts face regulatory e-money balance restrictions: **CANNOT open local USD/EUR/GBP receiving account details or hold multi-currency balances** inside Wise Indonesia. | N/A for Wise receiving account details. *Workaround:* Overseas clients who already have Wise can send a Wise transfer **directly to the studio's Indonesian IDR bank account** (client pays ~`0.4%–0.8%` Wise send fee; studio receives IDR cleanly at near mid-market rate). | Minutes to `1` business day when client pushes Wise -> Indonesian IDR bank account. | Handled as standard inbound bank transfer (low dispute risk; requires matching exact agreed IDR countervalue or client paying Wise in USD targeted to exact IDR). | **Do NOT advertise a Wise USD wallet.** Accept *inbound Wise-to-IDR/USD bank transfer* initiated by client only. |
| **4. PayPal Business (Indonesia)** | **Available** (with spread/dispute caveats) | `18+` adult, verified Indonesian ID/bank card, exact legal name matching Indonesian bank account. | High cross-border commercial fee (~`4.4% + $0.30` tier depending on account/country) + **`3%–4%` FX spread** on USD->IDR conversion; withdrawal `< IDR 1.5M` costs `IDR 16,000`, `>= IDR 1.5M` `$0` withdrawal fee. | Instant in PayPal (new accounts subject to `21-day` holds); `2–4` business days bank withdrawal. | **High Chargeback & `$15–$30` Dispute Fee Risk** on intangible digital services; Seller Protection rarely covers custom development services automatically without airtight delivery logs. | **Backup / Small Deposits Only — NOT recommended** for `$1,500+` custom builds unless client covers fees and accepts SOW evidence terms. |
| **5. Stripe (Direct Card Checkout)** | **Restricted / Invite-Only in Indonesia** | Standard solo Indonesian freelancers cannot freely open a native Indonesian Stripe account; typically requires eligible foreign entity (e.g., US LLC / SG Pte Ltd) or special regional enterprise approval. | ~`2.9%–3.9% + fixed` + `+1%–2%` international card / FX conversion. | `2–7` days once live (higher reserves for cross-border). | Card dispute fee (`~$15`) per chargeback. | **Not Available Now.** Do not promise Stripe checkout links or build Stripe keys into repo. |

---

## 2. Standard Invoicing, Reconciliation & Tax Record Workflow

1. **Pre-Invoice Gate:** Signed MSA + SOW (plus confirmed legal identity & country of client) must exist before issuing any invoice.
2. **Invoice Issuance:**
   - Generate sequential PDF invoice (`INV-YYYY-XXX`) referencing exact SOW number, milestone (`50% Deposit` or `50% Final Balance`), currency, payment instructions (`OUR` wire or Payoneer ACH), and `7–14` day payment window.
   - Include fee clause: client covers outbound/intermediary transfer fees so exact invoiced amount settles net.
3. **Cleared-Funds Rule:** Work does NOT start (Stage 7) and production repo does NOT transfer (Stage 12) until funds show **Settled / Cleared** inside bank/Payoneer — never on transfer screenshots alone.
4. **Reconciliation & KMK Ledger:** Record inside internal accounting sheet within `24 hours` of settlement:
   - Invoice ID, SOW ID, Client Name & Country
   - Gross Invoiced USD, Intermediary/Provider Fees Deducted, Net USD Received
   - Actual Bank/Payoneer IDR Settlement Amount & Date
   - Official Indonesian Ministry of Finance exchange rate (**KMK**) on transaction date for tax filing
   - Retained bank/Payoneer PDF credit advice for `10-year` tax audit trail.
5. **Refund Procedure:** Partial/unearned refunds (solely under MSA termination clauses) are returned only to the **original originating bank/payment account** (anti-money-laundering hygiene), net of verifiable third-party transfer charges where client-initiated cancellation applies.
