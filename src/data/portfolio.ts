export interface PortfolioItem {
  readonly slug: string;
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
    slug: 'interior',
    brand: 'Ruang Teduh Studio',
    category: 'Arsitektur & Interior',
    summary: 'Studio desain rumah tropis. Galeri proyek dengan filter kategori dan alur konsultasi.',
    demoPath: '/demo/interior',
    desktopImage: '/images/screens/interior-desktop.webp',
    mobileImage: '/images/screens/interior-mobile.webp',
    tone: 'bg-[#E3E8DE] text-[#26301F]',
  },
  {
    slug: 'photography',
    brand: 'Kala Frame',
    category: 'Fotografi & Videografi',
    summary: 'Portofolio gelap yang sinematik, galeri karya per kategori, dan daftar layanan.',
    demoPath: '/demo/photography',
    desktopImage: '/images/screens/photography-desktop.webp',
    mobileImage: '/images/screens/photography-mobile.webp',
    tone: 'bg-[#141416] text-[#F2F0EB]',
  },
  {
    slug: 'wedding',
    brand: 'Sekar Wedding Organizer',
    category: 'Wedding & Event',
    summary: 'Tampilan lembut untuk WO, dengan formulir konsultasi tanggal acara yang tervalidasi.',
    demoPath: '/demo/wedding',
    desktopImage: '/images/screens/wedding-desktop.webp',
    mobileImage: '/images/screens/wedding-mobile.webp',
    tone: 'bg-[#EEF0EA] text-[#2F3A2C]',
  },
  {
    slug: 'contractor',
    brand: 'Pilar Karya Konstruksi',
    category: 'Kontraktor & Jasa Profesional',
    summary: 'Profil kontraktor yang tegas: layanan, proses kerja, proyek, dan form permintaan estimasi.',
    demoPath: '/demo/contractor',
    desktopImage: '/images/screens/contractor-desktop.webp',
    mobileImage: '/images/screens/contractor-mobile.webp',
    tone: 'bg-[#F5B700] text-[#1B1F24]',
  },
  {
    slug: 'catalog',
    brand: 'Rotan Lestari',
    category: 'Katalog Produk & UMKM',
    summary: 'Katalog produk anyaman dengan filter kategori dan tombol pesan yang otomatis berisi nama barang.',
    demoPath: '/demo/catalog',
    desktopImage: '/images/screens/catalog-desktop.webp',
    mobileImage: '/images/screens/catalog-mobile.webp',
    tone: 'bg-[#1F5F50] text-[#F4F3EE]',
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
