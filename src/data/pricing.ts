export type PackageGroup = 'start' | 'sell' | 'complete' | 'custom';

export interface PricingPackage {
  readonly id: string;
  readonly name: string;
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
  version: '4.1-CRO-TRANSPARAN',
  updatedAt: '2026-12-05',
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

/** Tiga paket pintu masuk paling mudah dipahami untuk ditampilkan di bagian awal harga. */
export const entryPackageIds = ['PKG_WEB_MINI', 'PKG_PROFIL_USAHA', 'PKG_KATALOG_PRODUK'] as const;

export const pricingPackages: readonly PricingPackage[] = [
  {
    id: 'PKG_WEB_MINI',
    name: 'Website Mini',
    price: 99000,
    group: 'start',
    targetNiche: 'UMKM pemula, usaha rumahan, atau promo produk tunggal',
    summary: 'Satu halaman ringkas berisi info inti usaha, layanan utama, lokasi, dan tombol WhatsApp.',
    benefit: 'Usaha langsung punya halaman informasi rapi yang mudah dibagikan lewat bio media sosial atau chat.',
    scope: ['1 halaman profil ringkas', 'Tombol chat langsung ke WhatsApp', 'Tautan media sosial', 'Tampilan responsif HP & desktop'],
    limits: '1 halaman statis, tanpa multi-halaman, katalog banyak kategori, atau sistem database.',
  },
  {
    id: 'PKG_MENU_DIGITAL',
    name: 'Menu Digital + QR',
    price: 199000,
    group: 'sell',
    targetNiche: 'Kafe, rumah makan, bakery, kedai kopi, dan katering harian',
    summary: 'Daftar menu online berfoto per kategori yang dapat diakses pelanggan melalui scan QR di meja.',
    benefit: 'Pelanggan melihat foto dan harga menu terbaru dari HP lalu mengirim pesanan terformat ke WhatsApp kasir.',
    scope: ['Daftar menu berfoto per kategori', 'Desain kode QR siap cetak untuk meja', 'Rekap pesanan otomatis ke WhatsApp', 'Responsif di layar HP'],
    limits: 'Katalog menu statis + penerusan pesan ke WhatsApp; belum termasuk sistem kasir POS atau pembayaran otomatis.',
  },
  {
    id: 'PKG_PROFIL_USAHA',
    name: 'Profil Usaha',
    price: 249000,
    group: 'start',
    targetNiche: 'Kontraktor, bengkel, jasa servis, arsitek, klinik, dan supplier B2B',
    summary: 'Website company profile berisi penjelasan layanan, keunggulan usaha, galeri pekerjaan, dan kontak.',
    benefit: 'Membantu calon klien memahami layanan dan kredibilitas usaha Anda sebelum menghubungi admin.',
    scope: ['Profil usaha & daftar layanan', 'Galeri dokumentasi proyek/usaha', 'Semat lokasi Google Maps & jam buka', 'Tombol konsultasi WhatsApp'],
    limits: 'Company profile statis informatif; belum termasuk optimasi SEO mendalam atau dashboard admin.',
  },
  {
    id: 'PKG_PORTOFOLIO',
    name: 'Website Portofolio',
    price: 249000,
    group: 'start',
    targetNiche: 'Fotografer, videografer, wedding organizer, MUA, dan desainer interior',
    summary: 'Halaman showcase hasil karya beresolusi rapi lengkap dengan rincian paket jasa dan alur pemesanan.',
    benefit: 'Hasil karya tersusun per kategori sehingga calon klien tidak perlu membuka banyak file PDF atau sorotan media sosial.',
    scope: ['Galeri portofolio per kategori', 'Rincian paket layanan', 'Alur kerja & FAQ klien', 'Tombol tanya jadwal via WhatsApp'],
    limits: 'Showcase portofolio statis; pembaruan foto berkala dilakukan manual tanpa panel login.',
  },
  {
    id: 'PKG_KATALOG_PRODUK',
    name: 'Katalog Produk',
    price: 299000,
    group: 'sell',
    targetNiche: 'Toko retail, furniture custom, konveksi, oleh-oleh, dan distributor',
    summary: 'Etalase produk per kategori dengan pencarian, spesifikasi barang, harga, dan tombol pesan ke WhatsApp.',
    benefit: 'Pembeli memilih sendiri produk yang diminati, lalu nama barang otomatis tertulis saat masuk ke chat WhatsApp.',
    scope: ['Etalase produk per kategori & pencarian', 'Foto, harga, dan spesifikasi produk', 'Tombol pesan WhatsApp otomatis isi nama produk', 'Responsif HP & desktop'],
    limits: 'Etalase katalog statis ke WhatsApp; belum termasuk keranjang checkout otomatis atau potong stok database.',
  },
  {
    id: 'PKG_KOST_RENTAL',
    name: 'Kost & Rental',
    price: 349000,
    group: 'sell',
    targetNiche: 'Rental mobil/motor, sewa alat event/kamera, kost, dan homestay',
    summary: 'Halaman daftar unit kendaraan, alat, atau kamar lengkap dengan fasilitas, tarif sewa, dan syarat sewa.',
    benefit: 'Mengurangi pertanyaan berulang karena calon penyewa dapat mengecek spesifikasi, tarif, dan ketentuan sewa lebih dulu.',
    scope: ['Daftar unit armada atau tipe kamar', 'Rincian fasilitas, tarif, dan syarat sewa', 'Label status ketersediaan manual', 'Tombol cek unit ke WhatsApp'],
    limits: 'Status ketersediaan diperbarui manual; belum termasuk kalender sinkronisasi booking real-time.',
  },
  {
    id: 'PKG_BOOKING_LITE',
    name: 'Booking WhatsApp Lite',
    price: 399000,
    group: 'sell',
    targetNiche: 'Klinik gigi, studio foto, salon, cuci mobil/detailing, dan kursus',
    summary: 'Formulir permintaan jadwal tempat pelanggan memilih layanan, tanggal, dan jam sebelum dikirim ke WhatsApp admin.',
    benefit: 'Data calon pelanggan masuk ke WhatsApp dalam format rapi sehingga admin lebih cepat mengonfirmasi jadwal.',
    scope: ['Formulir pilih layanan, tanggal, dan jam', 'Validasi input dasar di browser', 'Format rekap reservasi rapi ke WhatsApp', 'Halaman daftar layanan & lokasi'],
    limits: 'Formulir penerusan reservasi ke WhatsApp; tidak menyimpan database jadwal atau mengunci slot otomatis.',
  },
  {
    id: 'PKG_DIGITAL_LENGKAP',
    name: 'Paket Digital Lengkap',
    price: 499000,
    group: 'complete',
    targetNiche: 'Perusahaan lokal, pabrik/supplier, EO, dan bisnis yang ingin tampil menyeluruh',
    summary: 'Website profil bisnis lebih lengkap dengan struktur halaman layanan, integrasi lokasi Google Maps, dan SEO on-page dasar.',
    benefit: 'Struktur halaman dan informasi bisnis disiapkan lebih rapi agar mudah dipahami pelanggan maupun mesin pencari Google.',
    scope: ['Website profil usaha multi-bagian lengkap', 'Integrasi peta lokasi & informasi cabang', 'Pengaturan SEO On-Page dasar (judul, meta, heading, sitemap)', 'Integrasi CTA WhatsApp per layanan'],
    limits: 'Website statis tanpa sistem backend kustom; SEO dasar merapikan struktur teknis dan tidak menjamin peringkat tertentu di Google.',
  },
  {
    id: 'PKG_CUSTOM_APP',
    name: 'Custom Web Application',
    price: 999000,
    startingFrom: true,
    group: 'custom',
    requiresBackend: true,
    targetNiche: 'Operasional internal, portal pencatatan order, inventaris, atau alur khusus',
    summary: 'Aplikasi web dengan logika khusus, database aktif, dan halaman dashboard sesuai proses kerja usaha Anda.',
    benefit: 'Membantu pencatatan dan alur operasional yang tidak cukup ditangani oleh halaman website statis biasa.',
    scope: ['Diskusi & perumusan alur sistem', 'Database aktif & API backend sesuai kesepakatan', 'Halaman panel admin / operasional', 'Garansi perbaikan bug teknis awal 14 hari'],
    limits: 'Harga final menyesuaikan kompleksitas fitur yang disepakati tertulis; wajib menggunakan server pendukung backend/database.',
  },
];

export const domainHostingOptions = {
  note: 'Harga jasa pembuatan website dibayar sekali. Harga domain dan hosting di bawah merupakan estimasi biaya tahunan; tarif perpanjangan tahun berikutnya mengikuti harga resmi registrar/server yang berlaku. Untuk hosting statis Cloudflare Static (Rp0), penyerahan berupa file website dan pengaturan/akses layanan statis yang tersedia (tanpa cPanel). Akses cPanel hanya diberikan apabila Anda memilih paket hosting cPanel.',
  domains: [
    {
      id: 'DOM_MY_ID',
      name: 'Domain .my.id',
      price: 39000,
      billing: 'per tahun',
      description: 'Ekstensi ekonomis Indonesia untuk UMKM pemula, katalog ringkas, atau halaman profil usaha.',
    },
    {
      id: 'DOM_COM',
      name: 'Domain .com',
      price: 249000,
      billing: 'per tahun',
      description: 'Ekstensi komersial umum yang paling familier bagi pelanggan bisnis dan ritel.',
    },
    {
      id: 'DOM_ID',
      name: 'Domain .id',
      price: 299000,
      billing: 'per tahun',
      description: 'Ekstensi identitas Indonesia yang singkat untuk brand lokal, studio, dan penyedia jasa.',
    },
    {
      id: 'DOM_CO_ID',
      name: 'Domain .co.id',
      price: 349000,
      billing: 'per tahun',
      badge: 'Wajib dokumen badan usaha',
      description: 'Ekstensi resmi perusahaan berbadan hukum di Indonesia (memerlukan dokumen legalitas PT/CV).',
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
      price: 199000,
      billing: 'per tahun',
      bundleDiscount: 29000,
      supportsBackend: false,
      description: 'Kapasitas 1 GB dengan akses cPanel, SSL HTTPS, dan akun email domain dasar sesuai kuota paket penyedia server. Cocok untuk website profil atau katalog statis.',
    },
    {
      id: 'HOST_MEDIUM',
      name: 'Server cPanel Medium',
      price: 349000,
      billing: 'per tahun',
      bundleDiscount: 49000,
      supportsBackend: false,
      description: 'Penyimpanan lebih lega sesuai ketentuan resource penyedia server, akses cPanel, email bisnis @namadomain.com, dan backup berkala sesuai jadwal provider.',
    },
    {
      id: 'HOST_PRO',
      name: 'Server Pro cPanel',
      price: 399000,
      billing: 'per tahun',
      bundleDiscount: 99000,
      badge: 'Mendukung Backend & Email Bisnis',
      supportsBackend: true,
      description: 'Kapasitas cloud lebih tinggi sesuai ketentuan fair usage penyedia server, akses cPanel, email bisnis, dukungan Node.js/Python & database untuk sistem web, SSL, dan backup berkala sesuai provider.',
    },
    {
      id: 'HOST_MAX',
      name: 'Server Bisnis Max Prioritas',
      price: 599000,
      billing: 'per tahun',
      bundleDiscount: 120000,
      badge: 'Resource Cloud Prioritas',
      supportsBackend: true,
      description: 'Resource cloud prioritas sesuai ketentuan penyedia server untuk aplikasi kustom & trafik lebih padat, akses cPanel, email bisnis, dukungan Node.js/database, dan backup berkala.',
    },
  ] as readonly DomainHostingItem[],
  bundling: [
    {
      id: 'BND_MY_ID_FREE',
      name: 'Domain .my.id + Cloudflare Static',
      price: 39000,
      billing: 'per tahun',
      description: 'Estimasi registrasi domain .my.id tahunan; file website statis dijalankan di Cloudflare Static (Rp0, tanpa cPanel & tanpa email bisnis).',
    },
    {
      id: 'BND_COM_PRO',
      name: 'Domain .com + Server Pro cPanel',
      price: 549000,
      billing: 'per tahun',
      saving: 99000,
      description: 'Potongan bundling tahun pertama Rp99.000 dari estimasi satuan Rp648.000 (termasuk email bisnis & akses cPanel sesuai ketentuan provider).',
    },
    {
      id: 'BND_COM_MAX',
      name: 'Domain .com + Server Bisnis Max',
      price: 728000,
      billing: 'per tahun',
      saving: 120000,
      description: 'Potongan bundling tahun pertama Rp120.000 dari estimasi satuan Rp848.000 untuk kebutuhan resource cloud prioritas & cPanel.',
    },
  ] as readonly DomainHostingItem[],
} as const;

export const costComparisonRows = [
  { component: 'Jasa pembuatan website', payment: 'Sekali bayar (DP 50% di awal, pelunasan 50% sebelum live)' },
  { component: 'Domain (.my.id / .com / .id / .co.id)', payment: 'Estimasi per tahun (tarif perpanjangan mengikuti registrar berlaku)' },
  { component: 'Hosting statis Cloudflare', payment: 'Gratis (Rp0) sesuai batas layanan untuk website statis (tanpa cPanel)' },
  { component: 'Hosting cPanel (Starter s/d Bisnis Max)', payment: 'Estimasi per tahun (khusus bila butuh cPanel, email bisnis, atau backend)' },
  { component: 'Maintenance & update berkala', payment: 'Opsional (tidak wajib berlangganan)' },
] as const;

export const transparencyDetails = [
  {
    title: 'Kepemilikan domain',
    text: 'Domain didaftarkan untuk nama usaha Anda. Anda dapat memakai domain yang sudah dimiliki sendiri atau meminta bantuan registrasi dan pengaturan DNS sejak awal.',
  },
  {
    title: 'Akses setelah serah terima',
    text: 'Setelah pelunasan selesai, file website diserahkan. Akses cPanel diberikan khusus apabila Anda memilih paket hosting cPanel; sedangkan untuk Cloudflare Static, diserahkan file website beserta pengaturan/akses layanan statis yang tersedia (tanpa cPanel).',
  },
  {
    title: 'Apa saja yang Anda terima',
    text: 'Website siap online sesuai rincian fitur paket, desain responsif HP & desktop, integrasi tombol/form WhatsApp, maksimal 2 putaran revisi minor gratis (di luar penambahan fitur/perubahan scope besar), dan garansi bug teknis 14 hari.',
  },
  {
    title: 'Kapan ada biaya tambahan',
    text: 'Tidak ada tagihan bulanan wajib untuk jasa pembuatan. Biaya tambahan hanya berlaku jika Anda memesan add-on opsional, revisi minor tambahan setelah maksimal 2 putaran revisi minor gratis habis (Rp50.000/putaran), atau penambahan fitur/perubahan scope besar.',
  },
  {
    title: 'Estimasi perpanjangan tahunan',
    text: 'Domain (dan hosting cPanel jika memilih paket berbayar) diperpanjang tiap 12 bulan. Tarif perpanjangan tidak bersifat tetap dan mengikuti harga resmi registrar/server yang berlaku saat perpanjangan.',
  },
  {
    title: 'Jika layanan tahunan tidak diperpanjang',
    text: 'Apabila masa aktif domain habis dan tidak diperpanjang, alamat domain akan berhenti mengarah ke website hingga diperpanjang kembali. Jika memakai Cloudflare Static, hosting tetap Rp0 sesuai ketentuan Cloudflare Pages selama domain Anda aktif.',
  },
] as const;

export const pricingAddons: readonly PricingAddon[] = [
  {
    id: 'ADD_SEO_DASAR',
    name: 'SEO Dasar',
    price: 199000,
    billing: 'sekali bayar',
    description: 'Merapikan struktur teknis halaman agar lebih mudah dibaca dan diindeks mesin pencari Google.',
    note: 'Mencakup struktur heading, meta title/description, sitemap, dan pendaftaran Google Search Console. Tidak menjamin posisi peringkat tertentu.',
  },
  {
    id: 'ADD_GMAPS_SETUP',
    name: 'Google Maps Setup',
    price: 249000,
    billing: 'sekali bayar',
    description: 'Membantu penyiapan titik Profil Bisnis Google lengkap dengan kategori, deskripsi, dan jam buka.',
    note: 'Proses verifikasi akhir tetap mengikuti ketentuan resmi dari pihak Google Business Profile.',
  },
  {
    id: 'ADD_GOOGLE_ADS',
    name: 'Google Ads Setup',
    price: 249000,
    billing: 'sekali bayar',
    description: 'Penyiapan awal 1 kampanye iklan pencarian Google agar mengarah ke website dan kontak usaha.',
    note: 'Biaya jasa setup sekali bayar; saldo tayangan iklan dibayar langsung oleh klien ke akun Google Ads.',
  },
  {
    id: 'ADD_META_ADS',
    name: 'Meta Ads Setup',
    price: 249000,
    billing: 'sekali bayar',
    description: 'Penyiapan awal 1 kampanye iklan Instagram dan Facebook yang mengarahkan calon pembeli ke website/WhatsApp.',
    note: 'Biaya jasa setup sekali bayar; saldo iklan dibayar langsung oleh klien di akun Meta.',
  },
  {
    id: 'ADD_SERVER_CARE',
    name: 'Maintenance & Backup Server',
    price: 99000,
    billing: 'per bulan',
    description: 'Layanan opsional perawatan rutin, pengecekan SSL, backup berkala, dan pembaruan teks/foto ringan.',
    note: 'Sepenuhnya opsional, mencakup pemantauan dasar serta hingga 2x pembaruan konten ringan per bulan.',
  },
  {
    id: 'ADD_ADS_MGMT',
    name: 'Pengelolaan Iklan Bulanan',
    price: 499000,
    billing: 'per bulan',
    description: 'Pemantauan dan penyesuaian berkala kampanye iklan yang sedang berjalan setiap bulan.',
    note: 'Mencakup evaluasi kata kunci/materi, penyesuaian penawaran klik, dan ringkasan laporan bulanan (belum termasuk saldo iklan).',
  },
  {
    id: 'ADD_EXTRA_REV',
    name: 'Revisi Minor Ekstra',
    price: 50000,
    billing: 'per putaran',
    description: 'Tambahan perubahan ringan teks, foto, atau warna setelah maksimal 2 putaran revisi minor gratis selesai dipakai.',
    note: 'Khusus penyesuaian minor tampilan/konten; tidak mencakup penambahan fitur baru atau perubahan scope besar.',
  },
];

export const pricingPolicies = [
  'Konsultasi awal gratis melalui WhatsApp untuk menentukan paket yang paling sesuai sebelum Anda memutuskan memesan.',
  'Skema pembayaran jasa website: DP 50% dari biaya jasa sebelum pengerjaan dimulai, dan pelunasan 50% sisa jasa setelah desain disetujui sebelum dipublikasikan.',
  'Setelah pelunasan selesai, file website diserahkan. Akses cPanel diberikan khusus jika memakai paket hosting cPanel; untuk Cloudflare Static diserahkan file website & pengaturan/akses layanan statis yang tersedia (tanpa cPanel).',
  'Setiap paket jasa mendapat maksimal 2 putaran revisi minor gratis (tidak mencakup penambahan fitur baru atau perubahan scope besar). Revisi minor tambahan Rp50.000/putaran.',
  'Garansi perbaikan bug teknis dari pengerjaan awal berlaku gratis selama 14 hari kalender sejak serah terima (tidak memotong kuota revisi).',
  'Biaya jasa pembuatan website sekali bayar tanpa kewajiban bulanan. Harga domain/hosting merupakan estimasi; tarif perpanjangan tahun berikutnya mengikuti harga resmi registrar/server yang berlaku.',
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
