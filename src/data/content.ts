import {
  domainHostingOptions,
  formatRupiah,
  paymentTerms,
  pricingPackages,
  pricingPolicies,
  revisionTerms,
} from './pricing';

const custom = pricingPackages.find((p) => p.startingFrom);
const myIdDomain = domainHostingOptions.domains.find((d) => d.id === 'DOM_MY_ID');
const comDomain = domainHostingOptions.domains.find((d) => d.id === 'DOM_COM');

export const processSteps = [
  {
    title: '1. Discovery & Proposal',
    text: 'Pahami model usaha dan kumpulkan materi awal, lalu terima struktur halaman, estimasi jadwal, serta rincian biaya jasa, domain & server tertulis sebelum kesepakatan DP 50% jasa.',
  },
  {
    title: '2. Desain & Pengembangan',
    text: `Bangun website responsif lintas HP hingga desktop dengan integrasi WhatsApp, lalu tinjau bersama memakai kuota revisi minor gratis (${revisionTerms.includedMinorRounds} putaran pada Website Mini, Profil Usaha & paket khusus; ${revisionTerms.digitalLengkapMinorRounds} putaran pada Paket Digital Lengkap).`,
  },
  {
    title: '3. Finalisasi & Launch',
    text: `Pelunasan 50%, publikasi ke domain resmi usaha Anda, serah terima file/source code (plus cPanel pada paket server cPanel), dan garansi bug teknis ${paymentTerms.initialWarrantyDays} hari.`,
  },
] as const;

export const terms = pricingPolicies;

export const faqs = [
  {
    q: 'Berapa biaya membuat website?',
    a: `Paket siap online tahun ke-1 (Domain .my.id + pengaturan awal: ${formatRupiah(myIdDomain?.price ?? 40000)}, tahun ke-2 dst Perpanjangan domain + pengelolaan DNS: ${formatRupiah(myIdDomain?.renewalPrice ?? 60000)}/tahun, Cloudflare Static Rp0): Pilihan Utama: Website Mini Rp200.000 (jasa pembuatan Rp99.000 [DP 50% jasa Rp49.500, sisa Rp49.500], Maps & QR Rp61.000 + .my.id Rp40.000 dibayar di awal = Rp150.500 awal; tanpa form booking/galeri), Profil Usaha Rp490.000 (jasa Rp450.000), Paket Digital Lengkap Rp700.000 (jasa Rp660.000); Solusi Khusus: Menu QR Rp290.000, Booking WA Lite Rp390.000 (jasa Rp350.000), Portofolio Rp490.000, Katalog & Kost/Rental Rp540.000; Custom Web Application mulai ${formatRupiah((custom?.price ?? 1500000) + (myIdDomain?.price ?? 40000) + 400000)} dengan Server Pro cPanel.`,
  },
  {
    q: 'Apakah DP 50% dihitung dari total siap online?',
    a: 'Tidak. DP 50% hanya dihitung dari harga jasa pembuatan website, bukan dari total siap online. Biaya domain, Server Pro cPanel, atau komponen awal seperti Pin Maps + QR pada paket Website Mini dibayar penuh di awal sebelum aktivasi.',
  },
  {
    q: 'Apakah biaya website dibayar sekali atau bulanan?',
    a: 'Biaya jasa pembuatan website dibayar sekali saja (DP 50% jasa di awal dan pelunasan 50% sebelum website dipublikasikan). Tidak ada kewajiban langganan bulanan untuk jasa pembuatan.',
  },
  {
    q: 'Apakah tersedia contoh website?',
    a: 'Ya. Di halaman utama tersedia 20 demo konsep interaktif untuk berbagai bidang usaha (kontraktor, jasa teknis, supplier industri, cargo, rental alat berat, katalog, klinik, hingga UMKM) serta daftar proyek klien nyata yang aktif.',
  },
  {
    q: 'Bagaimana jika saya sudah memiliki logo sendiri?',
    a: 'Website akan memakai logo milik Anda, dan bantuan merapikan file logo sederhana menjadi PNG transparan diberikan gratis selama memungkinkan. Favicon dari logo pelanggan sudah termasuk di Paket Digital Lengkap. Tidak ada potongan harga jika pelanggan membawa logo sendiri karena Logo Simple (paket dasar) maupun Logo Profesional Rp200.000 -> Rp0 (Digital Lengkap) merupakan bonus gratis paket.',
  },
  {
    q: 'Apakah website dapat terhubung ke WhatsApp?',
    a: 'Ya. Setiap paket website dilengkapi tombol maupun formulir pemesanan yang menyusun pesan rapi dan mengarahkannya langsung ke nomor WhatsApp resmi usaha Anda (diklik manual oleh pengunjung).',
  },
  {
    q: 'Apakah domain dan hosting termasuk?',
    a: `Ya. Total siap online tahun ke-1 sudah termasuk jasa + Domain .my.id + pengaturan awal: ${formatRupiah(myIdDomain?.price ?? 40000)} + Cloudflare Static (Rp0), sedangkan Custom Web Application memakai Server Pro cPanel terpisah (Rp400.000/thn). Tahun ke-2 dst: Perpanjangan domain + pengelolaan DNS: ${formatRupiah(myIdDomain?.renewalPrice ?? 60000)}/tahun (renewal, bantuan DNS, pengingat masa aktif & konfigurasi dasar; hak milik domain penuh). Opsi .com (${formatRupiah(comDomain?.price ?? 250000)}/thn) tersedia di kalkulator.`,
  },
  {
    q: 'Apakah saya bisa menggunakan domain sendiri?',
    a: 'Bisa. Jika Anda sudah memiliki domain atau hosting aktif sendiri, Anda cukup membayar biaya jasa pembuatan website saja dan kami bantu arahkan pengaturannya.',
  },
  {
    q: 'Apakah website bisa dibuka melalui HP?',
    a: 'Bisa. Seluruh halaman dirancang responsif agar nyaman dibaca melalui layar HP, tablet, maupun komputer, serta dilengkapi tombol yang langsung terhubung ke WhatsApp.',
  },
  {
    q: 'Apakah website menjadi milik saya?',
    a: 'Ya. Domain didaftarkan untuk usaha Anda dan bebas dipindahkan. Setelah pelunasan selesai, source code/file website diserahkan lengkap. Akses cPanel diberikan khusus apabila memilih paket hosting cPanel; untuk Cloudflare Static tanpa cPanel.',
  },
  {
    q: 'Berapa lama pengerjaan website?',
    a: 'Waktu pengerjaan disepakati tertulis di awal sebelum pembayaran DP 50% jasa, menyesuaikan paket yang dipilih serta kelengkapan materi dari Anda (profil singkat, daftar layanan atau produk, dan foto).',
  },
  {
    q: 'Berapa kali revisi gratis dan bagaimana jika error?',
    a: `Website Mini, Profil Usaha, 5 paket khusus, dan desain awal Custom mendapat ${revisionTerms.includedMinorRounds} putaran revisi minor gratis, sedangkan Paket Digital Lengkap mendapat ${revisionTerms.digitalLengkapMinorRounds} putaran revisi minor gratis. Revisi minor ekstra Rp${revisionTerms.additionalMinorRevisionFee.toLocaleString('id-ID')}/putaran. Semua paket mendapat garansi perbaikan bug teknis gratis selama ${paymentTerms.initialWarrantyDays} hari kalender setelah serah terima.`,
  },
  {
    q: 'Apakah saya bisa meminta fitur tambahan?',
    a: 'Bisa. Anda dapat memilih layanan tambahan opsional seperti SEO Advanced (Rp150.000), Form Booking WhatsApp (Rp200.000), Halaman Cabang / Anak Usaha (Rp250.000/divisi), Efek Foto Sequence (Rp850.000), Objek 3D Interaktif (Rp1.200.000), Pin Maps + QR Code (Rp61.000), Google Business Profile Setup (Rp150.000), Dark/Light Mode (Rp79.000), Bilingual (Rp200.000), atau Website Care Lite (Rp100.000/bln). Fitur yang sudah termasuk paket utama tidak dijual dua kali, dan seluruh paket belum termasuk SEO.',
  },
  {
    q: 'Bagaimana jika saya punya 2 atau 3 anak usaha sekaligus?',
    a: 'Pilih cara yang paling pas: (1) Gabung dalam 1 website grup/holding (misalnya Paket Digital Lengkap Rp700.000 + add-on Halaman Cabang / Anak Usaha Rp250.000 per divisi tambahan, sudah dapat nomor WA & daftar layanan masing-masing), atau (2) Buat website terpisah per merek sesuai paket masing-masing usaha (bisa pakai 1 domain + subdomain gratis via Cloudflare, atau domain terpisah).',
  },
] as const;

export const pricingFaqs = [
  {
    q: 'Berapa harga jasa Web by Aga dan apakah Web by Aga menyediakan website Rp200.000?',
    a: 'Ya. Web by Aga menyediakan jasa pembuatan website UMKM dengan total biaya siap online tahun pertama mulai Rp200.000 untuk paket Website Mini (terdiri dari jasa pembuatan Rp99.000, Pin Google Maps + QR Code Rp61.000, domain .my.id Rp40.000, dan Cloudflare Static Rp0). Pembayaran jasa memakai skema DP 50% murni dari harga jasa (Rp49.500) ditambah biaya non-jasa di awal (Rp101.000), sehingga pembayaran awal Rp150.500 dan sisa Rp49.500 saat selesai. Untuk paket lebih lengkap tersedia Rp290.000 hingga Rp700.000, serta Custom Web Application mulai Rp1.940.000.',
  },
  {
    q: 'Apa yang didapatkan dari website Rp200.000 (Website Mini) dan batasannya?',
    a: 'Website Mini mencakup 1 halaman profil singkat, maksimal 5 layanan utama dalam format teks, tombol chat langsung ke WhatsApp, Pin Google Maps + QR Code siap cetak, Logo Simple gratis, 2 putaran revisi minor, serta garansi bug teknis 14 hari kalender. Batasannya: belum termasuk fitur SEO (add-on SEO Advanced Rp150.000 opsional), galeri foto proyek, katalog 20 produk, maupun formulir booking.',
  },
  {
    q: 'Berapa harga website company profile Web by Aga?',
    a: 'Tersedia dua pilihan company profile untuk CV, PT, kontraktor, dan perusahaan jasa: paket Profil Usaha Rp490.000 total siap online tahun pertama (jasa Rp450.000, DP 50% Rp225.000, .my.id Rp40.000) untuk 1 halaman profil formal maks. 6 layanan; atau Paket Digital Lengkap Rp700.000 (jasa Rp660.000, DP 50% Rp330.000, .my.id Rp40.000) dengan struktur multi-bagian, galeri maks. 15 proyek, Pin Maps + QR, Favicon, Open Graph, Logo Profesional (Rp0), dan 4x revisi minor. Ada pula Website Portofolio Rp490.000 untuk galeri maks. 12 proyek.',
  },
  {
    q: 'Berapa harga website katalog produk di Web by Aga?',
    a: 'Paket Katalog Produk total Rp540.000 siap online tahun pertama (jasa Rp500.000 dengan DP 50% Rp250.000 + domain .my.id Rp40.000 + Cloudflare Static Rp0). Mencakup input awal hingga 20 produk, filter kategori, pencarian produk, dan tombol pesan/RFQ ke WhatsApp. Untuk kategori khusus tersedia Menu Digital + QR (Rp290.000), Booking WhatsApp Lite (Rp390.000), dan Kost & Rental (Rp540.000).',
  },
  {
    q: 'Apakah Web by Aga memiliki layanan custom web application?',
    a: `Ada. Paket Custom Web Application memiliki biaya jasa mulai Rp1.500.000 (DP ${paymentTerms.downPaymentPercent}% dari kesepakatan jasa) dan wajib memakai Server Pro cPanel Rp400.000/tahun ditambah domain (misalnya .my.id Rp40.000), sehingga total tahun pertama mulai Rp1.940.000. Dikhususkan untuk sistem berdatabase, API backend, login panel admin, dan booking jadwal anti-nabrak.`,
  },
  {
    q: 'Apakah pembuatan website di Web by Aga ada biaya bulanan wajib atau perpanjangan?',
    a: `Tidak ada biaya bulanan wajib untuk 8 paket statis karena menggunakan Cloudflare Static Rp0/bln. Biaya rutin tahun ke-2 adalah perpanjangan domain dan manajemen DNS, misalnya .my.id Rp60.000/tahun (atau .com estimasi Rp280.000/tahun). Semua paket mencakup serah terima source code/file website setelah pelunasan dan garansi bug ${paymentTerms.initialWarrantyDays} hari. Add-on seperti SEO Advanced (Rp150.000) atau Website Care Lite (Rp100.000/bln) bersifat opsional.`,
  },
  {
    q: 'Apa perbedaan Web by Aga dan portfolio Muhammad Aga Putra (porto-aga.vercel.app)?',
    a: 'Web by Aga (web-by-aga.vercel.app) adalah layanan resmi jasa pembuatan website UMKM dan bisnis dengan paket transparan mulai Rp200.000 hingga Rp700.000 serta Custom Web Application mulai Rp1.940.000. Sedangkan porto-aga.vercel.app adalah portofolio personal founder Muhammad Aga Putra sebagai Software Engineer untuk kebutuhan karier dan kontrak engineering khusus, bukan daftar harga paket standar UMKM Web by Aga.',
  },
] as const;
