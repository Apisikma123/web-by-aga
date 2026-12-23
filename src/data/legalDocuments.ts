export type LegalDocKey = 'en-terms' | 'en-privacy' | 'id-terms' | 'id-privacy';

export interface LegalSection {
  readonly id: string;
  readonly heading: string;
  readonly paragraphs: readonly string[];
  readonly bullets?: readonly string[];
}

export interface LegalDocSpec {
  readonly key: LegalDocKey;
  readonly path: string;
  readonly lang: 'en' | 'id';
  readonly eyebrow: string;
  readonly title: string;
  readonly lead: string;
  readonly draftBadge: string;
  readonly draftNotice: string;
  readonly meta: {
    readonly version: string;
    readonly lastReviewed: string;
    readonly operator: string;
    readonly contactChannelLabel: string;
  };
  readonly sections: readonly LegalSection[];
  readonly relatedLinks: readonly { readonly label: string; readonly to: string }[];
  readonly inquiryCta: { readonly label: string; readonly to: string };
}

export const legalDocuments: Readonly<Record<LegalDocKey, LegalDocSpec>> = {
  'en-terms': {
    key: 'en-terms',
    path: '/en/terms',
    lang: 'en',
    eyebrow: 'Website Terms of Use · Legal & Scope Boundaries',
    title: 'Website Terms of Service (Draft)',
    lead: 'Governs informational browsing, introductory USD scope references, portfolio distinctions, and local brief preparation on https://web-by-aga.vercel.app.',
    draftBadge: 'DRAFT - NOT APPROVED FOR EXECUTION · REQUIRES LEGAL COUNSEL & AUTHORIZED ADULT REVIEW',
    draftNotice:
      'These public terms are published as a structured pre-approval draft for transparency. They do not substitute for advice from qualified legal counsel, claim complete statutory compliance across every foreign jurisdiction, or create a binding project contract.',
    meta: {
      version: 'Draft v1.0',
      lastReviewed: '2026-12-23',
      operator: 'Web by Aga (Lead developer: Muhammad Aga Putra, Indonesia; binding contracts require authorized adult signatory verification)',
      contactChannelLabel: 'Official WhatsApp (wa.me/6285169084136) or Instagram (@website_by_aga)',
    },
    sections: [
      {
        id: 'non-binding-inquiry',
        heading: '1. Informational Use & Non-Binding Inquiry Boundary',
        paragraphs: [
          'Using this website, selecting services on /en/pricing, interacting with demos, or preparing a brief in /en/inquiry does not form an executed service agreement, invoice, payment obligation, or confirmed schedule slot.',
          'All paid engineering engagements commence strictly after written scope confirmation, signed/accepted Statement of Work (SOW) and Master Agreement between legally capable authorized adult representatives, receipt of required Client Materials, and cleared initial milestone payment.',
        ],
      },
      {
        id: 'pricing-caps',
        heading: '2. Introductory USD Pricing vs. Formal Written Quotations',
        paragraphs: [
          'USD figures shown on international pages are scope-bounded introductory starting prices for strictly limited deliverables, never open-ended flat-rate guarantees:',
        ],
        bullets: [
          'Business Launch Website ($350): 1 landing page (max 6 sections), core info, contact CTA, basic technical SEO, 2 minor revisions.',
          'Business Growth Website ($750): max 5 static routes, company profile & showcase (max 12 projects), 3 minor revisions, source handover.',
          'Industrial Catalog & RFQ ($1,100): max 25 SKUs across max 5 categories from structured Client CSV, spec views, multi-item RFQ brief builder, 3 minor revisions. Excludes ERP sync, checkout carts, or self-service admin CMS.',
          'Equipment Rental Website ($1,000): max 20 rental units across max 4 categories, spec cards, rental terms, WhatsApp availability brief builder, 3 minor revisions. Availability is manually confirmed; excludes live inventory tracking or automatic calendar locking.',
          'Custom Business Web Application (From $2,500): quoted strictly via written Functional Specification and SOW (baseline MVP boundary: 1 workflow, max 2 auth roles, max 4 SQL entities). Online card payment checkout is not enabled on this website.',
        ],
      },
      {
        id: 'milestones-refunds',
        heading: '3. Payment Milestones, Cancellations & Proportionate Refunds',
        paragraphs: [
          'Standard international builds settle in 2 stages (50% Initial Deposit upon written SOW execution before kickoff; 50% Final Balance upon staging acceptance before launch and source transfer; custom apps may define milestones such as 40%/30%/30% in SOW). Domain, server, paid font/stock licenses, and bank transfer fees stay separate.',
          'If a confirmed project is canceled after kickoff, engineering stops and an itemized statement of completed work and non-recoverable third-party costs (such as domains already registered under Client ownership) is prepared. Any unearned prepaid balance exceeding verified completed work and committed costs is returned within 14 business days, subject to applicable mandatory law.',
        ],
      },
      {
        id: 'ip-and-portfolio',
        heading: '4. Intellectual Property, Open-Source & Portfolio Accuracy',
        paragraphs: [
          'Clients retain 100% ownership of trademarks, copy, and media they supply and warrant valid permission to publish them. Custom project deliverables assign strictly upon 100% cleared payment under the SOW. Generic studio build utilities remain Web by Aga Background IP (licensed non-exclusively inside delivered sites), while upstream open-source libraries (React, Tailwind, Vite, Lucide, Phosphor Icons) remain subject to their upstream licenses.',
          'Commercial client references (PT. Waja Mulia Indah, Fastclean Cleaning Service, Pratama Tehnik Service) and institutional academic work (Wilmar Buku at donasi-buku.wbi.ac.id) document factual build scope without claiming endorsements or business results. Concept demos (/en/demos/* and /demo/*) use illustrative sample data only.',
        ],
      },
      {
        id: 'warranty-dependencies',
        heading: '5. Bounded 14-Day Bug Warranty & External Dependencies',
        paragraphs: [
          'Completed SOW projects carry a 14-calendar-day post-handover bug-fix window strictly for reproducible defects inside the agreed scope.',
        ],
        bullets: [
          'Excluded from warranty: new features, copy/media swaps requested after launch, client or third-party code edits, and third-party registrar/DNS/Cloudflare/Vercel/WhatsApp outages.',
          'No Outcome Guarantees: Web by Aga makes no promise of #1 search engine rankings, traffic volume, conversion rates, or sales growth.',
          'Not Automatic Ongoing Maintenance: Completed builds are one-time delivery engagements unless a separate ongoing support agreement is agreed in writing.',
        ],
      },
      {
        id: 'liability-disputes',
        heading: '6. Limitation of Liability & Dispute Resolution (Subject to Mandatory Law)',
        paragraphs: [
          'Nothing in these Terms removes liability for fraud, willful misconduct, gross negligence, or consumer/data rights that cannot legally be waived under applicable mandatory law.',
          'Subject to mandatory law, informational pages are provided "as available" without indirect or consequential damages liability. Each party remains independently responsible for obligations legally imposed on that party. Parties agree to attempt 14 calendar days of written good-faith resolution prior to formal escalation under governing law confirmed by qualified counsel.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Privacy Notice (/en/privacy)', to: '/en/privacy' },
      { label: 'Project Process & Handover', to: '/en/process' },
      { label: 'USD Scope & Starting Pricing', to: '/en/pricing' },
      { label: 'Syarat & Ketentuan (Indonesia)', to: '/id/terms' },
    ],
    inquiryCta: {
      label: 'Prepare a Project Brief',
      to: '/en/inquiry',
    },
  },

  'en-privacy': {
    key: 'en-privacy',
    path: '/en/privacy',
    lang: 'en',
    eyebrow: 'Privacy Notice · Actual Data Practices',
    title: 'Website Privacy Notice (Draft)',
    lead: 'Factual disclosure of what information Web by Aga collects on https://web-by-aga.vercel.app, how the WhatsApp Project Brief Builder handles your inputs, and how privacy requests work.',
    draftBadge: 'DRAFT - NOT APPROVED FOR EXECUTION · REQUIRES LEGAL COUNSEL & AUTHORIZED ADULT REVIEW',
    draftNotice:
      'This notice reflects audited website code behavior as of 2026-12-23 and requires review by qualified privacy counsel and an authorized adult operator prior to claiming full cross-border regulatory certification.',
    meta: {
      version: 'Draft v1.0',
      lastReviewed: '2026-12-23',
      operator: 'Web by Aga (Muhammad Aga Putra, Indonesia; legal/privacy administration subject to Authorized Adult confirmation)',
      contactChannelLabel: 'Official WhatsApp (wa.me/6285169084136) or Instagram (@website_by_aga)',
    },
    sections: [
      {
        id: 'what-we-collect',
        heading: '1. Data Collected & Why Each Field Is Requested',
        paragraphs: [
          'The international brief builder (/en/inquiry) requests only practical scoping details so Web by Aga can review feasibility and prepare an honest quotation:',
        ],
        bullets: [
          'Required Fields: Name (to address you cleanly), Country (time-zone and currency scoping), Service Track (matching scope caps), and Project Description (understanding pages, SKUs, fleet units, or workflows).',
          'Optional Fields: Business Name, Work Email, Budget, and Expected Timeline (omitted from your brief unless you choose to provide them).',
          'Concept Demo Forms (/en/demos/*): Sample inputs stay strictly local in browser memory to format preview WhatsApp briefs and demonstrate B2B UX.',
        ],
      },
      {
        id: 'whatsapp-flow',
        heading: '2. How Data Moves From Browser to WhatsApp',
        paragraphs: [
          'There is no active /api/inquiry email server endpoint, no contact database on this static website, and no automated transmission of form inputs in the background. While typing, your text stays in temporary React state inside your own browser tab and disappears on refresh.',
          'When you click "Continue to WhatsApp", the app encodes your brief (up to 1,950 URL-safe characters) into an HTTPS https://wa.me/6285169084136?text=... link and opens WhatsApp. You review the text inside WhatsApp and manually decide whether to press Send. Clicking "Copy Project Brief" copies plain text locally to your clipboard.',
          'Once you manually send a message in WhatsApp, your message is processed by WhatsApp (Meta Platforms) under Meta Terms and Privacy Policy and received on our operator messaging account. We do not claim end-to-end server auto-deletion for external WhatsApp chat logs.',
        ],
      },
      {
        id: 'hosting-analytics-storage',
        heading: '3. Hosting Logs, Cookies & Conditional Analytics',
        paragraphs: [
          'Static hosting infrastructure (Vercel Inc.) automatically logs standard HTTP connection data (IP address, user-agent, requested URL, timestamp) for uptime, HTTPS delivery, and security defense.',
          'Optional Google Analytics 4 (src/lib/analytics.ts) is disabled by default unless an owner-supplied VITE_GA_MEASUREMENT_ID is explicitly active at build time, configured with anonymize_ip: true and zero personal inquiry text inside event payloads. No advertising or retargeting pixels operate on the site.',
          'Only one demonstration route (/demo/custom-app on the Indonesian demo list) stores illustrative placeholder sample items locally in browser localStorage with a built-in Reset action.',
        ],
      },
      {
        id: 'retention-security-transfers',
        heading: '4. Retention, Security & Cross-Border Handling',
        paragraphs: [
          'Because we operate remotely from Indonesia using global infrastructure (Vercel CDN and WhatsApp/Meta), HTTPS inquiry traffic may cross international borders under those third-party providers safeguards and Indonesian Law No. 27/2022 (UU PDP) principles.',
          'Voluntary WhatsApp inquiry messages not leading to an active SOW are targeted for periodic manual review (up to 12 months unless earlier deletion is requested). Active engagement invoices and agreements are retained per applicable commercial recordkeeping rules. Temporary developer staging or cPanel credentials created during builds are rotated or deleted within 7 calendar days after Final Handover.',
          'Security measures include static zero-database site architecture, security headers in vercel.json (HTTPS upgrade, X-Content-Type-Options, SAMEORIGIN, strict Permissions-Policy), zero secrets in repository source, and account MFA.',
        ],
      },
      {
        id: 'rights-requests',
        heading: '5. Your Data Requests, Breach Response & Contact',
        paragraphs: [
          'Subject to applicable privacy law, you may request access to, correction of, or deletion of inquiry or project correspondence held by Web by Aga by contacting official WhatsApp (wa.me/6285169084136) or Instagram (@website_by_aga). Suspected security incidents affecting staging or project files trigger immediate credential rotation and prompt notification per our incident response procedure.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Website Terms of Service (/en/terms)', to: '/en/terms' },
      { label: 'Project Brief Builder (/en/inquiry)', to: '/en/inquiry' },
      { label: 'Process & Handover', to: '/en/process' },
      { label: 'Kebijakan Privasi (Indonesia)', to: '/id/privacy' },
    ],
    inquiryCta: {
      label: 'Prepare a Project Brief',
      to: '/en/inquiry',
    },
  },

  'id-terms': {
    key: 'id-terms',
    path: '/id/terms',
    lang: 'id',
    eyebrow: 'Ketentuan Layanan · Batasan Ruang Lingkup & Pembayaran',
    title: 'Syarat & Ketentuan Website (Draf)',
    lead: 'Penjelasan transparan mengenai penggunaan situs web-by-aga.vercel.app/id, sifat estimasi kalkulator, paket harga resmi, skema 50/50, revisi, dan garansi bug 14 hari.',
    draftBadge: 'DRAF - BELUM DISETUJUI SEBAGAI DOKUMEN HUKUM FINAL · MEMERLUKAN TINJAUAN HUKUM & PIHAK DEWASA BERWENANG',
    draftNotice:
      'Halaman ini disusun untuk keterbukaan informasi dan kesesuaian operasional. Draf ini belum ditinjau oleh konsultan hukum independen, tidak menjamin kekebalan hukum, dan perjanjian kerja resmi tetap wajib disepakati tertulis oleh pihak dewasa yang berwenang.',
    meta: {
      version: 'Draft v1.0',
      lastReviewed: '2026-12-23',
      operator: 'Web by Aga (Muhammad Aga Putra, Indonesia; penandatanganan perjanjian resmi & akun pembayaran oleh pihak dewasa berwenang)',
      contactChannelLabel: 'WhatsApp Resmi (wa.me/6285169084136) atau Instagram (@website_by_aga)',
    },
    sections: [
      {
        id: 'batas-penawaran-id',
        heading: '1. Informasi Website Bukan Kontrak Otomatis',
        paragraphs: [
          'Membuka halaman layanan, mencoba kalkulator paket di /id atau /harga-pembuatan-website, maupun mengirim pesan awal via WhatsApp belum merupakan kontrak kerja mengikat, penagihan otomatis, ataupun penguncian jadwal pengerjaan.',
          'Pengerjaan website hanya dimulai setelah kebutuhan, batas jumlah item/halaman, harga total tahun pertama, dan target jadwal disepakati tertulis serta DP 50% terverifikasi masuk.',
        ],
      },
      {
        id: 'harga-dan-50-50-id',
        heading: '2. Harga Paket Resmi & Skema Pembayaran 50/50',
        paragraphs: [
          'Seluruh total paket siap online tahun pertama berikut mencakup domain .my.id (Rp40.000) + Cloudflare Static (Rp0), kecuali Custom Web Application yang wajib Server Pro cPanel (Rp400.000/thn):',
        ],
        bullets: [
          'Website Mini Rp200.000 (jasa Rp99.000 + Pin Maps & QR Rp61.000 + .my.id Rp40.000) -> DP awal Rp100.000 + pelunasan Rp100.000.',
          'Menu Digital + QR Rp290.000 (maks. 25 item + QR meja, bukan Pin Maps) -> DP Rp145.000 + pelunasan Rp145.000.',
          'Booking WhatsApp Lite Rp390.000 (maks. 8 layanan; kirim pengajuan WA, tidak mengunci slot otomatis di database) -> DP Rp195.000 + pelunasan Rp195.000.',
          'Profil Usaha / Website Portofolio / Kost & Rental Rp490.000 -> DP Rp245.000 + pelunasan Rp245.000.',
          'Katalog Produk Rp540.000 (maks. 20 produk awal, tanpa checkout/stok ERP otomatis) -> DP Rp270.000 + pelunasan Rp270.000.',
          'Paket Digital Lengkap Rp700.000 (multi-bagian, maks. 15 proyek, Maps & QR, Favicon, OG, Logo Profesional Rp0, 4x revisi minor; belum termasuk SEO & form booking) -> DP Rp350.000 + pelunasan Rp350.000.',
          'Custom Web Application mulai Rp1.940.000 (wajib Server Pro cPanel Rp400.000/thn + .my.id Rp40.000) berdasarkan spesifikasi tertulis.',
          'Perpanjangan domain .my.id + pengelolaan DNS mulai tahun ke-2 adalah Rp60.000/tahun; hak milik domain penuh milik klien.',
        ],
      },
      {
        id: 'revisi-batal-refund-id',
        heading: '3. Kuota Revisi, Perubahan Lingkup & Pembatalan',
        paragraphs: [
          'Paket standar mendapat 2 putaran revisi minor gratis (4 putaran pada Paket Digital Lengkap), maksimal 3 poin ubahan teks, foto, atau warna ringan per putaran. Penambahan halaman, perubahan tata letak total, atau fitur baru dihitung melalui kesepakatan tambahan tertulis atau add-on resmi.',
          'Jika terjadi pembatalan setelah pengerjaan dimulai, pengerjaan dihentikan dan dihitung secara proporsional atas tahapan kerja yang sudah diselesaikan serta biaya pihak ketiga yang telah dibayarkan (misalnya pembelian domain atas nama klien). Sisa dana yang belum terpakai dikembalikan lewat jalur pembayaran asal sesuai hukum yang berlaku.',
        ],
      },
      {
        id: 'garansi-bug-dan-batas-id',
        heading: '4. Garansi Bug 14 Hari, Kepemilikan Kode & Batas Tanggung Jawab',
        paragraphs: [
          'Setelah pelunasan 100% dan serah terima, klien menerima source code / file website lengkap (akses cPanel khusus hosting cPanel berbayar) serta garansi perbaikan bug teknis selama 14 hari kalender dalam ruang lingkup yang disepakati.',
          'Garansi 14 hari tidak mencakup fitur baru, perubahan isi pasca-tayang, kerusakan akibat modifikasi mandiri/pihak luar, atau gangguan layanan pihak ketiga (registrar domain, Cloudflare, Vercel, WhatsApp). Web by Aga tidak menjanjikan peringkat #1 Google maupun jaminan kenaikan omzet.',
          'Ketentuan ini tidak menghilangkan tanggung jawab hukum atas kesengajaan, penipuan, atau hak wajib konsumen yang dilindungi peraturan perundang-undangan Indonesia.',
        ],
      },
      {
        id: 'demo-dan-klien-id',
        heading: '5. Pemisahan Proyek Klien Nyata vs 20 Demo Konsep',
        paragraphs: [
          'Seluruh 20 halaman /demo/* (termasuk AgaOps Portal) adalah simulasi contoh data konsep semata. Proyek klien aktif berdomain resmi (Fastclean Cleaning Service, Pratama Tehnik Service, PT. Waja Mulia Indah) dan proyek institusi/PKL (Wilmar Buku) ditampilkan secara faktual sesuai pengerjaan yang dilakukan.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Kebijakan Privasi (/id/privacy)', to: '/id/privacy' },
      { label: 'Daftar Harga & Kalkulator', to: '/harga-pembuatan-website' },
      { label: 'Tentang & Proyek Nyata', to: '/tentang' },
      { label: 'Terms of Service (English)', to: '/en/terms' },
    ],
    inquiryCta: {
      label: 'Lihat Harga & Hitung di Kalkulator',
      to: '/harga-pembuatan-website#kalkulator',
    },
  },

  'id-privacy': {
    key: 'id-privacy',
    path: '/id/privacy',
    lang: 'id',
    eyebrow: 'Kebijakan Privasi · Praktik Data Aktual Website',
    title: 'Kebijakan Privasi Website (Draf)',
    lead: 'Penjelasan faktual mengenai cara data Anda ditangani di situs web-by-aga.vercel.app/id, penggunaan kalkulator estimasi, dan pengiriman pesan ke WhatsApp resmi Web by Aga.',
    draftBadge: 'DRAF - BELUM DISETUJUI SEBAGAI DOKUMEN HUKUM FINAL · MEMERLUKAN TINJAUAN HUKUM & PIHAK DEWASA BERWENANG',
    draftNotice:
      'Kebijakan ini mencerminkan kondisi teknis website per 2026-12-23. Draf ini memerlukan tinjauan konsultan hukum dan pihak dewasa yang berwenang sebelum dinyatakan memenuhi seluruh kepatuhan hukum formal.',
    meta: {
      version: 'Draft v1.0',
      lastReviewed: '2026-12-23',
      operator: 'Web by Aga (Muhammad Aga Putra, Indonesia)',
      contactChannelLabel: 'WhatsApp Resmi (wa.me/6285169084136) atau Instagram (@website_by_aga)',
    },
    sections: [
      {
        id: 'data-dikumpulkan-id',
        heading: '1. Informasi yang Ditangani di Situs Indonesia',
        paragraphs: [
          'Halaman Indonesia (/id, /harga-pembuatan-website, /jasa-*) bersifat statis tanpa database pendaftaran akun maupun formulir server.',
        ],
        bullets: [
          'Kalkulator Paket & Add-On: Pilihan paket, domain, hosting, dan add-on diproses sementara di memori browser Anda hanya untuk menghitung total estimasi dan menyusun teks pesan WhatsApp.',
          'Tautan Konsultasi WhatsApp: Ketika Anda menekan tombol Konsultasi WhatsApp, browser membuka tautan resmi https://wa.me/6285169084136?text=... agar Anda bisa memeriksa isi pesan dan mengirimkannya sendiri secara manual di aplikasi WhatsApp.',
          'Demo Custom App (/demo/custom-app): Menyimpan data contoh sementara hanya di penyimpanan lokal browser (localStorage) sebagai ilustrasi antarmuka aplikasi.',
        ],
      },
      {
        id: 'pihak-luar-dan-log-id',
        heading: '2. Log Infrastruktur & Layanan Pihak Ketiga',
        paragraphs: [
          'Penyedia hosting statis (Vercel) mencatat log koneksi standar (alamat IP, jenis browser, URL, waktu akses) untuk keamanan dan ketersediaan jaringan sesuai kebijakan penyedia. Website tidak menjalankan piksel pelacak iklan.',
          'Google Analytics 4 (src/lib/analytics.ts) dalam kondisi nonaktif bawaan kecuali variabel VITE_GA_MEASUREMENT_ID diaktifkan pengelola saat build (dengan pengaturan anonymize_ip: true dan tanpa mengirim nama/kontak pribadi ke payload event).',
          'Setelah Anda menekan tombol Kirim di aplikasi WhatsApp, percakapan tunduk pada ketentuan privasi WhatsApp / Meta Platforms serta tersimpan di akun komunikasi layanan Web by Aga.',
        ],
      },
      {
        id: 'retensi-dan-hak-id',
        heading: '3. Penyimpanan, Keamanan & Permintaan Data',
        paragraphs: [
          'Kami tidak menjual atau menyewakan informasi kontak calon klien kepada pihak ketiga. Riwayat chat konsultasi disimpan seperlunya untuk keperluan penawaran harga, pengerjaan proyek tertulis, atau arsip transaksi yang sah.',
          'Akses admin sementara atau kredensial server yang dibuat selama pengerjaan situs klien dirotasi atau dihapus dalam 7 hari kalender setelah serah terima selesai.',
          'Untuk permintaan akses, koreksi, atau penghapusan data korespondensi proyek, Anda dapat menghubungi WhatsApp resmi Web by Aga (wa.me/6285169084136) atau Instagram @website_by_aga.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Syarat & Ketentuan (/id/terms)', to: '/id/terms' },
      { label: 'Daftar Harga & Kalkulator', to: '/harga-pembuatan-website' },
      { label: 'Tentang Web by Aga', to: '/tentang' },
      { label: 'Privacy Notice (English)', to: '/en/privacy' },
    ],
    inquiryCta: {
      label: 'Lihat Harga & Hitung Paket',
      to: '/harga-pembuatan-website',
    },
  },
};
