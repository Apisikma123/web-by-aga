import {
  domainHostingOptions,
  formatRupiah,
  paymentTerms,
  pricingAddons,
  pricingPackages,
  pricingPolicies,
  revisionTerms,
} from './pricing';

const custom = pricingPackages.find((p) => p.startingFrom);
const myIdDomain = domainHostingOptions.domains.find((d) => d.id === 'DOM_MY_ID');
const comDomain = domainHostingOptions.domains.find((d) => d.id === 'DOM_COM');
const formBookingAddon = pricingAddons.find((a) => a.id === 'ADD_FORM_BOOKING');
const careLiteAddon = pricingAddons.find((a) => a.id === 'ADD_SERVER_CARE');
const carePlusAddon = pricingAddons.find((a) => a.id === 'ADD_SERVER_CARE_PLUS');

export const processSteps = [
  {
    title: '1. Konsultasi',
    text: 'Ceritakan kebutuhan usaha Anda lewat WhatsApp atau form brief untuk memilih paket yang paling pas.',
  },
  {
    title: '2. Penawaran & Kesepakatan',
    text: 'Terima rincian fitur, batas paket, jadwal, dan total biaya tahun ke-1 secara tertulis sebelum mulai.',
  },
  {
    title: '3. DP 50%',
    text: 'Pembayaran DP 50% dari total paket tahun pertama mengonfirmasi jadwal pengerjaan proyek.',
  },
  {
    title: '4. Pengerjaan & Preview',
    text: `Website dibangun langsung oleh pengembang dan ditinjau via link preview dengan ${revisionTerms.includedMinorRounds}x revisi minor gratis (${revisionTerms.digitalLengkapMinorRounds}x di Digital Lengkap).`,
  },
  {
    title: '5. Pelunasan & Serah Terima',
    text: `Pelunasan 50% sebelum live, domain aktif di akun Anda, serah terima source code, dan garansi bug ${paymentTerms.initialWarrantyDays} hari.`,
  },
] as const;

export const terms = pricingPolicies;

export const faqs = [
  {
    q: 'Berapa investasi membuat website?',
    a: `Siap online tahun ke-1 (sudah termasuk .my.id ${formatRupiah(myIdDomain?.price ?? 40000)} & Cloudflare Static Rp0): Website Mini Rp200.000 (jasa Rp99.000 + Maps & QR Rp61.000 + .my.id Rp40.000), Menu QR Rp290.000, Booking WA Lite Rp390.000, Website Profil Usaha, Portofolio, Website Katalog Produk & Kost/Rental Rp490.000, Paket Digital Lengkap Rp700.000, dan Aplikasi Web Custom mulai ${formatRupiah((custom?.price ?? 1500000) + (myIdDomain?.price ?? 40000) + 400000)}.`,
  },
  {
    q: 'Bagaimana skema pembayaran DP 50% / pelunasan 50%?',
    a: 'Pembayaran dibagi 50/50 dari total investasi tahun pertama: DP 50% dibayar di awal sebelum pengerjaan dimulai (contoh Website Mini Rp200.000 -> DP awal Rp100.000), dan pelunasan 50% sisanya (Rp100.000) dibayar setelah website selesai sebelum live.',
  },
  {
    q: 'Apakah investasi website dibayar sekali atau bulanan?',
    a: 'Jasa pembuatan dibayar 1x saja (DP 50% awal, 50% sebelum launch). Tidak ada langganan bulanan wajib.',
  },
  {
    q: 'Apakah tersedia contoh website?',
    a: 'Ya. Di halaman utama tersedia 21 demo konsep interaktif untuk berbagai bidang usaha (kontraktor, jasa teknis, katering, supplier industri, cargo, rental alat berat, katalog, klinik, hingga UMKM) serta daftar proyek klien nyata yang aktif.',
  },
  {
    q: 'Bagaimana jika saya sudah memiliki logo sendiri?',
    a: 'Website akan memakai logo milik Anda, dan bantuan merapikan file logo sederhana menjadi PNG transparan diberikan gratis selama memungkinkan. Favicon dari logo pelanggan sudah termasuk di Website Profil & Galeri Proyek. Tidak ada potongan harga jika pelanggan membawa logo sendiri karena Logo Simple (paket esensial) maupun Logo Profesional Rp200.000 -> Rp0 (Digital Lengkap) merupakan bonus gratis paket.',
  },
  {
    q: 'Apakah website dapat terhubung ke WhatsApp?',
    a: 'Ya. Setiap paket website dilengkapi tombol maupun formulir pemesanan yang menyusun pesan rapi dan mengarahkannya langsung ke nomor WhatsApp resmi usaha Anda (diklik manual oleh pengunjung).',
  },
  {
    q: 'Apakah domain dan hosting termasuk?',
    a: `Ya. Total siap online tahun ke-1 sudah termasuk jasa + Domain .my.id + pengaturan awal: ${formatRupiah(myIdDomain?.price ?? 40000)} + Cloudflare Static (Rp0), sedangkan Aplikasi Web Custom memakai Server Pro cPanel terpisah (Rp400.000/thn). Tahun ke-2 dst: Perpanjangan domain + pengelolaan DNS: ${formatRupiah(myIdDomain?.renewalPrice ?? 60000)}/tahun (renewal, bantuan DNS, pengingat masa aktif & konfigurasi esensial; hak milik domain penuh). Opsi .com (${formatRupiah(comDomain?.price ?? 250000)}/thn) tersedia di kalkulator.`,
  },
  {
    q: 'Apakah saya bisa menggunakan domain sendiri?',
    a: 'Bisa. Jika Anda sudah memiliki domain atau hosting aktif sendiri, Anda cukup berinvestasi pada jasa pembuatan website saja dan saya bantu arahkan pengaturannya.',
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
    a: 'Waktu pengerjaan disepakati tertulis di awal sebelum pembayaran DP 50%, menyesuaikan paket yang dipilih serta kelengkapan materi dari Anda (profil singkat, daftar layanan atau produk, dan foto).',
  },
  {
    q: 'Berapa kali revisi gratis dan bagaimana jika error?',
    a: `Website Mini, Website Profil Usaha, 5 paket khusus, dan desain awal Custom mendapat ${revisionTerms.includedMinorRounds} putaran revisi minor gratis, sedangkan Website Profil & Galeri Proyek mendapat ${revisionTerms.digitalLengkapMinorRounds} putaran revisi minor gratis. Update Konten Tambahan / revisi minor ekstra Rp${revisionTerms.additionalMinorRevisionFee.toLocaleString('id-ID')}/putaran (maks. 3 poin, 2–3 hari kerja). Semua paket mendapat garansi perbaikan bug teknis gratis selama ${paymentTerms.initialWarrantyDays} hari kalender setelah serah terima.`,
  },
  {
    q: 'Apakah saya bisa meminta fitur tambahan?',
    a: `Bisa. Anda dapat memilih layanan tambahan opsional seperti Optimasi SEO On-Page Lanjutan (Rp150.000), Form Pengajuan Jadwal via WhatsApp (${formatRupiah(formBookingAddon?.price ?? 200000)}), Halaman Cabang atau Divisi Tambahan (Rp250.000/divisi), Animasi Scroll Berbasis Foto (Rp850.000), Tampilan Produk 3D Interaktif (Rp1.200.000), Pin Lokasi Google Maps + QR Code (Rp61.000), Penyiapan Profil Bisnis Google (Rp150.000), Pilihan Tema Terang dan Gelap (Rp79.000), Bilingual (Rp200.000), Update Konten Tambahan (Rp30.000/putaran), Perawatan Website (${formatRupiah(careLiteAddon?.price ?? 85000)}/bln), atau Perawatan Website Prioritas (${formatRupiah(carePlusAddon?.price ?? 150000)}/bln). Fitur yang sudah termasuk paket utama tidak dijual dua kali, dan seluruh paket belum termasuk SEO.`,
  },
  {
    q: 'Bagaimana jika saya punya 2 atau 3 anak usaha sekaligus?',
    a: 'Pilih cara yang paling pas: (1) Gabung dalam 1 website grup/holding (misalnya Website Profil & Galeri Proyek Rp700.000 + add-on Halaman Cabang atau Divisi Tambahan Rp250.000 per divisi tambahan, sudah dapat nomor WA & daftar layanan masing-masing), atau (2) Buat website terpisah per merek sesuai paket masing-masing usaha (bisa pakai 1 domain + subdomain gratis via Cloudflare, atau domain terpisah).',
  },
] as const;

export const pricingFaqs = [
  {
    q: 'Berapa harga jasa Web by Aga dan apakah tersedia website mulai Rp200.000?',
    a: 'Ya. Web by Aga menyediakan jasa pembuatan website UMKM dengan total investasi siap online tahun pertama mulai Rp200.000 untuk paket Website Mini (terdiri dari jasa pembuatan Rp99.000, Pin Lokasi Google Maps + QR Code Rp61.000, domain .my.id Rp40.000, dan Cloudflare Static Rp0). Pembayaran memakai skema 50/50 (DP 50% di awal Rp100.000 dan pelunasan Rp100.000 setelah selesai sebelum live). Untuk paket lebih lengkap tersedia Rp290.000 hingga Rp700.000, serta Aplikasi Web Custom mulai Rp1.940.000.',
  },
  {
    q: 'Apa yang didapatkan dari paket Website Mini Rp200.000 dan batasannya?',
    a: 'Website Mini mencakup 1 halaman profil singkat, maksimal 5 layanan utama dalam format teks, tombol chat langsung ke WhatsApp, Pin Lokasi Google Maps + QR Code siap cetak, Logo Simple gratis, 2 putaran revisi minor, serta garansi bug teknis 14 hari kalender. Batasannya: belum termasuk fitur SEO (add-on Optimasi SEO On-Page Lanjutan Rp150.000 opsional), galeri foto proyek, katalog 20 produk, maupun formulir booking.',
  },
  {
    q: 'Berapa harga website company profile Web by Aga?',
    a: 'Tersedia dua pilihan company profile untuk CV, PT, kontraktor, dan perusahaan jasa: paket Website Profil Usaha Rp490.000 total siap online tahun pertama (skema 50/50: DP Rp245.000, pelunasan Rp245.000) untuk 1 halaman profil formal maks. 6 layanan; atau Website Profil & Galeri Proyek Rp700.000 (skema 50/50: DP Rp350.000, pelunasan Rp350.000) dengan struktur multi-bagian, galeri maks. 15 proyek, Pin Lokasi Google Maps + QR Code, Favicon, Open Graph, Logo Profesional (Rp0), dan 4x revisi minor. Ada pula Website Portofolio Rp490.000 untuk galeri maks. 12 proyek.',
  },
  {
    q: 'Berapa harga website katalog produk di Web by Aga?',
    a: 'Paket Website Katalog Produk total Rp490.000 siap online tahun pertama (jasa Rp450.000 + domain .my.id Rp40.000 + Cloudflare Static Rp0, skema 50/50: DP Rp245.000, pelunasan Rp245.000). Mencakup input awal hingga 20 produk, filter kategori, pencarian produk, dan tombol pesan/RFQ ke WhatsApp. Untuk kategori khusus tersedia Menu Digital + QR (Rp290.000), Website Booking via WhatsApp (Rp390.000), dan Website Kost & Rental (Rp490.000).',
  },
  {
    q: 'Apakah Web by Aga memiliki layanan custom web application?',
    a: `Ada. Paket Aplikasi Web Custom memiliki investasi jasa mulai Rp1.500.000 dan wajib memakai Server Pro cPanel Rp400.000/tahun ditambah domain (misalnya .my.id Rp40.000), sehingga total tahun pertama mulai Rp1.940.000 (DP mulai Rp970.000 awal & pelunasan mulai Rp970.000 sebelum live). Dikhususkan untuk sistem berdatabase, API backend, login panel admin, dan booking jadwal anti-nabrak.`,
  },
  {
    q: 'Apakah pembuatan website di Web by Aga ada investasi bulanan wajib atau perpanjangan?',
    a: `Tidak ada investasi bulanan wajib untuk 8 paket statis karena menggunakan Cloudflare Static Rp0/bln. Investasi rutin tahun ke-2 adalah perpanjangan domain dan manajemen DNS, misalnya .my.id Rp60.000/tahun (atau .com estimasi ${formatRupiah(comDomain?.renewalPrice ?? 280000)}/tahun). Semua paket mencakup serah terima source code/file website setelah pelunasan dan garansi bug ${paymentTerms.initialWarrantyDays} hari. Add-on seperti Optimasi SEO On-Page Lanjutan (Rp150.000), Update Konten Tambahan (Rp30.000/putaran), Perawatan Website (${formatRupiah(careLiteAddon?.price ?? 85000)}/bln), atau Perawatan Website Prioritas (${formatRupiah(carePlusAddon?.price ?? 150000)}/bln) bersifat opsional.`,
  },
  {
    q: 'Apa perbedaan Web by Aga dan portfolio Muhammad Aga Putra (porto-aga.vercel.app)?',
    a: 'Web by Aga (web-by-aga.vercel.app) adalah studio pembuatan website independen yang dikelola langsung oleh Muhammad Aga Putra dengan paket mulai Rp200.000 hingga Rp700.000 serta Aplikasi Web Custom mulai Rp1.940.000. Sedangkan porto-aga.vercel.app adalah portofolio personal Muhammad Aga Putra sebagai Software Engineer.',
  },
] as const;
