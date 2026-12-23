> **DRAFT — NOT APPROVED FOR EXECUTION — REQUIRES REVIEW BY QUALIFIED LEGAL COUNSEL AND AN AUTHORIZED ADULT.**  
> Financial, payment, invoice, cancellation, and refund procedure aligned strictly to approved `web-by-aga` pricing (`src/data/pricing.ts` & `src/data/en/pricing.ts`). Does not establish a live payment gateway or provide legal/tax advice.

# 05 — PAYMENT, PRICING & REFUND POLICY — DRAFT

---

## 1. Approved Pricing Reference *(Source of Truth Preservation)*

### A. Indonesian Domestic Packages (`IDR` — Unchanged)
- **Website Mini:** **`Rp200.000`** (`jasa Rp99.000 + Pin Maps & QR Rp61.000 + domain .my.id thn-1 Rp40.000 + Cloudflare Static Rp0`)
- **Menu Digital + QR:** **`Rp290.000`** (`jasa Rp250.000 + .my.id Rp40.000`)
- **Booking WhatsApp Lite:** **`Rp390.000`** (`jasa Rp350.000 + .my.id Rp40.000`)
- **Profil Usaha / Website Portofolio / Kost & Rental:** **`Rp490.000`** (`jasa Rp450.000 + .my.id Rp40.000`)
- **Katalog Produk:** **`Rp540.000`** (`jasa Rp500.000 + .my.id Rp40.000`)
- **Paket Digital Lengkap:** **`Rp700.000`** (`jasa Rp660.000 + .my.id Rp40.000`)
- **Custom Web Application:** **`Mulai Rp1.940.000`** tahun pertama (`jasa mulai Rp1.500.000 + .my.id Rp40.000 + Server Pro cPanel Rp400.000/thn`)
- **Domain `.my.id` Tahun Ke-2+ & DNS:** `Rp60.000/tahun` (`hak milik domain penuh atas nama usaha klien`). **Website Care Lite** & **Video Animasi Storytelling** berlabel public `"By Request"` hingga tarif final ditetapkan pemilik.

### B. International Introductory Starting Prices (`USD` — Scope-Bounded Benchmarks)
- **Business Launch Website:** **`$350`** (`1` page, max `6` sections, `2` minor revisions)
- **Business Growth Website:** **`$750`** (`max 5` pages, showcase max `12` projects, `3` minor revisions)
- **Industrial Catalog & RFQ:** **`$1,100`** (`max 25` SKUs, max `5` categories, spec sheet, multi-item RFQ brief, `3` minor revisions)
- **Equipment Rental Website:** **`$1,000`** (`max 20` rental units, max `4` categories, manual availability inquiry, `3` minor revisions)
- **Custom Business Web Application:** **`From $2,500`** (`written Functional Spec & SOW required`; MVP baseline `1` workflow, max `2` roles, max `4` SQL entities)
- **Quotation Rule:** Listed USD figures are introductory starting benchmarks for exact bounded caps, **never** guaranteed flat rates for custom or uncapped projects. Public publication and cross-border contracting remain subject to owner sign-off, authorized adult signatory verification, and qualified legal/currency counsel review (`docs/legal/13_JURISDICTION_REVIEW_MATRIX.md`).

---

## 2. Standard Milestone Payment Procedures
1. **No Online Payment Collection on Website:** `https://web-by-aga.vercel.app` has no integrated card checkout, automated invoice processor, or instant booking lock. All payments occur manually against a written quotation/invoice issued only after authorized party verification.
2. **Initial Deposit (`50%` Kickoff Payment):**
   - **Indonesian Packages:** `50%` calculated from **total agreed first-year package investment** (`e.g., Website Mini Rp200.000 -> DP Rp100.000; Profil Usaha Rp490.000 -> DP Rp245.000; Katalog Produk Rp540.000 -> DP Rp270.000; Digital Lengkap Rp700.000 -> DP Rp350.000`).
   - **International SOWs:** `50%` of agreed SOW total (`Custom Apps may specify 40% / 30% / 30% in written SOW`).
   - **Verification Gate:** Cleared funds (`settlement confirmed in the authorized adult / entity receiving account`) AND verified Client Materials are mandatory before kickoff engineering starts.
3. **Balance Payment (`50%` Prior to Launch & Handover):**
   - Due upon Client's written staging acceptance and **before** production domain cutover, custom cPanel credentials handoff, or final source code repository transfer.
4. **Payment Confirmation & Receipts/Invoices:**
   - Every milestone payment is acknowledged via a numbered draft/issued Invoice/Receipt (`INV-YYYY-XXX`) noting payer, date, amount, currency settled, SOW reference, and remaining balance (`never fabricate official tax registration numbers or unauthorized entity details`).

---

## 3. Third-Party Costs, Domain & Hosting Renewals
- **Separated Billing:** Domain renewals beyond Year 1, paid `.com`/`.id`/`.co.id` extensions, VPS/database hosting (`e.g., Server Pro cPanel Rp400.000/yr` paid `100%` upfront before server activation), paid commercial fonts/stock photography, and paid SaaS APIs are strictly separate from studio build fees.
- **Renewal Responsibility:** Provider sends an optional renewal reminder for Client domains managed on `.my.id` DNS (`Rp60.000/yr`); Client remains responsible for keeping registrar billing current on Client-owned accounts. Unpaid registrar renewals result in third-party domain suspension outside Provider control.

---

## 4. Late Payments & Work Suspension
- Undisputed invoices overdue **`> 7` calendar days** trigger a written reminder giving `48` hours to settle or raise a good-faith written dispute.
- If still unpaid, Provider may suspend engineering work and disable staging preview links until funds clear, without liability for resulting launch delays.
- Where a domain or server was registered strictly from Client's separate infrastructure payment, Provider does not hold Client's pre-paid registered domain name hostage once undisputed infrastructure cost is covered; custom studio deliverables remain held until `100%` final build payment clears.

---

## 5. Cancellation, Proportionate Refund & Dispute Procedures *(Subject to Mandatory Law)*
1. **Cancellation Before Work Starts (`Pre-Kickoff`):** If no engineering work or third-party domain/server purchase has occurred, any mistaken deposit is refunded `100%` less verified bank/transfer reversal fees.
2. **Client Cancellation After Kickoff:**
   - Work stops immediately upon written cancellation notice.
   - Provider issues a transparent written accounting detailing: (a) engineering hours/milestones completed up to cancellation date, and (b) non-recoverable third-party costs already spent for Client (`such as domain registration already executed under Client's name`).
   - If prepaid funds exceed verified completed work plus non-recoverable expenses, the unearned balance is refunded within **`14` business days** to the originating account. Initial deposit covers discovery, reserved studio capacity, and early setup work actually performed; it is **not** forfeited arbitrarily without work justification where mandatory consumer/contract law prohibits punitive forfeitures.
3. **Provider Non-Delivery Fault:** If Provider cannot complete an agreed milestone due to Provider's fault (`excluding force majeure or Client delay > 30 days`), Provider refunds all unearned prepaid milestone amounts for undelivered work within `14` business days.
4. **Disputed Transactions & Chargebacks:**
   - Parties resolve billing discrepancies via written invoice review within `7` business days before initiating bank chargebacks.
   - For any international card/wallet/transfer dispute, Provider preserves signed SOW, milestone staging screenshots, timestamps of client feedback, and written acceptance/delivery records to document verified delivery honestly.

---

## 6. Currency, Bank Fees & Exchange Rates *(International Projects)*
- International invoices state exact currency (`e.g., USD`) and net settlement amount.
- Client selects **`OUR`** wire/transfer instructions (covering sending and intermediary FX fees) unless agreed otherwise in writing, so the net agreed invoice figure settles cleanly.
- Refunds, where owed, are issued in the **original settlement currency** (`or equivalent originating rail`) without assuming speculative FX profit/loss guarantees.
- No live international payout account is published in website code; authorized adult account details are shared privately strictly on an approved invoice after legal/compliance verification.
