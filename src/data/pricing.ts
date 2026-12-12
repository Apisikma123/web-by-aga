export type PackageGroup = 'start' | 'sell' | 'complete' | 'custom';
export type PricingHierarchyTier = 'entry' | 'business' | 'recommended' | 'specialist';

export interface PricingPackage {
  readonly id: string;
  readonly name: string;
  readonly tier: PricingHierarchyTier;
  readonly tierLabel: 'ENTRY' | 'BUSINESS' | 'RECOMMENDED' | 'SPECIALIST';
  /** Harga jasa pembuatan website dalam Rupiah (sekali bayar). */
  readonly price: number;
  readonly startingFrom?: boolean;
  readonly group: PackageGroup;
  readonly targetNiche: string;
  readonly summary: string;
  readonly benefit: string;
  readonly scope: readonly string[];
  readonly limits: string;
  /** Menandakan paket membutuhkan server dengan dukungan proses backend / database aktif. */
  readonly requiresBackend?: boolean;
}

export interface PricingAddon {
  readonly id: string;
  readonly name: string;
  readonly price: number;
  readonly billing: 'sekali bayar' | 'per bulan' | 'per putaran';
  readonly description: string;
  readonly note: string;
}

export interface DomainHostingItem {
  readonly id: string;
  readonly name: string;
  readonly price: number;
  /** Estimasi tarif perpanjangan tahun ke-2+ jika berbeda dari promo tahun pertama. */
  readonly renewalPrice?: number;
  readonly billing: 'per tahun';
  readonly description: string;
  readonly saving?: number;
  readonly badge?: string;
  readonly customPriceLabel?: string;
  /** Potongan tahun pertama jika digabung dengan domain bisnis (.com / .id / .co.id). */
  readonly bundleDiscount?: number;
  /** Menandakan hosting mendukung proses backend Node.js / database aktif. */
  readonly supportsBackend?: boolean;
}

export const pricingMeta = {
  businessName: 'Web by Aga',
  owner: 'Muhammad Aga Putra',
  version: '5.0-V9-PRICING-ARCH',
  updatedAt: '2026-12-11',
} as const;

export const paymentTerms = {
  downPaymentPercent: 50,
  finalPaymentPercent: 50,
  freeInitialConsultation: true,
  noFreeCustomPreview: true,
  initialWarrantyDays: 14,
} as const;

export const revisionTerms = {
  includedMinorRounds: 2,
  additionalMinorRevisionFee: 30000,
} as const;

/** Tiga paket utama lintas hierarki: Entry (Mini Rp200rb) · Business Anchor (Profil Usaha Rp490rb) · Recommended (Digital Lengkap Rp700rb). */
export const entryPackageIds = ['PKG_WEB_MINI', 'PKG_PROFIL_USAHA', 'PKG_DIGITAL_LENGKAP'] as const;

export const pricingPackages: readonly PricingPackage[] = [
  {
    id: 'PKG_WEB_MINI',
    name: 'Website Mini',
    tier: 'entry',
    tierLabel: 'ENTRY',
    price: 99000,
    group: 'start',
    targetNiche: 'UMKM pemula, usaha rumahan, florist, jasa lokal, atau pengganti Linktree',
    summary: '1 halaman ringkas & responsif berisi info usaha, layanan utama, dan tombol WhatsApp (tanpa SEO / Pencarian Google).',
    benefit: 'Solusi awal yang ringkas agar informasi usaha dan kontak WhatsApp mudah dibuka melalui satu tautan di HP.',
    scope: ['1 halaman profil ringkas', 'Tampilan responsif HP, tablet & laptop', 'Gratis Logo Simple (PNG, JPG, SVG)', 'Tombol chat langsung ke WhatsApp'],
    limits: '1 halaman statis tanpa SEO (Pencarian Google), tanpa multi-halaman atau database; bundling siap online Rp200.000 sudah termasuk Pin Maps + QR (Rp61.000) & domain .my.id (Rp40.000).',
  },
  {
    id: 'PKG_PROFIL_USAHA',
    name: 'Profil Usaha',
    tier: 'business',
    tierLabel: 'BUSINESS',
    price: 450000,
    group: 'start',
    targetNiche: 'Kontraktor, bengkel las, jasa servis, arsitek, konsultan, dan supplier B2B tahap awal',
    summary: '1 halaman profil usaha statis & responsif untuk menampilkan identitas usaha, daftar layanan utama, dan tombol WhatsApp.',
    benefit: 'Pilihan bisnis terpercaya untuk menampilkan layanan inti dan identitas resmi perusahaan dengan cepat.',
    scope: ['1 halaman profil & daftar layanan', 'Tampilan responsif HP, tablet & laptop', 'Gratis Logo Simple (PNG, JPG, SVG)', 'Tombol konsultasi WhatsApp'],
    limits: 'Tanpa CMS, tanpa Google Maps & QR, tanpa galeri proyek, tanpa SEO Teknis/Search Console, Favicon & Open Graph.',
  },
  {
    id: 'PKG_PORTOFOLIO',
    name: 'Website Portofolio',
    tier: 'business',
    tierLabel: 'BUSINESS',
    price: 450000,
    group: 'start',
    targetNiche: 'Fotografer, videografer, wedding organizer, MUA, dan desainer interior',
    summary: 'Halaman showcase hasil karya beresolusi rapi lengkap dengan rincian paket jasa dan alur pemesanan.',
    benefit: 'Hasil karya tersusun per kategori sehingga calon klien tidak perlu membuka banyak file PDF atau sorotan media sosial.',
    scope: ['Galeri portofolio per kategori', 'Rincian paket layanan', 'Alur kerja, FAQ klien & Gratis Logo Simple', 'Tombol tanya jadwal via WhatsApp'],
    limits: 'Showcase portofolio statis; pembaruan foto berkala dilakukan manual tanpa panel login.',
  },
  {
    id: 'PKG_KATALOG_PRODUK',
    name: 'Katalog Produk',
    tier: 'business',
    tierLabel: 'BUSINESS',
    price: 500000,
    group: 'sell',
    targetNiche: 'Supplier B2B, toko retail, furniture custom, konveksi, percetakan, oleh-oleh, dan grosir',
    summary: 'Etalase produk per kategori dengan pencarian, spesifikasi barang, harga, dan tombol pesan ke WhatsApp.',
    benefit: 'Pembeli memilih sendiri produk yang diminati, lalu nama barang otomatis tertulis saat masuk ke chat WhatsApp.',
    scope: ['Etalase produk per kategori & pencarian', 'Foto, harga, dan spesifikasi produk', 'Tombol pesan WhatsApp otomatis isi nama produk', 'Gratis Logo Simple + responsif HP & desktop'],
    limits: 'Etalase katalog statis ke WhatsApp; belum termasuk keranjang checkout otomatis atau potong stok database.',
  },
  {
    id: 'PKG_KOST_RENTAL',
    name: 'Kost & Rental',
    tier: 'business',
    tierLabel: 'BUSINESS',
    price: 500000,
    group: 'sell',
    targetNiche: 'Rental alat berat/event, kendaraan, logistik armada, kost, dan homestay',
    summary: 'Halaman daftar unit kendaraan, alat, atau kamar lengkap dengan fasilitas, tarif sewa, dan syarat sewa.',
    benefit: 'Mengurangi pertanyaan berulang karena calon penyewa dapat mengecek spesifikasi, tarif, dan ketentuan sewa lebih dulu.',
    scope: ['Daftar unit armada, alat, atau tipe kamar', 'Rincian fasilitas, tarif, dan syarat sewa', 'Label status ketersediaan manual + Logo Simple', 'Tombol cek unit ke WhatsApp'],
    limits: 'Status ketersediaan diperbarui manual; belum termasuk kalender sinkronisasi booking real-time.',
  },
  {
    id: 'PKG_DIGITAL_LENGKAP',
    name: 'Paket Digital Lengkap',
    tier: 'recommended',
    tierLabel: 'RECOMMENDED',
    price: 660000,
    group: 'complete',
    targetNiche: 'Kontraktor, supplier B2B, jasa panggilan (AC, cleaning, laundry), konsultan, dan bisnis mapan',
    summary:
      'Rekomendasi utama untuk presentasi bisnis lengkap: company profile multi-bagian + Pin Google Maps & QR + SEO Teknis + Search Console + Favicon + Open Graph + 4x revisi minor.',
    benefit:
      'Selisih Rp210.000 dibanding Profil Usaha (Rp490.000) langsung melengkapi bisnis Anda dengan presentasi multi-bagian, Pin Maps & QR, SEO Teknis, Search Console, Favicon, Open Graph & +2 revisi minor (total 4x).',
    scope: [
      'Presentasi bisnis lengkap multi-bagian & galeri proyek',
      'Pin Google Maps + QR Code Usaha (terpasang siap pakai)',
      'Setup SEO Teknis (heading, meta & sitemap) + Google Search Console',
      'Favicon & kartu pratinjau share Open Graph + Logo Simple gratis',
      'Kuota 4 putaran revisi minor gratis (+2x ekstra) & garansi bug 14 hari',
    ],
    limits:
      'Website statis cepat tanpa dashboard CMS/backend; domain bawaan .my.id + pengaturan awal (Rp40.000, opsi .com Rp250.000/thn di kalkulator); SEO merapikan struktur teknis tanpa jaminan peringkat.',
  },
  {
    id: 'PKG_MENU_DIGITAL',
    name: 'Menu Digital + QR',
    tier: 'specialist',
    tierLabel: 'SPECIALIST',
    price: 250000,
    group: 'sell',
    targetNiche: 'Kafe, rumah makan, bakery, kedai kopi, dan katering harian',
    summary: 'Daftar menu online berfoto per kategori yang dapat diakses pelanggan melalui scan QR di meja.',
    benefit: 'Pelanggan melihat foto dan harga menu terbaru dari HP lalu mengirim pesanan terformat ke WhatsApp kasir.',
    scope: ['Daftar menu berfoto per kategori', 'Desain kode QR siap cetak untuk meja', 'Rekap pesanan otomatis ke WhatsApp', 'Gratis Logo Simple + responsif di layar HP'],
    limits: 'Katalog menu statis + penerusan pesan ke WhatsApp; belum termasuk sistem kasir POS atau pembayaran otomatis.',
  },
  {
    id: 'PKG_BOOKING_LITE',
    name: 'Booking WhatsApp Lite',
    tier: 'specialist',
    tierLabel: 'SPECIALIST',
    price: 600000,
    group: 'sell',
    targetNiche: 'Klinik, bengkel motor/mobil, salon, barbershop, pet care, detailing, dan kursus',
    summary: 'Formulir permintaan jadwal tempat pelanggan memilih layanan, tanggal, dan jam sebelum dikirim ke WhatsApp admin.',
    benefit: 'Data calon pelanggan masuk ke WhatsApp dalam format rapi sehingga admin lebih cepat mengonfirmasi jadwal.',
    scope: ['Formulir pilih layanan, tanggal, dan jam', 'Validasi input dasar di browser', 'Format rekap reservasi rapi ke WhatsApp', 'Halaman daftar layanan & lokasi'],
    limits: 'Formulir penerusan reservasi ke WhatsApp (tanpa database jadwal/sinkronisasi slot otomatis dan tanpa company profile multi-bagian).',
  },
  {
    id: 'PKG_CUSTOM_APP',
    name: 'Custom Web Application',
    tier: 'specialist',
    tierLabel: 'SPECIALIST',
    price: 1500000,
    startingFrom: true,
    group: 'custom',
    requiresBackend: true,
    targetNiche: 'Operasional internal, portal pencatatan order, inventaris, atau alur khusus',
    summary: 'Aplikasi web dengan logika khusus, database aktif, dan halaman dashboard sesuai proses kerja usaha Anda.',
    benefit: 'Membantu pencatatan dan alur operasional yang tidak cukup ditangani oleh halaman website statis biasa.',
    scope: ['Diskusi & perumusan alur sistem tertulis', 'Database aktif & API backend sesuai kesepakatan', 'Halaman panel admin / operasional', 'Garansi perbaikan bug teknis awal 14 hari'],
    limits: 'Biaya final menyesuaikan kompleksitas fitur yang disepakati tertulis sebelum proyek berjalan; wajib menggunakan Server Pro cPanel (Rp400.000/thn) atau server backend milik Anda.',
  },
];

export const domainHostingOptions = {
  note: 'Biaya jasa pembuatan website dibayar 1x (DP 50% di awal, pelunasan 50% sebelum live). Biaya domain & hosting dibayar terpisah penuh di awal sebelum aktivasi domain dan server. Tarif perpanjangan tahun berikutnya mengikuti harga resmi penyedia (registrar/server) yang dapat berubah.',
  domains: [
    {
      id: 'DOM_MY_ID',
      name: 'Domain .my.id',
      price: 40000,
      renewalPrice: 60000,
      billing: 'per tahun',
      badge: 'Pengaturan Awal Thn Ke-1',
      description:
        'Domain .my.id + pengaturan awal: Rp40.000 (tahun ke-1). Tahun ke-2 dst: Perpanjangan domain + pengelolaan DNS: Rp60.000/tahun (pemrosesan renewal, bantuan DNS, pengingat masa aktif & konfigurasi dasar; kepemilikan penuh klien).',
    },
    {
      id: 'DOM_COM',
      name: 'Domain .com',
      price: 250000,
      renewalPrice: 280000,
      billing: 'per tahun',
      badge: 'Paling Masuk Akal untuk Bisnis',
      description: 'Ekstensi komersial paling familier; lebih hemat dari .id & .co.id (estimasi perpanjangan thn ke-2 Rp280.000).',
    },
    {
      id: 'DOM_ID',
      name: 'Domain .id',
      price: 270000,
      renewalPrice: 300000,
      billing: 'per tahun',
      description: 'Ekstensi identitas Indonesia singkat untuk brand lokal (estimasi perpanjangan thn ke-2 Rp300.000).',
    },
    {
      id: 'DOM_CO_ID',
      name: 'Domain .co.id',
      price: 330000,
      renewalPrice: 350000,
      billing: 'per tahun',
      badge: 'Wajib dokumen badan usaha',
      description: 'Ekstensi perusahaan berbadan hukum PT/CV (estimasi perpanjangan thn ke-2 Rp350.000).',
    },
    {
      id: 'DOM_CUSTOM',
      name: 'Ekstensi Lain (.org / .net / .store)',
      price: 0,
      billing: 'per tahun',
      customPriceLabel: 'Cek tarif registrar',
      description: 'Tersedia ekstensi lain sesuai ketersediaan nama; biaya mengikuti tarif registrar resmi saat pengecekan.',
    },
  ] as readonly DomainHostingItem[],
  hosting: [
    {
      id: 'HOST_FREE',
      name: 'Cloudflare Static',
      price: 0,
      billing: 'per tahun',
      customPriceLabel: 'Gratis (Rp0)',
      badge: 'Kompatibel untuk website statis',
      supportsBackend: false,
      description: 'Hosting statis cepat dengan SSL HTTPS sesuai batas layanan Cloudflare Pages. Penyerahan berupa file website & akses layanan statis yang tersedia; tanpa cPanel, tanpa email @namadomain.com, dan tidak mendukung backend/database aktif.',
    },
    {
      id: 'HOST_STARTER',
      name: 'Server Starter cPanel',
      price: 200000,
      billing: 'per tahun',
      bundleDiscount: 30000,
      supportsBackend: false,
      description: 'Kapasitas 1 GB dengan akses cPanel, SSL HTTPS, dan akun email domain dasar sesuai kuota paket penyedia server. Cocok untuk website profil atau katalog statis.',
    },
    {
      id: 'HOST_MEDIUM',
      name: 'Server cPanel Medium',
      price: 350000,
      billing: 'per tahun',
      bundleDiscount: 50000,
      supportsBackend: false,
      description: 'Penyimpanan lebih lega sesuai ketentuan resource penyedia server, akses cPanel, dan email bisnis @namadomain.com.',
    },
    {
      id: 'HOST_PRO',
      name: 'Server Pro cPanel',
      price: 400000,
      billing: 'per tahun',
      bundleDiscount: 100000,
      badge: 'Mendukung Backend & Email Bisnis',
      supportsBackend: true,
      description: 'Kapasitas cloud lebih tinggi sesuai ketentuan fair usage penyedia server, akses cPanel, email bisnis, dukungan Node.js/Python & database untuk sistem web, serta SSL.',
    },
    {
      id: 'HOST_MAX',
      name: 'Server Bisnis Max Prioritas',
      price: 600000,
      billing: 'per tahun',
      bundleDiscount: 150000,
      badge: 'Resource Cloud Prioritas',
      supportsBackend: true,
      description: 'Resource cloud prioritas sesuai ketentuan penyedia server untuk aplikasi kustom & trafik lebih padat, akses cPanel, email bisnis, serta dukungan Node.js/database.',
    },
  ] as readonly DomainHostingItem[],
  bundling: [
    {
      id: 'BND_MY_ID_FREE',
      name: 'Paket Mulai Online (Web Mini + .my.id + Cloudflare Static)',
      price: 200000,
      billing: 'per tahun',
      description:
        'Bundling siap online tahun ke-1: jasa Website Mini Rp99.000 (DP 50% jasa Rp49.500, sisa Rp49.500 saat selesai) + Pin Google Maps & QR Rp61.000 + Domain .my.id + pengaturan awal Rp40.000 + Cloudflare Static Rp0 (Rp150.500 dibayar di awal sesuai kebijakan).',
    },
    {
      id: 'BND_LENGKAP_MYID',
      name: 'Paket Digital Lengkap + .my.id + Cloudflare Static',
      price: 700000,
      billing: 'per tahun',
      description:
        'Total siap online tahun ke-1 (tergantung ketersediaan & ketentuan domain): jasa Paket Digital Lengkap Rp660.000 + domain .my.id Rp40.000 + Cloudflare Static Rp0 + paket kelengkapan SEO Teknis, Maps & QR, Logo Simple, OG Share & 4x revisi.',
    },
    {
      id: 'BND_COM_MAX',
      name: 'Domain .com + Server Bisnis Max',
      price: 700000,
      billing: 'per tahun',
      saving: 150000,
      description: 'Potongan bundling tahun pertama Rp150.000 dari estimasi satuan Rp850.000 untuk kebutuhan resource cloud prioritas & cPanel.',
    },
  ] as readonly DomainHostingItem[],
} as const;

export const costComparisonRows = [
  { component: 'Jasa pembuatan website', payment: 'Sekali bayar (DP 50% di awal, pelunasan 50% sebelum live)' },
  { component: 'Domain (.my.id / .com / .id / .co.id)', payment: 'Terpisah per tahun, dibayar penuh sebelum aktivasi (tarif renewal sesuai registrar)' },
  { component: 'Hosting statis Cloudflare', payment: 'Gratis (Rp0) sesuai batas layanan Cloudflare Pages (tanpa cPanel)' },
  { component: 'Hosting cPanel (Starter s/d Bisnis Max)', payment: 'Terpisah per tahun, dibayar penuh sebelum aktivasi (termasuk akses cPanel & email)' },
  { component: 'Website Care Lite', payment: 'Opsional Rp100.000/bulan (tidak wajib berlangganan)' },
] as const;

export const transparencyDetails = [
  {
    title: 'Kepemilikan domain & hak pindah',
    text: 'Domain didaftarkan untuk nama usaha Anda (atau memakai domain milik Anda sendiri) dan bebas dipindahkan/ditransfer kapan saja. File website dan source code sesuai paket menjadi hak usaha Anda setelah pelunasan 50%, sehingga Anda bebas memindahkan website ke server lain.',
  },
  {
    title: 'Akses cPanel vs Cloudflare Static',
    text: 'Jika memilih paket hosting cPanel, akses login cPanel dan file website diserahkan setelah pelunasan. Jika memilih Cloudflare Static (Rp0), file website dan source code diserahkan serta DNS diarahkan ke domain Anda; tidak ada cPanel dan akses akun Cloudflare internal tidak diserahkan (kecuali memakai akun Cloudflare Anda sendiri).',
  },
  {
    title: 'Pembayaran jasa vs domain & hosting',
    text: 'DP 50% dan pelunasan 50% berlaku khusus untuk biaya jasa pembuatan website. Biaya domain dan hosting berbayar merupakan komponen terpisah yang dibayar penuh di awal sebelum aktivasi domain dan server.',
  },
  {
    title: 'Kapan ada biaya tambahan',
    text: 'Tidak ada tagihan bulanan wajib untuk jasa pembuatan. Biaya tambahan hanya berlaku jika Anda memesan add-on opsional, revisi minor tambahan setelah kuota gratis paket habis (Rp30.000/putaran), atau penambahan fitur/perubahan scope besar.',
  },
  {
    title: 'Estimasi perpanjangan tahunan',
    text: 'Domain (dan hosting cPanel jika memilih paket berbayar) diperpanjang tiap 12 bulan. Tarif perpanjangan tidak bersifat tetap dan dapat berubah mengikuti harga resmi registrar atau penyedia server yang berlaku.',
  },
  {
    title: 'Jika layanan tahunan tidak diperpanjang',
    text: 'Apabila masa aktif domain habis dan tidak diperpanjang, alamat domain akan berhenti mengarah ke website hingga diperpanjang kembali. Jika memakai Cloudflare Static, hosting tetap Rp0 sesuai ketentuan Cloudflare Pages selama domain Anda aktif.',
  },
] as const;

export const pricingAddons: readonly PricingAddon[] = [
  {
    id: 'ADD_LOGO_SIMPLE',
    name: 'Logo Simple (Gratis Semua Paket)',
    price: 0,
    billing: 'sekali bayar',
    description: 'Bonus gratis 1 konsep logo sederhana (1 revisi minor) dalam format PNG transparan, JPG, dan SVG untuk setiap paket website.',
    note: 'Gratis (Rp0) untuk semua pemesanan paket website. Tidak termasuk ilustrasi kompleks atau brand guideline.',
  },
  {
    id: 'ADD_PIN_QR_BUNDLE',
    name: 'Pin Google Maps + QR Code Usaha',
    price: 61000,
    billing: 'sekali bayar',
    description: 'Pemasangan titik pin lokasi usaha di Google Maps plus file QR Code siap cetak yang mengarah ke website/WA.',
    note: 'Pelengkap paket Website Mini agar siap online Rp200.000 (tanpa SEO / Pencarian Google).',
  },
  {
    id: 'ADD_SEO_DASAR',
    name: 'SEO Dasar (Pencarian Google)',
    price: 200000,
    billing: 'sekali bayar',
    description: 'Merapikan struktur teknis halaman agar lebih mudah dibaca dan diindeks mesin pencari Google.',
    note: 'Mencakup struktur heading, meta title/description, sitemap, dan pendaftaran Google Search Console. Tidak menjanjikan hasil atau peringkat tertentu di Google.',
  },
  {
    id: 'ADD_PIN_GMAPS',
    name: 'Google Maps Setup',
    price: 100000,
    billing: 'sekali bayar',
    description: 'Pemasangan titik pin lokasi usaha di Google Maps agar alamat akurat, mudah dicari, dan siap dibagikan ke pelanggan.',
    note: 'Fokus pada titik koordinat, alamat, dan link arah Google Maps. Berbeda dari pengisian profil lengkap di Google Business Profile.',
  },
  {
    id: 'ADD_GMAPS_SETUP',
    name: 'Google Business Profile Setup',
    price: 150000,
    billing: 'sekali bayar',
    description: 'Penyiapan profil bisnis usaha di Google Business Profile (nama usaha, kategori, alamat, deskripsi, jam buka) agar muncul di Google & Google Maps.',
    note: 'Berbeda dengan Pin Google Maps + QR Code Usaha yang sudah termasuk di bundling Website Mini maupun Paket Digital Lengkap. Verifikasi akhir mengikuti ketentuan Google; tidak menjanjikan peringkat tertentu.',
  },
  {
    id: 'ADD_GOOGLE_ADS',
    name: 'Google Ads Setup',
    price: 250000,
    billing: 'sekali bayar',
    description: 'Setup awal 1 kampanye iklan pencarian Google Ads yang mengarah ke website dan tombol WhatsApp usaha.',
    note: 'Teks iklan disusun dari materi usaha klien; saldo tayangan iklan tidak termasuk dan dibayar langsung klien ke akun Google Ads. Tidak menjanjikan jumlah klik, leads, atau penjualan.',
  },
  {
    id: 'ADD_META_ADS',
    name: 'Meta Ads Setup',
    price: 250000,
    billing: 'sekali bayar',
    description: 'Setup awal 1 kampanye iklan Instagram & Facebook yang mengarahkan calon pembeli ke website atau WhatsApp.',
    note: 'Materi visual & copy dasar disediakan pelanggan; saldo iklan tidak termasuk dan dibayar langsung klien ke akun Meta Ads. Tidak menjanjikan jumlah leads atau penjualan.',
  },
  {
    id: 'ADD_THEME_TOGGLE',
    name: 'Tema Gelap & Terang (Dark/Light Mode)',
    price: 100000,
    billing: 'sekali bayar',
    description: 'Tombol ganti tampilan terang & gelap otomatis dengan penyimpanan preferensi pengunjung di browser.',
    note: 'Sekali bayar untuk website statis; memastikan warna teks & tombol tetap terbaca kontras di mode terang maupun gelap.',
  },
  {
    id: 'ADD_BILINGUAL_ID_EN',
    name: 'Bahasa Bilingual (Indonesia & Inggris)',
    price: 200000,
    billing: 'sekali bayar',
    description: 'Tambahan pilihan ganti bahasa Indonesia & Inggris lengkap untuk profil usaha, layanan, tombol CTA, dan navigasi.',
    note: 'Cocok untuk klien B2B, ekspor, pariwisata, atau perusahaan yang melayani tamu asing (untuk sistem/katalog sangat besar menyesuaikan ruang lingkup).',
  },
  {
    id: 'ADD_REVISI_EKSTRA',
    name: 'Revisi Minor Ekstra',
    price: 30000,
    billing: 'per putaran',
    description: 'Tambahan 1 putaran revisi minor di luar kuota gratis paket (penyesuaian teks, foto, atau warna dalam struktur awal).',
    note: 'Hanya ditagihkan jika Anda membutuhkan putaran revisi tambahan setelah kuota gratis (2x Entry/Medium, 4x Digital Lengkap) terpakai.',
  },
  {
    id: 'ADD_SERVER_CARE',
    name: 'Website Care Lite',
    price: 100000,
    billing: 'per bulan',
    description: 'Pemeriksaan website berkala, pemeriksaan tautan dan tombol WhatsApp, pemeriksaan SSL, serta hingga 2 pembaruan konten ringan per bulan.',
    note: 'Batas pekerjaan: hanya pengecekan status halaman, tautan, SSL, dan maksimal 2 pembaruan teks/foto ringan per bulan (bukan pembuatan halaman baru atau fitur baru).',
  },
  {
    id: 'ADD_ADS_MGMT',
    name: 'Pengelolaan Iklan Lite',
    price: 600000,
    billing: 'per bulan',
    description: 'Pemantauan dan penyesuaian berkala untuk 1 platform dan 1 kampanye iklan aktif (Google Ads atau Meta Ads) beserta 1 ringkasan laporan performa per bulan.',
    note: 'Materi iklan disediakan pelanggan; biaya saldo iklan tidak termasuk. Penyesuaian mengikuti batas platform Google/Meta dan tidak menjanjikan hasil penjualan atau jumlah leads.',
  },
];

export const pricingPolicies = [
  'Konsultasi awal gratis melalui WhatsApp untuk menentukan paket yang paling sesuai sebelum Anda memutuskan memesan.',
  'Skema pembayaran DP 50% di awal dan pelunasan 50% sebelum publikasi berlaku khusus untuk biaya jasa pembuatan website.',
  'Biaya domain dan hosting tahunan (bila memesan melalui Web by Aga) dibayar terpisah penuh di awal sebelum aktivasi domain dan server.',
  'Setelah pelunasan selesai, file website dan source code sesuai paket diserahkan sehingga Anda bebas memindahkannya. Akses cPanel diberikan khusus jika memilih hosting cPanel; untuk Cloudflare Static diserahkan file website & pengaturan DNS ke domain Anda (tanpa cPanel).',
  'Setiap paket standar (Entry Website Mini, Medium Profil Usaha & paket khusus) mendapat maksimal 2 putaran revisi minor gratis, sedangkan Paket Digital Lengkap mendapat total 4 putaran revisi minor gratis. Revisi Minor Ekstra dikenakan biaya Rp30.000/putaran.',
  'Garansi perbaikan bug teknis dari pengerjaan awal berlaku gratis selama 14 hari kalender sejak serah terima (tidak memotong kuota revisi). Tarif perpanjangan tahunan dapat berubah sesuai penyedia.',
] as const;

export function formatRupiah(amount: number): string {
  return `Rp${amount.toLocaleString('id-ID')}`;
}

export function priceLabel(pkg: PricingPackage): string {
  return `${pkg.startingFrom ? 'Mulai ' : ''}${formatRupiah(pkg.price)}`;
}

export function downPaymentAmount(pkg: PricingPackage): number {
  return Math.round(pkg.price * (paymentTerms.downPaymentPercent / 100));
}

export function downPaymentLabel(pkg: PricingPackage): string {
  return pkg.startingFrom ? '50% dari kesepakatan jasa' : formatRupiah(downPaymentAmount(pkg));
}
