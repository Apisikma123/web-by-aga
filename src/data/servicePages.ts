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
  readonly problemsSolved: readonly string[];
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
    seoTitle: 'Jasa Pembuatan Website UMKM & Usaha Kecil Mulai Rp200.000 | Web by Aga',
    seoDescription:
      'Jasa pembuatan website UMKM & usaha kecil siap online mulai Rp200.000 (sudah termasuk domain .my.id & Cloudflare Rp0). Responsif di HP, tombol WhatsApp, jasa 1x bayar.',
    serviceSchemaName: 'Jasa Pembuatan Website UMKM & Usaha Kecil',
    eyebrow: 'Jasa Website untuk Usaha Kecil & UMKM',
    h1: 'Jasa Pembuatan Website UMKM & Usaha Kecil Mulai Rp200.000.',
    lead: 'Website resmi untuk usaha kecil, teknisi panggilan, kuliner, hingga jasa lokal agar pelanggan cepat paham layanan Anda dan langsung klik WhatsApp.',
    directAnswer:
      'Paket Website Mini Rp200.000 siap online tahun pertama (jasa Rp99.000 + Pin Lokasi Google Maps + QR Code Rp61.000 + domain .my.id Rp40.000 + Cloudflare Static Rp0, tanpa SEO). Tersedia juga Menu QR Rp290.000, Booking WA Lite Rp390.000, Website Profil Usaha Rp490.000, Katalog Rp490.000, Paket Digital Lengkap Rp700.000, dan Aplikasi Web Custom mulai Rp1.940.000 (skema bayar 50/50).',
    problemsSolved: [
      'Admin lelah mengetik ulang daftar layanan, tarif awal, dan wilayah kerja di chat WhatsApp.',
      'Calon pelanggan yang mencari jasa di HP tidak menemukan tautan resmi selain akun media sosial atau Linktree.',
      'Pemilik usaha kecil ragu membuat website karena khawatir terkena biaya langganan bulanan tinggi.',
    ],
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
    comparisonTitle: 'Perbandingan Akun Media Sosial vs Website UMKM Sendiri',
    comparisonHeaders: ['Faktor', 'Profil Media Sosial', 'Website Mini Web by Aga (Rp200.000)'],
    comparisonRows: [
      ['Alamat Website', 'Berbagi tautan profil media sosial', 'Domain sendiri (.my.id / .com) milik usaha Anda'],
      ['Kejelasan Layanan & Tarif', 'Postingan layanan terpisah di berbagai unggahan', 'Profil ringkas + maks. 5 layanan & lokasi Maps'],
      ['Aksi Calon Pelanggan', 'Perlu tanya daftar harga satu per satu lewat DM', 'Klik tombol langsung buka WhatsApp usaha Anda'],
      ['Biaya Jasa Pembuatan', 'Gratis untuk akun standar', 'Rp99.000 jasa (1x bayar) + Maps/QR Rp61.000 + .my.id Rp40.000 = Rp200.000'],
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
    clientProjectIds: ['fastclean', 'pratama-tehnik', 'alisha-travel'],
    relatedLinks: [
      { label: 'Bandingkan Harga Semua Paket', to: '/harga-pembuatan-website' },
      { label: 'Rincian Website Mini Rp200.000', to: '/panduan/website-mini' },
      { label: 'Panduan Website Jasa Panggilan & Teknisi', to: '/panduan/website-jasa-panggilan-teknisi' },
      { label: 'Panduan Biaya Website UMKM', to: '/panduan/biaya-pembuatan-website-umkm' },
      { label: 'Kapan UMKM Butuh Website?', to: '/panduan/kapan-umkm-butuh-website' },
    ],
    faqs: [
      {
        q: 'Apa saja yang didapat dari paket Website Mini Rp200.000?',
        a: 'Paket Rp200.000 mencakup jasa pembuatan Website Mini Rp99.000 (1 halaman profil singkat, maks. 5 layanan utama teks, tombol chat WhatsApp, Logo Simple gratis, 2x revisi minor), Pin Lokasi Google Maps + QR Code Rp61.000, Domain .my.id tahun pertama Rp40.000, dan Cloudflare Static Rp0.',
      },
      {
        q: 'Berapa pembayaran awal untuk memesan Website Mini?',
        a: 'Dengan skema 50/50, pembayaran awal (DP 50%) adalah Rp100.000 sebelum pengerjaan dimulai, lalu pelunasan sebesar Rp100.000 setelah website selesai sebelum dipublikasikan.',
      },
      {
        q: 'Apakah ada biaya bulanan setelah website online?',
        a: 'Tidak ada biaya bulanan wajib. Hosting statis menggunakan Cloudflare Static Rp0. Anda cukup memperpanjang domain .my.id + pengelolaan DNS sebesar Rp60.000/tahun mulai tahun kedua.',
      },
      {
        q: 'Apakah website bisa langsung masuk halaman 1 Google?',
        a: 'Tidak ada jasa yang dapat menjamin peringkat #1 Google secara pasti. Semua paket dasar berfokus pada struktur informasi yang rapi dan siap diakses; bila membutuhkan riset keyword dan setup SEO teknis lanjutan, tersedia add-on Optimasi SEO On-Page Lanjutan Rp150.000.',
      },
      {
        q: 'Apakah Web by Aga melayani seluruh wilayah Indonesia?',
        a: 'Ya. Seluruh pengerjaan dilakukan secara jarak jauh (remote) dengan komunikasi langsung lewat WhatsApp dan tautan pratinjau untuk UMKM maupun perusahaan di seluruh wilayah Indonesia tanpa perlu tatap muka.',
      },
    ],
    waMessage: waMessages.pricing,
  },
  {
    path: '/jasa-website-company-profile',
    navLabel: 'Company Profile',
    seoTitle: 'Jasa Pembuatan Website Company Profile & Profil Perusahaan | Web by Aga',
    seoDescription:
      'Jasa pembuatan website company profile dan profil perusahaan CV/PT mulai Rp490.000 hingga Rp700.000. Tampilkan spesialisasi, galeri proyek, & kontak WhatsApp B2B.',
    serviceSchemaName: 'Jasa Pembuatan Website Company Profile & Profil Perusahaan',
    eyebrow: 'Website Profil Perusahaan, Kontraktor & B2B',
    h1: 'Jasa Pembuatan Website Company Profile & Profil Perusahaan Profesional.',
    lead: 'Profil resmi PT, CV, kontraktor, supplier, dan distributor agar calon klien bisnis cepat memeriksa kapabilitas, dokumentasi proyek, dan kontak Anda.',
    directAnswer:
      'Website Profil Usaha mulai Rp490.000 tahun pertama (1 halaman formal, jasa Rp450.000 + .my.id Rp40.000 + Cloudflare Static Rp0). Butuh multi-bagian, galeri maks. 15 proyek, Pin Lokasi Google Maps + QR Code, Favicon, Open Graph, Logo Pro (Rp0), dan 4x revisi minor? Pilih Website Profil & Galeri Proyek Rp700.000.',
    problemsSolved: [
      'Calon klien perusahaan atau bagian procurement tidak dapat memeriksa spesialisasi dan dokumentasi proyek Anda secara mandiri.',
      'Proposal PDF berat atau sulit dibaca di ponsel ketika dikirim lewat WhatsApp.',
      'Website lama perusahaan lambat, tidak terurus vendor sebelumnya, atau belum mencerminkan kapasitas usaha saat ini.',
    ],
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
    comparisonTitle: 'Memilih Website Profil Usaha (Rp490.000) vs Website Profil & Galeri Proyek (Rp700.000)',
    comparisonHeaders: ['Komponen', 'Website Profil Usaha (Rp490.000)', 'Website Portofolio (Rp490.000)', 'Website Profil & Galeri Proyek (Rp700.000)'],
    comparisonRows: [
      ['Struktur Konten', '1 halaman profil perusahaan', 'Galeri proyek + rincian layanan', 'Multi-bagian lengkap + galeri proyek'],
      ['Kapasitas Portofolio', 'Tanpa galeri foto proyek', 'Input awal maks. 12 proyek', 'Input awal maks. 15 proyek'],
      ['Pin Maps, QR, Favicon & OG', 'Belum termasuk (add-on)', 'Belum termasuk (add-on)', 'Sudah termasuk semua'],
      ['Bonus Logo & Revisi', 'Logo Simple · 2x revisi minor', 'Logo Simple · 2x revisi minor', 'Logo Profesional (Rp0) · 4x revisi minor'],
    ],
    deliverables: [
      'Struktur informasi perusahaan yang jelas (profil, keunggulan, layanan, kontak)',
      'Dukungan domain bisnis .com (Rp250rb thn-1, perpanjangan Rp280rb/thn), .id (Rp270rb/thn), .co.id (Rp330rb/thn), atau .my.id (Rp40rb thn-1)',
      'Dikerjakan langsung oleh Muhammad Aga Putra tanpa perantara agensi berlapis',
      'Opsi add-on Halaman Cabang atau Divisi Tambahan Rp250.000 per divisi tambahan',
      'Opsi Penambahan Bahasa Kedua (Rp200.000) untuk kebutuhan B2B',
    ],
    demoSlugs: ['lengkap', 'contractor', 'cargo', 'interior'],
    clientProjectIds: ['bkj', 'waja-mulia-indah'],
    relatedLinks: [
      { label: 'Checklist Company Profile Kontraktor & B2B', to: '/panduan/company-profile-kontraktor-b2b' },
      { label: 'Beda Landing Page vs Company Profile & Website Lama', to: '/panduan/perbedaan-landing-page-vs-company-profile' },
      { label: 'Beda Website Mini vs Company Profile', to: '/panduan/website-mini-vs-company-profile' },
      { label: 'Rincian Harga & Add-On B2B', to: '/harga-pembuatan-website' },
    ],
    faqs: [
      {
        q: 'Berapa biaya pembuatan website company profile di Web by Aga?',
        a: 'Paket Website Profil Usaha 1 halaman mulai Rp490.000 tahun pertama (jasa Rp450.000 + .my.id Rp40.000) dan Website Profil & Galeri Proyek mulai Rp700.000 tahun pertama (jasa Rp660.000 + .my.id Rp40.000). Jika memilih domain .com, biaya domain tahun pertama Rp250.000 (estimasi perpanjangan Rp280.000/tahun).',
      },
      {
        q: 'Bagaimana jika perusahaan sudah punya website lama yang lambat atau terhenti dari pengembang sebelumnya?',
        a: 'Jika domain masih aktif, Web by Aga memeriksa apakah struktur lama cukup dirapikan dan dioptimasi gambarnya (seperti penanganan PT. Waja Mulia Indah) atau lebih hemat dibangun ulang ke halaman statis modern tanpa biaya server bulanan berat.',
      },
      {
        q: 'Apakah bisa memakai domain .co.id atau .com untuk PT/CV?',
        a: 'Bisa. Anda dapat memilih domain .com (Rp250.000/thn), .id (Rp270.000/thn), atau .co.id (Rp330.000/thn, memerlukan dokumen badan usaha resmi) di kalkulator maupun saat konsultasi awal.',
      },
      {
        q: 'Bagaimana jika perusahaan memiliki lebih dari satu divisi atau cabang?',
        a: 'Anda dapat menambahkan add-on Halaman Cabang atau Divisi Tambahan sebesar Rp250.000 per divisi tambahan di dalam 1 website induk, atau membuat website terpisah per merek.',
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
    navLabel: 'Website Katalog Produk',
    seoTitle: 'Jasa Pembuatan Website Katalog Produk & Katalog Bisnis | Web by Aga',
    seoDescription:
      'Jasa pembuatan website katalog produk & katalog bisnis mulai Rp490.000. Dilengkapi filter kategori, pencarian SKU, spesifikasi barang, dan order otomatis ke WhatsApp.',
    serviceSchemaName: 'Jasa Pembuatan Website Katalog Produk & Katalog Bisnis',
    eyebrow: 'Website Katalog Bisnis, Supplier & Rental',
    h1: 'Jasa Pembuatan Website Katalog Produk & Katalog Bisnis Terhubung WhatsApp.',
    lead: 'Etalase web berfilter kategori dan pencarian SKU, lengkap spesifikasi teknis dan tombol order yang otomatis mengisi nama produk ke WhatsApp.',
    directAnswer:
      'Paket Website Katalog Produk Rp490.000 tahun pertama (jasa Rp450.000 + .my.id Rp40.000 + Cloudflare Static Rp0, DP Rp245.000 & pelunasan Rp245.000) untuk input awal maks. 20 produk. Tersedia pula Website Kost & Rental Rp490.000 dan Aplikasi Web Custom mulai Rp1.940.000 untuk toko online database penuh.',
    problemsSolved: [
      'Pembeli harus meminta file PDF katalog dan menanyakan kode produk atau spesifikasi satu per satu di WhatsApp.',
      'Penyewa unit alat berat, armada, atau kost kesulitan membandingkan kapasitas, tarif, dan syarat sewa.',
      'Biaya potongan marketplace tinggi padahal transaksi B2B atau grosir tetap diselesaikan lewat negosiasi WhatsApp.',
    ],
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
        detail: 'Paket Website Kost & Rental Rp490.000 menampilkan spesifikasi unit, tarif harian/bulanan, serta tombol cek ketersediaan via WhatsApp.',
      },
    ],
    packageIds: ['PKG_KATALOG_PRODUK', 'PKG_KOST_RENTAL', 'PKG_CUSTOM_APP'],
    comparisonTitle: 'Website Katalog Produk WhatsApp vs Sistem E-Commerce Custom',
    comparisonHeaders: ['Fitur', 'Website Katalog Produk (Rp490.000)', 'Aplikasi Web Custom (Mulai Rp1.940.000)'],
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
    clientProjectIds: ['waja-mulia-indah', 'alisha-travel'],
    relatedLinks: [
      { label: 'Beda Katalog Produk vs Toko Online', to: '/panduan/katalog-produk-vs-toko-online' },
      { label: 'Panduan Website Rental Alat Berat & Armada', to: '/panduan/website-rental-alat-berat-armada' },
      { label: 'Kapan Bisnis Butuh Aplikasi Web Custom?', to: '/panduan/kapan-bisnis-butuh-aplikasi-web-custom' },
      { label: 'Lihat Harga Paket & Add-On', to: '/harga-pembuatan-website' },
      { label: 'Jasa Website Company Profile', to: '/jasa-website-company-profile' },
      { label: 'Jasa Website UMKM', to: '/jasa-website-umkm' },
    ],
    faqs: [
      {
        q: 'Berapa banyak produk yang bisa dimasukkan di paket Website Katalog Produk Rp490.000?',
        a: 'Paket Website Katalog Produk mencakup input awal maksimal 20 produk beserta kategori, harga atau keterangan spesifikasi, dan foto yang Anda sediakan.',
      },
      {
        q: 'Apakah pelanggan bisa langsung bayar otomatis lewat QRIS/Virtual Account di paket Rp490.000?',
        a: 'Tidak. Paket Website Katalog Produk Rp490.000 adalah etalase statis yang mengarahkan pesanan beserta nama barang ke WhatsApp Anda. Sistem pembayaran otomatis, akun member, atau manajemen stok database masuk ke paket Aplikasi Web Custom.',
      },
      {
        q: 'Apakah cocok untuk produk yang harganya bergantung jumlah pembelian (MOQ)?',
        a: 'Sangat cocok. Anda dapat menampilkan estimasi harga atau label "Minta Penawaran" agar pembeli tetap melihat spesifikasi lengkap lalu berdiskusi langsung di WhatsApp.',
      },
      {
        q: 'Apakah tersedia layanan website toko online dengan checkout dan stok otomatis?',
        a: 'Untuk etalase katalog produk dengan order langsung ke WhatsApp (tanpa login pembeli & tanpa ongkir otomatis) cukup memakai paket Website Katalog Produk Rp490.000. Jika usaha Anda memerlukan website toko online berdatabase penuh (keranjang belanja, akun member, admin manajemen stok/order, dan backend), tersedia paket Aplikasi Web Custom mulai Rp1.940.000 tahun pertama.',
      },
    ],
    waMessage: waMessages.supplier,
  },
  {
    path: '/jasa-landing-page',
    navLabel: 'Landing Page',
    seoTitle: 'Jasa Pembuatan Landing Page Bisnis Terhubung WhatsApp | Web by Aga',
    seoDescription:
      'Jasa pembuatan landing page bisnis terhubung WhatsApp mulai Rp200.000 hingga Rp700.000. Struktur jelas menjelaskan penawaran & mengarahkan klik ke WhatsApp.',
    serviceSchemaName: 'Jasa Pembuatan Landing Page Bisnis',
    eyebrow: 'Halaman Penawaran Terfokus untuk Konversi WhatsApp',
    h1: 'Jasa Pembuatan Landing Page Bisnis yang Langsung Mengarah ke WhatsApp.',
    lead: 'Satu halaman fokus untuk kampanye iklan atau layanan utama agar pengunjung cepat paham penawaran dan langsung klik ke WhatsApp.',
    directAnswer:
      'Mulai Rp200.000 (Website Mini 1 halaman), Rp390.000 (Website Booking via WhatsApp dengan form layanan, tanggal & jam), hingga Rp700.000 (Website Profil & Galeri Proyek dengan galeri proyek, Favicon, Open Graph, dan 4x revisi minor).',
    problemsSolved: [
      'Pengunjung iklan atau profil media sosial langsung masuk ke chat mentah tanpa memahami rincian layanan dan syarat.',
      'Website berhalaman banyak justru membuat pengunjung dari HP bingung mencari tombol kontak atau form jadwal.',
      'Penawaran jasa tunggal butuh halaman cepat dan terfokus tanpa biaya pengembangan website besar.',
    ],
    idealFor: [
      {
        title: 'Landing Page Penawaran Jasa Utama',
        detail: 'Memusatkan perhatian pengunjung iklan Google Ads atau Meta Ads pada satu layanan inti tanpa gangguan menu yang rumit.',
      },
      {
        title: 'Jasa Panggilan & Reservasi Jadwal',
        detail: 'Menggunakan Website Booking via WhatsApp (Rp390.000) agar calon pelanggan memilih jenis layanan, tanggal, dan jam sebelum chat masuk ke admin.',
      },
      {
        title: 'Peluncuran Layanan atau Cabang Baru',
        detail: 'Menjelaskan profil singkat, keunggulan, FAQ keberatan umum, dan tombol WhatsApp yang mudah dijangkau di layar HP.',
      },
    ],
    packageIds: ['PKG_WEB_MINI', 'PKG_BOOKING_LITE', 'PKG_DIGITAL_LENGKAP'],
    comparisonTitle: 'Perbedaan Landing Page vs Company Profile untuk Bisnis Baru',
    comparisonHeaders: ['Kebutuhan Bisnis', 'Landing Page Fokus (Mini Rp200.000 / Booking WA Rp390.000)', 'Company Profile (Website Profil Usaha Rp490.000 / Lengkap Rp700.000)'],
    comparisonRows: [
      ['Tujuan Utama', 'Fokus 1 penawaran jasa, promo, atau form ke WhatsApp', 'Menjelaskan profil CV/PT, rekam jejak proyek & kredibilitas'],
      ['Formulir & Alur', 'Tombol WA langsung atau Form tanggal/jam (Rp390.000)', 'Struktur profil + layanan + galeri maks. 15 proyek (Rp700.000)'],
      ['Kesesuaian Iklan & B2B', 'Cocok untuk trafik iklan Google/Meta Ads & jasa cepat', 'Cocok untuk proposal tender, purchasing, & klien korporat'],
      ['Favicon, OG & Revisi', 'Logo Simple · 2x revisi minor (Digital Lengkap Rp700.000)', 'Digital Lengkap mencakup Favicon, OG, Logo Pro Rp0 & 4x revisi'],
    ],
    deliverables: [
      'Struktur copywriting jelas: penawaran utama, manfaat layanan, FAQ, dan CTA WhatsApp',
      'Desain responsif yang nyaman dibaca pengunjung dari smartphone',
      'Opsi tambahan Penyiapan Google Search Ads (Rp250.000) atau Penyiapan Iklan Instagram & Facebook (Rp250.000) di luar saldo iklan',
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
        q: 'Apakah Website Booking via WhatsApp Rp390.000 otomatis mengunci slot jadwal agar tidak bentrok?',
        a: 'Tidak. Form pada Website Booking via WhatsApp menyusun rincian layanan, tanggal, dan jam pilihan pengunjung lalu mengirimkannya ke WhatsApp admin untuk dikonfirmasi manual. Untuk kunci slot otomatis di database diperlukan Aplikasi Web Custom.',
      },
      {
        q: 'Apakah landing page bisa langsung dipakai untuk iklan Google Ads atau Meta Ads?',
        a: 'Bisa. Struktur halaman ringan dan memiliki CTA WhatsApp yang jelas. Bila membutuhkan bantuan setup kampanye awal, tersedia add-on Penyiapan Google Search Ads (Rp250.000) dan Penyiapan Iklan Instagram & Facebook (Rp250.000) di luar saldo iklan.',
      },
      {
        q: 'Berapa lama proses pembuatan landing page?',
        a: 'Jadwal pengerjaan disepakati tertulis sebelum DP 50% dibayarkan, menyesuaikan paket pilihan dan kesiapan materi (profil singkat, daftar harga/layanan, dan foto) dari Anda.',
      },
    ],
    waMessage: waMessages.technical,
  },
];

export function getServicePageByPath(path: string): ServicePageSpec | undefined {
  return servicePages.find((p) => p.path === path);
}
