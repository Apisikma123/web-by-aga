import {
  domainHostingOptions,
  formatRupiah,
  paymentTerms,
  pricingPackages,
  pricingPolicies,
  revisionTerms,
} from './pricing';

const prices = pricingPackages.filter((p) => !p.startingFrom).map((p) => p.price);
const custom = pricingPackages.find((p) => p.startingFrom);
const myIdDomain = domainHostingOptions.domains.find((d) => d.id === 'DOM_MY_ID');
const comDomain = domainHostingOptions.domains.find((d) => d.id === 'DOM_COM');

export const processSteps = [
  {
    title: 'Konsultasi kebutuhan',
    text: 'Sampaikan jenis usaha, informasi yang ingin ditampilkan, dan contoh referensi melalui WhatsApp. Konsultasi awal gratis.',
  },
  {
    title: 'Pemilihan paket',
    text: 'Kita tentukan paket website serta pilihan domain dan hosting yang paling sesuai dengan kebutuhan teknis maupun anggaran.',
  },
  {
    title: `Pembayaran DP ${paymentTerms.downPaymentPercent}%`,
    text: 'Setelah rincian paket disepakati, DP 50% dari biaya jasa dibayarkan ke rekening resmi atas nama Muhammad Aga Putra.',
  },
  {
    title: 'Pengerjaan dan peninjauan',
    text: 'Website mulai dikerjakan sesuai materi usaha Anda, lalu tautan pratinjau dikirimkan agar dapat Anda periksa di HP dan desktop.',
  },
  {
    title: 'Revisi sesuai ketentuan',
    text: `Setiap jasa mendapat maksimal ${revisionTerms.includedMinorRounds} putaran revisi minor gratis (tidak mencakup penambahan fitur baru atau perubahan scope besar); revisi minor tambahan ${formatRupiah(revisionTerms.additionalMinorRevisionFee)}/putaran.`,
  },
  {
    title: 'Pelunasan dan serah terima',
    text: 'Setelah tampilan disetujui dan pelunasan selesai, website dipublikasikan ke domain aktif serta file website dan source code sesuai paket diserahkan. Akses cPanel diberikan khusus untuk paket hosting cPanel; untuk Cloudflare Static tanpa cPanel dan akses akun Cloudflare internal.',
  },
] as const;

export const terms = pricingPolicies;

export const faqs = [
  {
    q: 'Berapa biaya membuat website?',
    a: `Biaya jasa pembuatan website sekali bayar mulai dari ${formatRupiah(Math.min(...prices))} untuk Website Mini hingga ${formatRupiah(Math.max(...prices))} untuk Paket Digital Lengkap, serta mulai ${formatRupiah(custom?.price ?? 999000)} untuk Custom Web Application sesuai lingkup fitur. Dengan estimasi domain .my.id (${formatRupiah(myIdDomain?.price ?? 39000)}/tahun) dan Cloudflare Static (Rp0), estimasi total tahun pertama Website Mini mulai ${formatRupiah((Math.min(...prices)) + (myIdDomain?.price ?? 39000))}.`,
  },
  {
    q: 'Apakah biaya website dibayar sekali atau bulanan?',
    a: 'Biaya jasa pembuatan website dibayar sekali saja (DP 50% di awal dan pelunasan 50% sebelum website dipublikasikan). Tidak ada kewajiban langganan bulanan untuk jasa pembuatan.',
  },
  {
    q: 'Apakah domain dan hosting termasuk?',
    a: `Harga paket hanya mencakup biaya jasa pembuatan sekali bayar. Biaya domain dan hosting merupakan komponen terpisah yang dibayar penuh di awal sebelum aktivasi domain dan server. Estimasi domain mulai ${formatRupiah(myIdDomain?.price ?? 39000)}/tahun (.my.id) atau ${formatRupiah(comDomain?.price ?? 249000)}/tahun (.com); tarif perpanjangan dapat berubah sesuai penyedia. Hosting tersedia Cloudflare Static Gratis (Rp0, tanpa cPanel) atau hosting cPanel mulai Rp199.000/tahun.`,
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
    a: 'Bisa. Anda dapat memilih layanan tambahan opsional (seperti Logo Simple, SEO Dasar, Google Business Profile Setup, atau Website Care Lite) maupun mendiskusikan fitur khusus sebelum pengerjaan dimulai agar biayanya dihitung jelas sejak awal.',
  },
] as const;
