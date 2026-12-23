> **INTERNAL DRAFT — NOT LEGALLY REVIEWED**  
> Cross-border Invoice & Payment Terms draft for Web by Aga. Bank/Payoneer details, tax numbers, and KMK accounting rules must be verified by an authorized adult signatory and licensed Konsultan Pajak prior to issuing any live international invoice.

# COMMERCIAL INVOICE & PAYMENT TERMS — INTERNAL DRAFT

- **Invoice Number:** `[INV-YYYY-XXX]`
- **Issue Date:** `[YYYY-MM-DD]`
- **Due Date:** `[YYYY-MM-DD]` *(Net 7 / Net 14 calendar days)*
- **Contract Reference:** `MSA [MSA-YYYY-XXX]` / `SOW [SOW-YYYY-XXX]`

---

## 1. Contracting & Tax Identification

| Issuer (Service Provider) | Bill To (Client) |
|---|---|
| `[Authorized Adult Legal Name / Entity]` | `[Client Legal Entity Name]` |
| Trading As: **Web by Aga** | Attention: `[Representative Name]` |
| Domicile: `[City, Province, Indonesia]` | Address: `[Client Street, City, Country]` |
| Tax ID / Status: `[NPWP — Non-PKP / PKP PEJK Pending Confirmation]` | Client Tax / VAT / ABN / EIN: `[Client Tax ID]` |

---

## 2. Line Items

| Description | SOW Milestone | Quantity | Amount (`[Currency]`) |
|---|---|---|---|
| Web development services rendered from Indonesia for foreign business utilization (`[Service Track & Description]`) | `[M1 50% Kickoff Deposit / M3 50% Final Balance / CR-XXX]` | `1` | `[Amount]` |
| **Indonesian VAT / PPN:** `[N/A — Non-PKP OR 0% PPN Ekspor JKP via PEJK per tax counsel verification]` | — | — | `[0.00]` |
| **Total Payable (Net Received):** | — | — | **`[Total Amount]`** |

---

## 3. Payment Instructions *(Fill Only With Verified Authorized Account Details)*
- **Option A — Direct International Wire (`SWIFT / TT`):**
  - Beneficiary Name: `[Exact Legal Name matching Contracting Party]`
  - Bank Name & Branch: `[Indonesian Bank Name]`
  - Account Number / SWIFT BIC: `[Placeholders — NEVER commit live bank details to public repo]`
  - **Mandatory Instruction:** Select **`OUR`** so sender bears all originating and intermediary correspondent bank charges (`net settlement required`).
- **Option B — Verified Payoneer Request-a-Payment (ACH / Local Transfer):**
  - Remit strictly to verified Payoneer receiving link issued in `[Authorized Adult Legal Name]`.

---

## 4. Standardized Payment Terms & Accounting Notes
1. **Cleared-Funds Requirement:** Engineering kickoff (M1) and source repository transfer / DNS launch (M3) proceed solely upon confirmed **cleared settlement** in the receiving account.
2. **Transfer & FX Costs:** Client bears outbound transfer/intermediary bank charges. Exchange-rate conversion to IDR (at KMK rate) is recorded internally by Provider for Indonesian tax compliance.
3. **Client Jurisdiction Taxes:** Client is responsible for evaluating any local reverse-charge VAT/GST (`EU/UK/AU/SG`) or withholding certification (`Form W-8BEN`, provided separately upon request if eligible).
4. **Late Payment Suspension:** Undisputed amounts overdue `> 7` days permit suspension of work and private staging access per MSA Section 5.2.
