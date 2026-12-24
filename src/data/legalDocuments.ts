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
    eyebrow: 'Website Terms of Use · Independent Studio Notice',
    title: 'Website Terms of Use (Draft)',
    lead: 'Governs informational browsing, interactive concept demos, published website intellectual property, external links, and non-binding inquiries on https://web-by-aga.vercel.app.',
    draftBadge: 'DRAFT - REQUIRES QUALIFIED LEGAL REVIEW - NOT APPROVED FOR EXECUTION.',
    draftNotice:
      'This website notice is published as a pre-approval draft. It covers browsing and use of this public website only and does not replace a written Project Service Agreement or formal legal counsel review.',
    meta: {
      version: 'Draft v2.0',
      lastReviewed: '2026-12-23',
      operator: 'Independent Web Studio operated by Muhammad Aga Putra, based in Indonesia (formal commercial contracts and payout accounts require an authorized adult signatory)',
      contactChannelLabel: 'Official WhatsApp (wa.me/6285169084136) or Instagram (@website_by_aga)',
    },
    sections: [
      {
        id: 'website-use-boundary',
        heading: '1. Website Use & Non-Binding Inquiries',
        paragraphs: [
          'https://web-by-aga.vercel.app presents Web by Aga service overviews, portfolio references, starting prices, and a local brief builder across businesses worldwide.',
          'Browsing this site, viewing pricing pages (/en/pricing), testing interactive demos, or preparing and sending an inquiry via WhatsApp (/en/inquiry) is informational only and does not form a binding development contract, invoice, or reserved schedule.',
          'Actual paid engagements — including payment schedules, revisions, cancellation/refund terms, acceptance, and warranty — are governed strictly by a separate written Quotation & Scope or Project Service Agreement agreed by authorized adult parties prior to kickoff (outlined on /en/process).',
        ],
      },
      {
        id: 'acceptable-use',
        heading: '2. Permitted & Prohibited Website Usage',
        paragraphs: [
          'Visitors may inspect service documentation, calculate estimates, preview interactive demonstrations, and prepare honest project briefs.',
        ],
        bullets: [
          'You may not scrape, clone for commercial resale, frame misleadingly, reverse-engineer private brand assets, impersonate other businesses in inquiries, or send automated spam/malicious traffic.',
        ],
      },
      {
        id: 'demos-and-portfolio',
        heading: '3. Concept Demonstrations & Portfolio References',
        paragraphs: [
          'Interactive Concept Demonstrations (/en/demos/*, /demo/*, and AgaOps Portal) use synthetic sample data solely to illustrate layout, filtering, and WhatsApp inquiry flows. They are never client case studies or live commerce tools.',
          'Commercial project references (PT. Waja Mulia Indah, Fastclean Cleaning Service, Pratama Tehnik Service) and institutional academic work (Wilmar Buku at donasi-buku.wbi.ac.id) describe factual build scope without claiming client endorsements or business performance outcomes.',
        ],
      },
      {
        id: 'published-ip',
        heading: '4. Intellectual Property of Published Site Content',
        paragraphs: [
          'Website copy, brand marks, visual layout, and studio code published on this domain belong to Web by Aga unless otherwise attributed.',
          'Third-party open-source software libraries, icon sets, and web fonts used to build and operate this website remain subject to their respective upstream licenses. Client domain names and trademarks shown as portfolio references remain the property of their respective owners.',
        ],
      },
      {
        id: 'external-links',
        heading: '5. External Links & Third-Party Services',
        paragraphs: [
          'This website links to external third-party platforms including WhatsApp (Meta Platforms), Instagram, Google Business Profile, GitHub, and live client domains.',
          'External websites, domain registrars, Cloudflare Pages, and Vercel hosting operate under their own independent terms and availability outside Web by Aga’s operational control.',
        ],
      },
      {
        id: 'disclaimers-liability',
        heading: '6. Informational Disclaimers & Liability Boundaries (Subject to Mandatory Law)',
        paragraphs: [
          'Website content is provided on an "as available" informational basis. Web by Aga makes no promise of guaranteed Google #1 rankings, visitor traffic volume, lead counts, or revenue growth.',
          'Nothing in these Website Terms excludes or limits liability for fraud, willful misconduct, gross negligence, or consumer/data rights that cannot legally be excluded under applicable mandatory law. Subject thereto, Web by Aga is not liable for indirect or consequential damages arising from general informational browsing or external third-party outages.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Privacy Notice (/en/privacy)', to: '/en/privacy' },
      { label: 'USD Starting Pricing (/en/pricing)', to: '/en/pricing' },
      { label: 'How Projects Work (/en/process)', to: '/en/process' },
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
    lead: 'Factual disclosure covering (1) Web by Aga website & inquiry data, (2) project materials supplied by clients, and (3) end-user data collected by websites built for clients.',
    draftBadge: 'DRAFT - REQUIRES FACTUAL & LEGAL REVIEW.',
    draftNotice:
      'This notice is a public factual disclosure of how the static site operates as of 2026-12-23 — it is not a click-through contract executed by visitors. It remains in draft status until reviewed by qualified legal counsel and an authorized adult operator.',
    meta: {
      version: 'Draft v2.0',
      lastReviewed: '2026-12-23',
      operator: 'Independent Web Studio operated by Muhammad Aga Putra, based in Indonesia (legal/privacy sign-off subject to authorized adult operator review)',
      contactChannelLabel: 'Official WhatsApp (wa.me/6285169084136) or Instagram (@website_by_aga)',
    },
    sections: [
      {
        id: 'three-data-contexts',
        heading: '1. Context 1: Data Handled on Web by Aga Inquiries',
        paragraphs: [
          'The international brief builder (/en/inquiry) requests only practical scoping details so Web by Aga can review project fit and reply with a quote:',
        ],
        bullets: [
          'Required Fields: Name, Country (time-zone and currency scoping), Service Category, and Project Description.',
          'Optional Fields: Business Name, Work Email, Budget, and Expected Timeline (omitted unless entered).',
          'Concept Demo Forms (/en/demos/*): Sample inputs stay locally in browser memory to format preview WhatsApp messages.',
        ],
      },
      {
        id: 'whatsapp-flow',
        heading: '2. Browser-to-WhatsApp Flow, Hosting Logs & Analytics',
        paragraphs: [
          'There is no /api/inquiry email server endpoint, no contact database on this static website, and no automated background transmission of form inputs. Text stays in ephemeral React browser state and clears on refresh.',
          'Clicking "Continue to WhatsApp" encodes your brief (up to 1,950 URL-safe characters) into https://wa.me/6285169084136?text=... and opens WhatsApp so you review and manually press Send. Once sent, correspondence is processed by WhatsApp (Meta Platforms) under Meta Terms and Privacy Policy.',
          'Static host Vercel Inc. processes standard HTTP connection metadata (such as IP address, user-agent, URL, and timestamp) as part of hosting delivery and platform security. Optional Google Analytics 4 support (src/lib/analytics.ts) initializes only if VITE_GA_MEASUREMENT_ID is configured at build time (with anonymize_ip enabled and no inquiry form PII); otherwise no analytics tracking script loads. No ad-retargeting pixels are installed. Within this site, only the interactive demo /demo/custom-app stores temporary sample records locally in browser localStorage.',
        ],
      },
      {
        id: 'client-project-materials',
        heading: '3. Context 2: Project Materials & Credentials Supplied by Clients',
        paragraphs: [
          'Client copy, product spreadsheets, imagery, brand assets, and temporary registrar or hosting access shared during a project are kept confidential and used strictly to deliver the agreed work.',
          'Temporary developer staging or hosting access is requested only when needed to configure or deploy a project, and clients are advised to revoke or rotate temporary credentials after project handover.',
        ],
      },
      {
        id: 'client-website-end-users',
        heading: '4. Context 3: End-User Data on Websites Built for Clients',
        paragraphs: [
          'When Web by Aga builds a website, booking flow, ecommerce store, or custom web application for a client, that client acts as the primary controller responsible for end-user personal data collected through its site.',
          'Before launching forms, accounts, ecommerce, healthcare/wellness, or financial features, clients remain responsible for lawful privacy notices, user consents where required, field minimization, retention limits, security controls, third-party processors, data-rights responses, and confirming in writing whether a Data Processing Agreement (DPA) is needed before any live personal data is accessed.',
        ],
      },
      {
        id: 'retention-rights',
        heading: '5. Retention, Security, Cross-Border Handling & Requests',
        paragraphs: [
          'Because Web by Aga operates remotely from Indonesia using third-party infrastructure (such as Vercel and WhatsApp/Meta), HTTPS traffic and messages may cross international borders under those providers’ respective terms and Indonesian Law No. 27/2022 (UU PDP) principles.',
          'This static website does not run an automated CRM database or fixed-day cleanup pipeline. Inquiry correspondence stays within WhatsApp unless deleted manually or upon request, while accepted project agreements and billing records are retained as needed for active support and lawful recordkeeping. Verifiable repository safeguards include static zero-database hosting, HTTP security headers configured in vercel.json, and keeping secrets out of public client source code.',
          'To request access, correction, or deletion of inquiry correspondence sent directly to Web by Aga, reach out via official WhatsApp (wa.me/6285169084136) or Instagram (@website_by_aga). Note that copies processed inside external platforms such as WhatsApp/Meta remain subject to those platforms’ own account controls.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Website Terms of Use (/en/terms)', to: '/en/terms' },
      { label: 'Project Brief Builder (/en/inquiry)', to: '/en/inquiry' },
      { label: 'Services Overview (/en/services)', to: '/en/services' },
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
    eyebrow: 'Ketentuan Penggunaan Situs · Studio Independen',
    title: 'Syarat & Ketentuan Situs Website (Draf)',
    lead: 'Mengatur penggunaan situs, batas non-ikatan penawaran dan kalkulator, status demo konsep, hak cipta konten situs, serta tautan pihak ketiga pada https://web-by-aga.vercel.app.',
    draftBadge: 'DRAF - MEMERLUKAN TINJAUAN HUKUM BERKUALIFIKASI - BELUM DISETUJUI UNTUK EKSEKUSI.',
    draftNotice:
      'Halaman ini hanya mengatur penggunaan situs web informasi ini dan berstatus draf pra-tinjauan hukum. Syarat pengerjaan proyek berbayar diatur terpisah melalui Penawaran & Kesepakatan Proyek tertulis.',
    meta: {
      version: 'Draft v2.0',
      lastReviewed: '2026-12-23',
      operator: 'Studio Web Independen dikelola oleh Muhammad Aga Putra di Indonesia (perjanjian kontrak resmi & rekening pembayaran memerlukan pihak dewasa berwenang)',
      contactChannelLabel: 'WhatsApp Resmi (wa.me/6285169084136) atau Instagram (@website_by_aga)',
    },
    sections: [
      {
        id: 'penggunaan-situs-id',
        heading: '1. Penggunaan Situs & Sifat Non-Ikatan Konsultasi',
        paragraphs: [
          'Situs https://web-by-aga.vercel.app menyajikan informasi layanan Web by Aga, daftar harga (/harga-pembuatan-website), kalkulator simulasi, form ringkasan proyek (/id/inquiry), serta contoh demo konsep.',
          'Membuka halaman situs, menghitung estimasi di kalkulator, atau mengirim pesan WhatsApp bersifat informasi awal dan belum membentuk kontrak kerja mengikat, tagihan resmi, ataupun pemesanan jadwal otomatis.',
          'Proyek berbayar — termasuk rincian paket, batas revisi, skema bayar 50/50, pembatalan, serah terima kode sumber, dan garansi bug 14 hari — diatur terpisah dalam dokumen Penawaran & Ruang Lingkup / Perjanjian Layanan Proyek tertulis yang disetujui sebelum pengerjaan.',
        ],
      },
      {
        id: 'larangan-penyalahgunaan-id',
        heading: '2. Penggunaan yang Diperbolehkan & Dilarang',
        paragraphs: [
          'Pengunjung diperbolehkan mempelajari informasi layanan, mencoba simulasi kalkulator/demo, dan menyusun ringkasan kebutuhan usaha secara jujur.',
        ],
        bullets: [
          'Dilarang menyalin massal kode/aset merek situs ini untuk dijual ulang sebagai karya sendiri, mengirim data palsu/spam otomatis, atau menyalahgunakan identitas pihak lain saat menghubungi studio.',
        ],
      },
      {
        id: 'demo-dan-portofolio-id',
        heading: '3. Pemisahan Proyek Klien Nyata & 21 Demo Konsep',
        paragraphs: [
          'Seluruh 21 halaman /demo/* (termasuk Katering Nusantara dan AgaOps Portal) serta 5 demo berbahasa Inggris (/en/demos/*) adalah simulasi data contoh untuk memperlihatkan alur antarmuka semata, bukan proyek klien berbayar maupun sistem transaksi aktif.',
          'Proyek klien aktif berdomain resmi (Fastclean Cleaning Service, Pratama Tehnik Service, PT. Waja Mulia Indah) serta proyek institusi/PKL (Wilmar Buku di donasi-buku.wbi.ac.id) ditampilkan faktual sesuai cakupan teknis tanpa mengklaim testimoni komersial maupun jaminan omzet.',
        ],
      },
      {
        id: 'haki-situs-id',
        heading: '4. Hak Kekayaan Intelektual Konten Situs',
        paragraphs: [
          'Teks asli, rancangan tata letak, dan identitas merek Web by Aga di situs ini merupakan hak Web by Aga. Komponen perangkat lunak sumber terbuka, ikon, dan font web pihak ketiga tetap tunduk pada lisensi upstream masing-masing, sedangkan nama domain dan merek klien tetap menjadi milik pemiliknya masing-masing.',
        ],
      },
      {
        id: 'tautan-pihak-luar-id',
        heading: '5. Tautan Eksternal & Layanan Pihak Ketiga',
        paragraphs: [
          'Situs ini menyediakan tautan menuju layanan luar seperti WhatsApp (Meta Platforms), Instagram, Google Profil Bisnis, GitHub, dan situs klien yang tunduk pada kebijakan serta ketersediaan penyedia masing-masing (termasuk hosting Vercel/Cloudflare) di luar kendali Web by Aga.',
        ],
      },
      {
        id: 'penyangkalan-dan-hukum-id',
        heading: '6. Batasan Tanggung Jawab (Tunduk Hukum Wajib Indonesia)',
        paragraphs: [
          'Informasi di situs disajikan apa adanya tanpa jaminan peringkat #1 Google, jumlah pengunjung, maupun kenaikan omzet. Ketentuan ini tidak menghilangkan tanggung jawab hukum atas penipuan, kesengajaan, kelalaian berat, atau hak konsumen yang dilindungi peraturan perundang-undangan Republik Indonesia.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Kebijakan Privasi (/id/privacy)', to: '/id/privacy' },
      { label: 'Daftar Harga & Kalkulator', to: '/harga-pembuatan-website' },
      { label: 'Form Ringkasan Proyek (/id/inquiry)', to: '/id/inquiry' },
      { label: 'Website Terms of Use (English)', to: '/en/terms' },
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
    eyebrow: 'Kebijakan Privasi · Praktik Data Aktual',
    title: 'Kebijakan Privasi Website (Draf)',
    lead: 'Penjelasan faktual mengenai (1) data pengunjung situs & form konsultasi Web by Aga, (2) materi proyek dari klien, dan (3) data pelanggan akhir pada website milik klien.',
    draftBadge: 'DRAF - MEMERLUKAN TINJAUAN HUKUM & FAKTUAL.',
    draftNotice:
      'Halaman ini adalah keterbukaan informasi faktual situs (bukan perjanjian yang ditandatangani pengunjung) sesuai kondisi teknis per 2026-12-23. Status tetap draf sampai ditinjau konsultan hukum dan pihak dewasa berwenang.',
    meta: {
      version: 'Draft v2.0',
      lastReviewed: '2026-12-23',
      operator: 'Studio Web Independen dikelola oleh Muhammad Aga Putra, Indonesia',
      contactChannelLabel: 'WhatsApp Resmi (wa.me/6285169084136) atau Instagram (@website_by_aga)',
    },
    sections: [
      {
        id: 'data-dikumpulkan-id',
        heading: '1. Konteks 1: Data yang Ditangani di Situs Web by Aga',
        paragraphs: [
          'Halaman Indonesia (/id, /id/inquiry, /harga-pembuatan-website, /jasa-*) bersifat statis tanpa database pendaftaran akun maupun pengiriman email server otomatis.',
        ],
        bullets: [
          'Form Ringkasan Proyek (/id/inquiry): Mengumpulkan Nama, Kota/Wilayah, Paket/Kebutuhan, dan Cerita Usaha secara wajib, serta Nama Usaha, Email, Anggaran, dan Target Waktu secara opsional hanya di memori browser sementara.',
          'Kalkulator Paket & Add-On (/id, /harga-pembuatan-website): Pilihan dihitung lokal di browser Anda untuk estimasi biaya.',
          'Tautan Konsultasi WhatsApp: Menekan Lanjutkan ke WhatsApp membuka https://wa.me/6285169084136?text=... agar Anda memeriksa lalu menekan Kirim secara manual. Percakapan terkirim diproses di WhatsApp / Meta Platforms.',
          'Demo Custom App (/demo/custom-app): Menyimpan data contoh sementara hanya di penyimpanan lokal browser (localStorage).',
          'Log Infrastruktur & Analitik: Penyedia hosting Vercel memproses metadata koneksi HTTP standar (seperti alamat IP, browser, URL, dan waktu) untuk pengiriman situs dan keamanan infrastruktur. Dukungan opsional Google Analytics 4 (src/lib/analytics.ts) hanya aktif bila VITE_GA_MEASUREMENT_ID disetel saat build (dengan anonymize_ip aktif dan tanpa PII formulir); tanpa konfigurasi tersebut, skrip pelacakan GA4 tidak dimuat.',
        ],
      },
      {
        id: 'data-materi-klien-id',
        heading: '2. Konteks 2: Data & Materi Proyek dari Klien Selama Pengerjaan',
        paragraphs: [
          'Materi profil usaha, daftar produk, foto, logo, serta akses sementara domain/hosting yang dikirimkan klien digunakan terbatas untuk menyelesaikan proyek sesuai kesepakatan tertulis.',
          'Akses teknis sementara hanya diminta bila diperlukan selama penyiapan situs, dan klien disarankan mencabut atau mengganti kredensial sementara tersebut setelah serah terima selesai.',
        ],
      },
      {
        id: 'data-pelanggan-klien-id',
        heading: '3. Konteks 3: Data Pribadi pada Website yang Dibangun untuk Klien',
        paragraphs: [
          'Untuk website bisnis, reservasi, toko online, atau aplikasi custom yang dibangun bagi klien, klien bertindak sebagai pihak utama penanggung jawab atas data pribadi pengunjung dan pelanggannya sendiri.',
          'Sebelum menayangkan formulir, akun pengguna, e-commerce, layanan kesehatan/kebugaran, atau transaksi keuangan, klien wajib menyiapkan pemberitahuan privasi, dasar persetujuan sah bila diperlukan, keamanan, batas penyimpanan, mekanisme permintaan data pengguna, pengelolaan layanan pihak ketiga, serta respons insiden. Penilaian DPA atau privasi tambahan diperlukan bila memproses data live pengguna akhir.',
        ],
      },
      {
        id: 'retensi-dan-hak-id',
        heading: '4. Penyimpanan, Keamanan & Permintaan Data',
        paragraphs: [
          'Saya tidak menjual atau menyewakan kontak calon klien. Situs statis ini tidak menjalankan database CRM atau jadwal penghapusan otomatis; riwayat chat konsultasi tetap berada di platform WhatsApp kecuali dihapus atas permintaan, sementara arsip proyek yang disepakati disimpan selama diperlukan untuk dukungan dan pencatatan sah.',
          'Pengiriman HTTPS melalui infrastruktur pihak ketiga (seperti Vercel dan WhatsApp/Meta) dapat melibatkan pemrosesan lintas batas sesuai kebijakan penyedia tersebut dan prinsip UU PDP No. 27/2022. Untuk permintaan akses, koreksi, atau penghapusan data korespondensi, hubungi WhatsApp resmi (wa.me/6285169084136) atau Instagram @website_by_aga.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Syarat & Ketentuan (/id/terms)', to: '/id/terms' },
      { label: 'Form Ringkasan Proyek (/id/inquiry)', to: '/id/inquiry' },
      { label: 'Daftar Harga & Kalkulator', to: '/harga-pembuatan-website' },
      { label: 'Privacy Notice (English)', to: '/en/privacy' },
    ],
    inquiryCta: {
      label: 'Lihat Harga & Hitung Paket',
      to: '/harga-pembuatan-website',
    },
  },
};
