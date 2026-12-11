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
    title: '1. Business Discovery',
    text: 'Memahami model bisnis, layanan atau katalog utama, profil klien, dan materi awal (logo/foto/konten dasar dari klien). Konsultasi awal gratis.',
  },
  {
    title: '2. Project Proposal',
    text: 'Menyusun struktur halaman, daftar fitur termasuk dan pengecualiannya, estimasi jadwal, serta rincian biaya jasa, domain, server & perpanjangan tahunan secara tertulis.',
  },
  {
    title: '3. Visual Direction',
    text: 'Menentukan arah tata letak, hierarki informasi, serta paket solusi yang tepat (Starter, Business, atau Custom) sebelum kesepakatan DP 50% biaya jasa diterima.',
  },
  {
    title: '4. Development',
    text: 'Mengembangkan website responsif lintas HP, tablet, dan desktop, integrasi tombol WhatsApp, metadata, serta penyusunan konten sesuai kesepakatan.',
  },
  {
    title: '5. Quality Check & Revisi',
    text: `Pengujian tampilan, navigasi, tautan, serta kuota revisi minor gratis (${revisionTerms.includedMinorRounds} putaran standar; 3 putaran pada Digital Lengkap) sebelum pelunasan 50%.`,
  },
  {
    title: '6. Launch & Handover',
    text: 'Publikasi ke domain milik usaha klien, penyerahan file website & source code (plus cPanel pada paket server cPanel), dan masa garansi bug teknis 14 hari.',
  },
] as const;

export const terms = pricingPolicies;

export const faqs = [
  {
    q: 'Berapa biaya membuat website?',
    a: `Paket siap online tahun ke-1 (domain bawaan .my.id ${formatRupiah(myIdDomain?.price ?? 40000)}/thn, perpanjangan thn ke-2 est. ${formatRupiah(myIdDomain?.renewalPrice ?? 60000)}/thn + Cloudflare Static Rp0): Entry Website Mini Rp200.000 (jasa inti Rp99.000 + Pin Maps & QR Rp61.000, DP 50% komponen jasa = Rp80.000 atau Rp49.500 tanpa Pin Maps/QR), Specialist Menu QR Rp290.000 & Booking WA Lite Rp640.000, Business Profil Usaha & Portofolio Rp490.000, Katalog Produk & Kost/Rental Rp540.000, Recommended Paket Digital Lengkap Rp700.000 (jasa Rp660.000 + .my.id Rp40.000), hingga Custom Web Application mulai ${formatRupiah((custom?.price ?? 1500000) + (myIdDomain?.price ?? 40000) + 400000)} dengan Server Pro cPanel.`,
  },
  {
    q: 'Apakah biaya website dibayar sekali atau bulanan?',
    a: 'Biaya jasa pembuatan website dibayar sekali saja (DP 50% di awal dan pelunasan 50% sebelum website dipublikasikan). Tidak ada kewajiban langganan bulanan untuk jasa pembuatan.',
  },
  {
    q: 'Apakah tersedia contoh website?',
    a: 'Ya. Di halaman utama tersedia 20 demo konsep interaktif untuk berbagai bidang usaha (kontraktor, jasa teknis, supplier industri, cargo, rental alat berat, katalog, klinik, hingga UMKM) serta daftar proyek klien nyata yang aktif.',
  },
  {
    q: 'Apakah website dapat terhubung ke WhatsApp?',
    a: 'Ya. Setiap paket website dilengkapi tombol maupun formulir pemesanan yang menyusun pesan rapi dan mengarahkannya langsung ke nomor WhatsApp resmi usaha Anda (diklik manual oleh pengunjung).',
  },
  {
    q: 'Apakah domain dan hosting termasuk?',
    a: `Ya. Seluruh paket bundling di kartu sudah termasuk jasa 1x bayar + domain bawaan .my.id (${formatRupiah(myIdDomain?.price ?? 40000)}/thn) + Cloudflare Static (Rp0), atau Server Pro cPanel (Rp400.000/thn) untuk Custom Web Application. Ingin memakai .com (${formatRupiah(comDomain?.price ?? 250000)}/thn) atau .id/.co.id? Bisa dipilih langsung di kalkulator. DP 50% hanya dari biaya jasa.`,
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
    a: 'Ya. Domain didaftarkan untuk usaha Anda dan bebas dipindahkan. Setelah pelunasan selesai, file website dan source code sesuai paket diserahkan sehingga Anda bebas memindahkan website ke server lain. Akses cPanel diberikan khusus apabila memilih paket hosting cPanel; untuk Cloudflare Static tanpa cPanel dan tanpa akses akun Cloudflare internal.',
  },
  {
    q: 'Bagaimana jika saya tidak membeli hosting?',
    a: 'Untuk paket website statis (Website Mini, Menu QR, Profil Usaha, Portofolio, Katalog, Kost & Rental, Booking WA Lite, dan Paket Digital Lengkap), website dapat dijalankan menggunakan Cloudflare Static tanpa biaya sewa hosting (Rp0, tanpa cPanel & tanpa email bisnis) selama domain aktif. Hanya sistem dinamis seperti Custom Web Application berdatabase yang wajib memakai infrastruktur backend pendukung.',
  },
  {
    q: 'Berapa lama pengerjaan?',
    a: 'Waktu pengerjaan disepakati di awal sebelum pembayaran DP, menyesuaikan jenis paket yang dipilih serta kelengkapan materi dari Anda (seperti profil singkat, foto produk/layanan, dan daftar harga).',
  },
  {
    q: 'Berapa kali revisi gratis?',
    a: `Setiap paket jasa mendapat maksimal ${revisionTerms.includedMinorRounds} putaran revisi minor gratis saat tahap peninjauan desain (penyesuaian teks, foto, atau warna). Revisi minor tidak mencakup penambahan fitur baru atau perubahan scope besar; revisi minor tambahan dikenakan ${formatRupiah(revisionTerms.additionalMinorRevisionFee)} per putaran.`,
  },
  {
    q: 'Bagaimana jika website mengalami error?',
    a: `Tersedia garansi perbaikan bug teknis gratis selama ${paymentTerms.initialWarrantyDays} hari kalender setelah serah terima apabila ditemukan kendala dari hasil pengerjaan awal, tanpa memotong kuota revisi gratis.`,
  },
  {
    q: 'Apakah saya bisa meminta fitur tambahan?',
    a: 'Bisa. Anda dapat memilih layanan tambahan opsional (seperti SEO Dasar (Pencarian Google), Google Business Profile Setup, atau Website Care Lite) maupun mendiskusikan fitur khusus sebelum pengerjaan dimulai agar biayanya dihitung jelas sejak awal.',
  },
] as const;
