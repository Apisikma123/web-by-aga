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
    text: 'Pahami model usaha dan kumpulkan materi awal, lalu terima struktur halaman, estimasi jadwal, serta rincian biaya jasa, domain & server tertulis sebelum kesepakatan DP 50%.',
  },
  {
    title: '2. Desain & Pengembangan',
    text: `Bangun website responsif lintas HP hingga desktop dengan integrasi WhatsApp, lalu tinjau bersama memakai kuota revisi minor gratis (${revisionTerms.includedMinorRounds} putaran pada Entry & Medium; 4 putaran pada Paket Digital Lengkap).`,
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
    a: `Paket siap online tahun ke-1 (Domain .my.id + pengaturan awal: ${formatRupiah(myIdDomain?.price ?? 40000)}, tahun ke-2 dst Perpanjangan domain + pengelolaan DNS: ${formatRupiah(myIdDomain?.renewalPrice ?? 60000)}/tahun, Cloudflare Static Rp0): Pilihan Utama — Website Mini Rp200.000 (jasa pembuatan Rp99.000 [DP 50% jasa Rp49.500, sisa Rp49.500], Maps & QR Rp61.000 + .my.id Rp40.000 dibayar di awal = Rp150.500 awal), Profil Usaha Rp490.000 (jasa Rp450.000), Paket Digital Lengkap Rp700.000 (jasa Rp660.000); Solusi Khusus — Menu QR Rp290.000, Portofolio Rp490.000, Katalog & Kost/Rental Rp540.000, Booking WA Lite Rp640.000; Custom Web Application mulai ${formatRupiah((custom?.price ?? 1500000) + (myIdDomain?.price ?? 40000) + 400000)} dengan Server Pro cPanel.`,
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
    a: `Ya. Paket bundling tahun ke-1 sudah termasuk jasa 1x bayar + Domain .my.id + pengaturan awal: ${formatRupiah(myIdDomain?.price ?? 40000)} + Cloudflare Static (Rp0), atau Server Pro cPanel (Rp400.000/thn) untuk Custom Web Application. Tahun ke-2 dst: Perpanjangan domain + pengelolaan DNS: ${formatRupiah(myIdDomain?.renewalPrice ?? 60000)}/tahun (pemrosesan renewal, bantuan DNS, pengingat masa aktif & konfigurasi dasar; hak milik domain tetap penuh). Opsi .com (${formatRupiah(comDomain?.price ?? 250000)}/thn) tersedia di kalkulator.`,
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
    a: `Paket Entry (Website Mini) & Medium (Profil Usaha dan paket standar lain) mendapat ${revisionTerms.includedMinorRounds} putaran revisi minor gratis, sedangkan Paket Digital Lengkap mendapat 4 putaran revisi minor gratis saat peninjauan desain. Revisi minor tidak mencakup penambahan fitur baru atau perubahan scope besar; revisi minor tambahan dikenakan ${formatRupiah(revisionTerms.additionalMinorRevisionFee)} per putaran.`,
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
