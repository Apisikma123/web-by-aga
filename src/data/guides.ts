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
  readonly secondaryServicePath?: string;
  readonly secondaryServiceLabel?: string;
  readonly relatedDemoSlugs: readonly string[];
  readonly waMessage: string;
}

export const guideArticles: readonly GuideArticle[] = [
  {
    slug: 'biaya-pembuatan-website-umkm',
    title: 'Panduan Harga Pembuatan Website UMKM di Indonesia: Rincian Paket Rp199.999 hingga Rp699.999',
    seoTitle: 'Biaya Pembuatan Website UMKM Mulai Rp199.999 | Web by Aga',
    seoDescription:
      'Rincian transparan biaya membuat website UMKM: jasa sekali bayar, domain .my.id vs .com, hosting Rp0, DP 50%, dan perpanjangan tahun kedua.',
    category: 'Biaya & Paket',
    publishedAt: '2026-12-17',
    updatedAt: '2026-12-17',
    readingMinutes: 5,
    directAnswer:
      'Di Web by Aga, biaya membuat website UMKM siap online pada tahun pertama dimulai dari Rp199.999 untuk Website Mini (sudah termasuk jasa Rp99.000, Pin Lokasi Google Maps + QR Code Rp60.999, domain .my.id Rp40.000, dan Cloudflare Static Rp0). Untuk profil usaha lengkap tersedia paket Rp489.999 hingga Rp699.999 dengan skema bayar 50/50 (DP 50% awal & pelunasan 50% sebelum live).',
    keyTakeaways: [
      'Jasa pembuatan website dibayar sekali saja, tidak ada kewajiban langganan bulanan.',
      'Pembayaran menggunakan skema 50/50: DP 50% di awal dari total investasi proyek, dan pelunasan 50% setelah website jadi.',
      'Website statis memakai Cloudflare Static Rp0 selama domain aktif; tahun kedua cukup perpanjang domain .my.id + DNS Rp60.000/tahun.',
      'Semua paket dasar mendapat Logo Simple gratis, sedangkan Website Profil & Galeri Proyek mendapat upgrade Logo Profesional Rp0 dan 4x revisi minor.',
    ],
    sections: [
      {
        heading: '1. Komponen Biaya Membuat Website yang Perlu Dipahami Pemilik Usaha',
        paragraphs: [
          'Banyak pemilik UMKM ragu membuat website karena takut terkena biaya tersembunyi atau tagihan bulanan yang tinggi. Padahal, biaya website terdiri dari tiga komponen terpisah: biaya jasa pembuatan (desain dan coding), nama domain (.my.id, .com, atau .id), serta tempat menyimpan file website (hosting).',
          'Memisahkan ketiga komponen ini membuat Anda mudah menghitung biaya awal maupun biaya perpanjangan tahun berikutnya secara jujur.',
        ],
        table: {
          headers: ['Paket Siap Online (Thn Ke-1)', 'Harga Jasa (1x Bayar)', 'DP 50% / Pelunasan', 'Total Thn Ke-1 (.my.id)', 'Cocok Untuk'],
          rows: [
            ['Website Mini', 'Rp99.000', 'Rp100.000 / Rp99.999', 'Rp199.999 (incl. Maps & QR Rp60.999)', 'Teknisi panggilan, florist, bisnis 1 halaman'],
            ['Menu Digital + QR', 'Rp249.999', 'Rp145.000 / Rp144.999', 'Rp289.999', 'Kafe, kedai kopi, katering, restoran'],
            ['Website Booking via WhatsApp', 'Rp349.999', 'Rp195.000 / Rp194.999', 'Rp389.999', 'Klinik, bengkel, salon, cleaning service'],
            ['Website Profil Usaha', 'Rp449.999', 'Rp245.000 / Rp244.999', 'Rp489.999', 'CV, PT, kontraktor, usaha jasa lokal'],
            ['Website Portofolio', 'Rp449.999', 'Rp245.000 / Rp244.999', 'Rp489.999', 'Kontraktor interior, las, fotografer, WO'],
            ['Website Katalog Produk', 'Rp449.999', 'Rp245.000 / Rp244.999', 'Rp489.999', 'Supplier B2B, grosir, produsen kerajinan'],
            ['Website Kost & Rental', 'Rp449.999', 'Rp245.000 / Rp244.999', 'Rp489.999', 'Rental alat berat, armada, kost eksklusif'],
            ['Website Profil & Galeri Proyek', 'Rp659.999', 'Rp350.000 / Rp349.999', 'Rp699.999', 'Perusahaan & bisnis butuh presentasi penuh'],
          ],
        },
      },
      {
        heading: '2. Perbandingan Skema Sekali Bayar, Tahunan, dan Bulanan',
        paragraphs: [
          'Memahami skema pembayaran melindungi UMKM dari kesan murah di awal namun mahal di tahun berikutnya. Di Web by Aga, biaya jasa pembuatan tidak ditagih per bulan.',
        ],
        table: {
          headers: ['Kategori Biaya', 'Status di Web by Aga', 'Rincian Nominal'],
          rows: [
            ['Jasa Pembuatan Website', 'Sekali Bayar (Skema 50/50)', 'Rp99.000 (Mini) hingga Rp659.999 (Digital Lengkap); Custom mulai Rp1.499.999'],
            ['Domain (.my.id / .com)', 'Tahunan (Milik Usaha Anda)', '.my.id Rp40.000 thn-1, perpanjangan + DNS Rp60.000/thn; .com Rp250.000 thn-1'],
            ['Hosting Statis vs cPanel', 'Rp0 Statis / Tahunan cPanel', 'Cloudflare Static Rp0 (8 paket); Server Pro cPanel Rp400.000/thn khusus Custom App'],
            ['Maintenance Bulanan', 'Opsional (Tidak Wajib)', 'Perawatan Website Rp84.999/bln (6 poin) atau Care Plus Rp149.999/bln (15 poin + 1 banner)'],
          ],
        },
      },
      {
        heading: '3. Kenapa Paket Website Mini Rp199.999 Bisa Terjangkau Tanpa Biaya Bulanan?',
        paragraphs: [
          'Website Mini dirancang sebagai halaman ringkas 1 layar penuh untuk bisnis yang hanya perlu menampilkan profil usaha, maksimal 5 layanan utama, Pin Lokasi Google Maps + QR Code, dan tombol WhatsApp langsung. Karena bersifat statis dan tidak memerlukan database atau panel login admin, website dihosting di Cloudflare Static dengan biaya sewa hosting Rp0.',
          'Jika usaha Anda membutuhkan galeri foto proyek, filter katalog produk, atau halaman terstruktur multi-bagian, pilihan yang tepat adalah Website Profil Usaha Rp489.999, Website Katalog Produk Rp489.999, atau Website Profil & Galeri Proyek Rp699.999.',
        ],
        bullets: [
          'Paket Website Mini Rp199.999 dibayar mudah dalam dua tahap (50/50): DP awal Rp100.000 sebelum pengerjaan, dan pelunasan Rp99.999 setelah selesai.',
          'Tidak ada tagihan hosting bulanan karena berjalan di Cloudflare Static Rp0 selama domain aktif.',
          'Cocok untuk usaha jasa lokal seperti teknisi panggilan, cuci AC, laundry, atau toko bunga yang hanya perlu 1 layar informasi jelas dan tombol WhatsApp.',
        ],
      },
      {
        heading: '4. Apa yang Tidak Termasuk di Paket Standar?',
        paragraphs: [
          'Kejelasan batasan di awal menghindarkan salah paham saat pengerjaan. Semua paket utama belum termasuk optimasi Optimasi SEO On-Page Lanjutan (tersedia opsional Rp149.999), penulisan artikel berkala, maupun sistem pembayaran otomatis atau kunci jadwal anti-nabrak (khusus Aplikasi Web Custom mulai Rp1.939.999 dengan Server Pro cPanel Rp400.000/tahun).',
        ],
      },
    ],
    relatedServicePath: '/harga-pembuatan-website',
    relatedServiceLabel: 'Lihat Rincian Harga & Kalkulator',
    secondaryServicePath: '/jasa-website-umkm',
    secondaryServiceLabel: 'Lihat Jasa Website UMKM',
    relatedDemoSlugs: ['mini', 'lengkap', 'industrial-catalog'],
    waMessage: 'Halo Aga, saya sudah membaca panduan biaya website UMKM dan ingin konsultasi paket yang sesuai.',
  },
  {
    slug: 'website-mini-vs-company-profile',
    title: 'Perbedaan Website Mini dan Company Profile: Mana yang Tepat untuk Usaha Anda?',
    seoTitle: 'Website Mini vs Company Profile: Bedanya | Web by Aga',
    seoDescription:
      'Bandingkan Website Mini Rp199.999 dengan Website Profil Usaha Rp489.999 dan Digital Lengkap Rp699.999 untuk memilih struktur website yang sesuai.',
    category: 'Pemilihan Paket',
    publishedAt: '2026-12-17',
    updatedAt: '2027-01-02',
    readingMinutes: 5,
    directAnswer:
      'Website Mini (Rp199.999) adalah halaman tunggal ringkas untuk kontak cepat, maksimal 5 layanan teks, dan Pin Lokasi Google Maps + QR Code. Company Profile seperti Website Profil Usaha (Rp489.999) atau Website Profil & Galeri Proyek (Rp699.999) menyajikan identitas PT/CV lebih lengkap, deskripsi keunggulan, hingga galeri proyek untuk meyakinkan calon klien B2B maupun korporat.',
    keyTakeaways: [
      'Pilih Website Mini jika target utama Anda membuat pelanggan cepat menghubungi WhatsApp dan menemukan lokasi Maps.',
      'Pilih Website Profil Usaha (Rp489.999) jika Anda butuh 1 halaman profil perusahaan formal dengan maksimal 6 poin layanan.',
      'Pilih Website Profil & Galeri Proyek (Rp699.999) jika Anda butuh galeri dokumentasi hingga 15 proyek, Pin Lokasi Google Maps + QR Code, Favicon, Open Graph, dan Logo Profesional Rp0.',
    ],
    sections: [
      {
        heading: '1. Tabel Perbandingan Spesifikasi Nyata',
        paragraphs: [
          'Keputusan memilih paket sebaiknya didasarkan pada dokumen atau materi apa yang perlu dilihat calon pelanggan sebelum mereka menghubungi WhatsApp Anda.',
        ],
        table: {
          headers: ['Aspek', 'Website Mini (Rp199.999)', 'Website Profil Usaha (Rp489.999)', 'Website Profil & Galeri Proyek (Rp699.999)'],
          rows: [
            ['Struktur Halaman', '1 halaman ringkas', '1 halaman profil formal', 'Multi-bagian lengkap'],
            ['Layanan / Proyek', 'Maks. 5 layanan (teks)', 'Maks. 6 layanan dasar', 'Layanan + galeri maks. 15 proyek'],
            ['Pin Lokasi Google Maps + QR Code', 'Termasuk di bundling', 'Add-on opsional (Rp60.999)', 'Sudah termasuk'],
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
        bullets: [
          'Pilih Website Mini Rp199.999 bila materi bisnis ringkas (maks. 5 layanan) dan fokus utama hanya klik WhatsApp dan lokasi Maps.',
          'Pilih Website Profil Usaha Rp489.999 bila ingin halaman profil perusahaan rapi dengan maksimal 6 layanan.',
          'Pilih Website Profil & Galeri Proyek Rp699.999 bila membutuhkan portofolio proyek nyata hingga 15 dokumentasi, Favicon, Open Graph, dan Logo Profesional Rp0.',
        ],
      },
      {
        heading: '3. Perbedaan Website Company Profile vs Website Katalog Produk',
        paragraphs: [
          'Banyak pemilik usaha bingung memilih antara Company Profile (Website Profil Usaha Rp489.999 atau Profil & Galeri Proyek Rp699.999) dengan Website Katalog Produk (Rp489.999). Keduanya sama-sama tampil profesional untuk UMKM maupun B2B, tetapi fungsi utamanya berbeda.',
          'Company Profile berfokus pada kredibilitas perusahaan, keahlian tim, dan dokumentasi proyek yang pernah dikerjakan (cocok untuk kontraktor, jasa teknis, dan perusahaan layanan). Sebaliknya, Website Katalog Produk berfokus pada etalase hingga 20 item/SKU berfoto lengkap filter kategori, pencarian nama barang, spesifikasi, dan tombol order otomatis ke WhatsApp (cocok untuk supplier, distributor, percetakan, dan produsen barang).',
        ],
        table: {
          headers: ['Kriteria', 'Website Company Profile', 'Website Katalog Produk (Rp489.999)'],
          rows: [
            ['Fokus Utama', 'Profil perusahaan, layanan & rekam jejak proyek', 'Etalase maks. 20 produk/SKU + filter kategori & pencarian'],
            ['Alur Konversi WA', 'Konsultasi proyek / permintaan survei', 'Pesan atau minta penawaran (RFQ) per item produk langsung'],
            ['Cocok Untuk', 'Kontraktor, CV/PT jasa, konsultan, interior', 'Supplier B2B, distributor, grosir, percetakan, produsen'],
          ],
        },
      },
    ],
    relatedServicePath: '/jasa-website-company-profile',
    relatedServiceLabel: 'Pelajari Jasa Website Company Profile',
    secondaryServicePath: '/jasa-website-katalog-produk',
    secondaryServiceLabel: 'Bandingkan dengan Jasa Website Katalog Produk',
    relatedDemoSlugs: ['mini', 'contractor', 'lengkap'],
    waMessage: 'Halo Aga, saya ingin dibantu memilih antara Website Mini, Website Profil Usaha, atau Website Profil & Galeri Proyek.',
  },
  {
    slug: 'kapan-umkm-butuh-website',
    title: 'Kapan Bisnis UMKM Membutuhkan Website Sendiri di Luar Instagram dan Linktree?',
    seoTitle: 'Kapan UMKM Butuh Website Sendiri? | Web by Aga',
    seoDescription:
      'Tanda usaha UMKM perlu pindah dari Linktree atau Instagram ke website domain sendiri agar lebih rapi, terpercaya, dan mudah dicari di Google.',
    category: 'Strategi UMKM',
    publishedAt: '2026-12-17',
    updatedAt: '2026-12-18',
    readingMinutes: 5,
    directAnswer:
      'UMKM membutuhkan website sendiri ketika admin mulai kewalahan menjawab pertanyaan berulang di WhatsApp tentang daftar harga dan layanan, saat pelanggan mencari nama jasa di Google namun hanya menemukan media sosial yang tidak terstruktur, atau ketika bisnis ingin tampak resmi di mata pembeli korporat dan B2B.',
    keyTakeaways: [
      'Media sosial efektif untuk konten harian, tetapi kurang rapi untuk daftar harga, spesifikasi produk, dan profil resmi.',
      'Linktree hanya menampung daftar tautan, sedangkan Website Mini Rp199.999 sudah memberi domain sendiri, rincian layanan, dan Pin Google Maps.',
      'Dengan domain sendiri (.my.id atau .com), link profil usaha mudah dibagikan di Google Business Profile, kartu nama, maupun penawaran WhatsApp.',
      'Pelaku usaha di Jabodetabek, Bandung, Surabaya, Semarang, hingga kota lain di Indonesia tetap bisa memesan secara remote dengan rincian paket transparan.',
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
          'Linktree cocok sebagai daftar tautan sementara, tetapi tidak menjelaskan nilai jasa Anda, tidak punya ruang spesifikasi layanan yang rapi, dan tetap memakai domain pihak ketiga. Dengan total tahun pertama Rp199.999 sekali bayar jasa, Website Mini memberi usaha Anda alamat resmi sendiri beserta Pin Maps dan QR Code siap cetak.',
        ],
        bullets: [
          'Tautan profil resmi mudah dikirim ke grup WhatsApp, proposal PDF, atau dipasang di profil Google Maps.',
          'Domain sendiri (misalnya .my.id seperti fastclean.my.id atau .com seperti pratama-tehnik.com) lebih dipercaya saat dicari ulang di Google.',
          'Calon pelanggan tidak tersesat ke iklan atau postingan pesaing di media sosial.',
          'Ketika usaha mulai masuk ke pengadaan kantor atau kerja sama B2B, website sendiri memisahkan profil resmi perusahaan dari akun media sosial.',
        ],
      },
      {
        heading: '3. Checklist Pindah dari Bio Sosial Media ke Website Pertama',
        paragraphs: [
          'Anda tidak perlu menyiapkan puluhan halaman terlebih dahulu. Cukup siapkan 3 sampai 5 layanan utama, wilayah operasional, nomor WhatsApp aktif, serta tautan Google Maps usaha agar halaman pertama langsung bisa dipakai berjualan.',
        ],
      },
    ],
    relatedServicePath: '/jasa-website-umkm',
    relatedServiceLabel: 'Lihat Solusi Jasa Website UMKM',
    secondaryServicePath: '/harga-pembuatan-website',
    secondaryServiceLabel: 'Lihat Daftar Harga Pembuatan Website',
    relatedDemoSlugs: ['mini', 'servis', 'laundry'],
    waMessage: 'Halo Aga, saya ingin konsultasi memindahkan informasi usaha dari Linktree/IG ke website sendiri.',
  },
  {
    slug: 'katalog-produk-vs-toko-online',
    title: 'Perbedaan Website Katalog Produk WhatsApp dan Toko Online E-Commerce',
    seoTitle: 'Website Katalog Produk vs Toko Online | Web by Aga',
    seoDescription:
      'Beda Website Katalog Produk WhatsApp Rp489.999 (maks. 20 produk, filter & WhatsApp) vs toko online database untuk UMKM & supplier B2B Indonesia.',
    category: 'Katalog & Penjualan',
    publishedAt: '2026-12-17',
    updatedAt: '2026-12-18',
    readingMinutes: 5,
    directAnswer:
      'Website Katalog Produk (Rp489.999) menampilkan foto, kategori, spesifikasi teknis, dan tombol pesan otomatis ke WhatsApp tanpa fitur pembayaran otomatis atau potongan stok database. Toko online e-commerce penuh memiliki login akun pembeli, ongkir otomatis, dan payment gateway, yang di Web by Aga masuk kategori Aplikasi Web Custom (mulai Rp1.939.999).',
    keyTakeaways: [
      'Supplier B2B, produsen kardus/kemasan, konveksi, dan penjual produk custom lebih cocok memakai Website Katalog WhatsApp karena harga sering bergantung kuantitas (MOQ) dan negosiasi ongkir.',
      'Paket Website Katalog Produk Rp489.999 mencakup input awal hingga 20 produk, filter kategori, pencarian produk, dan pesan WhatsApp berisi nama barang.',
      'Pelanggan bisa memilih barang dengan rapi tanpa Anda harus membayar komisi transaksi marketplace.',
    ],
    sections: [
      {
        heading: '1. Kapan Katalog WhatsApp Lebih Efektif daripada Toko Online Penuh?',
        paragraphs: [
          'Jika produk Anda dijual dalam jumlah grosir, memiliki varian ukuran khusus, atau ongkos kirimnya perlu dihitung terpisah seperti material teknik, furniture rotan, atau percetakan kemasan, checkout otomatis sering kali justru menghambat pembeli. Pembeli B2B lebih nyaman memilih item lalu mengirim permintaan penawaran langsung ke WhatsApp sales.',
        ],
        table: {
          headers: ['Kebutuhan', 'Website Katalog Produk WhatsApp (Rp489.999)', 'Aplikasi Web Custom (Mulai Rp1.939.999)'],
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
        bullets: [
          'Supplier & distributor dapat mengelompokkan SKU berdasarkan material, ukuran, atau minimal order (MOQ).',
          'Setiap item dapat dilengkapi catatan estimasi waktu produksi atau ketersediaan pengiriman antarkota.',
          'Jika di kemudian hari usaha membutuhkan akun reseller atau stok otomatis, sistem dapat ditingkatkan ke Aplikasi Web Custom.',
        ],
      },
    ],
    relatedServicePath: '/jasa-website-katalog-produk',
    relatedServiceLabel: 'Lihat Jasa Website Katalog Produk',
    secondaryServicePath: '/harga-pembuatan-website',
    secondaryServiceLabel: 'Bandingkan Harga Katalog & Custom App',
    relatedDemoSlugs: ['industrial-catalog', 'catalog', 'percetakan'],
    waMessage: 'Halo Aga, saya ingin membuat website katalog produk yang terhubung ke WhatsApp.',
  },
  {
    slug: 'biaya-domain-hosting-indonesia',
    title: 'Penjelasan Transparan Biaya Domain, Hosting, dan Perpanjangan Website Tahun Kedua',
    seoTitle: 'Biaya Domain, Hosting & Perpanjangan Tahun Ke-2 | Web by Aga',
    seoDescription:
      'Beda domain .my.id (Rp40.000 thn-1, renewal Rp60.000/thn), .com (Rp250.000), Cloudflare Static Rp0 vs cPanel untuk website bisnis Indonesia.',
    category: 'Domain & Hosting',
    publishedAt: '2026-12-17',
    updatedAt: '2026-12-18',
    readingMinutes: 5,
    directAnswer:
      'Pada paket standar Web by Aga, tahun pertama menggunakan Domain .my.id + pengaturan awal Rp40.000 dan Cloudflare Static Rp0. Mulai tahun kedua, biaya perpanjangan domain .my.id beserta pengelolaan DNS adalah Rp60.000/tahun. Pilihan ekstensi .com (Rp250.000 thn-1, perpanjangan Rp280.000/thn) dan Server cPanel tersedia jika membutuhkan email bisnis atau database.',
    keyTakeaways: [
      'Jasa pembuatan website tidak diperpanjang tiap tahun; yang diperpanjang hanyalah sewa nama domain (dan server cPanel bila memilih paket cPanel).',
      'Kepemilikan domain tetap atas nama usaha Anda dan bebas dipindahkan.',
      'Setelah pelunasan 100%, file website dan source code diserahkan lengkap kepada klien.',
      'Tidak ada biaya penahanan akun atau denda transfer ketika Anda ingin mengelola domain secara mandiri.',
    ],
    sections: [
      {
        heading: '1. Memilih Ekstensi Domain Sesuai Jenis Usaha',
        paragraphs: [
          'Untuk UMKM rintisan, teknisi panggilan, atau usaha lokal yang baru mulai online, .my.id sangat ekonomis (Rp40.000 tahun pertama, Rp60.000/tahun perpanjangan + pengelolaan DNS tahun kedua), seperti yang digunakan Fastclean Cleaning Service di Semarang. Untuk CV/PT atau bisnis yang ingin alamat lebih umum di mata klien korporat, .com (Rp250.000 tahun pertama, perpanjangan Rp280.000/thn) seperti Pratama Tehnik Service dan PT. Waja Mulia Indah atau .id (Rp270.000 tahun pertama) menjadi pilihan paling masuk akal.',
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
          'Jika usaha Anda membutuhkan email domain bisnis resmi atau aplikasi berbasis database seperti Aplikasi Web Custom, baru diperlukan Server Starter/Medium cPanel (Rp200.000–Rp350.000/thn) atau Server Pro cPanel (Rp400.000/thn).',
        ],
      },
      {
        heading: '3. Contoh Nyata: Kapan Static Cukup vs Kapan Perlu Server Backend',
        paragraphs: [
          'Di proyek nyata Web by Aga, website jasa seperti Fastclean Cleaning Service (fastclean.my.id — Next.js di Cloudflare Pages tanpa biaya server bulanan) dan Pratama Tehnik Service (pratama-tehnik.com) berjalan ringan untuk menyajikan informasi layanan, wilayah kerja, dan tombol WhatsApp langsung.',
          'Sebaliknya, sistem dengan CMS admin, login pengguna, atau database relasional — seperti portal grup & CMS anak usaha BKJ Group (bkjgrup.com — Laravel + MySQL) serta portal donasi buku institusi Wilmar Buku (donasi-buku.wbi.ac.id — Laravel + MySQL + Google OAuth) — membutuhkan server backend dan database terpisah.',
        ],
      },
    ],
    relatedServicePath: '/harga-pembuatan-website',
    relatedServiceLabel: 'Buka Tabel Harga & Kalkulator Domain',
    secondaryServicePath: '/jasa-website-umkm',
    secondaryServiceLabel: 'Lihat Paket Jasa Website UMKM',
    relatedDemoSlugs: ['lengkap', 'cargo'],
    waMessage: 'Halo Aga, saya ingin bertanya soal pilihan domain .my.id/.com dan hosting untuk website bisnis saya.',
  },
  {
    slug: 'website-mini',
    title: 'Website Mini Rp199.999: Rincian Apa Saja yang Didapat dan Batasannya',
    seoTitle: 'Website Mini Rp199.999: Rincian Fitur & Batasan | Web by Aga',
    seoDescription:
      'Rincian paket Website Mini Rp199.999 Web by Aga: jasa Rp99.000, Pin Lokasi Google Maps + QR Code Rp60.999, domain .my.id Rp40.000, dan batasannya.',
    category: 'Biaya & Paket',
    publishedAt: '2026-12-17',
    updatedAt: '2026-12-17',
    readingMinutes: 4,
    directAnswer:
      'Paket Website Mini Rp199.999 di Web by Aga mencakup jasa pembuatan Rp99.000, Pin Lokasi Google Maps + QR Code Rp60.999, domain .my.id tahun pertama Rp40.000, dan Cloudflare Static Rp0 dengan skema bayar 50/50 (DP Rp100.000 awal, lunas Rp99.999). Hasilnya berupa 1 halaman profil ringkas dengan maksimal 5 layanan teks, tombol WhatsApp, Logo Simple gratis, dan 2x revisi minor.',
    keyTakeaways: [
      'Total Rp199.999 sudah siap online untuk tahun pertama tanpa biaya bulanan wajib.',
      'Skema pembayaran 50/50: DP awal Rp100.000 sebelum pengerjaan, lalu pelunasan Rp99.999 dibayar setelah website jadi.',
      'Tidak termasuk galeri foto proyek, katalog 20 produk, form booking jadwal, atau layanan Optimasi SEO On-Page Lanjutan.',
      'Cocok untuk usaha jasa lokal, teknisi panggilan, UMKM pemula, dan pemilik Linktree yang ingin tampil lebih resmi.',
    ],
    sections: [
      {
        heading: '1. Rincian Komponen Paket Website Mini Rp199.999',
        paragraphs: [
          'Banyak orang bertanya apakah harga Rp199.999 masih ditambah biaya domain atau hosting tersembunyi. Di Web by Aga, angka Rp199.999 adalah total bundling siap online tahun pertama dengan rincian berikut.',
        ],
        table: {
          headers: ['Komponen', 'Biaya', 'Fungsi untuk Bisnis Anda'],
          rows: [
            ['Jasa Pembuatan Website Mini', 'Rp99.000 (1x bayar)', 'Desain & coding 1 halaman ringkas (skema bundling 50/50)'],
            ['Pin Lokasi Google Maps + QR Code', 'Rp60.999 (1x bayar)', 'Tautan peta lokasi usaha & file QR siap cetak untuk stiker/spanduk'],
            ['Domain .my.id + Pengaturan Awal', 'Rp40.000 (Thn ke-1)', 'Alamat domain sendiri & pengaturan DNS (perpanjangan thn ke-2 Rp60.000)'],
            ['Cloudflare Static + Logo Simple', 'Rp0', 'Hosting HTTPS cepat tanpa biaya bulanan + logo teks/ikon sederhana'],
          ],
        },
      },
      {
        heading: '2. Batasan Ruang Lingkup yang Wajib Diketahui di Awal',
        paragraphs: [
          'Website Mini sengaja dibuat ramping agar terjangkau dan cepat selesai. Jika materi usaha Anda melebihi batasan berikut, lebih hemat memilih paket tingkat berikutnya daripada menumpuk banyak add-on.',
        ],
        bullets: [
          'Maksimal 5 layanan inti dalam format teks ringkas.',
          'Tanpa galeri foto proyek (untuk galeri proyek pilih Website Portofolio Rp489.999 atau Website Profil & Galeri Proyek Rp699.999).',
          'Tanpa katalog filter produk (untuk katalog pilih Paket Website Katalog Produk Rp489.999).',
          'Tanpa form booking atau kunci slot jadwal (pilih Website Booking via WhatsApp Rp389.999 atau Aplikasi Web Custom).',
          'Belum termasuk optimasi Optimasi SEO On-Page Lanjutan (tersedia opsional Rp149.999).',
        ],
      },
    ],
    relatedServicePath: '/jasa-website-umkm',
    relatedServiceLabel: 'Lihat Paket UMKM & Demo Website Mini',
    secondaryServicePath: '/harga-pembuatan-website',
    secondaryServiceLabel: 'Hitung Total di Kalkulator Harga',
    relatedDemoSlugs: ['mini', 'servis', 'laundry'],
    waMessage: 'Halo Aga, saya tertarik memesan Paket Website Mini Rp199.999 untuk usaha saya.',
  },
  {
    slug: 'company-profile-kontraktor-b2b',
    title: 'Checklist Website Company Profile untuk Kontraktor, Supplier & Bisnis B2B',
    seoTitle: 'Checklist Company Profile Kontraktor & B2B | Web by Aga',
    seoDescription:
      'Elemen wajib website company profile untuk kontraktor, bengkel fabrikasi, supplier industri, dan perusahaan jasa B2B agar dipercaya tim procurement.',
    category: 'B2B & Company Profile',
    publishedAt: '2026-12-17',
    updatedAt: '2026-12-17',
    readingMinutes: 5,
    directAnswer:
      'Website company profile yang efektif untuk kontraktor dan supplier B2B harus memuat identitas badan usaha yang jelas, cakupan spesialisasi pekerjaan, dokumentasi proyek nyata atau spesifikasi material, area layanan, serta jalur kontak WhatsApp PIC dan email bisnis yang cepat merespons permintaan penawaran (RFQ).',
    keyTakeaways: [
      'Pembeli B2B dan bagian pengadaan mengecek kredibilitas vendor di Google sebelum mengundang presentasi atau meminta penawaran harga.',
      'Pelajaran dari proyek klien PT. Waja Mulia Indah (supplier baja B2B) dan Pratama Tehnik Service: spesifikasi material dan daftar jasa yang tertata memperjelas kecocokan vendor.',
      'Hindari klaim palsu seperti sertifikat ISO fiktif atau testimoni rekayasa; tampilkan foto kerja asli dan lingkup layanan aktual.',
    ],
    sections: [
      {
        heading: '1. Informasi Wajib di Halaman Company Profile B2B',
        paragraphs: [
          'Berbeda dengan toko ritel, klien perusahaan atau pemilik proyek konstruksi biasanya menilai kelayakan vendor dalam waktu singkat saat membuka link dari proposal atau WhatsApp.',
        ],
        bullets: [
          'Ringkasan spesialisasi inti di layar pertama (misalnya konstruksi baja, MEP, HVAC komersial, atau distribusi material besi).',
          'Daftar layanan atau lini produk terstruktur lengkap dengan satuan, tipe material, atau cakupan pekerjaan.',
          'Dokumentasi proyek nyata atau contoh unit yang ditangani (maksimal 12 proyek di Website Portofolio Rp489.999 atau 15 proyek di Website Profil & Galeri Proyek Rp699.999).',
          'Wilayah layanan yang dilayani secara aktual agar klien tidak menebak jangkauan pengiriman atau tim lapangan.',
          'Tombol Request for Quotation (RFQ) langsung ke WhatsApp admin atau sales teknis.',
        ],
      },
      {
        heading: '2. Domain & Paket yang Sesuai untuk Perusahaan CV / PT',
        paragraphs: [
          'Meskipun .my.id dapat dipakai untuk memulai, perusahaan berbentuk CV atau PT sering memilih domain .com (Rp250.000 thn-1, perpanjangan Rp280.000/thn) atau .co.id (Rp330.000 thn-1 dengan dokumen legalitas) agar terlihat lebih formal pada kop surat dan penawaran tender.',
          'Untuk kebutuhan multi-divisi atau grup usaha dengan beberapa anak perusahaan, Web by Aga menyediakan Website Profil & Galeri Proyek Rp699.999 ditambah add-on Halaman Cabang atau Divisi Tambahan Rp249.999 per divisi dengan nomor WhatsApp masing-masing.',
        ],
      },
      {
        heading: '3. Pelajaran dari Implementasi Proyek B2B Nyata',
        paragraphs: [
          'Pada proyek PT. Waja Mulia Indah (wajamedan.com — pembaruan profil PT dan modul katalog material logam) serta BKJ Group / PT Bintang Kepri Jaya (bkjgrup.com — portal grup usaha logistik maritim dan profil anak usaha dengan dukungan ID/EN), struktur yang dibangun memisahkan profil perusahaan, daftar layanan/material, dan jalur kontak langsung.',
          'Pemisahan tersebut memudahkan calon mitra kerja memeriksa spesialisasi dan cakupan layanan perusahaan sebelum menghubungi admin atau sales melalui WhatsApp.',
        ],
      },
    ],
    relatedServicePath: '/jasa-website-company-profile',
    relatedServiceLabel: 'Lihat Jasa Website Company Profile',
    secondaryServicePath: '/harga-pembuatan-website',
    secondaryServiceLabel: 'Lihat Harga Paket & Add-On B2B',
    relatedDemoSlugs: ['contractor', 'industrial-catalog', 'lengkap'],
    waMessage: 'Halo Aga, saya ingin membuat website company profile untuk perusahaan / kontraktor / supplier kami.',
  },
  {
    slug: 'cara-memilih-jasa-website',
    title: 'Cara Memilih Jasa Pembuatan Website UMKM yang Transparan untuk Kepercayaan Bisnis',
    seoTitle: 'Cara Memilih Jasa Pembuatan Website UMKM Aman | Web by Aga',
    seoDescription:
      'Panduan cek jasa website UMKM aman: kepemilikan domain atas nama usaha, serah terima source code, skema DP 50/50, biaya tahunan, dan karya nyata.',
    category: 'Panduan Pemilik Bisnis',
    publishedAt: '2026-12-17',
    updatedAt: '2027-01-02',
    readingMinutes: 6,
    directAnswer:
      'Sebelum memilih jasa pembuatan website UMKM, pastikan 5 hal ini tertulis jelas di awal: rincian biaya jasa vs domain/hosting, biaya perpanjangan tahun kedua, kepemilikan domain atas nama bisnis Anda, penyerahan source code setelah lunas, serta portofolio website klien asli yang masih aktif.',
    keyTakeaways: [
      'Waspadai penawaran murah tanpa rincian tagihan tahun kedua atau denda penguncian domain.',
      'Pastikan Anda melihat contoh proyek klien yang benar-benar aktif, bukan sekadar mockup template.',
      'Skema pembayaran bertahap 50/50 (DP 50% awal, 50% setelah jadi) membuat risiko kedua pihak lebih adil.',
      'Mintalah pemisahan tegas antara contoh demo konsep dan website klien komersial yang live.',
    ],
    sections: [
      {
        heading: '1. Daftar Pertanyaan Wajib Sebelum Membayar DP',
        paragraphs: [
          'Pemilik UMKM sering kecewa karena website terlihat murah di awal, lalu terkunci biaya perpanjangan tinggi atau tidak diberi akses saat ingin pindah pengelola. Tanyakan lima poin berikut sebelum sepakat bekerja sama.',
        ],
        bullets: [
          'Berapa biaya jasa pembuatan, dan berapa biaya domain serta hosting secara terpisah?',
          'Berapa biaya perpanjangan wajib pada tahun kedua dan tahun berikutnya?',
          'Apakah domain terdaftar atas nama usaha kami, dan apakah source code diserahkan setelah pelunasan?',
          'Berapa kuota revisi minor gratis, dan apa saja yang dihitung sebagai fitur tambahan?',
          'Apakah ada garansi perbaikan bug teknis setelah website serah terima?',
        ],
      },
      {
        heading: '2. Standar Transparansi yang Diterapkan di Web by Aga',
        paragraphs: [
          'Di Web by Aga, ruang lingkup proyek, daftar paket, rincian biaya domain, dan estimasi waktu pengerjaan disepakati tertulis sebelum DP 50% dibayar. Semua proyek mendapat garansi perbaikan bug teknis 14 hari kalender dan serah terima source code penuh setelah pelunasan.',
          'Anda juga dapat memeriksa langsung proyek klien aktif seperti Fastclean Cleaning Service, Pratama Tehnik Service, PT. Waja Mulia Indah, BKJ Group, maupun portal Wilmar Buku sebelum mengambil keputusan.',
        ],
      },
      {
        heading: '3. Cara Membedakan Jasa Website Remote yang Terpercaya',
        paragraphs: [
          'Sebagian besar kolaborasi pembuatan website UMKM saat ini berjalan jarak jauh melalui WhatsApp agar usaha di kota mana pun tetap efisien. Pastikan pengembang mencantumkan rincian paket di halaman resmi, identitas founder yang jelas, serta hasil karya yang bisa diklik langsung oleh calon pelanggan.',
        ],
      },
      {
        heading: '4. Membandingkan Jasa Website Bulanan vs Jasa Pembuatan Web Sekali Bayar',
        paragraphs: [
          'Di Indonesia, penyedia jasa pembuatan web umumnya terbagi dua: paket sewa bulanan (website berhenti aktif jika berhenti bayar) dan jasa pembuatan sekali bayar dengan kepemilikan domain di tangan klien. Memahami perbedaan ini menghindarkan bisnis dari biaya berulang yang membengkak pada tahun kedua dan ketiga.',
        ],
        table: {
          headers: ['Aspek Evaluasi', 'Paket Sewa Bulanan Umum', 'Jasa Sekali Bayar (Web by Aga)'],
          rows: [
            ['Biaya Jasa Pembuatan', 'Ditagih rutin per bulan / terikat paket langganan', 'Sekali bayar (skema 50/50, DP 50% di awal & 50% sebelum live)'],
            ['Hosting Website Profil / Katalog', 'Sudah termasuk selama langganan aktif', 'Cloudflare Static Rp0/bln untuk 8 paket statis (tanpa iuran bulanan wajib)'],
            ['Biaya Wajib Tahun Ke-2+', 'Mengikuti tarif langganan bulanan penuh', 'Perpanjangan domain saja (misal .my.id + DNS Rp60.000/thn; .com est. Rp280.000/thn)'],
            ['Kepemilikan Source Code', 'Sering tidak diserahkan selama sistem sewa', 'Domain atas nama usaha klien & source code diserahkan setelah lunas 100%'],
          ],
        },
      },
    ],
    relatedServicePath: '/jasa-website-umkm',
    relatedServiceLabel: 'Lihat Jasa Website UMKM Transparan',
    secondaryServicePath: '/harga-pembuatan-website',
    secondaryServiceLabel: 'Buka Daftar Harga & Ketentuan Resmi',
    relatedDemoSlugs: ['lengkap', 'mini', 'booking'],
    waMessage: 'Halo Aga, saya ingin konsultasi paket pembuatan website yang sesuai kebutuhan usaha kami.',
  },
  {
    slug: 'perbedaan-landing-page-vs-company-profile',
    title: 'Perbedaan Landing Page vs Company Profile & Kapan Memperbaiki Website Lama Usaha',
    seoTitle: 'Landing Page vs Company Profile & Web Lama | Web by Aga',
    seoDescription:
      'Pahami beda Landing Page dan Company Profile untuk bisnis Indonesia, serta kapan memperbaiki atau mengganti website lama yang lambat.',
    category: 'Strategi & Solusi',
    publishedAt: '2026-12-18',
    updatedAt: '2026-12-18',
    readingMinutes: 5,
    directAnswer:
      'Pilih Landing Page jika bisnis ingin memfokuskan pengunjung pada satu penawaran atau kontak WhatsApp cepat (mulai Rp199.999 di Website Mini atau Rp389.999 dengan form Website Booking via WhatsApp). Pilih Company Profile (Rp489.999 hingga Rp699.999) jika butuh profil badan usaha, rekam jejak proyek, dan verifikasi kredibilitas untuk tender atau pembeli B2B. Untuk website lama yang lambat atau terhenti dari vendor sebelumnya, evaluasi perbaikan aset dahulu sebelum memutuskan bangun ulang.',
    keyTakeaways: [
      'Landing Page meminimalkan menu bercabang agar pengunjung iklan atau media sosial langsung mengambil satu tindakan ke WhatsApp.',
      'Company Profile memberi gambaran menyeluruh tentang siapa pengelola usaha, layanan apa yang ditangani, serta contoh proyek nyata.',
      'Pada perbaikan website lama seperti kasus PT. Waja Mulia Indah, merapikan codebase yang ada dan mengompresi gambar ke WebP bisa jauh lebih hemat daripada mengganti sistem dari nol tanpa alasan.',
      'Bila website lama terkunci di vendor lama tanpa akses domain atau berjalan di hosting lambat berbiaya tinggi, pemindahan ke arsitektur statis Cloudflare Static Rp0 sering lebih sehat secara jangka panjang.',
    ],
    sections: [
      {
        heading: '1. Kapan Usaha Memilih Landing Page vs Company Profile?',
        paragraphs: [
          'Pemilik usaha sering kebingungan saat ditanya apakah ingin membuat landing page atau website company profile. Keduanya tidak harus mahal, tetapi mempunyai tugas yang berbeda saat dibuka calon pelanggan.',
        ],
        table: {
          headers: ['Aspek', 'Landing Page (Mini Rp199.999 / Booking WA Rp389.999)', 'Company Profile (Website Profil Usaha Rp489.999 / Digital Lengkap Rp699.999)'],
          rows: [
            ['Fokus Halaman', 'Satu jasa utama, satu promo, atau satu alur konsultasi cepat', 'Profil perusahaan, keunggulan, layanan multi-kategori & portofolio'],
            ['Audiens Terbanyak', 'Pelanggan individu dari Google Search lokal, Maps, atau Ads', 'Bagian pengadaan, mitra proyek, kontraktor & pembeli B2B'],
            ['Contoh Penggunaan', 'Servis panggilan, klinik, booking jadwal, penawaran jasa tunggal', 'Supplier baja/material, kontraktor sipil, perusahaan distribusi & jasa'],
          ],
        },
      },
      {
        heading: '2. Website Lama Lambat atau Ditinggal Vendor: Perbaiki atau Buat Ulang?',
        paragraphs: [
          'Tidak semua website lama harus langsung dibuang. Pada penanganan PT. Waja Mulia Indah, kendala utamanya adalah pengerjaan vendor sebelumnya berhenti dan aset gambar masih berat. Langkah pertama yang diambil di Web by Aga adalah mengecek kepemilikan domain serta akses source code lebih dulu.',
        ],
        bullets: [
          'Perbaiki aset dan struktur yang ada bila kode lama masih bersih, domain dipegang penuh oleh pemilik usaha, dan hanya perlu pembaruan katalog atau kompresi gambar.',
          'Bangun ulang ke halaman statis (Cloudflare Static Rp0) bila website lama terlalu berat, memakai builder berbayar mahal tiap bulan, atau akses panelnya tidak diserahkan oleh vendor sebelumnya.',
          'Pastikan sebelum mulai perbaikan, Anda mengetahui di akun siapa domain aktif saat ini terdaftar.',
        ],
      },
    ],
    relatedServicePath: '/jasa-landing-page',
    relatedServiceLabel: 'Lihat Jasa Landing Page Bisnis',
    secondaryServicePath: '/jasa-website-company-profile',
    secondaryServiceLabel: 'Bandingkan dengan Company Profile',
    relatedDemoSlugs: ['booking', 'contractor', 'lengkap'],
    waMessage: 'Halo Aga, saya ingin konsultasi apakah usaha saya lebih cocok Landing Page, Company Profile, atau perbaikan website lama.',
  },
  {
    slug: 'persiapan-materi-revisi-update-website',
    title: 'Persiapan Sebelum Buat Website, Alur Revisi 2x/4x, dan Cara Update Konten Setelah Live',
    seoTitle: 'Persiapan Materi, Revisi & Cara Update Website | Web by Aga',
    seoDescription:
      'Checklist materi yang disiapkan sebelum memesan website, cara kerja kuota revisi minor, dan opsi update harga atau foto setelah website online.',
    category: 'Panduan Pemilik Bisnis',
    publishedAt: '2026-12-18',
    updatedAt: '2026-12-18',
    readingMinutes: 5,
    directAnswer:
      'Sebelum pengerjaan dimulai di Web by Aga, pemilik usaha tidak perlu menyiapkan naskah sempurna: cukup kirim nama usaha, daftar 3-5 layanan/produk utama, nomor WhatsApp aktif, lokasi atau wilayah kerja, dan foto asli seadanya dari HP. Setelah jadi dan lunas, seluruh source code diserahkan kepada klien, sehingga perubahan konten kecil bisa diedit mandiri, via Update Konten Tambahan (Rp29.999 per putaran maks. 3 poin), atau lewat Perawatan Website (Rp84.999/bulan) tanpa kewajiban langganan.',
    keyTakeaways: [
      'Materi awal dikirim lewat WhatsApp berupa poin ringkas; susunan kalimat halaman dirapikan oleh developer.',
      'Revisi minor gratis diberikan 2 putaran pada paket dasar/khusus dan 4 putaran pada Website Profil & Galeri Proyek sebelum serah terima.',
      'Setelah website terbit, Anda tidak dikunci harus membayar biaya bulanan untuk sekadar ganti nomor atau memperbarui harga.',
      'Domain tetap didaftarkan atas identitas usaha Anda dan bisa dipindahkan kapan saja.',
    ],
    sections: [
      {
        heading: '1. Daftar Materi Sederhana yang Disiapkan Sebelum Pembayaran DP',
        paragraphs: [
          'Banyak pemilik UMKM menunda pembuatan website berbulan-bulan karena merasa belum punya foto studio atau brosur resmi. Padahal materi berikut sudah cukup untuk memulai pengerjaan tahap pertama:',
        ],
        bullets: [
          'Nama usaha resmi atau nama merek yang biasa dikenal pelanggan sekitar.',
          'Daftar layanan utama atau produk (maksimal 5 layanan untuk Website Mini, atau daftar foto/nama hingga 20 item untuk Website Katalog Produk).',
          'Wilayah cakupan kerja (misalnya Jabodetabek, Bandung, Surabaya, Semarang, atau pengiriman ke seluruh Indonesia).',
          'Nomor WhatsApp aktif tujuan pemesanan serta tautan Google Maps usaha jika sudah ada.',
          'Foto pekerjaan asli atau foto produk jelas dari kamera HP (tidak wajib foto studio).',
        ],
      },
      {
        heading: '2. Cara Kerja Kuota Revisi & Opsi Pembaruan Setelah Website Live',
        paragraphs: [
          'Selama proses pengerjaan sebelum publikasi, Anda meninjau draf link pratinjau memakai kuota revisi minor gratis (2 putaran standar, 4 putaran Website Profil & Galeri Proyek) untuk merapikan teks, nomor kontak, atau susunan item.',
          'Setelah serah terima 100% dan garansi perbaikan bug teknis 14 hari berjalan, ada 3 cara terbuka bila sewaktu-waktu ada harga atau foto baru:',
        ],
        table: {
          headers: ['Opsi Pembaruan Pasca-Live', 'Biaya', 'Cocok untuk Kebutuhan'],
          rows: [
            ['Kelola Mandiri dari Source Code', 'Rp0 (file diserahkan penuh saat lunas)', 'Pemilik atau admin internal yang terbiasa mengedit teks/gambar sendiri'],
            ['Update Konten Tambahan', 'Rp29.999 per putaran (maks. 3 poin minor, 2–3 hari)', 'Ubah harga, tambah promo musiman, atau ganti foto tanpa langganan'],
            ['Perawatan Website (Populer)', 'Rp84.999 / bulan (6 poin update + cek web/SSL/WA)', 'Pemilik bisnis sibuk yang ingin info selalu akurat (maks. 1x24 jam kerja)'],
            ['Perawatan Website Prioritas (Promo Aktif)', 'Rp149.999 / bulan (15 poin + 1 banner promo/bln)', 'Bisnis aktif promo & katalog rutin dengan prioritas hari yang sama'],
          ],
        },
      },
    ],
    relatedServicePath: '/harga-pembuatan-website',
    relatedServiceLabel: 'Lihat Harga Paket, Revisi & Kebijakan Kepemilikan',
    secondaryServicePath: '/jasa-website-umkm',
    secondaryServiceLabel: 'Lihat Pilihan Paket UMKM',
    relatedDemoSlugs: ['mini', 'lengkap', 'industrial-catalog'],
    waMessage: 'Halo Aga, saya sudah menyiapkan data usaha dan ingin konsultasi pembuatan website.',
  },
  {
    slug: 'kenapa-website-belum-menghasilkan-pelanggan',
    title: 'Kenapa Website Perusahaan Belum Menghasilkan Pelanggan & Cara Evaluasinya',
    seoTitle: 'Kenapa Website Tidak Menghasilkan Pelanggan | Web by Aga',
    seoDescription:
      'Penyebab website bisnis sudah online tetapi belum menghasilkan inquiry WhatsApp, dampak ke penjualan, dan langkah evaluasi terstruktur sebelum redesign.',
    category: 'Konversi & Strategi',
    publishedAt: '2026-12-18',
    updatedAt: '2026-12-18',
    readingMinutes: 5,
    directAnswer:
      'Website yang sudah online tidak otomatis mendatangkan inquiry bila pengunjung tidak langsung menangkap jasa utama dalam 5 detik pertama, tidak melihat contoh pekerjaan nyata, kesulitan menavigasi di layar HP, belum memiliki tombol WhatsApp yang terstruktur per kebutuhan, atau memang belum mendapat trafik dari Google maupun iklan. Evaluasi dilakukan per komponen sebelum memutuskan perubahan.',
    keyTakeaways: [
      'Website hanyalah wadah presentasi dan jalur kontak; sumber pengunjung tetap berasal dari Google Search, tautan profil usaha, Maps, maupun iklan.',
      'Masalah yang paling sering ditemukan di lapangan adalah layanan ditulis terlalu abstrak tanpa cakupan area, spesifikasi, atau bukti proyek nyata.',
      'Jangan mengubah seluruh desain secara acak sebelum mengecek sumber trafik, kejelasan penawaran di layar pertama, dan keterbacaan di HP.',
      'Event klik WhatsApp dapat dipantau melalui analytics bila pemilik usaha memilih menggunakan GA4 (VITE_GA_MEASUREMENT_ID) atau UTM iklan.',
    ],
    sections: [
      {
        heading: '1. Masalah & Penyebab: Mengapa Pengunjung Tidak Menghubungi Admin?',
        paragraphs: [
          'Banyak pemilik usaha mengira website rusak karena tidak ada chat masuk setelah sebulan online. Padahal secara teknis ada dua jalur penyebab yang harus dipisahkan: masalah kunjungan (belum ada yang membuka website) dan masalah penyampaian (website dibuka, tetapi pengunjung ragu menghubungi).',
        ],
        bullets: [
          'Target pengunjung tidak sesuai dengan kata kunci atau materi iklan yang dipakai.',
          'Penawaran di bagian atas halaman hanya berisi slogan umum tanpa menjelaskan jasa apa yang dikerjakan dan area pelayanannya.',
          'Tidak ada contoh proyek nyata, foto pekerjaan, atau perbedaan paket/spesifikasi untuk dinilai oleh pembeli B2B.',
          'Tombol WhatsApp tersembunyi di bawah halaman atau tata letak tabel sulit dibaca di layar smartphone.',
          'Trafik organik belum terbentuk karena halaman baru terbit, belum terindeks, atau tidak dioptimasi kata kunci.',
        ],
      },
      {
        heading: '2. Dampak, Solusi Terstruktur & Bukti Pengerjaan Nyata',
        paragraphs: [
          'Akibatnya, anggaran iklan terbuang atau calon klien dari Google beralih ke penyedia jasa lain yang profilnya lebih cepat dipahami. Pada pengerjaan Pratama Tehnik Service di Jakarta dan Fastclean Cleaning Service di Semarang, halaman dipecah per jenis keluhan/layanan serta area kerja agar pengunjung dari HP langsung melihat kecocokan sebelum menekan tombol WhatsApp.',
        ],
        table: {
          headers: ['Temuan Evaluasi', 'Langkah Perbaikan', 'Solusi Terkait Web by Aga'],
          rows: [
            ['Belum ada struktur layanan & WA di HP', 'Rapikan halaman penawaran tunggal + FAQ keberatan + CTA WhatsApp', 'Website Mini (Rp199.999) / Landing Page / Booking WA Lite (Rp389.999)'],
            ['Pembeli B2B meragukan kapasitas vendor', 'Lengkapi profil badan usaha, galeri proyek & domain .com/.co.id', 'Website Profil Usaha (Rp489.999) / Website Profil & Galeri Proyek (Rp699.999)'],
            ['Trafik belum masuk dari pencarian/iklan', 'Siapkan struktur konten menjawab pertanyaan + setup analitik/iklan opsional', 'Add-on Optimasi SEO On-Page Lanjutan (Rp149.999) / Google & Penyiapan Iklan Instagram & Facebook (Rp249.999)'],
          ],
        },
      },
    ],
    relatedServicePath: '/jasa-landing-page',
    relatedServiceLabel: 'Lihat Solusi Landing Page & Konversi WhatsApp',
    secondaryServicePath: '/jasa-website-company-profile',
    secondaryServiceLabel: 'Lihat Solusi Company Profile B2B',
    relatedDemoSlugs: ['servis', 'booking', 'lengkap'],
    waMessage: 'Halo Aga, website usaha kami sudah ada tetapi belum menghasilkan inquiry. Saya ingin diskusi evaluasinya.',
  },
  {
    slug: 'kapan-bisnis-butuh-aplikasi-web-custom',
    title: 'Kapan Bisnis Membutuhkan Aplikasi Web Custom, Dashboard Admin, & Database Operasional',
    seoTitle: 'Kapan Bisnis Butuh Aplikasi Web Custom | Web by Aga',
    seoDescription:
      'Kenali batas paket website statis vs kapan bisnis membutuhkan Aplikasi Web Custom (mulai Rp1.939.999) dengan database, dashboard admin, dan sistem booking.',
    category: 'Digitalisasi Operasional',
    publishedAt: '2026-12-18',
    updatedAt: '2026-12-18',
    readingMinutes: 5,
    directAnswer:
      'Paket website statis (Rp199.999 hingga Rp699.999 di Cloudflare Static Rp0) cukup jika tujuan utama bisnis adalah profil usaha, etalase katalog, dan mengarahkan pesanan ke WhatsApp admin. Bisnis baru wajib beralih ke Aplikasi Web Custom (jasa mulai Rp1.499.999 + Server Pro cPanel Rp400.000/thn + domain, total tahun ke-1 mulai Rp1.939.999) ketika membutuhkan login akun, penyimpanan data di database, kunci slot jadwal anti-bentrok, manajemen stok real-time, atau dashboard laporan admin.',
    keyTakeaways: [
      'Website informasi biasa tidak seharusnya dipaksa memakai server database berat jika cukup dilayani form WhatsApp.',
      'Website Booking via WhatsApp (Rp389.999) hanya mengirim pilihan tanggal dan jam ke chat WhatsApp admin untuk konfirmasi manual, tidak mengunci jadwal di server.',
      'Pengalaman pengembangan portal institusi Wilmar Buku (Laravel + MySQL + Reverb WebSocket + Google OAuth) dan dashboard internal WBI Inventaris menjadi contoh penerapan sistem berdatabase yang terpisah jelas dari paket statis UMKM.',
    ],
    sections: [
      {
        heading: '1. Masalah Operasional yang Tidak Bisa Diselesaikan Website Statis',
        paragraphs: [
          'Sebagian bisnis awalnya memesan website profil atau booking sederhana, lalu seiring pertumbuhan tim mulai kewalahan mencatat ratusan transaksi atau jadwal yang sering bentrok di spreadsheet manual.',
        ],
        bullets: [
          'Pelanggan perlu login melihat status pesanan, riwayat donasi/tagihan, atau mengunduh bukti laporan PDF otomatis.',
          'Jadwal layanan/ruangan/armada harus langsung terkunci otomatis saat terisi agar dua pelanggan tidak memesan jam yang sama.',
          'Admin internal perlu mencatat mutasi aset, inventaris barang masuk-keluar, atau rekap stok antar unit kerja.',
          'Diperlukan integrasi API pihak ketiga, autentikasi OAuth, atau pembaruan data real-time di dashboard.',
        ],
      },
      {
        heading: '2. Perbandingan Arsitektur Statis vs Aplikasi Web Custom',
        paragraphs: [
          'Di Web by Aga, pemisahan infrastruktur ini dibuka sejak konsultasi agar pemilik usaha tidak membayar server tahunan kalau belum membutuhkannya, dan sebaliknya tidak kecewa memakai paket statis untuk alur operasional yang butuh database.',
        ],
        table: {
          headers: ['Kebutuhan Operasional', 'Paket Statis (Rp199.999 - Rp699.999)', 'Aplikasi Web Custom (Mulai Rp1.939.999 Thn-1)'],
          rows: [
            ['Penyimpanan Database & Login Admin', 'Tidak termasuk', 'Ya (MySQL / backend sesuai spesifikasi sistem)'],
            ['Sistem Booking Jadwal', 'Rekap tanggal/jam via Form WhatsApp (konfirmasi manual)', 'Booking anti-bentrok dengan cek ketersediaan real-time'],
            ['Infrastruktur Server', 'Cloudflare Static Rp0/bln', 'Wajib Server Pro cPanel Rp400.000/thn (+ akses cPanel penuh)'],
            ['Skema Biaya Jasa', 'Rp99.000 - Rp659.999 (1x bayar, skema 50/50)', 'Mulai Rp1.499.999 sesuai ruang lingkup (DP 50% & pelunasan 50%)'],
          ],
        },
      },
    ],
    relatedServicePath: '/jasa-website-custom',
    relatedServiceLabel: 'Lihat Jasa Pembuatan Website Custom',
    secondaryServicePath: '/jasa-website-katalog-produk',
    secondaryServiceLabel: 'Lihat Alternatif Katalog Statis WhatsApp',
    relatedDemoSlugs: ['custom-app', 'booking', 'industrial-catalog'],
    waMessage: 'Halo Aga, usaha kami membutuhkan sistem web custom / dashboard / database. Saya ingin mendiskusikan alurnya.',
  },
  {
    slug: 'website-rental-alat-berat-armada',
    title: 'Website untuk Usaha Rental Alat Berat, Forklift & Armada: Struktur Unit dan Alur Cek Ketersediaan',
    seoTitle: 'Website Rental Alat Berat & Armada: Struktur & Biaya | Web by Aga',
    seoDescription:
      'Panduan menyusun website rental alat berat, forklift, genset, mobil, atau motor agar spesifikasi unit, syarat sewa, dan cek ketersediaan WhatsApp lebih rapi.',
    category: 'Rental & Logistik',
    publishedAt: '2026-12-29',
    updatedAt: '2026-12-29',
    readingMinutes: 5,
    directAnswer:
      'Website untuk usaha rental alat berat, genset, atau armada sebaiknya menampilkan spesifikasi kapasitas tiap unit, skema tarif (harian/mingguan/bulanan atau shift), wilayah mobilisasi, syarat sewa, serta tombol cek ketersediaan langsung ke WhatsApp. Di Web by Aga, kebutuhan ini masuk paket Website Kost & Rental Rp489.999 (input awal maks. 20 unit, domain .my.id thn-1, Cloudflare Static Rp0, DP Rp245.000 + pelunasan Rp244.999).',
    keyTakeaways: [
      'Penyewa proyek maupun individu selalu memeriksa 4 hal lebih dulu: tipe/kapasitas unit, skema tarif atau minimum sewa, syarat dokumen/deposit, dan wilayah layanan.',
      'Pada proyek klien Alisha Travel (rentalmotor-pontianak.com), pemisahan bagian Tarif, Persyaratan, Fasilitas, Lokasi, dan Form Pemesanan WhatsApp mempermudah penyewa sebelum menghubungi admin.',
      'Website Kost & Rental Rp489.999 dirancang untuk pengecekan ketersediaan manual lewat WhatsApp; kunci kalender/slot otomatis berbasis database masuk paket Aplikasi Web Custom (mulai Rp1.939.999).',
    ],
    sections: [
      {
        heading: '1. Masalah Umum Bisnis Rental Tanpa Website Katalog Unit',
        paragraphs: [
          'Admin rental alat berat, mobil korporat, genset, maupun motor sering menerima chat mentah seperti "ada unit apa saja?" atau "berapa sewa per hari?". Ketika daftar unit hanya dikirim lewat foto acak di WhatsApp, kontraktor atau penyewa sulit membandingkan kapasitas, tahun unit, serta syarat mobilisasi.',
        ],
        bullets: [
          'Kategori unit terpisah rapi (misalnya Excavator, Forklift, Mobile Crane, Wheel Loader, atau tipe kendaraan/kamar).',
          'Setiap kartu unit menampilkan kapasitas kerja, minimum durasi sewa, serta apakah sudah termasuk operator/BBM atau lepas kunci.',
          'Bagian syarat sewa & wilayah pengantaran tertulis jelas sehingga mengurangi pertanyaan berulang bagi admin.',
        ],
      },
      {
        heading: '2. Memilih Paket Statis Rp489.999 vs Aplikasi Web Custom',
        paragraphs: [
          'Sebagian besar usaha rental di Indonesia tetap mengonfirmasi jadwal mobilisasi, kondisi lokasi proyek, dan negosiasi durasi langsung lewat WhatsApp sales. Untuk alur tersebut, paket Website Kost & Rental Rp489.999 (maks. 20 unit awal) sudah cukup tanpa biaya hosting bulanan wajib.',
        ],
        table: {
          headers: ['Kebutuhan Bisnis Rental', 'Website Kost & Rental (Rp489.999)', 'Aplikasi Web Custom (Mulai Rp1.939.999)'],
          rows: [
            ['Daftar Unit & Spesifikasi', 'Input awal maks. 20 unit + filter kategori', 'Database unit dinamis + panel admin'],
            ['Pengecekan Ketersediaan', 'Tombol/format cek unit manual via WhatsApp', 'Kunci kalender & status armada real-time di database'],
            ['Skema Biaya & Hosting', 'Jasa Rp449.999 + .my.id Rp40.000 + Cloudflare Rp0', 'Jasa mulai Rp1.499.999 + Server Pro cPanel Rp400.000/thn'],
          ],
        },
      },
    ],
    relatedServicePath: '/jasa-website-katalog-produk',
    relatedServiceLabel: 'Lihat Solusi Website Katalog & Rental',
    secondaryServicePath: '/harga-pembuatan-website',
    secondaryServiceLabel: 'Hitung Estimasi di Kalkulator',
    relatedDemoSlugs: ['alat-berat', 'rental', 'cargo'],
    waMessage: 'Halo Aga, saya ingin konsultasi pembuatan website untuk usaha rental alat berat / armada kami.',
  },
  {
    slug: 'website-jasa-panggilan-teknisi',
    title: 'Website untuk Jasa Panggilan & Teknisi (AC, Listrik, CCTV, Cleaning): Agar Cepat Dihubungi dari HP',
    seoTitle: 'Website Jasa Panggilan & Teknisi Mulai Rp199.999 | Web by Aga',
    seoDescription:
      'Cara menata website jasa panggilan teknisi AC, listrik, dispenser, CCTV, pompa air, dan cleaning service agar cepat dipahami pelanggan HP dan masuk ke WhatsApp.',
    category: 'Jasa Teknis & Lokal',
    publishedAt: '2026-12-29',
    updatedAt: '2026-12-29',
    readingMinutes: 5,
    directAnswer:
      'Pelanggan jasa panggilan hampir selalu mencari bantuan dari HP dalam kondisi mendesak. Website yang efektif langsung menampilkan jenis layanan/kerusakan yang ditangani, wilayah kota/kecamatan yang dilayani, jam operasional, dan tombol WhatsApp di layar pertama. Tersedia mulai Website Mini Rp199.999 (jasa Rp99.000 + Pin Maps & QR Rp60.999 + .my.id Rp40.000) hingga Website Booking via WhatsApp Rp389.999.',
    keyTakeaways: [
      'Pelajaran nyata dari proyek klien Fastclean Cleaning Service (Semarang) dan Pratama Tehnik Service (Jakarta): kejelasan jenis masalah yang ditangani + cakupan area kota mempercepat keputusan pelanggan menghubungi teknisi.',
      'Hosting statis Cloudflare Static Rp0 menjaga halaman tetap ringan dibuka di jaringan seluler tanpa biaya bulanan wajib.',
      'Paket Website Mini Rp199.999 cocok untuk 1 halaman maks. 5 layanan teks + Pin Maps & QR; bila butuh formulir pilih layanan, tanggal & jam ke WA, pilih Website Booking via WhatsApp Rp389.999.',
    ],
    sections: [
      {
        heading: '1. Informasi yang Dicari Pelanggan Jasa Panggilan dalam 10 Detik Pertama',
        paragraphs: [
          'Berbeda dengan pembaca artikel panjang, pemilik rumah atau kantor yang AC-nya mati, dispenser rusak, atau butuh cleaning mendadak ingin memastikan tiga hal secepat mungkin sebelum mengirim pesan WhatsApp:',
        ],
        bullets: [
          'Apakah kendala spesifik mereka ditangani (daftar jasa/gejala kerusakan yang ringkas dan jelas).',
          'Apakah lokasi rumah atau kantor mereka masuk jangkauan tim teknisi.',
          'Apakah tombol WhatsApp langsung terlihat dan siap diklik tanpa harus mengisi formulir berbelit.',
        ],
      },
      {
        heading: '2. Memilih Website Mini (Rp199.999) vs Booking via WhatsApp (Rp389.999)',
        paragraphs: [
          'Kedua paket sama-sama menggunakan skema bayar 50/50 dan Cloudflare Static Rp0. Pilihannya bergantung pada apakah admin lebih nyaman menerima chat langsung atau format pengajuan jadwal terstruktur.',
        ],
        table: {
          headers: ['Aspek', 'Website Mini (Rp199.999)', 'Website Booking via WhatsApp (Rp389.999)'],
          rows: [
            ['Batas Layanan', 'Maks. 5 layanan utama (teks)', 'Maks. 8 layanan dengan rincian ringkas'],
            ['Alur Kontak WA', 'Tombol chat langsung ke WhatsApp', 'Form pilih layanan, tanggal & jam -> rekap WA admin'],
            ['Pin Maps & QR Code', 'Sudah termasuk dalam bundling Rp199.999', 'Tersedia add-on opsional Rp60.999'],
            ['DP 50% / Pelunasan', 'Rp100.000 / Rp99.999', 'Rp195.000 / Rp194.999'],
          ],
        },
      },
    ],
    relatedServicePath: '/jasa-website-umkm',
    relatedServiceLabel: 'Lihat Jasa Website UMKM & Jasa Lokal',
    secondaryServicePath: '/jasa-landing-page',
    secondaryServiceLabel: 'Lihat Jasa Landing Page WhatsApp',
    relatedDemoSlugs: ['servis', 'mini', 'booking'],
    waMessage: 'Halo Aga, saya pemilik usaha jasa panggilan / teknisi dan ingin konsultasi pembuatan website.',
  },
];

export function getGuideBySlug(slug: string): GuideArticle | undefined {
  return guideArticles.find((g) => g.slug === slug);
}
