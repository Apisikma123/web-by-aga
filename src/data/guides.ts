export interface GuideSection {
  readonly heading: string;
  readonly paragraphs: readonly string[];
  readonly bullets?: readonly string[];
  readonly table?: {
    readonly headers: readonly string[];
    readonly rows: readonly (readonly string[])[];
  };
}

export interface GuideArticle {
  readonly slug: string;
  readonly title: string;
  readonly seoTitle: string;
  readonly seoDescription: string;
  readonly category: string;
  readonly publishedAt: string;
  readonly updatedAt: string;
  readonly readingMinutes: number;
  readonly directAnswer: string;
  readonly keyTakeaways: readonly string[];
  readonly sections: readonly GuideSection[];
  readonly relatedServicePath: string;
  readonly relatedServiceLabel: string;
  readonly relatedDemoSlugs: readonly string[];
  readonly waMessage: string;
}

export const guideArticles: readonly GuideArticle[] = [
  {
    slug: 'biaya-pembuatan-website-umkm',
    title: 'Panduan Harga Pembuatan Website UMKM di Indonesia: Rincian Paket Rp200rb hingga Rp700rb',
    seoTitle: 'Biaya Pembuatan Website UMKM Mulai Rp200rb | Web by Aga',
    seoDescription:
      'Rincian transparan biaya membuat website UMKM: jasa sekali bayar, domain .my.id vs .com, hosting Rp0, DP 50%, dan perpanjangan tahun kedua.',
    category: 'Biaya & Paket',
    publishedAt: '2026-12-17',
    updatedAt: '2026-12-17',
    readingMinutes: 5,
    directAnswer:
      'Di Web by Aga, biaya membuat website UMKM siap online pada tahun pertama dimulai dari Rp200.000 untuk Website Mini (sudah termasuk jasa Rp99.000, Pin Google Maps + QR Code Rp61.000, domain .my.id Rp40.000, dan Cloudflare Static Rp0). Untuk profil usaha lengkap tersedia paket Rp490.000 hingga Rp700.000 dengan jasa sekali bayar dan DP 50% murni dari harga jasa.',
    keyTakeaways: [
      'Jasa pembuatan website dibayar sekali saja, tidak ada kewajiban langganan bulanan.',
      'DP 50% hanya dihitung dari harga jasa pembuatan, bukan dari total bundling domain dan server.',
      'Website statis memakai Cloudflare Static Rp0 selama domain aktif; tahun kedua cukup perpanjang domain .my.id + DNS Rp60.000/tahun.',
      'Semua paket dasar mendapat Logo Simple gratis, sedangkan Paket Digital Lengkap mendapat upgrade Logo Profesional Rp0 dan 4x revisi minor.',
    ],
    sections: [
      {
        heading: '1. Komponen Biaya Membuat Website yang Perlu Dipahami Pemilik Usaha',
        paragraphs: [
          'Banyak pemilik UMKM ragu membuat website karena takut terkena biaya tersembunyi atau tagihan bulanan yang tinggi. Padahal, biaya website terdiri dari tiga komponen terpisah: biaya jasa pembuatan (desain dan coding), nama domain (.my.id, .com, atau .id), serta tempat menyimpan file website (hosting).',
          'Memisahkan ketiga komponen ini membuat Anda mudah menghitung biaya awal maupun biaya perpanjangan tahun berikutnya secara jujur.',
        ],
        table: {
          headers: ['Paket Siap Online (Thn Ke-1)', 'Harga Jasa (1x Bayar)', 'DP 50% Jasa', 'Total Thn Ke-1 (.my.id)', 'Cocok Untuk'],
          rows: [
            ['Website Mini', 'Rp99.000', 'Rp49.500', 'Rp200.000 (incl. Maps & QR Rp61rb)', 'Teknisi panggilan, florist, bisnis 1 halaman'],
            ['Menu Digital + QR', 'Rp250.000', 'Rp125.000', 'Rp290.000', 'Kafe, kedai kopi, katering, restoran'],
            ['Booking WhatsApp Lite', 'Rp350.000', 'Rp175.000', 'Rp390.000', 'Klinik, bengkel, salon, cleaning service'],
            ['Profil Usaha', 'Rp450.000', 'Rp225.000', 'Rp490.000', 'CV, PT, kontraktor, usaha jasa lokal'],
            ['Website Portofolio', 'Rp450.000', 'Rp225.000', 'Rp490.000', 'Kontraktor interior, las, fotografer, WO'],
            ['Katalog Produk', 'Rp500.000', 'Rp250.000', 'Rp540.000', 'Supplier B2B, grosir, produsen kerajinan'],
            ['Kost & Rental', 'Rp500.000', 'Rp250.000', 'Rp540.000', 'Rental alat berat, armada, kost eksklusif'],
            ['Paket Digital Lengkap', 'Rp660.000', 'Rp330.000', 'Rp700.000', 'Perusahaan & bisnis butuh presentasi penuh'],
          ],
        },
      },
      {
        heading: '2. Kenapa Paket Website Mini Rp200.000 Bisa Terjangkau Tanpa Biaya Bulanan?',
        paragraphs: [
          'Website Mini dirancang sebagai halaman ringkas 1 layar penuh untuk bisnis yang hanya perlu menampilkan profil usaha, maksimal 5 layanan utama, Pin Google Maps + QR Code, dan tombol WhatsApp langsung. Karena bersifat statis dan tidak memerlukan database atau panel login admin, website dihosting di Cloudflare Static dengan biaya sewa hosting Rp0.',
          'Jika usaha Anda membutuhkan galeri foto proyek, filter katalog produk, atau halaman terstruktur multi-bagian, pilihan yang tepat adalah Profil Usaha Rp490.000, Katalog Produk Rp540.000, atau Paket Digital Lengkap Rp700.000.',
        ],
      },
      {
        heading: '3. Apa yang Tidak Termasuk di Paket Standar?',
        paragraphs: [
          'Kejelasan batasan di awal menghindarkan salah paham saat pengerjaan. Semua paket utama belum termasuk optimasi SEO Advanced (tersedia opsional Rp150.000), penulisan artikel berkala, maupun sistem pembayaran otomatis atau kunci jadwal anti-nabrak (khusus Custom Web Application mulai Rp1.940.000 dengan Server Pro cPanel Rp400.000/tahun).',
        ],
      },
    ],
    relatedServicePath: '/harga-pembuatan-website',
    relatedServiceLabel: 'Lihat Rincian Harga & Kalkulator',
    relatedDemoSlugs: ['mini', 'lengkap', 'industrial-catalog'],
    waMessage: 'Halo Aga, saya sudah membaca panduan biaya website UMKM dan ingin konsultasi paket yang sesuai.',
  },
  {
    slug: 'website-mini-vs-company-profile',
    title: 'Perbedaan Website Mini dan Company Profile: Mana yang Tepat untuk Usaha Anda?',
    seoTitle: 'Website Mini vs Company Profile: Bedanya | Web by Aga',
    seoDescription:
      'Bandingkan Website Mini Rp200.000 dengan Profil Usaha Rp490.000 dan Digital Lengkap Rp700.000 untuk memilih struktur website yang sesuai.',
    category: 'Pemilihan Paket',
    publishedAt: '2026-12-17',
    updatedAt: '2026-12-17',
    readingMinutes: 4,
    directAnswer:
      'Website Mini (Rp200.000) adalah halaman tunggal ringkas untuk kontak cepat, maksimal 5 layanan teks, dan Pin Maps + QR Code. Company Profile seperti Profil Usaha (Rp490.000) atau Paket Digital Lengkap (Rp700.000) menyajikan identitas PT/CV lebih lengkap, deskripsi keunggulan, hingga galeri proyek untuk meyakinkan calon klien B2B maupun korporat.',
    keyTakeaways: [
      'Pilih Website Mini jika target utama Anda membuat pelanggan cepat menghubungi WhatsApp dan menemukan lokasi Maps.',
      'Pilih Profil Usaha (Rp490.000) jika Anda butuh 1 halaman profil perusahaan formal dengan maksimal 6 poin layanan.',
      'Pilih Paket Digital Lengkap (Rp700.000) jika Anda butuh galeri dokumentasi hingga 15 proyek, Pin Maps + QR, Favicon, Open Graph, dan Logo Profesional Rp0.',
    ],
    sections: [
      {
        heading: '1. Tabel Perbandingan Spesifikasi Nyata',
        paragraphs: [
          'Keputusan memilih paket sebaiknya didasarkan pada dokumen atau materi apa yang perlu dilihat calon pelanggan sebelum mereka menghubungi WhatsApp Anda.',
        ],
        table: {
          headers: ['Aspek', 'Website Mini (Rp200.000)', 'Profil Usaha (Rp490.000)', 'Paket Digital Lengkap (Rp700.000)'],
          rows: [
            ['Struktur Halaman', '1 halaman ringkas', '1 halaman profil formal', 'Multi-bagian lengkap'],
            ['Layanan / Proyek', 'Maks. 5 layanan (teks)', 'Maks. 6 layanan dasar', 'Layanan + galeri maks. 15 proyek'],
            ['Pin Maps & QR Code', 'Termasuk di bundling', 'Add-on opsional (Rp61.000)', 'Sudah termasuk'],
            ['Bonus Logo', 'Logo Simple (Rp0)', 'Logo Simple (Rp0)', 'Logo Profesional (Rp200rb jadi Rp0)'],
            ['Favicon & Open Graph', 'Belum termasuk', 'Belum termasuk', 'Sudah termasuk'],
            ['Kuota Revisi Minor', '2 putaran gratis', '2 putaran gratis', '4 putaran gratis'],
          ],
        },
      },
      {
        heading: '2. Contoh Penerapan di Lapangan',
        paragraphs: [
          'Usaha panggilan seperti teknisi AC, tukang pompa, atau florist harian biasanya cukup memakai Website Mini karena pelanggan butuh nomor WhatsApp aktif, daftar singkat jasa, dan lokasi Maps. Sebaliknya, kontraktor sipil, supplier logam B2B seperti PT. Waja Mulia Indah, atau perusahaan jasa komersial membutuhkan halaman Company Profile agar pengadaan atau klien perusahaan percaya pada kapabilitas tim.',
        ],
      },
    ],
    relatedServicePath: '/jasa-website-company-profile',
    relatedServiceLabel: 'Pelajari Jasa Website Company Profile',
    relatedDemoSlugs: ['mini', 'contractor', 'lengkap'],
    waMessage: 'Halo Aga, saya ingin dibantu memilih antara Website Mini, Profil Usaha, atau Paket Digital Lengkap.',
  },
  {
    slug: 'kapan-umkm-butuh-website',
    title: 'Kapan Bisnis UMKM Membutuhkan Website Sendiri di Luar Instagram dan Linktree?',
    seoTitle: 'Kapan UMKM Butuh Website Sendiri? | Web by Aga',
    seoDescription:
      'Tanda usaha UMKM perlu pindah dari Linktree atau Instagram ke website domain sendiri agar lebih rapi, terpercaya, dan mudah dicari di Google.',
    category: 'Strategi UMKM',
    publishedAt: '2026-12-17',
    updatedAt: '2026-12-17',
    readingMinutes: 4,
    directAnswer:
      'UMKM membutuhkan website sendiri ketika admin mulai kewalahan menjawab pertanyaan berulang di WhatsApp tentang daftar harga dan layanan, saat pelanggan mencari nama jasa di Google namun hanya menemukan media sosial yang tidak terstruktur, atau ketika bisnis ingin tampak resmi di mata pembeli korporat dan B2B.',
    keyTakeaways: [
      'Media sosial efektif untuk konten harian, tetapi kurang rapi untuk daftar harga, spesifikasi produk, dan profil resmi.',
      'Linktree hanya menampung daftar tautan, sedangkan Website Mini Rp200.000 sudah memberi domain sendiri, rincian layanan, dan Pin Google Maps.',
      'Dengan domain sendiri (.my.id atau .com), link profil usaha mudah dibagikan di Google Business Profile, kartu nama, maupun penawaran WhatsApp.',
    ],
    sections: [
      {
        heading: '1. Masalah Klasik Mengandalkan Instagram dan Chat Manual',
        paragraphs: [
          'Feed Instagram cepat tertimbun postingan baru. Calon pembeli yang baru mengenal usaha Anda harus menggulir puluhan foto hanya untuk mencari daftar layanan, jam buka, atau area layanan. Akibatnya mereka langsung chat menanyakan hal yang sama berulang kali, atau justru beralih ke kompetitor yang informasinya lebih jelas.',
          'Pada proyek klien seperti Fastclean Cleaning Service di Semarang dan Pratama Tehnik Service di Jakarta, merapikan daftar layanan dan cakupan wilayah ke dalam satu halaman web membuat calon pelanggan langsung memahami jasa sebelum menekan tombol WhatsApp.',
        ],
      },
      {
        heading: '2. Kapan Linktree Tidak Lagi Cukup?',
        paragraphs: [
          'Linktree cocok sebagai daftar tautan sementara, tetapi tidak menjelaskan nilai jasa Anda, tidak punya ruang spesifikasi layanan yang rapi, dan tetap memakai domain pihak ketiga. Dengan selisih biaya sekali bayar Rp200.000 di tahun pertama, Website Mini memberi usaha Anda alamat resmi sendiri beserta Pin Maps dan QR Code siap cetak.',
        ],
      },
    ],
    relatedServicePath: '/jasa-website-umkm',
    relatedServiceLabel: 'Lihat Solusi Jasa Website UMKM',
    relatedDemoSlugs: ['mini', 'servis', 'laundry'],
    waMessage: 'Halo Aga, saya ingin konsultasi memindahkan informasi usaha dari Linktree/IG ke website sendiri.',
  },
  {
    slug: 'katalog-produk-vs-toko-online',
    title: 'Perbedaan Website Katalog Produk WhatsApp dan Toko Online E-Commerce',
    seoTitle: 'Website Katalog Produk vs Toko Online | Web by Aga',
    seoDescription:
      'Pahami kapan UMKM dan supplier B2B cukup pakai Website Katalog Produk WhatsApp Rp540.000 dan kapan perlu sistem toko online berdatabase.',
    category: 'Katalog & Penjualan',
    publishedAt: '2026-12-17',
    updatedAt: '2026-12-17',
    readingMinutes: 4,
    directAnswer:
      'Website Katalog Produk (Rp540.000) menampilkan foto, kategori, spesifikasi teknis, dan tombol pesan otomatis ke WhatsApp tanpa fitur pembayaran otomatis atau potongan stok database. Toko online e-commerce penuh memiliki login akun pembeli, ongkir otomatis, dan payment gateway, yang di Web by Aga masuk kategori Custom Web Application (mulai Rp1.940.000).',
    keyTakeaways: [
      'Supplier B2B, produsen kardus/kemasan, konveksi, dan penjual produk custom lebih cocok memakai Website Katalog WhatsApp karena harga sering bergantung kuantitas (MOQ) dan negosiasi ongkir.',
      'Paket Katalog Produk Rp540.000 mencakup input awal hingga 20 produk, filter kategori, pencarian produk, dan pesan WhatsApp berisi nama barang.',
      'Pelanggan bisa memilih barang dengan rapi tanpa Anda harus membayar komisi transaksi marketplace.',
    ],
    sections: [
      {
        heading: '1. Kapan Katalog WhatsApp Lebih Efektif daripada Toko Online Penuh?',
        paragraphs: [
          'Jika produk Anda dijual dalam jumlah grosir, memiliki varian ukuran khusus, atau ongkos kirimnya perlu dihitung terpisah seperti material teknik, furniture rotan, atau percetakan kemasan, checkout otomatis sering kali justru menghambat pembeli. Pembeli B2B lebih nyaman memilih item lalu mengirim permintaan penawaran langsung ke WhatsApp sales.',
        ],
        table: {
          headers: ['Kebutuhan', 'Katalog Produk WhatsApp (Rp540.000)', 'Custom Web Application (Mulai Rp1.940.000)'],
          rows: [
            ['Tampilan Kategori & Pencarian', 'Sudah termasuk (maks. 20 produk awal)', 'Sesuai spesifikasi sistem'],
            ['Alur Pemesanan', 'Rekap produk & varian ke WhatsApp', 'Database order, login admin & API backend'],
            ['Stok Real-Time & Kunci Slot', 'Tidak (konfirmasi manual via WA)', 'Ya, terhubung database di Server Pro cPanel'],
            ['Hosting Tahunan', 'Cloudflare Static Rp0', 'Wajib Server Pro cPanel Rp400.000/thn'],
          ],
        },
      },
      {
        heading: '2. Alur Pemesanan Katalog yang Memudahkan Admin',
        paragraphs: [
          'Pada demo konsep Prima Teknik Industrial Supply dan Rotan Lestari, pengunjung dapat menyaring kategori, membuka spesifikasi barang, lalu menekan tombol pesan yang otomatis mengisi nama produk ke chat WhatsApp. Admin langsung tahu barang apa yang ditanyakan tanpa perlu meminta screenshot ulang.',
        ],
      },
    ],
    relatedServicePath: '/jasa-website-katalog-produk',
    relatedServiceLabel: 'Lihat Jasa Website Katalog Produk',
    relatedDemoSlugs: ['industrial-catalog', 'catalog', 'percetakan'],
    waMessage: 'Halo Aga, saya ingin membuat website katalog produk yang terhubung ke WhatsApp.',
  },
  {
    slug: 'biaya-domain-hosting-indonesia',
    title: 'Penjelasan Transparan Biaya Domain, Hosting, dan Perpanjangan Website Tahun Kedua',
    seoTitle: 'Biaya Domain, Hosting & Perpanjangan Tahun Ke-2 | Web by Aga',
    seoDescription:
      'Pahami perbedaan domain .my.id vs .com, hosting Cloudflare Static Rp0 vs Server Pro cPanel, serta biaya perpanjangan tahun kedua agar tidak terjebak biaya tersembunyi.',
    category: 'Domain & Hosting',
    publishedAt: '2026-12-17',
    updatedAt: '2026-12-17',
    readingMinutes: 4,
    directAnswer:
      'Pada paket standar Web by Aga, tahun pertama menggunakan Domain .my.id + pengaturan awal Rp40.000 dan Cloudflare Static Rp0. Mulai tahun kedua, biaya perpanjangan domain .my.id beserta pengelolaan DNS adalah Rp60.000/tahun. Pilihan ekstensi .com (Rp250.000 thn-1, estimasi Rp280.000 thn-2) dan Server cPanel tersedia jika membutuhkan email bisnis atau database.',
    keyTakeaways: [
      'Jasa pembuatan website tidak diperpanjang tiap tahun; yang diperpanjang hanyalah sewa nama domain (dan server cPanel bila memilih paket cPanel).',
      'Kepemilikan domain tetap atas nama usaha Anda dan bebas dipindahkan.',
      'Setelah pelunasan 100%, file website dan source code diserahkan lengkap kepada klien.',
    ],
    sections: [
      {
        heading: '1. Memilih Ekstensi Domain Sesuai Jenis Usaha',
        paragraphs: [
          'Untuk UMKM rintisan, teknisi panggilan, atau usaha lokal yang baru mulai online, .my.id sangat ekonomis (Rp40.000 tahun pertama, Rp60.000/tahun perpanjangan + pengelolaan DNS tahun kedua). Untuk CV/PT atau bisnis yang ingin alamat lebih umum di mata klien korporat, .com (Rp250.000 tahun pertama) atau .id (Rp270.000 tahun pertama) menjadi pilihan paling masuk akal.',
        ],
        table: {
          headers: ['Opsi Domain', 'Tahun Pertama', 'Estimasi Tahun Ke-2+', 'Keterangan'],
          rows: [
            ['.my.id + pengaturan awal', 'Rp40.000', 'Rp60.000/tahun', 'Termasuk pengelolaan DNS & pengingat masa aktif'],
            ['.com', 'Rp250.000', 'Rp280.000/tahun', 'Ekstensi komersial umum tanpa syarat dokumen'],
            ['.id', 'Rp270.000', 'Rp300.000/tahun', 'Identitas resmi Indonesia singkat'],
            ['.co.id', 'Rp330.000', 'Rp350.000/tahun', 'Khusus badan usaha PT/CV berdokumen resmi'],
          ],
        },
      },
      {
        heading: '2. Cloudflare Static Rp0 vs Hosting cPanel Berbayar',
        paragraphs: [
          'Website profil usaha, katalog statis, menu QR, dan landing page tidak memerlukan server PHP atau database MySQL yang berat. Hosting di Cloudflare Static Rp0 memberikan SSL HTTPS dan kecepatan tinggi tanpa sewa server tahunan, dengan catatan tidak menyertakan cPanel maupun akun email @namadomain.com.',
          'Jika usaha Anda membutuhkan email domain bisnis resmi atau aplikasi berbasis database seperti Custom Web Application, baru diperlukan Server Starter/Medium cPanel (Rp200.000–Rp350.000/thn) atau Server Pro cPanel (Rp400.000/thn).',
        ],
      },
    ],
    relatedServicePath: '/harga-pembuatan-website',
    relatedServiceLabel: 'Buka Tabel Harga & Kalkulator Domain',
    relatedDemoSlugs: ['lengkap', 'cargo'],
    waMessage: 'Halo Aga, saya ingin bertanya soal pilihan domain .my.id/.com dan hosting untuk website bisnis saya.',
  },
];

export function getGuideBySlug(slug: string): GuideArticle | undefined {
  return guideArticles.find((g) => g.slug === slug);
}
