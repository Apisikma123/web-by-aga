# CROSS-BORDER CURRENCY & TAX COMPLIANCE REVIEW — WEB BY AGA

**Status:** `MANDATORY COMPLIANCE REVIEW DRAFT — NOT LEGAL OR TAX ADVICE`  
**Rule:** USD pricing MUST NOT be published publicly on `web-by-aga.vercel.app`, and international foreign-currency payments MUST NOT be accepted commercially, until the flagged items below are reviewed by a qualified **Indonesian legal counsel** and **licensed Indonesian tax consultant (Konsultan Pajak)**.

---

## 1. Bank Indonesia Rules on Mandatory Use of Rupiah

### Governing Indonesian Law
- **Law No. 7 of 2011 on Currency (*UU Mata Uang*, Art. 21):** Mandates use of Indonesian Rupiah (`IDR`) for every payment transaction, settlement of financial obligations, and other monetary transactions occurring within the territory of the Republic of Indonesia (*NKRI*).
- **Bank Indonesia Regulation No. 17/3/PBI/2015 (*PBI 17/3/PBI/2015*):** Reinforces mandatory cash and non-cash use of Rupiah across Indonesia.
- **Bank Indonesia Circular Letter No. 17/11/DKSP (*SE BI 17/11/DKSP*, June 1, 2015):** Prohibits quoting prices in foreign currency **and prohibits dual quotation (`Rp / USD` side-by-side)** for goods or services offered in Indonesia, **expressly including electronic media, websites, and digital platforms**. Violations carry administrative warnings, fines, payment restriction sanctions, and statutory criminal/civil exposure under UU 7/2011.

### Cross-Border Exception (*Transaksi Perdagangan Internasional*)
- **UU 7/2011 Art. 21(2)(c)** and **PBI 17/3/PBI/2015 Art. 4(c) jo. Art. 8** exempt **international trade transactions** (*kegiatan perdagangan jasa lintas negara* / cross-border supply where services are produced in Indonesia and supplied to a foreign recipient outside Indonesia).
- **Critical Non-Assumption Rule:** Not every foreign-sounding or USD-invoiced deal is automatically exempt. If the client is:
  - an **Indonesian PT / domestic subsidiary / resident company** paying locally for work utilized inside Indonesia, OR
  - an **overseas affiliate contracting through an Indonesian branch/representative**,
  the transaction may be treated as **domestic** and legally required to be quoted, invoiced, and settled in **IDR**.

### Website Display Risk (`/` & `/en/pricing` Accessible From Indonesia)
- Because `web-by-aga.vercel.app` is publicly accessible from Indonesia, publishing public USD starting prices alongside IDR routes (`/id`, `/harga-pembuatan-website`) creates **dual-quotation / territorial compliance risk under SE BI 17/11/DKSP** unless counsel confirms how strict territorial separation applies:
  - `/id` and `/harga-pembuatan-website` are strictly IDR-only for domestic Indonesian clients (`Rp200.000 – Rp1.940.000+`).
  - `/en/pricing` serves international cross-border clients **outside** Indonesia; however, **IP/browser users inside Indonesia can still view `/en/pricing`**.
  - **Hold Decision:** Keep `/en/pricing` in **inquiry-based quotation mode** (no public USD price list) until Indonesian legal counsel confirms in writing whether: (a) USD display on clearly separated `/en/pricing` exclusively for non-Indonesian cross-border engagements complies with PBI 17/3/PBI/2015 & SE BI 17/11/DKSP, or (b) direct quotation in USD should occur strictly inside individual private written Proposals/SOWs issued only to verified foreign-domiciled entities.

---

## 2. Export-of-Services Tax Analysis (Indonesia)

### A. Value Added Tax (*PPN*) — PMK No. 32/PMK.010/2019 (and UU HPP Amendments)
Under **Minister of Finance Regulation No. 32/PMK.010/2019 (Art. 5(2))**, **Information Technology Services**—explicitly including computer system design, **website development**, IT support, and cloud/hosting work—exported outside Indonesia can qualify for **0% VAT (*PPN 0%*)**, ONLY IF **all** substantive and formal conditions are met:
1. Service is produced inside Indonesia and **utilized outside Indonesia** by the foreign client.
2. Service provider holds active **PKP (*Pengusaha Kena Pajak*)** status.
3. Written contract/SOW explicitly specifies service type, scope details, and fee value.
4. Valid proof of cross-border settlement/payment exists.
5. Proper tax documentation is issued (**PEJK / Pemberitahuan Ekspor Jasa Kena Pajak** paired with commercial invoice via DJP / Coretax systems).

**CRITICAL STUDIO REALITY CHECK (PKP vs. Non-PKP):**
- Under Indonesian tax law, businesses with gross annual turnover below **IDR 4.8 billion** generally operate as **Non-PKP** unless they voluntarily elect PKP registration.
- A **Non-PKP** individual/small studio **CANNOT charge Indonesian PPN (neither 11%/12% nor 0% PPN export mechanism)** and cannot issue *Faktur Pajak* or PEJK.
- Confirm exact registration status of the contracting entity/adult before claiming "0% VAT Export" on invoices.

### B. Indonesian Income Tax (*PPh*) — Mandatory Domestic Reporting
Even when foreign clients pay via overseas wire or Payoneer and no Indonesian VAT applies, gross cross-border revenue earned by an Indonesian tax resident remains **worldwide taxable income in Indonesia**:
- **Individual / UMKM Regime (PP 55/2022):** Subject to eligibility, turnover cap (`IDR 500M` non-taxable annual threshold for qualifying individual UMKM; `0.5%` PPh Final up to `IDR 4.8B` within statutory time limits), or
- **Progressive Individual Income Tax (UU PPh Art. 17) / Corporate Income Tax (PT / PT Perorangan):** Net/progressive or statutory corporate tax reporting on annual SPT Tahunan, translated into **IDR using official KMK (*Kurs Menteri Keuangan*)** exchange rate on the relevant transaction/invoice date.

### C. Invoice & Bookkeeping Requirements (Indonesia)
Every cross-border invoice should maintain dual audit hygiene:
- Sequential invoice number, issue date, due date, contracting adult/entity legal name, NPWP/NIK (if applicable for Indonesian tax reporting), client legal name & foreign address/tax ID.
- Clear description tying the invoice to a signed **SOW** (demonstrating service rendered for foreign utilization).
- Dual tracking ledger recording: USD billed amount, gross received amount, intermediary bank/payment-provider fees, net IDR settled, and **KMK tax exchange rate** for SPT reporting.

---

## 3. Foreign Exchange Conversion & Transfer Fees

| Channel / Component | Typical Cost | Tax / Accounting Treatment |
|---|---|---|
| **Intermediary / Correspondent SWIFT Fees** | `$15 – $45 USD` per incoming wire (if `SHA` or `BEN` instruction selected) | Require **`OUR` wire instructions** or factor fee into quote so net milestone equals invoiced total. |
| **Payoneer Receiving & FX Withdrawal** | `~1%` ACH receiving / up to `3%` card + up to `~3%` IDR withdrawal FX markup | Deducted fees recorded as bank/platform expense (or built into international pricing margin); maintain monthly CSV statements. |
| **PayPal Business (ID)** | Commercial cross-border fee + `~3–4%` USD->IDR conversion spread | Record gross revenue before fees vs. platform fee deduction for clean bookkeeping. |
| **FX Fluctuation Risk** | IDR/USD shift between invoice date and settlement date | Fixed quote currency in **USD**; keep quote validity window (`14 days`) on Proposals. |

---

## 4. Client Tax Obligations (B2B vs. B2C & Customer Jurisdiction)

Do **not** assume zero foreign tax or compliance impact across client countries:
1. **United States (B2B Clients):**
   - US B2B clients frequently request **Form W-8BEN** (individual non-US contractor) or **Form W-8BEN-E** (foreign entity) to document non-US status and avoid `30%` US backup/FDAP withholding where services are performed **100% physically outside the US** (in Indonesia).
2. **EU, UK, Australia, Singapore (B2B vs. B2C):**
   - **B2B:** Typically handled by the client under **Reverse Charge / Imported Services GST/VAT** in the client's country (collect client's ABN, VAT ID, or UEN on SOW/Invoice where relevant).
   - **B2C (Individual Consumers):** Cross-border digital/electronically supplied services sold directly to private consumers (`B2C`) can trigger **foreign VAT/GST registration thresholds** in certain jurisdictions (especially if automated/standardized digital products are sold). Custom B2B web development performed manually with human involvement differs from automated SaaS/digital downloads, **but B2B-only positioning & client entity verification significantly lowers B2C digital-tax risk**.

---

## 5. Mandatory Lawyer & Tax Consultant Sign-Off Checklist

Before publishing USD prices publicly or accepting foreign-currency client payments, qualified **Indonesian legal counsel** and a **Konsultan Pajak** must confirm in writing:

- [ ] **Adult Contracting Entity:** Exact legal entity / adult representative (`Muhammad Aga Putra` or authorized adult/PT Perorangan) verified for contractual capacity under Indonesian Civil Code (*KUHPerdata*) and tax/bank onboarding.
- [ ] **SE BI 17/11/DKSP Website Ruling:** Written clearance on whether displaying USD starting prices on `/en/pricing` (distinct from IDR `/harga-pembuatan-website`, restricted to non-Indonesian cross-border B2B clients) is permitted, or whether USD pricing should only appear on geo-targeted / direct-quote B2B proposals.
- [ ] **KLU / NIB Alignment:** Business classification code (KLU/KBLI, e.g., *Aktivitas Pemrograman Komputer* `62019` / *Portal Web* `63122`) matches cross-border software/web development services.
- [ ] **PKP vs. Non-PKP Tax Positioning:** Confirmation of current Non-PKP vs. PKP status, whether `0.5%` PPh Final UMKM (PP 55/2022) or PPh Pasal 17 applies, and proper KMK exchange-rate ledger process.
- [ ] **US W-8BEN / Foreign Withholding Protocol:** Confirmed template and signatory readiness if US/international B2B clients require withholding tax certificates.
- [ ] **Approved Bank / Provider Account:** Formal verification of eligible IDR/USD bank receiving account or compliant Payoneer setup in the authorized contracting party's legal name.
