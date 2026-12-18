import { waMessages } from '../config/site';

export interface ServiceFaqItem {
  readonly q: string;
  readonly a: string;
}

export interface ServicePageSpec {
  readonly path: string;
  readonly navLabel: string;
  readonly seoTitle: string;
  readonly seoDescription: string;
  readonly serviceSchemaName: string;
  readonly eyebrow: string;
  readonly h1: string;
  readonly lead: string;
  readonly directAnswer: string;
  readonly idealFor: readonly {
    readonly title: string;
    readonly detail: string;
  }[];
  readonly packageIds: readonly string[];
  readonly comparisonTitle: string;
  readonly comparisonHeaders: readonly string[];
  readonly comparisonRows: readonly (readonly string[])[];
  readonly deliverables: readonly string[];
  readonly demoSlugs: readonly string[];
  readonly clientProjectIds: readonly string[];
  readonly relatedLinks: readonly {
    readonly label: string;
    readonly to: string;
  }[];
  readonly faqs: readonly ServiceFaqItem[];
  readonly waMessage: string;
}

export const servicePages: readonly ServicePageSpec[] = [
  {
    path: '/jasa-website-umkm',
    navLabel: 'Website UMKM',
    seoTitle: 'Jasa Pembuatan Website UMKM Mulai Rp200.000 | Web by Aga',
    seoDescription:
      'Jasa pembuatan website UMKM siap online mulai Rp200.000 (sudah termasuk domain .my.id & Cloudflare Rp0). Responsif di HP, tombol WhatsApp, jasa 1x bayar.',
    serviceSchemaName: 'Jasa Pembuatan Website UMKM',
    eyebrow: 'Solusi Digital untuk UMKM Indonesia',
    h1: 'Jasa Pembuatan Website UMKM Siap Online Mulai Rp200.000.',
    lead: 'Membantu usaha kecil, teknisi panggilan, kuliner, hingga jasa lokal memiliki alamat website resmi sendiri agar informasi layanan mudah dipahami dan pelanggan tinggal klik ke WhatsApp.',
    directAnswer:
      'Web by Aga menyediakan jasa pembuatan website UMKM dengan total biaya siap online tahun pertama mulai Rp200.000 untuk paket Website Mini. Rincian Mini: jasa Rp99.000 + Pin Maps & QR Rp61.000 + domain .my.id Rp40.000 + Cloudflare Static Rp0 (tanpa fitur SEO). Tersedia juga Menu Digital + QR Rp290.000, Booking WhatsApp Lite Rp390.000, Profil Usaha Rp490.000, Katalog Produk Rp540.000, Paket Digital Lengkap Rp700.000, serta Custom Web Application mulai Rp1.940.000 dengan jasa sekali bayar (DP 50% murni dari harga jasa).',
    idealFor: [
      {
        title: 'Teknisi & Jasa Panggilan Lokal',
        detail: 'Servis AC, pompa air, listrik, CCTV, tukang las, atau sedot WC yang ingin daftar layanan dan area kerja rapi dalam satu tautan.',
      },
      {
        title: 'Kuliner, Kafe & Katering UMKM',
        detail: 'Menampilkan daftar menu berfoto per kategori beserta kartu QR meja siap cetak yang mengarah ke WhatsApp kasir.',
      },
      {
        title: 'Pengganti Linktree & Bio Media Sosial',
        detail: 'Berpindah dari tautan pihak ketiga ke domain usaha sendiri lengkap dengan Pin Google Maps dan QR Code.',
      },
      {
        title: 'Usaha Jasa Berbasis Jadwal',
        detail: 'Laundry antar-jemput, salon, barbershop, klinik, dan bengkel yang membutuhkan rekap pengajuan jadwal langsung ke WhatsApp admin.',
      },
    ],
    packageIds: ['PKG_WEB_MINI', 'PKG_MENU_DIGITAL', 'PKG_BOOKING_LITE', 'PKG_PROFIL_USAHA'],
    comparisonTitle: 'Perbandingan Akun Sosmed / Linktree vs Website UMKM Sendiri',
    comparisonHeaders: ['Faktor', 'Hanya Instagram / Linktree', 'Website Mini Web by Aga (Rp200.000)'],
    comparisonRows: [
      ['Alamat Website', 'Menumpang domain platform lain', 'Domain sendiri (.my.id / .com) milik usaha Anda'],
      ['Kejelasan Layanan & Tarif', 'Tenggelam di feed atau sekadar daftar tombol', 'Profil ringkas + maks. 5 layanan & lokasi Maps'],
      ['Aksi Calon Pelanggan', 'Harus DM/chat tanya daftar harga ulang', 'Klik tombol langsung buka WhatsApp usaha Anda'],
      ['Biaya Jasa Pembuatan', 'Gratis terbatas fitur', 'Rp99.000 jasa (1x bayar) + Maps/QR + .my.id = Rp200.000'],
    ],
    deliverables: [
      'Website responsif nyaman dibuka dari HP maupun layar komputer',
      'Tombol WhatsApp langsung dengan format pesan awal siap kirim',
      'Domain .my.id tahun pertama (Rp40.000) & Cloudflare Static Rp0',
      'Bonus Logo Simple gratis (atau perapihan logo usaha Anda)',
      '2x revisi minor gratis & garansi perbaikan bug teknis 14 hari kalender',
      'Serah terima source code / file website setelah pelunasan 100%',
    ],
    demoSlugs: ['mini', 'menu-qr', 'servis', 'laundry'],
    clientProjectIds: ['fastclean', 'pratama-tehnik'],
    relatedLinks: [
      { label: 'Bandingkan Harga Semua Paket', to: '/harga-pembuatan-website' },
      { label: 'Rincian Website Mini Rp200.000', to: '/panduan/website-mini-200rb' },
      { label: 'Panduan Biaya Website UMKM', to: '/panduan/biaya-pembuatan-website-umkm' },
      { label: 'Kapan UMKM Butuh Website?', to: '/panduan/kapan-umkm-butuh-website' },
      { label: 'Persiapan Materi, Revisi & Update', to: '/panduan/persiapan-materi-revisi-update-website' },
      { label: 'Jasa Website Medan & Sumut', to: '/jasa-website-medan' },
    ],
    faqs: [
      {
        q: 'Apa saja yang didapat dari paket Website Mini Rp200.000?',
        a: 'Paket Rp200.000 mencakup jasa pembuatan Website Mini Rp99.000 (1 halaman profil singkat, maks. 5 layanan utama teks, tombol chat WhatsApp, Logo Simple gratis, 2x revisi minor), Pin Google Maps + QR Code Rp61.000, Domain .my.id tahun pertama Rp40.000, dan Cloudflare Static Rp0.',
      },
      {
        q: 'Berapa pembayaran awal untuk memesan Website Mini?',
        a: 'Pembayaran awal sebesar Rp150.500, terdiri dari DP 50% jasa pembuatan (Rp49.500) ditambah biaya non-jasa yang dibayar penuh di awal (Pin Maps & QR Rp61.000 + Domain .my.id Rp40.000). Sisa Rp49.500 dilunasi sebelum website dipublikasikan.',
      },
      {
        q: 'Apakah ada biaya bulanan setelah website online?',
        a: 'Tidak ada biaya bulanan wajib. Hosting statis menggunakan Cloudflare Static Rp0. Anda cukup memperpanjang domain .my.id + pengelolaan DNS sebesar Rp60.000/tahun mulai tahun kedua.',
      },
      {
        q: 'Apakah website bisa langsung masuk halaman 1 Google?',
        a: 'Tidak ada jasa yang dapat menjamin peringkat #1 Google secara pasti. Semua paket dasar berfokus pada struktur informasi yang rapi dan siap diakses; bila membutuhkan riset keyword dan setup SEO teknis lanjutan, tersedia add-on SEO Advanced Rp150.000.',
      },
    ],
    waMessage: waMessages.pricing,
  },
  {
    path: '/jasa-website-company-profile',
    navLabel: 'Company Profile',
    seoTitle: 'Jasa Website Company Profile & Profil Usaha | Web by Aga',
    seoDescription:
      'Jasa pembuatan website company profile dan profil usaha CV/PT mulai Rp490.000 hingga Rp700.000. Tampilkan layanan, galeri proyek, & kontak WhatsApp B2B.',
    serviceSchemaName: 'Jasa Website Company Profile & Profil Usaha',
    eyebrow: 'Profil Perusahaan, Kontraktor & B2B',
    h1: 'Jasa Website Company Profile & Profil Usaha Profesional.',
    lead: 'Dirancang untuk PT, CV, kontraktor, supplier, distributor, dan perusahaan jasa di Indonesia agar calon klien mudah memeriksa kapabilitas, rekam jejak proyek, serta kontak resmi usaha Anda.',
    directAnswer:
      'Paket Website Profil Usaha tersedia dengan total tahun pertama Rp490.000 (jasa Rp450.000 + .my.id Rp40.000) untuk 1 halaman profil bisnis formal. Jika perusahaan memerlukan profil multi-bagian lengkap dengan galeri hingga 15 proyek, Pin Maps + QR, Favicon, Open Graph, Logo Profesional (Rp0), dan 4x revisi minor, tersedia Paket Digital Lengkap Rp700.000.',
    idealFor: [
      {
        title: 'Kontraktor Sipil, MEP & Renovasi',
        detail: 'Menampilkan spesialisasi pekerjaan, dokumentasi proyek yang pernah ditangani, serta formulir permintaan survei lapangan ke WhatsApp.',
      },
      {
        title: 'Supplier & Distributor Industri',
        detail: 'Menjelaskan profil badan usaha PT/CV, kategori suplai material, cakupan pengiriman, dan jalur penawaran harga (RFQ).',
      },
      {
        title: 'Perusahaan Logistik, Cargo & Rental',
        detail: 'Menyajikan rute layanan, kapasitas armada/alat berat, dan prosedur sewa proyek secara ringkas dan tepercaya.',
      },
      {
        title: 'Lembaga Pelatihan, Studio & Jasa Profesional',
        detail: 'Merapikan profil tim, portofolio kerja, alur konsultasi, serta jadwal pertemuan dengan klien perusahaan.',
      },
    ],
    packageIds: ['PKG_PROFIL_USAHA', 'PKG_PORTOFOLIO', 'PKG_DIGITAL_LENGKAP'],
    comparisonTitle: 'Memilih Profil Usaha (Rp490rb) vs Paket Digital Lengkap (Rp700rb)',
    comparisonHeaders: ['Komponen', 'Profil Usaha (Rp490.000)', 'Website Portofolio (Rp490.000)', 'Paket Digital Lengkap (Rp700.000)'],
    comparisonRows: [
      ['Struktur Konten', '1 halaman profil perusahaan', 'Galeri proyek + rincian layanan', 'Multi-bagian lengkap + galeri proyek'],
      ['Kapasitas Portofolio', 'Tanpa galeri foto proyek', 'Input awal maks. 12 proyek', 'Input awal maks. 15 proyek'],
      ['Pin Maps, QR, Favicon & OG', 'Belum termasuk (add-on)', 'Belum termasuk (add-on)', 'Sudah termasuk semua'],
      ['Bonus Logo & Revisi', 'Logo Simple · 2x revisi minor', 'Logo Simple · 2x revisi minor', 'Logo Profesional (Rp0) · 4x revisi minor'],
    ],
    deliverables: [
      'Struktur informasi perusahaan yang jelas (profil, keunggulan, layanan, kontak)',
      'Dukungan domain bisnis .com (Rp250rb/thn), .id (Rp270rb/thn), .co.id (Rp330rb/thn), atau .my.id (Rp40rb thn-1)',
      'Dikerjakan langsung oleh Muhammad Aga Putra tanpa perantara agensi berlapis',
      'Opsi add-on Halaman Cabang / Anak Usaha Rp250.000 per divisi tambahan',
      'Opsi Bahasa Bilingual Indonesia-Inggris (Rp200.000) untuk kebutuhan B2B',
    ],
    demoSlugs: ['lengkap', 'contractor', 'cargo', 'interior'],
    clientProjectIds: ['waja-mulia-indah', 'wilmarbuku'],
    relatedLinks: [
      { label: 'Checklist Company Profile Kontraktor & B2B', to: '/panduan/company-profile-kontraktor-b2b' },
      { label: 'Beda Landing Page vs Company Profile & Website Lama', to: '/panduan/perbedaan-landing-page-vs-company-profile' },
      { label: 'Beda Website Mini vs Company Profile', to: '/panduan/website-mini-vs-company-profile' },
      { label: 'Rincian Harga & Add-On B2B', to: '/harga-pembuatan-website' },
      { label: 'Jasa Website Medan & Sumut', to: '/jasa-website-medan' },
    ],
    faqs: [
      {
        q: 'Berapa biaya pembuatan website company profile di Web by Aga?',
        a: 'Paket Profil Usaha 1 halaman mulai Rp490.000 tahun pertama (jasa Rp450.000 + .my.id Rp40.000) dan Paket Digital Lengkap mulai Rp700.000 tahun pertama (jasa Rp660.000 + .my.id Rp40.000). Jika memilih domain .com, biaya domain menjadi Rp250.000/tahun.',
      },
      {
        q: 'Bagaimana jika perusahaan sudah punya website lama yang lambat atau terhenti dari vendor sebelumnya?',
        a: 'Jika domain masih aktif, Web by Aga memeriksa apakah struktur lama cukup dirapikan dan dioptimasi gambarnya (seperti penanganan PT. Waja Mulia Indah) atau lebih hemat dibangun ulang ke halaman statis modern tanpa biaya server bulanan berat.',
      },
      {
        q: 'Apakah bisa memakai domain .co.id atau .com untuk PT/CV?',
        a: 'Bisa. Anda dapat memilih domain .com (Rp250.000/thn), .id (Rp270.000/thn), atau .co.id (Rp330.000/thn, memerlukan dokumen badan usaha resmi) di kalkulator maupun saat konsultasi awal.',
      },
      {
        q: 'Bagaimana jika perusahaan memiliki lebih dari satu divisi atau cabang?',
        a: 'Anda dapat menambahkan add-on Halaman Cabang / Anak Usaha sebesar Rp250.000 per divisi tambahan di dalam 1 website induk, atau membuat website terpisah per merek.',
      },
      {
        q: 'Apakah website company profile sudah termasuk email bisnis @namadomain.com?',
        a: 'Hosting bawaan Cloudflare Static Rp0 tidak termasuk email bisnis dan cPanel. Untuk email @namadomain.com dan akses cPanel, Anda dapat memilih Server Starter cPanel (Rp200.000/thn) atau Server cPanel Medium (Rp350.000/thn).',
      },
    ],
    waMessage: waMessages.contractor,
  },
  {
    path: '/jasa-website-katalog-produk',
    navLabel: 'Katalog Produk',
    seoTitle: 'Jasa Pembuatan Website Katalog Produk Online | Web by Aga',
    seoDescription:
      'Jasa pembuatan website katalog produk online mulai Rp540.000. Dilengkapi filter kategori, pencarian SKU, spesifikasi barang, dan order otomatis ke WhatsApp.',
    serviceSchemaName: 'Jasa Pembuatan Website Katalog Produk Online',
    eyebrow: 'Etalase Digital B2B & Retail',
    h1: 'Jasa Pembuatan Website Katalog Produk Online Terhubung WhatsApp.',
    lead: 'Tampilkan daftar produk atau unit sewa Anda dalam etalase web berfilter kategori dan pencarian, lengkap dengan spesifikasi teknis serta tombol pesan yang otomatis mengisi nama barang ke WhatsApp.',
    directAnswer:
      'Web by Aga menawarkan paket Website Katalog Produk seharga Rp540.000 tahun pertama (jasa Rp500.000 + domain .my.id Rp40.000 + Cloudflare Static Rp0) untuk input awal hingga 20 produk. Cocok bagi distributor, supplier, dan pemilik toko yang ingin alternatif website toko online praktis tanpa keranjang pembayaran otomatis. Tersedia pula paket Kost & Rental Rp540.000 dan Custom Web Application mulai Rp1.940.000 bila membutuhkan toko online berdatabase penuh.',
    idealFor: [
      {
        title: 'Supplier & Distributor Alat Teknik, Safety & Material',
        detail: 'Memudahkan bagian purchasing memeriksa tipe SKU, spesifikasi teknis, dan meminta penawaran harga lewat WhatsApp.',
      },
      {
        title: 'Produsen Kemasan, Percetakan & Konveksi',
        detail: 'Menjelaskan pilihan bahan, minimum order (MOQ), dan varian ukuran sebelum pelanggan mengirim spesifikasi ke admin.',
      },
      {
        title: 'Manufaktur Furniture & Grosir UMKM',
        detail: 'Menggantikan pengiriman PDF katalog berat yang sering gagal diunduh di HP dengan halaman web yang cepat dibuka.',
      },
      {
        title: 'Rental Alat Berat, Armada & Kost',
        detail: 'Paket Kost & Rental Rp540.000 menampilkan spesifikasi unit, tarif harian/bulanan, serta tombol cek ketersediaan via WhatsApp.',
      },
    ],
    packageIds: ['PKG_KATALOG_PRODUK', 'PKG_KOST_RENTAL', 'PKG_CUSTOM_APP'],
    comparisonTitle: 'Katalog Produk WhatsApp vs Sistem E-Commerce Custom',
    comparisonHeaders: ['Fitur', 'Katalog Produk (Rp540.000)', 'Custom Web Application (Mulai Rp1.940.000)'],
    comparisonRows: [
      ['Kapasitas Awal', 'Input awal maks. 20 produk/unit', 'Menyesuaikan spesifikasi & database'],
      ['Filter & Pencarian Produk', 'Sudah termasuk (kategori, cari barang)', 'Tersedia sesuai rancangan'],
      ['Cara Transaksi', 'Tombol WhatsApp otomatis isi nama produk', 'Keranjang database / panel admin / sistem khusus'],
      ['Komisi Marketplace', 'Rp0 (langsung ke WhatsApp Anda)', 'Rp0 (sistem milik Anda sendiri)'],
    ],
    deliverables: [
      'Etalase produk rapi dengan kategori dan kolom pencarian cepat',
      'Panel detail atau ringkasan spesifikasi teknis per barang',
      'Tombol pesan WhatsApp yang langsung mencantumkan nama barang',
      'Bonus Logo Simple gratis, 2x revisi minor, dan garansi bug 14 hari',
      'Kepemilikan penuh source code dan file website setelah pelunasan',
    ],
    demoSlugs: ['industrial-catalog', 'catalog', 'percetakan', 'alat-berat'],
    clientProjectIds: ['waja-mulia-indah'],
    relatedLinks: [
      { label: 'Beda Katalog Produk vs Toko Online', to: '/panduan/katalog-produk-vs-toko-online' },
      { label: 'Kapan Bisnis Butuh Aplikasi Web Custom?', to: '/panduan/kapan-bisnis-butuh-aplikasi-web-custom' },
      { label: 'Persiapan Materi, Revisi & Update Konten', to: '/panduan/persiapan-materi-revisi-update-website' },
      { label: 'Lihat Harga Paket & Add-On', to: '/harga-pembuatan-website' },
      { label: 'Jasa Website Company Profile', to: '/jasa-website-company-profile' },
      { label: 'Jasa Website UMKM', to: '/jasa-website-umkm' },
    ],
    faqs: [
      {
        q: 'Berapa banyak produk yang bisa dimasukkan di paket Katalog Produk Rp540.000?',
        a: 'Paket Katalog Produk mencakup input awal maksimal 20 produk beserta kategori, harga atau keterangan spesifikasi, dan foto yang Anda sediakan.',
      },
      {
        q: 'Apakah pelanggan bisa langsung bayar otomatis lewat QRIS/Virtual Account di paket Rp540.000?',
        a: 'Tidak. Paket Katalog Produk Rp540.000 adalah etalase statis yang mengarahkan pesanan beserta nama barang ke WhatsApp Anda. Sistem pembayaran otomatis, akun member, atau manajemen stok database masuk ke paket Custom Web Application.',
      },
      {
        q: 'Apakah cocok untuk produk yang harganya bergantung jumlah pembelian (MOQ)?',
        a: 'Sangat cocok. Anda dapat menampilkan estimasi harga atau label "Minta Penawaran" agar pembeli tetap melihat spesifikasi lengkap lalu berdiskusi langsung di WhatsApp.',
      },
      {
        q: 'Apakah tersedia layanan website toko online dengan checkout dan stok otomatis?',
        a: 'Untuk etalase katalog produk dengan order langsung ke WhatsApp (tanpa login pembeli & tanpa ongkir otomatis) cukup memakai paket Katalog Produk Rp540.000. Jika usaha Anda memerlukan website toko online berdatabase penuh (keranjang belanja, akun member, admin manajemen stok/order, dan backend), tersedia paket Custom Web Application mulai Rp1.940.000 tahun pertama.',
      },
    ],
    waMessage: waMessages.supplier,
  },
  {
    path: '/jasa-landing-page',
    navLabel: 'Landing Page',
    seoTitle: 'Jasa Pembuatan Landing Page Bisnis & WhatsApp | Web by Aga',
    seoDescription:
      'Jasa pembuatan landing page bisnis & WhatsApp mulai Rp200.000 hingga Rp700.000. Struktur jelas menjelaskan penawaran & mengarahkan klik ke WhatsApp.',
    serviceSchemaName: 'Jasa Pembuatan Landing Page Bisnis',
    eyebrow: 'Halaman Penawaran Terfokus',
    h1: 'Jasa Pembuatan Landing Page Bisnis yang Langsung Mengarah ke WhatsApp.',
    lead: 'Cocok untuk usaha jasa, penawaran spesifik, maupun kampanye iklan yang membutuhkan satu halaman terstruktur untuk menjelaskan manfaat layanan dan mendorong pengunjung langsung menghubungi WhatsApp.',
    directAnswer:
      'Pembuatan landing page bisnis di Web by Aga tersedia mulai Rp200.000 untuk Website Mini 1 halaman ringkas, Rp390.000 untuk Booking WhatsApp Lite (dilengkapi form layanan, tanggal & jam), hingga Rp700.000 untuk Paket Digital Lengkap dengan struktur multi-bagian, galeri proyek, Favicon, Open Graph, dan 4x revisi minor.',
    idealFor: [
      {
        title: 'Landing Page Penawaran Jasa Utama',
        detail: 'Memusatkan perhatian pengunjung iklan Google Ads atau Meta Ads pada satu layanan inti tanpa gangguan menu yang rumit.',
      },
      {
        title: 'Jasa Panggilan & Reservasi Jadwal',
        detail: 'Menggunakan Booking WhatsApp Lite (Rp390.000) agar calon pelanggan memilih jenis layanan, tanggal, dan jam sebelum chat masuk ke admin.',
      },
      {
        title: 'Peluncuran Layanan atau Cabang Baru',
        detail: 'Menjelaskan profil singkat, keunggulan, FAQ keberatan umum, dan tombol WhatsApp yang mudah dijangkau di layar HP.',
      },
    ],
    packageIds: ['PKG_WEB_MINI', 'PKG_BOOKING_LITE', 'PKG_DIGITAL_LENGKAP'],
    comparisonTitle: 'Perbedaan Landing Page vs Company Profile untuk Bisnis Baru',
    comparisonHeaders: ['Kebutuhan Bisnis', 'Landing Page Fokus (Mini Rp200rb / Booking WA Rp390rb)', 'Company Profile (Profil Usaha Rp490rb / Lengkap Rp700rb)'],
    comparisonRows: [
      ['Tujuan Utama', 'Fokus 1 penawaran jasa, promo, atau form ke WhatsApp', 'Menjelaskan profil CV/PT, rekam jejak proyek & kredibilitas'],
      ['Formulir & Alur', 'Tombol WA langsung atau Form tanggal/jam (Rp390rb)', 'Struktur profil + layanan + galeri maks. 15 proyek (Rp700rb)'],
      ['Kesesuaian Iklan & B2B', 'Cocok untuk trafik iklan Google/Meta Ads & jasa cepat', 'Cocok untuk proposal tender, purchasing, & klien korporat'],
      ['Favicon, OG & Revisi', 'Logo Simple · 2x revisi minor (Digital Lengkap Rp700rb)', 'Digital Lengkap mencakup Favicon, OG, Logo Pro Rp0 & 4x revisi'],
    ],
    deliverables: [
      'Struktur copywriting jelas: penawaran utama, manfaat layanan, FAQ, dan CTA WhatsApp',
      'Desain responsif yang nyaman dibaca pengunjung dari smartphone',
      'Opsi tambahan Google Ads Setup (Rp250.000) atau Meta Ads Setup (Rp250.000) di luar saldo iklan',
      'Garansi perbaikan bug teknis 14 hari kalender setelah serah terima',
    ],
    demoSlugs: ['mini', 'booking', 'bengkel', 'servis'],
    clientProjectIds: ['pratama-tehnik', 'fastclean'],
    relatedLinks: [
      { label: 'Kenapa Website Belum Menghasilkan Pelanggan?', to: '/panduan/kenapa-website-belum-menghasilkan-pelanggan' },
      { label: 'Panduan Landing Page vs Company Profile & Website Lama', to: '/panduan/perbedaan-landing-page-vs-company-profile' },
      { label: 'Bandingkan Semua Harga Paket', to: '/harga-pembuatan-website' },
      { label: 'Jasa Website Company Profile', to: '/jasa-website-company-profile' },
    ],
    faqs: [
      {
        q: 'Apakah Booking WhatsApp Lite Rp390.000 otomatis mengunci slot jadwal agar tidak bentrok?',
        a: 'Tidak. Form pada Booking WhatsApp Lite menyusun rincian layanan, tanggal, dan jam pilihan pengunjung lalu mengirimkannya ke WhatsApp admin untuk dikonfirmasi manual. Untuk kunci slot otomatis di database diperlukan Custom Web Application.',
      },
      {
        q: 'Apakah landing page bisa langsung dipakai untuk iklan Google Ads atau Meta Ads?',
        a: 'Bisa. Struktur halaman ringan dan memiliki CTA WhatsApp yang jelas. Bila membutuhkan bantuan setup kampanye awal, tersedia add-on Google Ads Setup (Rp250.000) dan Meta Ads Setup (Rp250.000) di luar saldo iklan.',
      },
      {
        q: 'Berapa lama proses pembuatan landing page?',
        a: 'Jadwal pengerjaan disepakati tertulis sebelum DP 50% jasa dibayarkan, menyesuaikan paket pilihan dan kesiapan materi (profil singkat, daftar harga/layanan, dan foto) dari Anda.',
      },
    ],
    waMessage: waMessages.technical,
  },
];

export function getServicePageByPath(path: string): ServicePageSpec | undefined {
  return servicePages.find((p) => p.path === path);
}
