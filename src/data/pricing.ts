export type PackageGroup = 'start' | 'sell' | 'complete' | 'custom';
export type PricingHierarchyTier = 'entry' | 'business' | 'recommended' | 'specialist';
export type AddonCategory = 'identity' | 'features' | 'marketing' | 'care';

export interface PricingPackage {
  readonly id: string;
  readonly name: string;
  readonly tier: PricingHierarchyTier;
  readonly tierLabel:
    | '1 Halaman'
    | 'Company Profile'
    | 'Galeri Proyek'
    | 'Hingga 20 Produk'
    | 'Katalog Rental'
    | 'Profil + Galeri Proyek'
    | 'Menu QR'
    | 'Booking WhatsApp'
    | 'Aplikasi Web Custom';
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
  readonly category: AddonCategory;
  readonly price: number;
  readonly priceByRequest?: boolean;
  readonly billing: 'sekali bayar' | 'per bulan' | 'per putaran';
  readonly badge?: string;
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
  version: '5.3-FINAL-PSYCHOLOGICAL-MINUS1',
  updatedAt: '2026-12-29',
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
  digitalLengkapMinorRounds: 4,
  additionalMinorRevisionFee: 29999,
} as const;

/** Tiga paket utama: Website Mini Rp199.999 · Website Profil Usaha Rp489.999 · Website Profil & Galeri Proyek Rp699.999. */
export const entryPackageIds = ['PKG_WEB_MINI', 'PKG_PROFIL_USAHA', 'PKG_DIGITAL_LENGKAP'] as const;

export const pricingPackages: readonly PricingPackage[] = [
  {
    id: 'PKG_WEB_MINI',
    name: 'Website Mini',
    tier: 'entry',
    tierLabel: '1 Halaman',
    price: 99000,
    group: 'start',
    targetNiche:
      'Website pertama untuk teknisi, tukang panggilan, cleaning, servis AC, listrik, CCTV, pompa air, dan UMKM sederhana',
    summary:
      'Total siap online Rp199.999 (jasa Rp99.000 + Pin Lokasi Google Maps & QR Rp60.999 + domain .my.id thn-1 Rp40.000 + Cloudflare Static Rp0) — DP 50% awal Rp100.000, pelunasan Rp99.999.',
    benefit:
      'Website usaha satu halaman untuk menampilkan informasi utama, maks. 5 layanan utama (teks), tombol chat WhatsApp, Pin Lokasi Google Maps + QR Code, Logo Simple gratis, dan 2x revisi minor.',
    scope: [
      'Website usaha 1 halaman untuk informasi utama & maks. 5 layanan (teks ringkas)',
      'Tombol chat langsung ke WhatsApp (tanpa formulir input)',
      'Pin Lokasi Google Maps + QR Code siap cetak ke web/WA (termasuk bundling Rp199.999; bukan penyiapan/verifikasi Profil Bisnis Google)',
      'Logo Simple gratis & 2x revisi minor (maks. 3 poin ubahan ringan/putaran)',
    ],
    limits:
      'Batas ketat: 1 halaman, maks. 5 layanan teks, tanpa formulir booking, tanpa galeri proyek, tanpa katalog/filter produk, tanpa Penyiapan Profil Bisnis Google, dan belum termasuk Optimasi SEO On-Page Lanjutan (hanya struktur halaman dasar).',
  },
  {
    id: 'PKG_PROFIL_USAHA',
    name: 'Website Profil Usaha',
    tier: 'business',
    tierLabel: 'Company Profile',
    price: 449999,
    group: 'start',
    targetNiche:
      'CV, PT, kontraktor, perusahaan jasa, bengkel las, dan bisnis yang ingin memiliki profil usaha online lebih profesional',
    summary:
      'Total siap online Rp489.999 (jasa Rp449.999 + domain .my.id & pengaturan awal Rp40.000 + Cloudflare Static Rp0) — skema bayar 50/50: DP Rp245.000, pelunasan Rp244.999.',
    benefit:
      'Website company profile untuk memperkenalkan usaha, keunggulan, layanan esensial, informasi bisnis, WhatsApp, dan 2x revisi minor.',
    scope: [
      'Website company profile 1 halaman (bukan website korporat multi-halaman)',
      'Informasi perusahaan, deskripsi usaha & keunggulan',
      'Daftar layanan esensial (maks. 6 poin), informasi kontak & tombol WhatsApp',
      'Logo Simple gratis & 2x revisi minor',
    ],
    limits:
      'Ketat 1 halaman profil usaha (bukan multi-halaman); tanpa galeri foto proyek, tanpa form booking, tanpa Pin Lokasi Google Maps + QR Code, & tanpa Optimasi SEO On-Page Lanjutan. Butuh profil multi-bagian + galeri maks. 15 proyek + Logo Pro? Pilih Website Profil & Galeri Proyek Rp699.999.',
  },
  {
    id: 'PKG_PORTOFOLIO',
    name: 'Website Portofolio',
    tier: 'business',
    tierLabel: 'Galeri Proyek',
    price: 449999,
    group: 'start',
    targetNiche: 'Kontraktor, bengkel las, jasa renovasi, fotografer, dan jasa kreatif',
    summary:
      'Total siap online Rp489.999 (jasa Rp449.999 + domain .my.id & pengaturan awal Rp40.000 + Cloudflare Static Rp0) — skema bayar 50/50: DP Rp245.000, pelunasan Rp244.999.',
    benefit:
      'Website untuk menampilkan karya, proyek, dan hasil pekerjaan per kategori beserta rincian layanan, alur kerja, FAQ, dan tombol WhatsApp.',
    scope: [
      'Galeri proyek terstruktur (input awal maks. 12 proyek/foto)',
      'Rincian paket atau layanan & alur kerja',
      'FAQ klien & tombol WhatsApp',
      'Logo Simple gratis & 2x revisi minor',
    ],
    limits:
      'Showcase statis (input awal maks. 12 proyek/foto) tanpa CMS/panel login, tanpa form pengajuan jadwal, & tanpa Optimasi SEO On-Page Lanjutan.',
  },
  {
    id: 'PKG_KATALOG_PRODUK',
    name: 'Website Katalog Produk',
    tier: 'business',
    tierLabel: 'Hingga 20 Produk',
    price: 449999,
    group: 'sell',
    targetNiche: 'Supplier, distributor, packaging, kardus custom, konveksi, dan toko B2B',
    summary:
      'Total siap online Rp489.999 (jasa Rp449.999 + domain .my.id & pengaturan awal Rp40.000 + Cloudflare Static Rp0) — skema bayar 50/50: DP Rp245.000, pelunasan Rp244.999.',
    benefit:
      'Katalog produk dengan kategori, pencarian, spesifikasi, dan permintaan melalui WhatsApp berisi nama barang otomatis.',
    scope: [
      'Etalase statis maks. 20 produk + kolom pencarian nama/kode barang',
      'Filter kategori (contoh: pembeli pilih kategori "Alat Ukur" lalu ketik "Clamp Meter" dan klik pesan SKU langsung ke WhatsApp)',
      'Harga/spesifikasi ringkas & tombol WhatsApp otomatis isi nama produk',
      'Logo Simple gratis & 2x revisi minor',
    ],
    limits:
      'Batas input awal maks. 20 produk; katalog statis tanpa keranjang checkout pembayaran otomatis, tanpa database/login admin, tanpa sinkronisasi stok gudang real-time, & tanpa Optimasi SEO On-Page Lanjutan.',
  },
  {
    id: 'PKG_KOST_RENTAL',
    name: 'Website Kost & Rental',
    tier: 'business',
    tierLabel: 'Katalog Rental',
    price: 449999,
    group: 'sell',
    targetNiche: 'Rental scaffolding, alat berat, molen, genset, armada, dan usaha kost',
    summary:
      'Total siap online Rp489.999 (jasa Rp449.999 + domain .my.id & pengaturan awal Rp40.000 + Cloudflare Static Rp0) — skema bayar 50/50: DP Rp245.000, pelunasan Rp244.999.',
    benefit:
      'Website untuk menampilkan properti, kendaraan, alat, atau unit yang disewakan sesuai batas paket lengkap dengan spesifikasi, tarif, syarat sewa, dan tombol WhatsApp.',
    scope: [
      'Daftar properti, kendaraan, alat, atau kamar (input awal maks. 20 unit)',
      'Spesifikasi unit, tarif & syarat sewa',
      'Tombol WhatsApp untuk pengecekan ketersediaan unit',
      'Logo Simple gratis & 2x revisi minor',
    ],
    limits:
      'Batas input awal maks. 20 unit; pengecekan ketersediaan lewat WhatsApp (bukan kunci jadwal otomatis/inventaris real-time atau Optimasi SEO On-Page Lanjutan).',
  },
  {
    id: 'PKG_DIGITAL_LENGKAP',
    name: 'Website Profil & Galeri Proyek',
    tier: 'recommended',
    tierLabel: 'Profil + Galeri Proyek',
    price: 659999,
    group: 'complete',
    targetNiche:
      'Perusahaan, kontraktor, supplier, distributor, dan bisnis yang membutuhkan presentasi online lebih lengkap',
    summary:
      'Total siap online Rp699.999 (jasa Rp659.999 + domain .my.id & pengaturan awal Rp40.000 + Cloudflare Static Rp0) — skema bayar 50/50: DP Rp350.000, pelunasan Rp349.999.',
    benefit:
      'Website profil usaha dengan galeri proyek atau portofolio pekerjaan (selisih Rp210.000 dari Website Profil Usaha Rp489.999 mencakup profil multi-bagian, galeri proyek, Pin Lokasi Google Maps + QR, Favicon, Open Graph, Logo Profesional, dan 4x revisi minor).',
    scope: [
      'Website profil multi-bagian & galeri proyek (input awal maks. 15 proyek)',
      'Pin Lokasi Google Maps + QR Code terpasang siap pakai',
      'Favicon, Open Graph & Logo Profesional (Rp200.000 jadi Rp0)',
      '4x revisi minor gratis & garansi bug 14 hari',
    ],
    limits:
      'Input awal maks. 15 proyek; tidak termasuk database, dashboard admin, Form Pengajuan Jadwal via WhatsApp (tersedia add-on), maupun Optimasi SEO On-Page Lanjutan (tersedia add-on Rp149.999).',
  },
  {
    id: 'PKG_MENU_DIGITAL',
    name: 'Menu Digital + QR',
    tier: 'specialist',
    tierLabel: 'Menu QR',
    price: 249999,
    group: 'sell',
    targetNiche: 'Restoran, kafe, warung, dan bisnis kuliner',
    summary:
      'Total siap online Rp289.999 (jasa Rp249.999 + domain .my.id & pengaturan awal Rp40.000 + Cloudflare Static Rp0) — skema bayar 50/50: DP Rp145.000, pelunasan Rp144.999.',
    benefit:
      'Menu digital yang dapat diakses melalui QR Code meja siap cetak, lengkap dengan foto, kategori menu, dan pemesanan ke WhatsApp kasir.',
    scope: [
      'Menu digital dengan foto & kategori menu (input awal maks. 25 item)',
      'QR Code meja siap cetak & order ke WhatsApp kasir',
      'Logo Simple gratis & 2x revisi minor',
    ],
    limits:
      'Batas input awal maks. 25 item menu statis; QR yang didapat adalah QR meja menu (bukan Pin Lokasi Google Maps Rp60.999). Tidak termasuk POS, pembayaran otomatis, atau Optimasi SEO On-Page Lanjutan.',
  },
  {
    id: 'PKG_BOOKING_LITE',
    name: 'Website Booking via WhatsApp',
    tier: 'specialist',
    tierLabel: 'Booking WhatsApp',
    price: 349999,
    group: 'sell',
    targetNiche: 'Cleaning service, teknisi, servis panggilan, klinik, & usaha jasa berbasis jadwal',
    summary:
      'Total siap online Rp389.999 (jasa Rp349.999 + domain .my.id & pengaturan awal Rp40.000 + Cloudflare Static Rp0) — skema bayar 50/50: DP Rp195.000, pelunasan Rp194.999.',
    benefit:
      'Website dengan formulir pengajuan jadwal melalui WhatsApp (1 halaman fokus jasa maks. 8 layanan, pilih tanggal & jam, validasi input, dan rekap ke WhatsApp admin).',
    scope: [
      '1 halaman jasa fokus (maks. 8 layanan) & formulir pengajuan tanggal/jam',
      'Validasi input & format pesan rekap otomatis ke WhatsApp admin',
      'Logo Simple gratis & 2x revisi minor',
    ],
    limits:
      'Formulir hanya mengirim pengajuan jadwal ke WhatsApp admin — bukan reservasi otomatis atau sistem penguncian slot (slot tetap bisa dipilih orang lain sebelum dikonfirmasi admin); kunci slot otomatis wajib Aplikasi Web Custom.',
  },
  {
    id: 'PKG_CUSTOM_APP',
    name: 'Aplikasi Web Custom',
    tier: 'specialist',
    tierLabel: 'Aplikasi Web Custom',
    price: 1499999,
    startingFrom: true,
    group: 'custom',
    requiresBackend: true,
    targetNiche: 'Operasional internal, pencatatan order, inventaris, atau alur kerja khusus',
    summary:
      'Total tahun pertama mulai Rp1.939.999 (jasa mulai Rp1.499.999 + domain .my.id Rp40.000 + Server Pro cPanel Rp400.000/thn) — DP mulai Rp970.000 awal & pelunasan mulai Rp969.999 sebelum live.',
    benefit:
      'Aplikasi web dengan fungsi dan kebutuhan khusus sesuai scope proyek (database aktif, API backend, dan panel admin sesuai alur operasional usaha Anda).',
    scope: [
      'Alur operasional sesuai kebutuhan & pengembangan sesuai scope proyek tertulis',
      'Database aktif, API backend & panel admin',
      '2x revisi desain awal sesuai spesifikasi & garansi bug 14 hari',
    ],
    limits:
      'Satu-satunya paket untuk penguncian slot jadwal otomatis (database), login admin, & inventaris real-time. Mulai Rp1.939.999 berlaku untuk modul MVP operasional skala kecil (wajib Server Pro cPanel Rp400.000/thn + .my.id); alur multi-role atau integrasi kompleks disepakati lewat SOW & quotation tertulis.',
  },
];

export const domainHostingOptions = {
  note: 'Pembayaran menggunakan skema 50/50 dari total proyek tahun pertama (DP 50% di awal sebelum pengerjaan, pelunasan 50% setelah website selesai sebelum live). Tarif perpanjangan tahun ke-2 mengikuti harga layanan yang berlaku.',
  domains: [
    {
      id: 'DOM_MY_ID',
      name: 'Domain .my.id',
      price: 40000,
      renewalPrice: 60000,
      billing: 'per tahun',
      badge: 'Pengaturan Awal Thn Ke-1',
      description:
        'Domain .my.id + pengaturan awal tahun pertama: Rp40.000. Mulai tahun kedua: Perpanjangan domain + pengelolaan DNS: Rp60.000/tahun (pemrosesan renewal, bantuan DNS, pengingat masa aktif & konfigurasi esensial; hak milik domain penuh milik klien).',
    },
    {
      id: 'DOM_COM',
      name: 'Domain .com',
      price: 250000,
      renewalPrice: 280000,
      billing: 'per tahun',
      badge: 'Paling Masuk Akal untuk Bisnis',
      description:
        'Ekstensi komersial paling familier; lebih hemat dari .id & .co.id. Sudah termasuk registrasi, pengaturan DNS, SSL & pengingat perpanjangan (estimasi perpanjangan thn ke-2 Rp280.000).',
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
      description:
        'Tersedia ekstensi lain sesuai ketersediaan nama; biaya mengikuti tarif registrar resmi saat pengecekan.',
    },
  ] as readonly DomainHostingItem[],
  hosting: [
    {
      id: 'HOST_FREE',
      name: 'Cloudflare Static',
      price: 0,
      billing: 'per tahun',
      customPriceLabel: 'Rp0',
      badge: 'Kompatibel untuk website statis',
      supportsBackend: false,
      description:
        'Hosting statis Cloudflare Static Rp0 dengan SSL HTTPS sesuai batas layanan. Penyerahan file website & source code setelah pelunasan; tanpa cPanel, tanpa email bisnis, dan tidak mendukung database aktif.',
    },
    {
      id: 'HOST_STARTER',
      name: 'Server Starter cPanel',
      price: 200000,
      billing: 'per tahun',
      bundleDiscount: 30000,
      supportsBackend: false,
      description:
        'Kapasitas 1 GB dengan akses cPanel, SSL HTTPS, dan akun email domain esensial sesuai kuota penyedia server. Cocok untuk website profil atau katalog statis.',
    },
    {
      id: 'HOST_MEDIUM',
      name: 'Server cPanel Medium',
      price: 350000,
      billing: 'per tahun',
      bundleDiscount: 50000,
      supportsBackend: false,
      description:
        'Penyimpanan lebih lega sesuai ketentuan resource penyedia server, akses cPanel, dan email bisnis @namadomain.com.',
    },
    {
      id: 'HOST_PRO',
      name: 'Server Pro cPanel',
      price: 400000,
      billing: 'per tahun',
      bundleDiscount: 100000,
      badge: 'Wajib untuk Custom App',
      supportsBackend: true,
      description:
        'Server Pro terpisah Rp400.000/tahun untuk Custom Web Application dengan dukungan Node.js/Python, database aktif, cPanel, email bisnis & SSL.',
    },
    {
      id: 'HOST_MAX',
      name: 'Server Bisnis Max Prioritas',
      price: 600000,
      billing: 'per tahun',
      bundleDiscount: 150000,
      badge: 'Resource Cloud Prioritas',
      supportsBackend: true,
      description:
        'Resource cloud prioritas untuk aplikasi kustom & trafik lebih padat, akses cPanel, email bisnis, serta dukungan Node.js/database.',
    },
  ] as readonly DomainHostingItem[],
  bundling: [
    {
      id: 'BND_MY_ID_FREE',
      name: 'Website Mini (Siap Online Thn Ke-1)',
      price: 199999,
      billing: 'per tahun',
      description:
        'Jasa Website Mini Rp99.000 + Pin Maps + QR Rp60.999 + Domain .my.id + pengaturan awal Rp40.000 + Cloudflare Static Rp0 (skema 50/50: DP Rp100.000 awal, pelunasan Rp99.999 sebelum live).',
    },
    {
      id: 'BND_LENGKAP_MYID',
      name: 'Website Profil & Galeri Proyek (Siap Online Thn Ke-1)',
      price: 699999,
      billing: 'per tahun',
      description:
        'Jasa Website Profil & Galeri Proyek Rp659.999 + Domain .my.id + pengaturan awal Rp40.000 + Cloudflare Static Rp0 (skema 50/50: DP Rp350.000 awal, pelunasan Rp349.999 sebelum live). Multi-bagian, galeri proyek, Pin Lokasi Google Maps & QR, Favicon, OG & 4x revisi.',
    },
    {
      id: 'BND_COM_MAX',
      name: 'Domain .com + Server Bisnis Max',
      price: 700000,
      billing: 'per tahun',
      saving: 150000,
      description:
        'Potongan bundling tahun pertama Rp150.000 dari estimasi satuan Rp850.000 (.com Rp250.000 + Server Max Rp600.000) untuk kebutuhan resource cloud prioritas & cPanel.',
    },
  ] as readonly DomainHostingItem[],
} as const;

export const costComparisonRows = [
  { component: 'Total paket siap online (thn ke-1)', payment: 'Sekali bayar skema 50/50 (DP 50% di awal, pelunasan 50% sebelum live)' },
  {
    component: 'Domain .my.id + pengaturan awal',
    payment: 'Tahun ke-1 Rp40.000; perpanjangan + pengelolaan DNS tahun ke-2+ Rp60.000/tahun',
  },
  { component: 'Cloudflare Static', payment: 'Rp0 untuk website statis sesuai batas layanan (tanpa cPanel)' },
  {
    component: 'Server Pro cPanel (Custom App / Email)',
    payment: 'Rp400.000/tahun terpisah, dibayar penuh sebelum aktivasi server',
  },
  {
    component: 'Update Konten Tambahan / Perawatan Website',
    payment: 'Opsional: Update Konten Rp29.999/putaran · Perawatan Website Rp84.999/bln · Perawatan Website Prioritas Rp149.999/bln',
  },
] as const;

export const logoPolicyDetails = [
  'Logo Simple (Rp0, termasuk di semua paket): 1 logo SVG/PNG transparan minimalis untuk identitas website, atau perapian logo bawaan klien ke PNG transparan selama memungkinkan.',
  'Logo Profesional (nilai Rp200.000 menjadi Rp0, khusus Website Profil & Galeri Proyek): pembuatan logo bisnis yang lebih matang atau penyempurnaan logo klien, dilengkapi Favicon tab browser dan Open Graph Meta (pratinjau rapi saat link dibagikan ke WhatsApp/IG).',
  'Jika pelanggan sudah mempunyai logo sendiri, website akan memakai logo milik pelanggan tanpa potongan harga.',
] as const;

export const transparencyDetails = [
  {
    title: 'Benefit umum & source code',
    text: 'Cloudflare Static Rp0, Domain .my.id + pengaturan awal tahun pertama Rp40.000, garansi bug teknis 14 hari, dan serah terima source code setelah pelunasan 100%.',
  },
  {
    title: 'Skema bayar 50% awal, 50% lunas',
    text: 'Pembayaran dibagi dua tahap yang ringkas: DP 50% dari total paket tahun pertama di awal pengerjaan (contoh Website Mini Rp199.999 -> DP Rp100.000), lalu pelunasan 50% sisanya (Rp99.999) dibayar setelah website selesai sebelum live.',
  },
  {
    title: 'Domain tahun kedua & DNS',
    text: 'Perpanjangan domain .my.id dan pengelolaan DNS mulai tahun kedua adalah Rp60.000/tahun (pemrosesan renewal, bantuan DNS, pengingat masa aktif & konfigurasi esensial). Kepemilikan domain tetap atas nama usaha Anda.',
  },
  {
    title: 'Server terpisah & anti-duplikasi',
    text: 'Aplikasi Web Custom memakai Server Pro cPanel terpisah Rp400.000/tahun. Fitur yang sudah termasuk paket utama (seperti Logo Simple/Profesional atau Pin Lokasi Google Maps + QR Code di Website Mini / Profil & Galeri Proyek) tidak akan dijual ulang; Optimasi SEO On-Page Lanjutan tersedia terpisah untuk seluruh paket.',
  },
] as const;

export const pricingAddons: readonly PricingAddon[] = [
  {
    id: 'ADD_LOGO_SIMPLE',
    name: 'Logo Simple',
    category: 'identity',
    price: 0,
    billing: 'sekali bayar',
    badge: 'Bonus Semua Paket',
    description:
      'Bonus 1 konsep logo sederhana (PNG transparan, JPG, SVG), atau bantuan merapikan file logo sederhana milik pelanggan menjadi PNG transparan gratis selama memungkinkan.',
    note: 'Gratis (Rp0) untuk semua paket. Tidak ada potongan harga jika pelanggan sudah memiliki logo sendiri.',
  },
  {
    id: 'ADD_PIN_QR_BUNDLE',
    name: 'Pin Lokasi Google Maps + QR Code',
    category: 'identity',
    price: 60999,
    billing: 'sekali bayar',
    description:
      'Pemasangan titik lokasi usaha di Google Maps (terpisah dari Penyiapan Profil Bisnis Google) plus file QR Code siap cetak yang mengarah ke website atau WhatsApp.',
    note: 'Sudah termasuk di Website Mini (bundling Rp199.999) dan Website Profil & Galeri Proyek. Tidak dijual ulang untuk kedua paket tersebut.',
  },
  {
    id: 'ADD_GMAPS_SETUP',
    name: 'Penyiapan Profil Bisnis Google',
    category: 'identity',
    price: 149999,
    billing: 'sekali bayar',
    description:
      'Jasa pengerjaan penyiapan profil usaha di Google Business Profile (nama bisnis, kategori, alamat, jam operasional, deskripsi) serta opsi tautan & QR permintaan ulasan Google milik pemilik bisnis.',
    note: 'Biaya Rp149.999 adalah jasa pengerjaan (Google tidak mengenakan biaya pendaftaran profil). Verifikasi tunduk pada ketentuan Google; tidak menjanjikan peringkat, posisi pencarian, atau jumlah pelanggan. Berbeda dari Pin Lokasi Google Maps + QR Code (Rp60.999) yang hanya memasang pin peta & QR pada website.',
  },
  {
    id: 'ADD_REVISI_EKSTRA',
    name: 'Update Konten Tambahan',
    category: 'features',
    price: 29999,
    billing: 'per putaran',
    badge: 'Tanpa Langganan',
    description:
      'Untuk perubahan mendadak yang jarang dilakukan di luar kuota gratis paket: maksimal 3 poin ubahan ringan (ganti teks, harga, atau foto) pada desain yang sudah ada. Estimasi pengerjaan 2–3 hari kerja.',
    note: 'Dihitung per 1 putaran perubahan ringan; bukan tambah halaman baru, fitur khusus, atau rombak tata letak (redesign).',
  },
  {
    id: 'ADD_FORM_BOOKING',
    name: 'Form Pengajuan Jadwal via WhatsApp',
    category: 'features',
    price: 199999,
    billing: 'sekali bayar',
    badge: 'Fitur Interaktif',
    description:
      'Penambahan formulir pilih layanan, tanggal, & jam beserta validasi input yang otomatis menyusun rekap pesan pengajuan jadwal ke WhatsApp admin (untuk paket selain Website Booking via WhatsApp).',
    note: 'Statis menuju WA (bukan kunci slot otomatis/anti-nabrak). Sudah termasuk di Website Booking via WhatsApp Rp389.999 sehingga tidak dijual ulang.',
  },
  {
    id: 'ADD_BRANCH_PAGE',
    name: 'Halaman Cabang atau Divisi Tambahan',
    category: 'features',
    price: 249999,
    billing: 'sekali bayar',
    badge: 'Multi-Usaha · Per Divisi',
    description:
      'Tambahan 1 halaman atau bagian khusus untuk anak usaha, cabang kota, atau divisi baru di dalam 1 website (profil singkat, maks. 6 layanan/produk, maks. 5 foto, & tombol WA masing-masing cabang).',
    note: 'Berlaku per 1 divisi/anak usaha tambahan (misal 3 usaha dalam 1 grup = 1 paket utama + 2x Rp249.999). Jika ingin website & merek terpisah penuh, dihitung per masing-masing paket.',
  },
  {
    id: 'ADD_THEME_TOGGLE',
    name: 'Pilihan Tema Terang dan Gelap',
    category: 'features',
    price: 78999,
    billing: 'sekali bayar',
    badge: 'By Request',
    description:
      'Layanan by request untuk tombol pergantian tema terang dan gelap otomatis beserta penyimpanan preferensi pengunjung di browser.',
    note: 'Sekali bayar untuk website statis; memastikan kontras teks dan tombol tetap terbaca baik pada tema terang maupun gelap.',
  },
  {
    id: 'ADD_BILINGUAL_ID_EN',
    name: 'Penambahan Bahasa Kedua',
    category: 'features',
    price: 199999,
    billing: 'sekali bayar',
    description:
      'Tombol ganti bahasa Indonesia–Inggris untuk profil usaha, layanan utama, tombol WhatsApp, dan menu navigasi halaman.',
    note: 'Cocok untuk supplier, kontraktor, dan bisnis wisata/B2B; untuk katalog sangat besar menyesuaikan ruang lingkup.',
  },
  {
    id: 'ADD_SCROLL_SEQUENCE',
    name: 'Animasi Scroll Berbasis Foto',
    category: 'features',
    price: 849999,
    billing: 'sekali bayar',
    badge: 'By Request · Teknis Berat',
    description:
      'Efek rangkaian puluhan foto berurutan (seperti di hero Web by Aga) yang bergerak halus mengikuti arah scroll layar pengunjung agar proses atau produk terlihat hidup.',
    note: 'Hanya efek rangkaian foto (berbeda dari 3D). Aset frame foto/video disiapkan klien; tidak termasuk jasa syuting atau pemotretan.',
  },
  {
    id: 'ADD_INTERACTIVE_3D',
    name: 'Tampilan Produk 3D Interaktif',
    category: 'features',
    price: 1199999,
    billing: 'sekali bayar',
    badge: 'Khusus · By Request',
    description:
      'Tampilan model 3D asli di halaman web yang bisa diputar atau bergerak saat pengunjung scroll/klik (cocok untuk produk fisik, properti, atau mesin).',
    note: 'File model 3D siap pakai (.glb / .gltf) disediakan klien; belum termasuk jasa pembuatan/pemodelan objek 3D dari nol dan membutuhkan perangkat yang mendukung.',
  },
  {
    id: 'ADD_SEO_AUTHORITY',
    name: 'Optimasi SEO On-Page Lanjutan',
    category: 'marketing',
    price: 149999,
    billing: 'sekali bayar',
    badge: 'Optimasi On-Page',
    description:
      'Optimasi SEO on-page & teknis lanjutan (satu kali setup): riset kata kunci layanan relevan di Indonesia, penataan heading H1–H3 & metadata unik, Rich Schema Markup JSON-LD (Organization/Service), canonical tag, serta pengajuan XML sitemap ke Google Search Console.',
    note: 'Opsional Rp149.999 untuk seluruh paket (paket standar baru memuat struktur dasar agar halaman bisa dibaca browser/crawler tanpa riset keyword & on-page setup). Tidak menjanjikan peringkat #1 Google ataupun jasa konten/SEO bulanan.',
  },
  {
    id: 'ADD_GOOGLE_ADS',
    name: 'Penyiapan Google Search Ads',
    category: 'marketing',
    price: 249999,
    billing: 'sekali bayar',
    description:
      'Setup awal 1 kampanye iklan pencarian Google Ads yang mengarah ke website atau tombol WhatsApp usaha Anda.',
    note: 'Tidak termasuk saldo atau biaya iklan (dibayar langsung ke akun Google Ads milik klien). Tidak menjanjikan jumlah klik atau penjualan.',
  },
  {
    id: 'ADD_META_ADS',
    name: 'Penyiapan Iklan Instagram & Facebook',
    category: 'marketing',
    price: 249999,
    billing: 'sekali bayar',
    description:
      'Setup awal 1 kampanye iklan Instagram & Facebook untuk mengarahkan calon pelanggan ke website atau WhatsApp.',
    note: 'Tidak termasuk saldo iklan dan materi iklan disediakan klien. Tidak menjanjikan hasil leads atau penjualan tertentu.',
  },
  {
    id: 'ADD_VIDEO_STORY_1',
    name: 'Video Promosi Storytelling (1 Video)',
    category: 'marketing',
    price: 24999,
    billing: 'sekali bayar',
    badge: 'Reels / TikTok / FB',
    description:
      '1 video promosi storytelling bisnis format Reels dengan visual bergerak, alur cerita, narasi suara, hook pembuka, dan CTA.',
    note: 'Siap pakai untuk promosi di Instagram Reels, TikTok, dan Facebook.',
  },
  {
    id: 'ADD_VIDEO_STORY_3',
    name: 'Video Promosi Storytelling (3 Video)',
    category: 'marketing',
    price: 69999,
    billing: 'sekali bayar',
    badge: 'Hemat Rp5rb',
    description:
      'Paket 3 video promosi storytelling bisnis format Reels dengan visual bergerak, alur cerita, narasi suara, hook, dan CTA.',
    note: 'Siap pakai untuk promosi di Instagram Reels, TikTok, dan Facebook.',
  },
  {
    id: 'ADD_VIDEO_STORY_5',
    name: 'Video Promosi Storytelling (5 Video)',
    category: 'marketing',
    price: 119999,
    billing: 'sekali bayar',
    badge: 'Hemat Rp5rb',
    description:
      'Paket 5 video promosi storytelling bisnis format Reels dengan visual bergerak, alur cerita, narasi suara, hook, dan CTA.',
    note: 'Siap pakai untuk promosi di Instagram Reels, TikTok, dan Facebook.',
  },
  {
    id: 'ADD_VIDEO_STORY_10',
    name: 'Video Promosi Storytelling (10 Video)',
    category: 'marketing',
    price: 199999,
    billing: 'sekali bayar',
    badge: 'Hemat Rp50rb',
    description:
      'Paket 10 video promosi storytelling bisnis format Reels dengan visual bergerak, alur cerita, narasi suara, hook, dan CTA.',
    note: 'Siap pakai untuk promosi di Instagram Reels, TikTok, dan Facebook.',
  },
  {
    id: 'ADD_SERVER_CARE',
    name: 'Perawatan Website',
    category: 'care',
    price: 84999,
    billing: 'per bulan',
    badge: 'Bulanan Opsional',
    description:
      'Pengecekan rutin status website, keamanan SSL, dan fungsi tombol WhatsApp, plus kuota 6 poin update konten per bulan (ganti foto produk, ubah harga, ganti nomor WA, atau teks promo) dengan optimasi foto HP otomatis. Estimasi pengerjaan maks. 1x24 jam kerja.',
    note: 'Mencakup pergantian isi pada desain yang sudah ada (bukan revisi tanpa batas, tambah halaman, atau redesign layout); opsional tanpa kontrak wajib.',
  },
  {
    id: 'ADD_SERVER_CARE_PLUS',
    name: 'Perawatan Website Prioritas',
    category: 'care',
    price: 149999,
    billing: 'per bulan',
    badge: 'Prioritas Hari yang Sama',
    description:
      'Semua fitur Perawatan Website ditambah kuota 15 poin update konten per bulan, gratis pembuatan 1 banner promo sederhana/bulan, serta prioritas antrean pengerjaan di hari yang sama.',
    note: 'Cocok untuk bisnis aktif promo & katalog rutin. Berlaku untuk update isi pada desain aktif; tambah halaman/fitur/redesign dihitung proyek terpisah.',
  },
  {
    id: 'ADD_ADS_MGMT',
    name: 'Pengelolaan Iklan',
    category: 'care',
    price: 599999,
    billing: 'per bulan',
    description:
      'Pemantauan dan penyesuaian berkala 1 platform & 1 kampanye iklan aktif (Google Search Ads atau Instagram & Facebook Ads) beserta 1 ringkasan laporan bulanan.',
    note: 'Tidak termasuk saldo iklan maupun produksi konten foto/video. Tidak menjanjikan jumlah penjualan atau leads.',
  },
];

export const pricingPolicies = [
  'Konsultasi awal gratis melalui WhatsApp untuk menentukan paket yang tepat sebelum kesepakatan tertulis.',
  'Skema pembayaran 50/50: DP 50% dari total investasi tahun pertama dibayar di awal setelah kebutuhan, ruang lingkup, harga & jadwal disepakati tertulis, lalu pelunasan 50% setelah website selesai sebelum live.',
  'Setiap total paket siap online sudah mencakup Domain .my.id + pengaturan awal tahun pertama (Rp40.000) & Cloudflare Static (Rp0), kecuali Custom Web Application yang memakai Server Pro cPanel terpisah (Rp400.000/thn).',
  'Logo Simple gratis untuk semua paket; Website Profil & Galeri Proyek mendapat upgrade bonus Logo Profesional (Rp200.000 menjadi Rp0). Jika sudah memiliki logo sendiri, kami pakai logo Anda dan membantu merapikan ke PNG transparan gratis selama memungkinkan (tanpa potongan harga). Favicon dari logo termasuk pada Website Profil & Galeri Proyek.',
  'Kuota revisi minor gratis: 2 putaran untuk paket Website Mini, Website Profil Usaha, dan 5 paket khusus (+ Aplikasi Web Custom awal); 4 putaran khusus Website Profil & Galeri Proyek — maksimal 3 poin ubahan teks, foto, atau warna ringan per putaran (bukan tambah halaman atau rombak tata letak). Update Konten Tambahan: Rp29.999 per putaran (2–3 hari kerja).',
  'Materi awal (teks profil, daftar layanan/harga, dan foto) disiapkan klien sebelum pengerjaan dimulai. Permintaan di luar kuota paket (kelebihan item, Form Pengajuan Jadwal via WhatsApp Rp199.999, Halaman Cabang atau Divisi Tambahan Rp249.999/divisi, atau Optimasi SEO On-Page Lanjutan Rp149.999) dihitung sebagai add-on atau kesepakatan tambahan terpisah.',
  'Untuk klien dengan 2–3 anak usaha/cabang: dapat memakai 1 website grup + add-on Halaman Cabang atau Divisi Tambahan (Rp249.999 per divisi tambahan), atau membuat website terpisah sesuai paket tiap usaha (subdomain di 1 domain utama gratis konfigurasi DNS di Cloudflare).',
  'Setelah pelunasan selesai, source code/file website diserahkan lengkap dengan garansi perbaikan bug teknis 14 hari kalender. Perpanjangan domain + pengelolaan DNS mulai tahun ke-2 adalah Rp60.000/tahun.',
] as const;

export function formatRupiah(amount: number): string {
  return `Rp${amount.toLocaleString('id-ID')}`;
}

export function priceLabel(pkg: PricingPackage): string {
  return `${pkg.startingFrom ? 'Mulai ' : ''}${formatRupiah(pkg.price)}`;
}

export function downPaymentAmount(pkg: PricingPackage): number {
  const defaultDomainFirstYear = 40000;
  const miniMandatoryBundle = pkg.id === 'PKG_WEB_MINI' ? 60999 : 0;
  const customMandatoryServer = pkg.requiresBackend ? 400000 : 0;
  const firstYearTotal = pkg.price + miniMandatoryBundle + defaultDomainFirstYear + customMandatoryServer;
  return Math.round(firstYearTotal * (paymentTerms.downPaymentPercent / 100));
}

export function finalPaymentAmount(pkg: PricingPackage): number {
  const defaultDomainFirstYear = 40000;
  const miniMandatoryBundle = pkg.id === 'PKG_WEB_MINI' ? 60999 : 0;
  const customMandatoryServer = pkg.requiresBackend ? 400000 : 0;
  const firstYearTotal = pkg.price + miniMandatoryBundle + defaultDomainFirstYear + customMandatoryServer;
  return firstYearTotal - downPaymentAmount(pkg);
}

export function downPaymentLabel(pkg: PricingPackage): string {
  return `${pkg.startingFrom ? 'Mulai ' : ''}${formatRupiah(downPaymentAmount(pkg))}`;
}
