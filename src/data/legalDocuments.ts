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
  readonly scopeBadge: string;
  readonly scopeNotice: string;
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
    eyebrow: 'Website Terms of Use · Independent Studio',
    title: 'Website Terms of Use',
    lead: 'Governs informational browsing, interactive concept demos, published website intellectual property, external links, and non-binding inquiries on https://web-by-aga.vercel.app.',
    scopeBadge: 'DRAFT · PUBLIC WEBSITE TERMS · PENDING FORMAL LEGAL REVIEW.',
    scopeNotice:
      'Status: Pre-approval Draft pending qualified legal review. These terms govern browsing and informational use of this public website only and do not replace a written Project Quotation, Scope of Work, or Service Agreement.',
    meta: {
      version: 'Draft · Public Site v2.1',
      lastReviewed: '2026-12-24',
      operator: 'Web by Aga — Independent Web Studio operated by Muhammad Aga Putra, based in Indonesia',
      contactChannelLabel: 'Official WhatsApp (wa.me/6285169084136) or Instagram (@website_by_aga)',
    },
    sections: [
      {
        id: 'website-use-boundary',
        heading: '1. Public Website & Non-Binding Inquiries',
        paragraphs: [
          'https://web-by-aga.vercel.app showcases Web by Aga services, portfolio work, starting prices, and a local brief builder. Browsing this site, testing interactive demos, or sending a WhatsApp brief (/en/inquiry) is informational only and does not create a paid contract or reserved schedule.',
          'Paid projects—including exact deliverables, 50/50 milestone payments, revisions, 14-day bug fixes, and handover—are agreed separately in writing before work starts (outlined on /en/process).',
        ],
      },
      {
        id: 'demos-and-portfolio',
        heading: '2. Concept Demos & Real Projects',
        paragraphs: [
          'Interactive concept demos (/en/demos/*, /demo/*, and AgaOps Portal) use sample data only to demonstrate layout and WhatsApp inquiry flows. They are not live client systems.',
          'Real commercial client projects (PT. Waja Mulia Indah, Fastclean Cleaning Service, Pratama Tehnik Service) and the institutional project (Wilmar Buku at donasi-buku.wbi.ac.id) reflect actual build scope without claiming guaranteed business results.',
        ],
      },
      {
        id: 'published-ip-links',
        heading: '3. Content Ownership & External Links',
        paragraphs: [
          'Original site copy, brand visuals, and studio layout belong to Web by Aga. Third-party open-source packages, icons, and fonts remain under their respective licenses, and client trademarks belong to their respective owners.',
          'External links (WhatsApp, Instagram, Google Business Profile, GitHub, Vercel, Cloudflare, and client sites) operate under each provider’s own terms.',
        ],
      },
      {
        id: 'disclaimers-liability',
        heading: '4. Disclaimers & Liability',
        paragraphs: [
          'Site information is provided as-is without guarantees of Google rankings, traffic, or sales. Nothing here limits rights or liability that cannot be excluded under applicable law.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Privacy Notice (/en/privacy)', to: '/en/privacy' },
      { label: 'USD Starting Pricing (/en/pricing)', to: '/en/pricing' },
      { label: 'How Projects Work (/en/process)', to: '/en/process' },
      { label: 'Ketentuan Penggunaan Situs (Indonesia)', to: '/id/terms' },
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
    title: 'Privacy Notice',
    lead: 'How this static website handles visitor inquiries, browser storage, WhatsApp handoff, hosting logs, and client project materials.',
    scopeBadge: 'DRAFT · ACTUAL DATA PRACTICES · PENDING LEGAL REVIEW.',
    scopeNotice:
      'Status: Pre-approval Draft pending qualified privacy/legal review. This notice describes how this static website works today; custom web applications with user logins or databases are covered separately in written project agreements.',
    meta: {
      version: 'Draft · Public Site v2.2',
      lastReviewed: '2026-12-24',
      operator: 'Web by Aga — Independent Web Studio by Muhammad Aga Putra (Indonesia)',
      contactChannelLabel: 'Official WhatsApp (wa.me/6285169084136) or Instagram (@website_by_aga)',
    },
    sections: [
      {
        id: 'inquiry-and-browser-data',
        heading: '1. Inquiry Form & Local Browser Processing',
        paragraphs: [
          'The brief builder (/en/inquiry) runs locally in your browser. There is no server email endpoint or contact database on this site.',
        ],
        bullets: [
          'Required Fields: Name, Country, Service Category, and Project Description.',
          'Optional Fields: Business Name, Work Email, Budget, and Expected Timeline.',
          'WhatsApp Handoff: Clicking "Continue to WhatsApp" formats your text into wa.me/6285169084136 so you review and send it manually. Once sent, WhatsApp / Meta processes the message under its own policy.',
          'Browser Storage & Analytics: Optional UTM campaign tags are held only in sessionStorage without cookies or PII, and /demo/custom-app stores temporary demo data in localStorage. Google Analytics 4 is NOT active on live builds unless VITE_GA_MEASUREMENT_ID is set at build time.',
        ],
      },
      {
        id: 'hosting-and-client-materials',
        heading: '2. Hosting Logs & Client Project Materials',
        paragraphs: [
          'Hosting provider Vercel processes standard HTTP connection metadata (such as IP address, browser agent, URL, and timestamp) for site delivery and security.',
          'Files, text, and temporary registrar/hosting credentials shared by clients during a project are used solely to complete the agreed build and clients are advised to revoke temporary credentials after handover.',
        ],
      },
      {
        id: 'retention-rights',
        heading: '3. Retention & Data Requests',
        paragraphs: [
          'Web by Aga never sells contact details. Because there is no CRM database on this site, inquiry messages stay inside WhatsApp until deleted manually or upon request. Custom applications built for clients with end-user accounts or databases are governed by separate written project documentation.',
          'To request access, correction, or deletion of inquiry correspondence sent to Web by Aga, contact official WhatsApp (wa.me/6285169084136) or Instagram (@website_by_aga).',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Website Terms of Use (/en/terms)', to: '/en/terms' },
      { label: 'Project Brief Builder (/en/inquiry)', to: '/en/inquiry' },
      { label: 'Services Overview (/en/services)', to: '/en/services' },
      { label: 'Pemberitahuan Privasi (Indonesia)', to: '/id/privacy' },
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
    title: 'Ketentuan Penggunaan Situs',
    lead: 'Mengatur penggunaan situs, batas non-ikatan penawaran dan kalkulator, status demo konsep, hak cipta konten situs, serta tautan pihak ketiga pada https://web-by-aga.vercel.app.',
    scopeBadge: 'DRAF · KETENTUAN SITUS PUBLIK · MENUNGGU TINJAUAN HUKUM.',
    scopeNotice:
      'Status: Draf pratinjau sambil menunggu tinjauan hukum resmi (bukan dokumen hukum final). Halaman ini hanya mengatur penggunaan situs informasi publik ini; proyek berbayar diatur terpisah melalui Penawaran, Ruang Lingkup, dan Perjanjian Layanan tertulis.',
    meta: {
      version: 'Draf · Situs Publik v2.1',
      lastReviewed: '2026-12-24',
      operator: 'Web by Aga — Studio Web Independen dikelola oleh Muhammad Aga Putra di Indonesia',
      contactChannelLabel: 'WhatsApp Resmi (wa.me/6285169084136) atau Instagram (@website_by_aga)',
    },
    sections: [
      {
        id: 'penggunaan-situs-id',
        heading: '1. Penggunaan Situs & Konsultasi Non-Ikatan',
        paragraphs: [
          'Situs https://web-by-aga.vercel.app menampilkan informasi layanan, daftar harga (/harga-pembuatan-website), kalkulator simulasi, jalur konsultasi WhatsApp resmi, form ringkasan proyek opsional (/id/inquiry), dan demo konsep. Membuka situs, menghitung estimasi, atau mengirim pesan WhatsApp bersifat informasi awal—bukan kontrak kerja mengikat maupun pemesanan jadwal otomatis.',
          'Pengerjaan proyek berbayar—termasuk rincian fitur, skema bayar 50/50, revisi, garansi bug 14 hari, dan serah terima kode—disepakati terpisah secara tertulis sebelum pekerjaan dimulai.',
        ],
      },
      {
        id: 'demo-dan-portofolio-id',
        heading: '2. Pemisahan Proyek Klien Nyata & 21 Demo Konsep',
        paragraphs: [
          'Seluruh 21 halaman /demo/* (termasuk Katering Nusantara dan AgaOps Portal) serta 5 demo bahasa Inggris (/en/demos/*) memakai data contoh untuk menunjukkan alur tampilan dan pemesanan ke WhatsApp, bukan sistem transaksi klien aktif.',
          'Proyek klien aktif (Fastclean Cleaning Service, Pratama Tehnik Service, PT. Waja Mulia Indah) serta proyek institusi/PKL (Wilmar Buku di donasi-buku.wbi.ac.id) ditampilkan sesuai cakupan pekerjaan tanpa klaim jaminan penjualan atau peringkat Google #1.',
        ],
      },
      {
        id: 'haki-dan-tautan-id',
        heading: '3. Konten Situs & Tautan Pihak Ketiga',
        paragraphs: [
          'Teks, tata letak, dan identitas Web by Aga di situs ini merupakan materi milik pengelola situs. Paket sumber terbuka, ikon, dan font web mengikuti lisensi masing-masing, sedangkan merek klien tetap milik pemiliknya.',
          'Tautan eksternal menuju WhatsApp, Instagram, Google Profil Bisnis, Vercel, Cloudflare, dan domain klien mengikuti syarat dan ketersediaan masing-masing layanan.',
        ],
      },
      {
        id: 'penyangkalan-hukum-id',
        heading: '4. Batasan Tanggung Jawab',
        paragraphs: [
          'Informasi situs disajikan apa adanya tanpa jaminan peringkat #1 Google, jumlah pengunjung, atau kenaikan omzet, serta tetap tunduk pada ketentuan hukum wajib yang berlaku di Indonesia.',
        ],
      },
      {
        id: 'sk-website-care-id',
        heading: '5. Syarat & Ketentuan (SK) Kelola Konten & Website Care',
        paragraphs: [
          'Layanan pemeliharaan dan pembaruan konten pasca-website live bersifat opsional (tidak wajib berlangganan) dan tersedia dalam tiga opsi resmi: Update Eceran (Rp30.000/putaran, maks. 3 poin ubahan ringan, estimasi 2–3 hari kerja), Website Care Lite (Rp85.000/bulan, cek status web/SSL/tombol WA, kuota 6 poin update/bulan + optimasi foto HP, estimasi maks. 1x24 jam kerja), dan Website Care Plus (Rp150.000/bulan, semua fitur Lite + kuota 15 poin update/bulan + 1 banner promo sederhana/bulan + prioritas hari yang sama).',
        ],
        bullets: [
          'Update Konten vs Redesign: Paket Care dan Update Eceran hanya mencakup pergantian isi (teks, harga, foto, nomor kontak, atau promo) pada desain yang sudah ada. Penambahan halaman baru, pembuatan fitur khusus, atau perombakan tata letak (layout) dihitung sebagai proyek/add-on terpisah.',
          'Kuota Update Bulanan: Kuota poin (6 poin pada Care Lite, 15 poin pada Care Plus) berlaku per bulan berjalan, tidak terakumulasi ke bulan berikutnya, dan tidak berarti revisi tanpa batas.',
          'Pengajuan Bahan Rapi: Klien mengirimkan (a) bagian yang ingin diubah, (b) teks atau harga baru, dan (c) foto baru dalam satu pesan agar penggunaan kuota poin tetap efisien.',
          'Tanpa Kontrak Mengikat: Klien bebas berhenti berlangganan sebelum periode bulan berikutnya atau beralih ke Update Eceran Rp30.000 kapan saja bila kebutuhan update jarang.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Pemberitahuan Privasi (/id/privacy)', to: '/id/privacy' },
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
    eyebrow: 'Pemberitahuan Privasi · Praktik Data Aktual',
    title: 'Pemberitahuan Privasi',
    lead: 'Penjelasan ringkas mengenai data yang diproses di situs ini, form konsultasi WhatsApp, log hosting, serta materi proyek klien.',
    scopeBadge: 'DRAF · PRAKTIK DATA AKTUAL · MENUNGGU TINJAUAN HUKUM.',
    scopeNotice:
      'Status: Draf keterbukaan informasi sambil menunggu tinjauan hukum resmi (bukan dokumen final). Menjelaskan cara situs statis ini bekerja saat ini; aplikasi custom berdatabase diatur terpisah dalam dokumentasi proyek custom.',
    meta: {
      version: 'Draf · Situs Publik v2.2',
      lastReviewed: '2026-12-24',
      operator: 'Web by Aga — Studio Freelance oleh Muhammad Aga Putra, Indonesia',
      contactChannelLabel: 'WhatsApp Resmi (wa.me/6285169084136) atau Instagram (@website_by_aga)',
    },
    sections: [
      {
        id: 'data-dikumpulkan-id',
        heading: '1. Data Konsultasi, Browser & Handoff WhatsApp',
        paragraphs: [
          'Halaman Indonesia (/id, /id/inquiry, /harga-pembuatan-website, /jasa-*) berjalan statis tanpa database akun maupun pengiriman email server otomatis.',
        ],
        bullets: [
          'Form Ringkasan Proyek Opsional (/id/inquiry): Data wajib meliputi Nama, Paket/Kebutuhan, dan Cerita Kebutuhan Usaha; data opsional meliputi Email, Kota/Wilayah, Nama Usaha, Perkiraan Anggaran, dan Target Waktu. Semua diproses lokal di browser tanpa penyimpanan server.',
          'Handoff WhatsApp Manual: Menekan Lanjutkan ke WhatsApp membuka wa.me/6285169084136 agar Anda memeriksa dan menekan Kirim sendiri. Pesan terkirim diproses oleh WhatsApp / Meta Platforms.',
          'Penyimpanan Browser & Status GA4: Parameter UTM (bila ada di URL, tanpa cookie/PII) disimpan sementara di sessionStorage; hanya demo /demo/custom-app yang menyimpan data contoh di localStorage. Google Analytics 4 saat ini BELUM aktif di build live karena VITE_GA_MEASUREMENT_ID belum disetel.',
        ],
      },
      {
        id: 'log-dan-materi-klien-id',
        heading: '2. Log Hosting & Materi Proyek dari Klien',
        paragraphs: [
          'Penyedia hosting Vercel memproses metadata koneksi HTTP standar (alamat IP, browser, URL, waktu) untuk pengiriman situs dan keamanan infrastruktur.',
          'Materi profil usaha, foto, daftar produk, dan akses sementara domain/hosting yang dikirim klien dipakai terbatas untuk menyelesaikan proyek dan disarankan untuk dicabut/diganti setelah serah terima.',
        ],
      },
      {
        id: 'retensi-dan-hak-id',
        heading: '3. Penyimpanan & Permintaan Penghapusan Data',
        paragraphs: [
          'Web by Aga tidak menjual atau menyewakan kontak pengunjung. Karena tidak ada database CRM di situs ini, riwayat chat konsultasi berada di WhatsApp kecuali dihapus atas permintaan. Untuk proyek aplikasi custom yang mengumpulkan data pengguna akhir, ketentuannya diatur terpisah dalam dokumentasi proyek custom.',
          'Untuk permintaan akses, perbaikan, atau penghapusan data korespondensi, hubungi WhatsApp Resmi (wa.me/6285169084136) atau Instagram (@website_by_aga).',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Ketentuan Penggunaan Situs (/id/terms)', to: '/id/terms' },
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
