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
    lead: 'Governs informational browsing, interactive concept demos, scope workflow, payment & handover principles, third-party services, and non-binding inquiries on https://web-by-aga.vercel.app.',
    scopeBadge: 'DRAFT · PENDING OWNER & LEGAL SIGN-OFF.',
    scopeNotice:
      'Status: Pre-approval Draft pending owner sign-off and qualified legal review. This document explains public website use and Web by Aga’s standard operating framework; paid projects are governed by the written Project Quotation and Statement of Work (SOW) agreed before kickoff.',
    meta: {
      version: 'Draft · Public Site v2.3',
      lastReviewed: '2026-12-26',
      operator: 'Web by Aga — Independent Web Studio operated by Muhammad Aga Putra (Indonesia, UTC+7)',
      contactChannelLabel: 'Official WhatsApp (wa.me/6285169084136) or Instagram (@website_by_aga)',
    },
    sections: [
      {
        id: 'website-use-boundary',
        heading: '1. Service Provider, Non-Binding Inquiries & Ordering Flow',
        paragraphs: [
          'https://web-by-aga.vercel.app is operated directly by Muhammad Aga Putra (Web by Aga, based in Indonesia). Viewing packages, using calculators, testing concept demos, or submitting a brief via /en/inquiry opens a consultation only and does not form a binding contract or reserve production capacity.',
          'Engagements move through written quotation and SOW approval before any payment. Work starts strictly after written scope agreement, delivery of initial client materials, and confirmed receipt of the agreed initial 50% milestone deposit.',
        ],
      },
      {
        id: 'scope-revisions-schedule',
        heading: '2. Project Scope, Revisions, Timeline & Client Delays',
        paragraphs: [
          'Each package or custom build defines exact page, product/unit, revision round, and exclusion limits in writing (summarized on /en/pricing and /en/process). Requests beyond agreed scope—such as extra pages, custom workflows, or layout redesigns after preview sign-off—require a separate written Change Request before work begins.',
          'Estimated timelines are agreed in writing before kickoff and depend on timely client materials (business overview, service/product list, contact details, authentic photos) and consolidated feedback. Delays in providing materials or feedback shift projected launch dates accordingly.',
        ],
      },
      {
        id: 'pricing-cancellation-handover',
        heading: '3. Pricing, Milestones, Cancellation & Handover Ownership',
        paragraphs: [
          'Standard packages follow a 50/50 payment schedule (50% initial deposit before kickoff; 50% final balance upon staging approval and before live launch). Online card checkout is not active on this website.',
          'Cancellation or pause terms—including accounting for completed work before any refund decision—are confirmed in writing in the project agreement before kickoff. No blanket automatic refund percentage is promised on this informational page.',
          'Upon 100% cleared payment, domains remain registered in the client’s own account and Web by Aga transfers the completed website build/source repository and handover notes. A 14-calendar-day bug-fix window covers defects strictly within the agreed SOW scope.',
        ],
      },
      {
        id: 'third-party-and-care',
        heading: '4. Third-Party Infrastructure, Domains & Optional Care',
        paragraphs: [
          'Domain registrars, hosting providers (such as Cloudflare Static or cPanel hosts), WhatsApp, analytics, and embedded APIs operate under each provider’s own pricing, uptime, and terms. Clients remain responsible for ongoing domain renewal and third-party server bills where applicable.',
          'Optional post-launch content updates are never forced as mandatory subscriptions; recurring Website Care or one-off updates apply only to content replacements inside the active design under separate written agreement.',
        ],
      },
      {
        id: 'demos-and-portfolio',
        heading: '5. Concept Demos & Verified Client Projects',
        paragraphs: [
          'Interactive concept demos (/en/demos/*, /demo/*, and AgaOps Portal) use sample data solely to illustrate structure and inquiry flows. Commercial client websites (PT. Waja Mulia Indah, Fastclean Cleaning Service, Pratama Tehnik Service, BKJ Group / PT Bintang Kepri Jaya) and the academic institutional project (Wilmar Buku at donasi-buku.wbi.ac.id) reflect delivered scope without claiming guaranteed business outcomes.',
        ],
      },
      {
        id: 'ip-liability-disputes',
        heading: '6. Intellectual Property, Disclaimers & Dispute Resolution',
        paragraphs: [
          'Website UI code, copy, and branding on web-by-aga.vercel.app belong to Web by Aga; open-source dependencies remain under their respective licenses, and client trademarks/materials remain owned by their respective owners.',
          'Information on this site is provided as-is without guarantees of search rankings, indexing speed, traffic, or revenue. Parties resolve project questions or disputes first through good-faith written discussion via official contact channels, without limiting non-waivable statutory rights.',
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
    lead: 'Transparent overview of what browser, inquiry, hosting, and project data Web by Aga actually processes—and what it does not store.',
    scopeBadge: 'DRAFT · PENDING OWNER & LEGAL SIGN-OFF.',
    scopeNotice:
      'Status: Pre-approval Draft pending owner sign-off and qualified legal review. Describes actual behavior of https://web-by-aga.vercel.app; Web by Aga makes no unverified compliance certification claims.',
    meta: {
      version: 'Draft · Public Site v2.3',
      lastReviewed: '2026-12-26',
      operator: 'Web by Aga — Independent Web Studio by Muhammad Aga Putra (Indonesia)',
      contactChannelLabel: 'Official WhatsApp (wa.me/6285169084136) or Instagram (@website_by_aga)',
    },
    sections: [
      {
        id: 'inquiry-and-browser-data',
        heading: '1. Information Collected & Browser-Only Brief Handling',
        paragraphs: [
          'The /en/inquiry brief builder prepares your message entirely inside your browser. This static site does not run a server-side form endpoint, user account login, or cloud inquiry database.',
        ],
        bullets: [
          'Voluntary Inquiry Inputs: Name, Country, Service Category, and Project Description (plus optional Business Name, Work Email, Budget, and Timeline).',
          'Manual WhatsApp Transmission: Clicking "Continue to WhatsApp" builds a wa.me/6285169084136 link for you to review and send manually. Messages you send are processed by WhatsApp / Meta Platforms under their privacy policy.',
          'Cookies, Browser Storage & Analytics Status: No advertising cookies are set. Optional UTM parameters (utm_source/medium/campaign/content) stay solely in sessionStorage during your tab session; /demo/custom-app stores sample demo state in localStorage. Google Analytics 4 is NOT active unless VITE_GA_MEASUREMENT_ID is configured at build time.',
        ],
      },
      {
        id: 'purpose-basis-transfers',
        heading: '2. Purpose, Legal Basis, Hosting Logs & Cross-Border Routing',
        paragraphs: [
          'Purpose & Basis: Voluntary contact and project details sent over WhatsApp are processed solely to answer your inquiry, verify project scope, prepare written quotations, and deliver agreed website builds (based on your active request/consent and pre-contractual preparation consistent with Indonesian Personal Data Protection Law No. 27/2022 principles).',
          'Third-Party & Cross-Border Infrastructure: Static delivery and security logs (IP address, user-agent, URL, timestamp) are processed by hosting provider Vercel, and messages you send via WhatsApp traverse Meta infrastructure globally according to each provider’s policies.',
        ],
      },
      {
        id: 'security-retention-rights',
        heading: '3. Client Assets, Security, Retention & Data Requests',
        paragraphs: [
          'Client Project Materials & Security: Site traffic is encrypted over HTTPS, no form database or client password is stored in this website repository, and clients sharing temporary registrar or hosting credentials during a build are advised to rotate/revoke them after project handover.',
          'Retention & User Rights: Web by Aga never sells or rents contact data. Correspondence in WhatsApp is retained only as long as needed to handle the inquiry or active project unless deletion is requested earlier. To request information, correction, withdrawal of consent, or deletion of inquiry records held by Web by Aga, contact Official WhatsApp (wa.me/6285169084136) or Instagram (@website_by_aga).',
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
    lead: 'Ketentuan penggunaan situs publik, alur penawaran & pembayaran 50/50, ruang lingkup, pembatalan, kepemilikan aset, serta layanan Web Care pada https://web-by-aga.vercel.app.',
    scopeBadge: 'DRAF · MENUNGGU PERSETUJUAN PEMILIK & TINJAUAN HUKUM.',
    scopeNotice:
      'Status: Draf pratinjau menunggu persetujuan final pemilik usaha & peninjauan hukum. Mengatur pemakaian situs publik ini dan gambaran umum cara kerja Web by Aga; setiap proyek berbayar wajib didahului kesepakatan penawaran dan ruang lingkup tertulis.',
    meta: {
      version: 'Draf · Situs Publik v2.3',
      lastReviewed: '2026-12-26',
      operator: 'Web by Aga — Studio Web Independen perorangan dikelola Muhammad Aga Putra (Indonesia)',
      contactChannelLabel: 'WhatsApp Resmi (wa.me/6285169084136) atau Instagram (@website_by_aga)',
    },
    sections: [
      {
        id: 'penggunaan-situs-id',
        heading: '1. Identitas Pengelola, Konsultasi Non-Ikatan & Alur Order',
        paragraphs: [
          'Situs https://web-by-aga.vercel.app dikelola langsung oleh Muhammad Aga Putra (Web by Aga, berbasis di Indonesia). Mengakses halaman harga (/harga-pembuatan-website), mencoba kalkulator, melihat demo konsep, atau mengirim brief lewat /id/inquiry bersifat konsultasi awal—belum membentuk kontrak kerja mengikat maupun pemesanan jadwal otomatis.',
          'Pengerjaan berbayar baru dimulai setelah kedua belah pihak menyepakati penawaran & ruang lingkup tertulis, klien menyerahkan materi awal yang dibutuhkan, dan pembayaran DP 50% diterima.',
        ],
      },
      {
        id: 'ruang-lingkup-revisi-jadwal-id',
        heading: '2. Ruang Lingkup, Revisi, Jadwal & Keterlambatan Materi',
        paragraphs: [
          'Setiap paket memiliki batasan halaman, produk/unit, putaran revisi minor (2x paket standar; 4x Digital Lengkap), dan fitur yang disepakati tertulis sebelum pengerjaan. Permintaan tambahan di luar ruang lingkup atau perubahan tata letak setelah pratinjau disetujui dihitung sebagai add-on atau kesepakatan tambahan terpisah.',
          'Estimasi waktu pengerjaan ditetapkan tertulis sebelum DP dibayar dan bergantung pada kelengkapan materi awal dari klien (profil usaha, daftar layanan/produk, foto, nomor kontak) serta umpan balik revisi. Keterlambatan pengiriman materi atau revisi dari klien menggeser jadwal tayang menyesuaikan kondisi aktual.',
        ],
      },
      {
        id: 'pembayaran-pembatalan-serah-terima-id',
        heading: '3. Skema Pembayaran, Pembatalan & Hak Kepemilikan Aset',
        paragraphs: [
          'Paket statis menggunakan skema 50/50 dari total investasi tahun pertama (DP 50% di awal sebelum pengerjaan, pelunasan 50% setelah pratinjau selesai dan sebelum website tayang publik). Tidak ada pembayaran kartu otomatis pada situs ini.',
          'Ketentuan penundaan, pembatalan proyek sepihak, dan perhitungan refund (memperhitungkan proporsi pekerjaan yang sudah dikerjakan atau biaya domain pihak ketiga yang telah didaftarkan atas nama klien) ditetapkan secara tertulis saat kesepakatan proyek sebelum pengerjaan dimulai.',
          'Setelah pelunasan 100%, domain terdaftar atas nama usaha klien dan seluruh file/source code diserahkan kepada klien, disertai garansi perbaikan bug teknis selama 14 hari kalender untuk ruang lingkup yang disepakati.',
        ],
      },
      {
        id: 'demo-dan-portofolio-id',
        heading: '4. Pemisahan Proyek Klien Nyata, Demo Konsep & Layanan Pihak Ketiga',
        paragraphs: [
          'Seluruh 21 demo Indonesia (/demo/*, termasuk AgaOps Portal) dan 5 demo Inggris (/en/demos/*) memakai data simulasi contoh, bukan sistem transaksi klien nyata. Proyek klien aktif (Fastclean Cleaning Service, Pratama Tehnik Service, PT. Waja Mulia Indah, BKJ Group / PT Bintang Kepri Jaya) serta proyek institusi (Wilmar Buku di donasi-buku.wbi.ac.id) ditampilkan sesuai lingkup pekerjaan tanpa jaminan hasil penjualan atau peringkat Google #1.',
          'Registrar domain, penyedia hosting (Cloudflare Static atau server cPanel), WhatsApp, dan layanan eksternal berjalan sesuai syarat dan tarif penyedia masing-masing; perpanjangan domain tahun ke-2+ dan server berbayar menjadi tanggung jawab pemilik website.',
        ],
      },
      {
        id: 'sk-website-care-id',
        heading: '5. Syarat & Ketentuan Layanan Opsional Web Care & Update Eceran',
        paragraphs: [
          'Pemeliharaan pasca-live bersifat opsional tanpa kontrak mengikat: Update Eceran (Rp30.000/putaran, maks. 3 poin ubahan ringan, est. 2–3 hari kerja), Website Care Lite (Rp85.000/bulan, cek web/SSL/tombol WA, kuota 6 poin update/bulan + optimasi foto HP, est. maks. 1x24 jam kerja), dan Website Care Plus (Rp150.000/bulan, fitur Care Lite + kuota 15 poin update/bulan + 1 banner promo sederhana/bln + prioritas hari sama).',
        ],
        bullets: [
          'Batas Layanan: hanya mengganti isi pada desain yang sudah ada (teks, harga, foto produk, nomor kontak, promo). Tambah halaman, fitur baru, atau redesign dihitung terpisah.',
          'Aturan Kuota Bulanan: kuota 6 atau 15 poin berlaku pada bulan berjalan, tidak terakumulasi ke bulan berikutnya, dan bukan revisi tanpa batas. Klien bebas berhenti berlangganan sebelum periode bulan berikutnya.',
        ],
      },
      {
        id: 'tanggung-jawab-perselisihan-id',
        heading: '6. Tanggung Jawab Pihak, Penyangkalan & Penyelesaian Perselisihan',
        paragraphs: [
          'Klien bertanggung jawab memastikan materi teks, foto, merek, dan izin usaha yang diberikan tidak melanggar hukum atau hak pihak ketiga. Informasi di situs ini disajikan sebagaimana adanya tanpa jaminan peringkat #1 Google maupun angka penjualan.',
          'Jika terjadi kendala teknis atau ketidaksepahaman proyek, para pihak mengutamakan musyawarah tertulis secara itikad baik melalui kanal kontak resmi Web by Aga (WhatsApp wa.me/6285169084136 / Instagram @website_by_aga), tanpa mengurangi hak wajib menurut hukum Indonesia.',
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
    lead: 'Penjelasan terbuka mengenai data yang dikumpulkan, dasar & tujuan pemrosesan, penyedia pihak ketiga, pengamanan, masa simpan, dan hak Anda di https://web-by-aga.vercel.app.',
    scopeBadge: 'DRAF · MENUNGGU PERSETUJUAN PEMILIK & TINJAUAN HUKUM.',
    scopeNotice:
      'Status: Draf keterbukaan privasi menunggu persetujuan pemilik usaha & peninjauan hukum (bukan dokumen final). Menjelaskan cara situs statis Web by Aga bekerja saat ini sesuai prinsip keterbukaan data.',
    meta: {
      version: 'Draf · Situs Publik v2.3',
      lastReviewed: '2026-12-26',
      operator: 'Web by Aga — Studio Web Independen dikelola Muhammad Aga Putra (Indonesia)',
      contactChannelLabel: 'WhatsApp Resmi (wa.me/6285169084136) atau Instagram (@website_by_aga)',
    },
    sections: [
      {
        id: 'data-dikumpulkan-id',
        heading: '1. Data yang Dikumpulkan, Penyimpanan Browser & Status Analytics',
        paragraphs: [
          'Halaman Indonesia (/id, /id/inquiry, /harga-pembuatan-website, /jasa-*) berjalan sebagai situs statis tanpa database akun pengguna maupun endpoint form backend di server.',
        ],
        bullets: [
          'Form Ringkasan Proyek Opsional (/id/inquiry): Data wajib berupa Nama, Paket/Kebutuhan, dan Cerita Kebutuhan Usaha; data opsional berupa Email, Kota/Wilayah, Nama Usaha, Perkiraan Anggaran, dan Target Waktu. Seluruh isian dirangkai lokal di browser Anda tanpa tersimpan di server situs ini.',
          'Handoff WhatsApp Manual: Tombol Lanjutkan ke WhatsApp menyusun tautan wa.me/6285169084136 agar Anda memeriksa dan mengirim pesan sendiri. Pesan yang Anda kirim diproses oleh WhatsApp / Meta Platforms.',
          'Penyimpanan Browser & Analytics: Parameter kampanye UTM (bila ada di URL, tanpa cookie/PII) disimpan sementara di sessionStorage tab; hanya halaman demo /demo/custom-app yang menyimpan data simulasi di localStorage. Google Analytics 4 saat ini TIDAK aktif di situs live karena VITE_GA_MEASUREMENT_ID belum diisi saat build.',
        ],
      },
      {
        id: 'tujuan-dasar-transfer-id',
        heading: '2. Tujuan, Dasar Pemrosesan, Log Hosting & Pemrosesan Lintas Negara',
        paragraphs: [
          'Tujuan & Dasar Pemrosesan (selaras UU No. 27 Tahun 2022 / UU PDP): Data yang Anda kirimkan secara sukarela melalui WhatsApp digunakan terbatas untuk menjawab pertanyaan layanan, mengevaluasi kecocokan lingkup, menyusun penawaran tertulis, dan melaksanakan proyek yang disepakati atas persetujuan aktif dan persiapan perjanjian dengan Anda.',
          'Penyedia Pihak Ketiga & Lintas Negara: Penyedia hosting Vercel memproses metadata koneksi HTTP standar (alamat IP, jenis browser, URL akses, waktu akses) untuk penayangan dan keamanan situs; komunikasi via WhatsApp melewati infrastruktur global Meta sesuai kebijakan privasi penyedia masing-masing.',
        ],
      },
      {
        id: 'keamanan-retensi-hak-id',
        heading: '3. Pengamanan, Masa Simpan & Hak Pemilik Data Pribadi',
        paragraphs: [
          'Pengamanan & Materi Proyek: Koneksi situs dienkripsi HTTPS, tanpa database formulir maupun kata sandi akun tersimpan di repositori publik. Jika klien membagikan kredensial sementara domain atau hosting saat pengerjaan proyek, klien diimbau mengganti atau mencabut akses sementara setelah serah terima selesai.',
          'Masa Simpan & Hak Pengguna: Web by Aga tidak pernah menjual atau menyewakan data kontak pengunjung. Riwayat pesan WhatsApp disimpan hanya selama diperlukan untuk komunikasi layanan atau pengerjaan proyek hingga Anda meminta penghapusan. Anda berhak meminta informasi pemrosesan, akses salinan korespondensi, koreksi, penarikan persetujuan, atau penghapusan data melalui WhatsApp Resmi (wa.me/6285169084136) atau Instagram (@website_by_aga).',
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
