export interface PortfolioItem {
  readonly slug: string;
  readonly packageId: string;
  readonly brand: string;
  readonly category: string;
  readonly summary: string;
  readonly demoPath: string;
  readonly desktopImage: string;
  readonly mobileImage: string;
  /** Tailwind classes untuk latar kartu, mengikuti identitas demo. */
  readonly tone: string;
}

export const portfolioItems: readonly PortfolioItem[] = [
  {
    slug: 'mini',
    packageId: 'PKG_WEB_MINI',
    brand: 'Senandung Florist',
    category: 'Promo Produk & Link Bio',
    summary: 'Halaman toko bunga 1 layar full: pilih ukuran buket, tulis kartu ucapan, order WA, dan tautan medsos.',
    demoPath: '/demo/mini',
    desktopImage: '/images/screens/mini-desktop.webp',
    mobileImage: '/images/screens/mini-mobile.webp',
    tone: 'bg-[#1B1519] text-[#FAF8F6]',
  },
  {
    slug: 'menu-qr',
    packageId: 'PKG_MENU_DIGITAL',
    brand: 'Kedai Kopi Senja',
    category: 'Kafe, Resto & Bakery',
    summary: 'Menu digital berfoto per kategori, preview kartu QR meja siap cetak, dan kirim pesanan meja ke WA kasir.',
    demoPath: '/demo/menu-qr',
    desktopImage: '/images/screens/menu-qr-desktop.webp',
    mobileImage: '/images/screens/menu-qr-mobile.webp',
    tone: 'bg-[#231A15] text-[#FAF6EF]',
  },
  {
    slug: 'contractor',
    packageId: 'PKG_PROFIL_USAHA',
    brand: 'Pilar Karya Konstruksi',
    category: 'Kontraktor & B2B',
    summary: 'Profil usaha tegas bergaya blueprint: daftar layanan, proyek, simulasi estimasi RAB, dan form survei.',
    demoPath: '/demo/contractor',
    desktopImage: '/images/screens/contractor-desktop.webp',
    mobileImage: '/images/screens/contractor-mobile.webp',
    tone: 'bg-[#F5B700] text-[#1B1F24]',
  },
  {
    slug: 'photography',
    packageId: 'PKG_PORTOFOLIO',
    brand: 'Kala Frame',
    category: 'Fotografi & Videografi',
    summary: 'Portofolio gelap sinematik dengan galeri lightbox per kategori, kalkulator paket sesi, dan booking WA.',
    demoPath: '/demo/photography',
    desktopImage: '/images/screens/photography-desktop.webp',
    mobileImage: '/images/screens/photography-mobile.webp',
    tone: 'bg-[#141416] text-[#F2F0EB]',
  },
  {
    slug: 'interior',
    packageId: 'PKG_PORTOFOLIO',
    brand: 'Ruang Teduh Studio',
    category: 'Arsitektur & Interior',
    summary: 'Portofolio studio desain rumah tropis dengan filter proyek, papan material, dan estimasi jasa desain.',
    demoPath: '/demo/interior',
    desktopImage: '/images/screens/interior-desktop.webp',
    mobileImage: '/images/screens/interior-mobile.webp',
    tone: 'bg-[#E3E8DE] text-[#26301F]',
  },
  {
    slug: 'wedding',
    packageId: 'PKG_PORTOFOLIO',
    brand: 'Sekar Wedding Organizer',
    category: 'Wedding Organizer & Event',
    summary: 'Portofolio WO editorial dengan moodboard warna, contoh rundown acara, daftar paket, dan konsultasi tanggal.',
    demoPath: '/demo/wedding',
    desktopImage: '/images/screens/wedding-desktop.webp',
    mobileImage: '/images/screens/wedding-mobile.webp',
    tone: 'bg-[#EEF0EA] text-[#2F3A2C]',
  },
  {
    slug: 'catalog',
    packageId: 'PKG_KATALOG_PRODUK',
    brand: 'Rotan Lestari',
    category: 'Katalog Produk & Retail',
    summary: 'Etalase produk dengan cari, sortir harga, quick-view varian finishing, keranjang, dan order WA otomatis.',
    demoPath: '/demo/catalog',
    desktopImage: '/images/screens/catalog-desktop.webp',
    mobileImage: '/images/screens/catalog-mobile.webp',
    tone: 'bg-[#1F5F50] text-[#F4F3EE]',
  },
  {
    slug: 'rental',
    packageId: 'PKG_KOST_RENTAL',
    brand: 'Nusantara Rent & Stay',
    category: 'Rental Armada & Kost',
    summary: 'Daftar kamar kost dan armada rental dengan tarif jelas, badge status tersedia/terisi, dan simulasi durasi.',
    demoPath: '/demo/rental',
    desktopImage: '/images/screens/rental-desktop.webp',
    mobileImage: '/images/screens/rental-mobile.webp',
    tone: 'bg-[#0E2233] text-[#F3F6F8]',
  },
  {
    slug: 'booking',
    packageId: 'PKG_BOOKING_LITE',
    brand: 'Klinik Gigi Senyum Prima',
    category: 'Klinik, Salon & Detailing',
    summary: 'Form pilih layanan, tanggal & slot jam kunjungan, validasi data pasien, dan rekap booking rapi ke WA.',
    demoPath: '/demo/booking',
    desktopImage: '/images/screens/booking-desktop.webp',
    mobileImage: '/images/screens/booking-mobile.webp',
    tone: 'bg-[#1D4ED8] text-white',
  },
  {
    slug: 'lengkap',
    packageId: 'PKG_DIGITAL_LENGKAP',
    brand: 'PT. Gulali Marpaung',
    category: 'Distribusi Pangan & B2B',
    summary: 'Website profil usaha premium dilengkapi integrasi pin Google Maps resmi, struktur SEO lokal, dan form grosir.',
    demoPath: '/demo/lengkap',
    desktopImage: '/images/screens/lengkap-desktop.webp',
    mobileImage: '/images/screens/lengkap-mobile.webp',
    tone: 'bg-[#161F33] text-[#FAF8F4]',
  },
  {
    slug: 'custom-app',
    packageId: 'PKG_CUSTOM_APP',
    brand: 'AgaOps Panel',
    category: 'Sistem Order & Stok',
    summary: 'Simulasi panel dashboard admin interaktif: antrean order live, ubah status, input transaksi, dan pantau stok.',
    demoPath: '/demo/custom-app',
    desktopImage: '/images/screens/custom-app-desktop.webp',
    mobileImage: '/images/screens/custom-app-mobile.webp',
    tone: 'bg-[#F5F6F8] text-[#16171A]',
  },
];

export type ProjectCategory = 'Website Bisnis' | 'Sistem & Portal' | 'Aplikasi & Simulasi';

export interface RealProject {
  readonly id: string;
  readonly title: string;
  readonly category: ProjectCategory;
  readonly summary: string;
  readonly image: string;
  readonly liveUrl?: string;
  readonly status?: string;
  readonly isMobile?: boolean;
}

export const realProjects: readonly RealProject[] = [
  {
    id: 'fastclean',
    title: 'Fastclean Cleaning Service',
    category: 'Website Bisnis',
    summary:
      'Website profil dan pemesanan layanan cleaning service panggilan di Semarang dan sekitarnya untuk rumah, kost, apartemen, hingga perkantoran dengan tombol WhatsApp langsung.',
    image: '/images/projects/fastclean.webp',
    liveUrl: 'https://fastclean.my.id/',
  },
  {
    id: 'pratama-tehnik',
    title: 'Pratama Tehnik Service',
    category: 'Website Bisnis',
    summary:
      'Landing page jasa servis dispenser panggilan se-DKI Jakarta dengan tombol pemesanan langsung ke WhatsApp, estimasi kerusakan, dan SEO lokal.',
    image: '/images/projects/pratama-tehnik.webp',
    liveUrl: 'https://www.pratama-tehnik.com/',
  },
  {
    id: 'waja-mulia-indah',
    title: 'PT. Waja Mulia Indah',
    category: 'Website Bisnis',
    summary:
      'Pembaruan website supplier logam industri di Medan, mencakup modul katalog produk, kurasi gambar material, dan integrasi kontak B2B.',
    image: '/images/projects/waja-mulia-indah.webp',
    liveUrl: 'https://www.wajamedan.com/',
  },
  {
    id: 'bkj',
    title: 'BKJ Group Indonesia',
    category: 'Website Bisnis',
    summary: 'Portal korporat dan informasi operasional maritim serta logistik untuk PT Batam Kepri Jaya.',
    image: '/images/projects/bkj.webp',
    status: 'Proyek internal',
  },
  {
    id: 'wilmarbuku',
    title: 'Wilmar Buku',
    category: 'Sistem & Portal',
    summary:
      'Platform donasi buku perpustakaan dengan login Google, pembaruan data real-time, dan unduh laporan otomatis.',
    image: '/images/projects/wilmarbuku.webp',
    liveUrl: 'https://donasi-buku.wbi.ac.id/',
  },
  {
    id: 'inventaris-wilmar',
    title: 'WBI Inventaris',
    category: 'Sistem & Portal',
    summary:
      'Dashboard monitoring dan pencatatan mutasi aset kampus Politeknik Wilmar Bisnis Indonesia dengan riwayat transaksi per unit kerja.',
    image: '/images/projects/inventaris-wilmar.webp',
    status: 'Sistem internal kampus',
  },
  {
    id: 'cinta',
    title: 'CINTA Konseling Sekolah',
    category: 'Sistem & Portal',
    summary:
      'Platform konseling dan pelaporan anonim sekolah untuk memfasilitasi komunikasi siswa dan guru BK dengan privasi terjaga.',
    image: '/images/projects/cinta-counseling.webp',
    status: 'Aplikasi web sekolah',
  },
  {
    id: 'foodify',
    title: 'FOODIFY',
    category: 'Aplikasi & Simulasi',
    summary:
      'Aplikasi mobile pesan-antar makanan untuk Kota Medan dengan peta OpenStreetMap, deteksi GPS, dan pelacakan kurir.',
    image: '/images/projects/foodify.webp',
    status: 'Aplikasi mobile Flutter',
    isMobile: true,
  },
  {
    id: 'gen-labs',
    title: 'GEN LABS',
    category: 'Aplikasi & Simulasi',
    summary:
      'Platform laboratorium simulasi fisika virtual interaktif dengan manipulasi variabel langsung di layar dan panduan langkah demi langkah.',
    image: '/images/projects/gen-labs.webp',
    status: 'Platform simulasi web',
  },
  {
    id: 'grow-a-garden',
    title: 'Grow a Garden',
    category: 'Aplikasi & Simulasi',
    summary: 'Prototipe platform kolaborasi untuk inkubasi dan pengembangan gagasan proyek bersama tim.',
    image: '/images/projects/grow-a-garden.webp',
    status: 'Prototipe (arsip)',
  },
];
