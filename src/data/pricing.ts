export type PackageGroup = 'start' | 'sell' | 'complete' | 'custom';

export interface PricingPackage {
  readonly id: string;
  readonly name: string;
  readonly price: number;
  readonly startingFrom?: boolean;
  readonly group: PackageGroup;
  readonly targetNiche: string;
  /** Penjelasan singkat apa isi paket, untuk section Layanan. */
  readonly summary: string;
  /** Manfaat utama paket, untuk section Harga. */
  readonly benefit: string;
  readonly scope: readonly string[];
  readonly limits: string;
}

export interface PricingAddon {
  readonly id: string;
  readonly name: string;
  readonly price: number;
  readonly billing: 'sekali bayar' | 'per bulan' | 'per putaran';
  /** Penjelasan sederhana fungsi add-on. */
  readonly description: string;
  readonly note: string;
}

export interface DomainHostingItem {
  readonly id: string;
  readonly name: string;
  readonly price: number;
  readonly billing: 'per tahun';
  readonly description: string;
  readonly saving?: number;
  readonly badge?: string;
  readonly customPriceLabel?: string;
}

export const pricingMeta = {
  businessName: 'Web by Aga',
  owner: 'Muhammad Aga Putra',
  version: '4.0-KATALOG-RESMI',
  updatedAt: '2026-12-03',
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
  additionalMinorRevisionFee: 50000,
} as const;

export const pricingPackages: readonly PricingPackage[] = [
  {
    id: 'PKG_WEB_MINI',
    name: 'Website Mini',
    price: 99000,
    group: 'start',
    targetNiche: 'Pemula, promo produk tunggal',
    summary: 'Satu halaman berisi info penting usaha Anda, lengkap dengan tombol WhatsApp dan media sosial.',
    benefit: 'Cara paling hemat untuk punya alamat online yang rapi dan mudah dihubungi.',
    scope: ['1 Halaman profil ringkas', 'Tombol WhatsApp', 'Integrasi medsos', 'Responsif HP'],
    limits: '1 halaman statis, tanpa sistem booking.',
  },
  {
    id: 'PKG_MENU_DIGITAL',
    name: 'Menu Digital + QR',
    price: 199000,
    group: 'sell',
    targetNiche: 'Kafe, resto, bakery, kedai',
    summary: 'Menu online berfoto yang dibuka pelanggan cukup dengan scan QR di meja.',
    benefit: 'Pelanggan melihat menu lengkap dengan foto dan langsung pesan, tanpa cetak ulang menu.',
    scope: ['Katalog menu berfoto', 'Pengelompokan kategori', 'QR Code siap cetak di meja', 'Order via WA'],
    limits: 'Katalog menu digital + QR Code.',
  },
  {
    id: 'PKG_PROFIL_USAHA',
    name: 'Profil Usaha',
    price: 249000,
    group: 'start',
    targetNiche: 'Bengkel, kontraktor, supplier, B2B',
    summary: 'Website profil usaha: tentang Anda, layanan, galeri, dan lokasi di Google Maps.',
    benefit: 'Calon klien lebih percaya karena informasi usaha tampil lengkap dan profesional.',
    scope: ['Profil bisnis profesional', 'Profil tentang kami', 'Galeri layanan', 'Integrasi Google Maps resmi'],
    limits: 'Website profil bisnis & layanan.',
  },
  {
    id: 'PKG_PORTOFOLIO',
    name: 'Website Portofolio',
    price: 249000,
    group: 'start',
    targetNiche: 'MUA, fotografer, studio, desainer, WO',
    summary: 'Galeri hasil karya untuk jasa kreatif, lengkap dengan daftar paket dan testimoni.',
    benefit: 'Karya terbaik tampil maksimal sehingga calon klien lebih yakin untuk booking.',
    scope: ['Galeri portofolio visual resolusi tinggi', 'Daftar paket karya', 'Testimoni', 'Tombol booking WA'],
    limits: 'Showcase visual portofolio karya.',
  },
  {
    id: 'PKG_KATALOG_PRODUK',
    name: 'Katalog Produk',
    price: 299000,
    group: 'sell',
    targetNiche: 'Toko retail, fashion, aksesoris, furniture custom',
    summary: 'Etalase produk per kategori dengan foto, spesifikasi, dan tombol order via WhatsApp.',
    benefit: 'Pembeli memilih produk sendiri, pesanan masuk ke WhatsApp lengkap dengan nama barang.',
    scope: ['Etalase produk per kategori', 'Foto & spesifikasi', 'Tombol Order via WA otomatis isi nama barang'],
    limits: 'Etalase katalog produk terstruktur.',
  },
  {
    id: 'PKG_KOST_RENTAL',
    name: 'Kost & Rental',
    price: 349000,
    group: 'sell',
    targetNiche: 'Rental mobil/motor/alat, kost, homestay',
    summary: 'Daftar kamar atau armada beserta fasilitas, tarif sewa, dan status ketersediaan.',
    benefit: 'Calon penyewa langsung tahu unit, tarif, dan ketersediaan sebelum menghubungi Anda.',
    scope: ['Daftar armada/kamar', 'Fasilitas & tarif sewa', 'Status ketersediaan manual', 'Tombol booking WA'],
    limits: 'Update ketersediaan manual.',
  },
  {
    id: 'PKG_BOOKING_LITE',
    name: 'Booking WhatsApp Lite',
    price: 399000,
    group: 'sell',
    targetNiche: 'Salon, barbershop, klinik gigi, detailing',
    summary: 'Formulir reservasi: pelanggan pilih layanan, tanggal, dan jam, lalu rekap terkirim ke WhatsApp admin.',
    benefit: 'Chat bolak-balik berkurang karena data reservasi pelanggan sudah lengkap dan rapi.',
    scope: ['Form pemilihan layanan', 'Tanggal & jam reservasi', 'Validasi data', 'Kirim rekap booking rapi ke admin WA'],
    limits: 'Formulir reservasi terusan ke WA.',
  },
  {
    id: 'PKG_DIGITAL_LENGKAP',
    name: 'Paket Digital Lengkap',
    price: 499000,
    group: 'complete',
    targetNiche: 'Usaha lokal ingin hadir menyeluruh',
    summary: 'Website profil premium yang sudah termasuk integrasi Google Maps dan SEO on-page dasar.',
    benefit: 'Usaha lebih mudah ditemukan di Google dan Maps, dengan tampilan website yang premium.',
    scope: ['Website Profil Usaha Premium', 'Integrasi Google Maps', 'Optimasi SEO On-Page dasar'],
    limits: 'Solusi terintegrasi Profil + Maps + SEO Dasar.',
  },
  {
    id: 'PKG_CUSTOM_APP',
    name: 'Custom Web Application',
    price: 999000,
    startingFrom: true,
    group: 'custom',
    targetNiche: 'Kebutuhan sistem/alur khusus',
    summary: 'Aplikasi web dengan alur khusus, database, dan dashboard admin sesuai proses bisnis Anda.',
    benefit: 'Proses bisnis yang selama ini manual bisa berjalan dalam satu sistem yang tertata.',
    scope: ['Analisis alur', 'Database terintegrasi', 'Panel dashboard admin', 'Logika bisnis kustom'],
    limits: 'Mulai Rp999.000 (wajib approval scope).',
  },
];

export const domainHostingOptions = {
  note: 'Domain wajib dimiliki agar alamat website aktif (mulai Rp39.000/thn untuk .my.id, atau pakai domain milik sendiri). Untuk server: bisa pilih Server Cloud Statis Rp0 (cukup bayar domain saja, tanpa email bisnis) atau Server Berbayar cPanel untuk dapat email @namadomain.com, backup rutin, dan kapasitas besar.',
  domains: [
    {
      id: 'DOM_MY_ID',
      name: 'Domain .my.id',
      price: 39000,
      billing: 'per tahun',
      badge: 'Paling Hemat',
      description: 'Opsi paling terjangkau untuk UMKM pemula, portofolio personal, dan link usaha resmi Indonesia.',
    },
    {
      id: 'DOM_COM',
      name: 'Domain .com',
      price: 249000,
      billing: 'per tahun',
      badge: 'Paling Populer',
      description: 'Ekstensi global paling dipercaya dan mudah diingat calon pelanggan di Google.',
    },
    {
      id: 'DOM_ID',
      name: 'Domain .id / .co.id',
      price: 349000,
      billing: 'per tahun',
      description: 'Ekstensi resmi Indonesia untuk kredibilitas PT/CV, kontraktor, dan kebutuhan tender (.co.id butuh legalitas).',
    },
    {
      id: 'DOM_CUSTOM',
      name: 'Ekstensi Lain (.org / .net / .store)',
      price: 0,
      billing: 'per tahun',
      customPriceLabel: 'Cek via WA',
      description: 'Ingin ekstensi khusus sesuai merek? Harga mengikuti tarif registrar resmi saat cek ketersediaan.',
    },
  ] as readonly DomainHostingItem[],
  hosting: [
    {
      id: 'HOST_FREE',
      name: 'Server Cloud Statis (Cloudflare)',
      price: 0,
      billing: 'per tahun',
      customPriceLabel: 'Gratis (Rp0)',
      badge: 'Khusus Web Statis · Tanpa Email Bisnis',
      description: 'SSL HTTPS + CDN cepat untuk profil/katalog statis. Cukup bayar domain saja, namun tanpa email @namadomain.com, tanpa cPanel, tanpa backup otomatis, dan tidak support database.',
    },
    {
      id: 'HOST_MEDIUM',
      name: 'Server cPanel Medium + Email',
      price: 349000,
      billing: 'per tahun',
      description: 'Dapat cPanel, hingga 10 akun Email Bisnis (@usaha.com), kapasitas sedang untuk foto produk, serta backup bulanan.',
    },
    {
      id: 'HOST_PRO',
      name: 'Server Pro Bisnis + Unlimited Email',
      price: 399000,
      billing: 'per tahun',
      badge: 'Cuma +Rp50rb · Benefit Terlengkap',
      description: 'Unlimited Email Bisnis (@usaha.com), kapasitas 2x lebih lega untuk foto HD, akses Node.js/database, kecepatan ekstra saat trafik iklan, plus backup mingguan otomatis.',
    },
  ] as readonly DomainHostingItem[],
  bundling: [
    {
      id: 'BND_MY_ID_FREE',
      name: 'Paket Hemat (.my.id + Server Gratis)',
      price: 39000,
      billing: 'per tahun',
      badge: 'Bayar Domain Saja · Web Statis',
      description: 'Paling ringan buat mulai cepat: website statis langsung online pakai domain .my.id tanpa biaya server tahunan (tanpa email bisnis).',
    },
    {
      id: 'BND_COM_MED',
      name: 'Bundling .com + Medium cPanel',
      price: 529000,
      billing: 'per tahun',
      saving: 69000,
      description: 'Alamat .com + cPanel + 10 Email Bisnis @usaha.com & backup bulanan (satuan Rp598.000).',
    },
    {
      id: 'BND_COM_PRO',
      name: 'Bundling .com + Pro Bisnis + Unlimited Email',
      price: 549000,
      billing: 'per tahun',
      saving: 99000,
      badge: 'Paling Worth It · +Rp20rb saja',
      description: 'Cuma nambah Rp20.000/thn dari Medium, langsung dapat .com + Server Pro 2x lega + Unlimited Email Bisnis + backup mingguan & SSL.',
    },
  ] as readonly DomainHostingItem[],
} as const;

export const pricingAddons: readonly PricingAddon[] = [
  {
    id: 'ADD_SEO_DASAR',
    name: 'SEO Dasar',
    price: 199000,
    billing: 'sekali bayar',
    description: 'Merapikan struktur website agar lebih mudah dibaca dan ditemukan Google.',
    note: 'Struktur heading, meta title/description, kata kunci lokal, sitemap, GSC. Tidak menjamin ranking tertentu.',
  },
  {
    id: 'ADD_GMAPS_SETUP',
    name: 'Google Maps Setup',
    price: 249000,
    billing: 'sekali bayar',
    description: 'Usaha Anda muncul di Google Maps dengan lokasi, kategori, dan jam buka yang benar.',
    note: 'Setup/klaim Profil Bisnis Google, optimasi kategori, jam operasional, pin lokasi presisi.',
  },
  {
    id: 'ADD_GOOGLE_ADS',
    name: 'Google Ads Setup',
    price: 249000,
    billing: 'sekali bayar',
    description: 'Iklan muncul saat orang mencari layanan Anda di Google.',
    note: 'Riset kata kunci & setup 1 kampanye Google Search Ads. Saldo iklan dibayar klien langsung ke Google.',
  },
  {
    id: 'ADD_META_ADS',
    name: 'Meta Ads Setup',
    price: 249000,
    billing: 'sekali bayar',
    description: 'Iklan di Instagram dan Facebook yang mengarahkan calon pembeli ke WhatsApp Anda.',
    note: 'Setup 1 kampanye iklan Instagram/Facebook to WhatsApp. Saldo iklan dibayar klien langsung ke Meta.',
  },
  {
    id: 'ADD_SERVER_CARE',
    name: 'Maintenance & Backup Server',
    price: 99000,
    billing: 'per bulan',
    description: 'Perawatan server rutin, backup otomatis, cek keamanan SSL, dan update konten ringan.',
    note: 'Termasuk monitoring uptime, backup berkala, dan hingga 2x update teks/foto ringan per bulan.',
  },
  {
    id: 'ADD_ADS_MGMT',
    name: 'Pengelolaan Iklan',
    price: 499000,
    billing: 'per bulan',
    description: 'Iklan dipantau dan diperbaiki setiap bulan agar anggaran tidak terbuang.',
    note: 'Monitoring kampanye berkala, A/B testing materi, penyesuaian bidding, dan rekap evaluasi bulanan.',
  },
  {
    id: 'ADD_EXTRA_REV',
    name: 'Revisi Minor Ekstra',
    price: 50000,
    billing: 'per putaran',
    description: 'Tambahan perubahan kecil setelah jatah revisi gratis terpakai.',
    note: 'Perubahan minor teks/foto setelah 2 putaran revisi gratis selesai digunakan.',
  },
];

export const pricingPolicies = [
  'Konsultasi awal gratis. Pembuatan preview khusus hanya dimulai setelah kesepakatan paket dan pembayaran DP 50%.',
  'Skema pembayaran 2 tahap: DP 50% sebelum pengerjaan teknis dimulai, pelunasan 50% setelah desain disetujui sebelum website dipublikasikan.',
  'Pembayaran hanya sah apabila disertai bukti transfer ke rekening resmi atas nama Muhammad Aga Putra.',
  'Setiap paket sudah termasuk 2 putaran revisi minor gratis. Revisi minor tambahan dikenakan Rp50.000/putaran; perubahan lingkup besar menyesuaikan kesepakatan.',
  'Garansi perbaikan bug teknis dari pengerjaan awal gratis selama 14 hari setelah serah terima (tidak memotong kuota revisi).',
  'Biaya pembuatan website bersifat sekali bayar tanpa langganan bulanan wajib. Domain, server/hosting tahunan, dan add-on dipilih sesuai kebutuhan.',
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
  return pkg.startingFrom ? '50% kesepakatan scope' : formatRupiah(downPaymentAmount(pkg));
}
