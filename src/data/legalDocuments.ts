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
    eyebrow: 'Website Terms of Use · Global Scope & Boundaries',
    title: 'Website Terms of Service (Draft)',
    lead: 'Governs informational browsing, introductory USD scope references, cross-industry solution categories, portfolio distinctions, and local brief preparation on https://web-by-aga.vercel.app.',
    draftBadge: 'DRAFT - REQUIRES QUALIFIED LEGAL REVIEW - NOT APPROVED FOR EXECUTION.',
    draftNotice:
      'These public terms are published as a structured pre-approval draft for transparency. They do not substitute for advice from qualified legal counsel, claim complete statutory compliance across every foreign jurisdiction, promise immunity from lawsuits, or create a binding project contract.',
    meta: {
      version: 'Draft v1.1',
      lastReviewed: '2026-12-23',
      operator: 'Web by Aga (Lead developer: Muhammad Aga Putra, Indonesia; binding contracts and payment arrangements require an authorized adult signatory or registered entity)',
      contactChannelLabel: 'Official WhatsApp (wa.me/6285169084136) or Instagram (@website_by_aga)',
    },
    sections: [
      {
        id: 'non-binding-inquiry',
        heading: '1. Global Scope & Non-Binding Inquiry Boundary',
        paragraphs: [
          'Web by Aga serves businesses worldwide across industries and sizes, from solo founders, retail, hospitality, professional services, and ecommerce brands to specialized B2B, industrial, and enterprise projects. Indonesia is one market, not the limit of service.',
          'Using this website, selecting solutions on /en/services or /en/pricing, interacting with demos, or preparing a brief in /en/inquiry does not form an executed service agreement, invoice, payment obligation, or confirmed schedule slot.',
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
        id: 'complex-regulated-projects',
        heading: '3. Complex & Regulated Feature Assessment',
        paragraphs: [
          'Listing solution categories (such as booking systems, ecommerce stores, healthcare/wellness sites, user accounts, or financial workflows) does not mean complex features are included in standard static packages.',
          'Projects involving live booking locks, online payments, user accounts, ecommerce checkout, healthcare/wellness data, financial flows, or sensitive personal data require additional technical, security, privacy, and legal assessment before any quotation or build begins.',
        ],
      },
      {
        id: 'milestones-refunds',
        heading: '4. Payment Milestones, Cancellations & Proportionate Refunds',
        paragraphs: [
          'Standard international builds settle in 2 stages (50% Initial Deposit upon written SOW execution before kickoff; 50% Final Balance upon staging acceptance before launch and source transfer; custom apps may define milestones such as 40%/30%/30% in SOW). Domain, server, paid font/stock licenses, and bank transfer fees stay separate.',
          'If a confirmed project is canceled after kickoff, engineering stops and an itemized statement of completed work and non-recoverable third-party costs (such as domains already registered under Client ownership) is prepared. Any unearned prepaid balance exceeding verified completed work and committed costs is returned within 14 business days, subject to applicable mandatory law.',
        ],
      },
      {
        id: 'ip-and-portfolio',
        heading: '5. Intellectual Property, Open-Source & Portfolio Accuracy',
        paragraphs: [
          'Clients retain 100% ownership of trademarks, copy, and media they supply and warrant valid permission to publish them. Custom project deliverables assign strictly upon 100% cleared payment under the SOW. Generic studio build utilities remain Web by Aga Background IP (licensed non-exclusively inside delivered sites), while upstream open-source libraries (React, Tailwind, Vite, Lucide, Phosphor Icons) remain subject to their upstream licenses.',
          'Commercial client references (PT. Waja Mulia Indah, Fastclean Cleaning Service, Pratama Tehnik Service) and institutional academic work (Wilmar Buku at donasi-buku.wbi.ac.id) document factual build scope without claiming endorsements or business results. Specialized B2B/industrial concept demos (/en/demos/* and /demo/*) illustrate selected capabilities using sample data only.',
        ],
      },
      {
        id: 'warranty-dependencies',
        heading: '6. Bounded 14-Day Bug Warranty & External Dependencies',
        paragraphs: [
          'Completed SOW projects carry a 14-calendar-day post-handover bug-fix window strictly for reproducible defects inside the agreed scope.',
        ],
        bullets: [
          'Excluded from warranty: new features, copy/media swaps requested after launch, client or third-party code edits, and third-party registrar/DNS/Cloudflare/Vercel/payment/WhatsApp outages.',
          'No Outcome Guarantees: Web by Aga makes no promise of #1 search engine rankings, traffic volume, conversion rates, or sales growth.',
          'Not Automatic Ongoing Maintenance: Completed builds are one-time delivery engagements unless a separate ongoing support agreement is agreed in writing.',
        ],
      },
      {
        id: 'liability-disputes',
        heading: '7. Limitation of Liability & Dispute Resolution (Subject to Mandatory Law)',
        paragraphs: [
          'Nothing in these Terms removes liability for fraud, willful misconduct, gross negligence, or consumer/data rights that cannot legally be waived under applicable mandatory law.',
          'Subject to mandatory law, informational pages are provided "as available" without indirect or consequential damages liability. Each party remains independently responsible for obligations legally imposed on that party. Parties agree to attempt 14 calendar days of written good-faith resolution prior to formal escalation under governing law confirmed by qualified counsel.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Privacy Notice (/en/privacy)', to: '/en/privacy' },
      { label: '10 Solution Categories (/en/services)', to: '/en/services' },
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
    eyebrow: 'Privacy Notice · Three Data Contexts & Actual Technical Flow',
    title: 'Website Privacy Notice (Draft)',
    lead: 'Factual disclosure covering (1) Web by Aga website & inquiry data, (2) project materials supplied by clients, and (3) end-user data collected by websites built for clients.',
    draftBadge: 'DRAFT - REQUIRES QUALIFIED LEGAL REVIEW - NOT APPROVED FOR EXECUTION.',
    draftNotice:
      'This notice reflects audited website code behavior as of 2026-12-23 and requires review by qualified privacy counsel and an authorized adult operator. Publishing a Privacy Policy alone does not make a website legally compliant.',
    meta: {
      version: 'Draft v1.1',
      lastReviewed: '2026-12-23',
      operator: 'Web by Aga (Muhammad Aga Putra, Indonesia; legal/privacy administration subject to Authorized Adult confirmation)',
      contactChannelLabel: 'Official WhatsApp (wa.me/6285169084136) or Instagram (@website_by_aga)',
    },
    sections: [
      {
        id: 'three-data-contexts',
        heading: '1. Context 1: Data Web by Aga Collects From Website Visitors & Inquiries',
        paragraphs: [
          'The international brief builder (/en/inquiry) requests only practical scoping details so Web by Aga can review feasibility and prepare an honest quotation:',
        ],
        bullets: [
          'Required Fields: Name (to address you cleanly), Country (time-zone and currency scoping), Service Category (matching scope caps), and Project Description (understanding pages, products, bookings, or workflows).',
          'Optional Fields: Business Name, Work Email, Budget, and Expected Timeline (omitted from your brief unless you choose to provide them).',
          'Concept Demo Forms (/en/demos/*): Sample inputs stay strictly local in browser memory to format preview WhatsApp briefs.',
        ],
      },
      {
        id: 'whatsapp-flow',
        heading: '2. Browser-to-WhatsApp Flow, Hosting Logs & Analytics',
        paragraphs: [
          'There is no active /api/inquiry email server endpoint, no contact database on this static website, and no automated transmission of form inputs in the background. While typing, text stays in temporary React state inside your browser tab and clears on refresh.',
          'When you click "Continue to WhatsApp", the app encodes your brief (up to 1,950 URL-safe characters) into an HTTPS https://wa.me/6285169084136?text=... link and opens WhatsApp. You review the text inside WhatsApp and manually decide whether to press Send. Once sent, correspondence is processed by WhatsApp (Meta Platforms) under Meta Terms and Privacy Policy.',
          'Static hosting infrastructure (Vercel Inc.) logs standard HTTP connection data (IP address, user-agent, requested URL, timestamp) for uptime, HTTPS delivery, and security defense. Optional Google Analytics 4 (src/lib/analytics.ts) is disabled by default unless VITE_GA_MEASUREMENT_ID is set at build time (anonymize_ip: true, zero inquiry PII). No ad-retargeting pixels operate. Only demo /demo/custom-app stores sample items locally in localStorage.',
        ],
      },
      {
        id: 'client-project-materials',
        heading: '3. Context 2: Data & Materials Supplied by Clients During Development',
        paragraphs: [
          'Clients supply business profiles, spreadsheets, imagery, brand assets, and temporary registrar or hosting access needed solely to complete the contracted SOW.',
          'Web by Aga treats non-public commercial materials and staging credentials confidentially, restricts use to contracted delivery, and rotates or removes temporary developer staging/server access credentials within 7 calendar days after Final Handover.',
        ],
      },
      {
        id: 'client-website-end-users',
        heading: '4. Context 3: Personal Data Collected by Client-Built Websites',
        paragraphs: [
          'When Web by Aga builds a website, booking flow, ecommerce store, or custom application for a client business, that client business operates as the primary party responsible for personal data collected from its own visitors and customers.',
          'Having a Privacy Policy page alone does not automatically satisfy applicable privacy laws. Before launching forms, accounts, ecommerce, healthcare/wellness, or financial data collection, clients remain responsible for:',
        ],
        bullets: [
          'Publishing accurate privacy notices and obtaining lawful user consent where required in their target markets.',
          'Minimizing collection form fields, defining retention/deletion schedules, and responding to end-user data rights requests.',
          'Maintaining security controls, verifying third-party SaaS/analytics/payment processors, and handling data incident notifications.',
          'Confirming in writing whether a dedicated Data Processing Agreement (DPA) or additional privacy assessment is needed before loading live personal data into staging or production.',
        ],
      },
      {
        id: 'retention-rights',
        heading: '5. Retention, Security, Cross-Border Handling & Requests',
        paragraphs: [
          'Because Web by Aga operates remotely from Indonesia using global infrastructure (Vercel CDN and WhatsApp/Meta), HTTPS traffic may cross international borders under those providers safeguards and Indonesian Law No. 27/2022 (UU PDP) principles.',
          'Unconverted WhatsApp inquiry messages are targeted for periodic manual review (up to 12 months unless earlier deletion is requested). Active engagement invoices and agreements are retained per applicable recordkeeping rules. Security measures include static zero-database hosting, strict security headers in vercel.json, zero secrets in git, and operator MFA. We do not claim end-to-end auto-deletion for external WhatsApp servers.',
          'Request access, correction, or deletion of past inquiry/project correspondence via official WhatsApp (wa.me/6285169084136) or Instagram (@website_by_aga). Suspected incidents trigger immediate credential rotation and prompt escalation per our incident procedure.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Website Terms of Service (/en/terms)', to: '/en/terms' },
      { label: 'Project Brief Builder (/en/inquiry)', to: '/en/inquiry' },
      { label: '10 Solution Categories (/en/services)', to: '/en/services' },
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
    eyebrow: 'Ketentuan Layanan · Cakupan Global, Paket & Batasan',
    title: 'Syarat & Ketentuan Website (Draf)',
    lead: 'Penjelasan transparan mengenai cakupan lintas industri Web by Aga, sifat estimasi kalkulator, paket resmi Indonesia, skema 50/50, revisi, dan garansi bug 14 hari.',
    draftBadge: 'DRAF - MEMERLUKAN TINJAUAN HUKUM BERKUALIFIKASI - BELUM DISETUJUI UNTUK EKSEKUSI.',
    draftNotice:
      'Halaman ini disusun untuk keterbukaan informasi dan kesesuaian operasional. Draf ini belum ditinjau oleh konsultan hukum independen, tidak menjamin kekebalan hukum, dan perjanjian kerja resmi tetap wajib disepakati tertulis oleh pihak dewasa yang berwenang.',
    meta: {
      version: 'Draft v1.1',
      lastReviewed: '2026-12-23',
      operator: 'Web by Aga (Muhammad Aga Putra, Indonesia; penandatanganan perjanjian resmi & akun pembayaran oleh pihak dewasa berwenang)',
      contactChannelLabel: 'WhatsApp Resmi (wa.me/6285169084136) atau Instagram (@website_by_aga)',
    },
    sections: [
      {
        id: 'batas-penawaran-id',
        heading: '1. Cakupan Bisnis & Informasi Website Bukan Kontrak Otomatis',
        paragraphs: [
          'Web by Aga melayani beragam jenis dan skala usaha (UMKM, retail, kuliner, kesehatan sesuai regulasi, jasa profesional, startup, e-commerce, B2B/industri, hingga perusahaan besar) di Indonesia maupun internasional secara jarak jauh.',
          'Membuka halaman layanan, mencoba kalkulator paket di /id atau /harga-pembuatan-website, maupun mengirim pesan awal via WhatsApp belum merupakan kontrak kerja mengikat, penagihan otomatis, ataupun penguncian jadwal pengerjaan. Pengerjaan proyek hanya dimulai setelah kesepakatan tertulis disetujui pihak dewasa berwenang dan DP 50% terverifikasi masuk.',
        ],
      },
      {
        id: 'harga-dan-50-50-id',
        heading: '2. Harga Paket Resmi Indonesia & Skema Pembayaran 50/50',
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
          'Custom Web Application mulai Rp1.940.000 (wajib Server Pro cPanel Rp400.000/thn + .my.id Rp40.000) berdasarkan spesifikasi tertulis. Fitur kompleks/teregulasi (booking terkunci, e-commerce, pembayaran online, akun pengguna, data kesehatan/keuangan) memerlukan asesmen teknis, keamanan, privasi, dan hukum tambahan.',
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
          'Garansi 14 hari tidak mencakup fitur baru, perubahan isi pasca-tayang, kerusakan akibat modifikasi mandiri/pihak luar, atau gangguan layanan pihak ketiga (registrar domain, Cloudflare, Vercel, penyedia pembayaran, maupun WhatsApp). Web by Aga tidak menjanjikan peringkat #1 Google maupun jaminan kenaikan omzet.',
          'Ketentuan ini tidak menghilangkan tanggung jawab hukum atas kesengajaan, penipuan, atau hak wajib konsumen yang dilindungi peraturan perundang-undangan Indonesia.',
        ],
      },
      {
        id: 'demo-dan-klien-id',
        heading: '5. Pemisahan Proyek Klien Nyata vs 20 Demo Konsep',
        paragraphs: [
          'Seluruh 20 halaman /demo/* (termasuk AgaOps Portal) adalah simulasi contoh data konsep semata untuk memperlihatkan kemampuan desain dan fitur. Proyek klien aktif berdomain resmi (Fastclean Cleaning Service, Pratama Tehnik Service, PT. Waja Mulia Indah) dan proyek institusi/PKL (Wilmar Buku) ditampilkan secara faktual sesuai pengerjaan yang dilakukan.',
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
    eyebrow: 'Kebijakan Privasi · Tiga Konteks Data & Praktik Aktual',
    title: 'Kebijakan Privasi Website (Draf)',
    lead: 'Penjelasan faktual mengenai (1) data pengunjung situs Web by Aga, (2) materi proyek yang diberikan klien, dan (3) data pelanggan akhir pada website milik klien.',
    draftBadge: 'DRAF - MEMERLUKAN TINJAUAN HUKUM BERKUALIFIKASI - BELUM DISETUJUI UNTUK EKSEKUSI.',
    draftNotice:
      'Kebijakan ini mencerminkan kondisi teknis website per 2026-12-23 dan memerlukan tinjauan konsultan hukum serta pihak dewasa berwenang. Keberadaan Kebijakan Privasi saja tidak otomatis membuat suatu website patuh hukum secara penuh.',
    meta: {
      version: 'Draft v1.1',
      lastReviewed: '2026-12-23',
      operator: 'Web by Aga (Muhammad Aga Putra, Indonesia)',
      contactChannelLabel: 'WhatsApp Resmi (wa.me/6285169084136) atau Instagram (@website_by_aga)',
    },
    sections: [
      {
        id: 'data-dikumpulkan-id',
        heading: '1. Konteks 1: Data yang Ditangani di Situs Web by Aga',
        paragraphs: [
          'Halaman Indonesia (/id, /harga-pembuatan-website, /jasa-*) bersifat statis tanpa database pendaftaran akun maupun formulir server.',
        ],
        bullets: [
          'Kalkulator Paket & Add-On: Pilihan paket, domain, hosting, dan add-on diproses sementara di memori browser Anda untuk menghitung estimasi dan menyusun teks pesan WhatsApp.',
          'Tautan Konsultasi WhatsApp: Menekan tombol Konsultasi WhatsApp membuka tautan resmi https://wa.me/6285169084136?text=... agar Anda dapat memeriksa dan mengirim pesan secara manual. Setelah dikirim, percakapan diproses oleh WhatsApp / Meta Platforms.',
          'Demo Custom App (/demo/custom-app): Menyimpan data contoh sementara hanya di penyimpanan lokal browser (localStorage).',
          'Log Infrastruktur & Analitik: Vercel mencatat log koneksi standar (IP, browser, URL, waktu). GA4 (src/lib/analytics.ts) nonaktif bawaan kecuali VITE_GA_MEASUREMENT_ID disetel saat build (anonymize_ip: true, tanpa PII formulir).',
        ],
      },
      {
        id: 'data-materi-klien-id',
        heading: '2. Konteks 2: Data & Materi Proyek dari Klien Selama Pengerjaan',
        paragraphs: [
          'Materi profil usaha, daftar produk, foto, logo, serta akses sementara domain/hosting yang dikirimkan klien digunakan terbatas untuk menyelesaikan ruang lingkup tertulis (SOW).',
          'Kredensial staging atau akses teknis sementara milik klien dirotasi atau dihapus dalam 7 hari kalender setelah serah terima selesai.',
        ],
      },
      {
        id: 'data-pelanggan-klien-id',
        heading: '3. Konteks 3: Data Pribadi pada Website yang Dibangun untuk Klien',
        paragraphs: [
          'Untuk website bisnis, reservasi, toko online, atau aplikasi custom yang dibangun bagi klien, klien bertindak sebagai pihak utama penanggung jawab atas data pribadi pengunjung dan pelanggannya sendiri.',
          'Sebelum menayangkan fitur formulir, akun pengguna, e-commerce, layanan kesehatan/kebugaran, atau transaksi keuangan, klien wajib menyiapkan pemberitahuan privasi, dasar persetujuan sah bila diperlukan, keamanan, batas penyimpanan, mekanisme permintaan data pengguna, pengelolaan layanan pihak ketiga, serta respons insiden. Penilaian DPA atau privasi tambahan diperlukan bila relevan.',
        ],
      },
      {
        id: 'retensi-dan-hak-id',
        heading: '4. Penyimpanan, Keamanan & Permintaan Data',
        paragraphs: [
          'Kami tidak menjual atau menyewakan kontak calon klien. Riwayat chat konsultasi disimpan seperlunya untuk penawaran harga, proyek tertulis, atau arsip transaksi sah (peninjauan manual berkala hingga 12 bulan untuk chat yang tidak berlanjut).',
          'Pengiriman HTTPS melalui infrastruktur global (Vercel dan WhatsApp/Meta) tunduk pada pengamanan penyedia terkait dan prinsip UU PDP No. 27/2022. Untuk permintaan akses, koreksi, atau penghapusan data korespondensi, hubungi WhatsApp resmi (wa.me/6285169084136) atau Instagram @website_by_aga.',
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
