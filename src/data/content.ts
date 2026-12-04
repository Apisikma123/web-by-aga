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
const myIdBundle = domainHostingOptions.bundling.find((b) => b.id === 'BND_MY_ID');
const comBundle = domainHostingOptions.bundling.find((b) => b.id === 'BND_COM_PRO');

export const processSteps = [
  {
    title: 'Konsultasi kebutuhan',
    text: 'Ceritakan usaha, calon pelanggan, dan fitur yang Anda butuhkan lewat WhatsApp. Konsultasi awal gratis.',
  },
  {
    title: 'Pemilihan paket',
    text: 'Kita pilih satu paket yang paling tepat dengan kebutuhan dan anggaran usaha Anda.',
  },
  {
    title: `Pembayaran DP ${paymentTerms.downPaymentPercent}%`,
    text: 'Setelah paket disepakati, DP dibayarkan ke rekening resmi sebelum pengerjaan teknis dimulai.',
  },
  {
    title: 'Pengerjaan dan peninjauan desain',
    text: 'Website dikerjakan, lalu Anda meninjau desainnya dengan jatah 2x revisi minor gratis.',
  },
  {
    title: `Pelunasan ${paymentTerms.finalPaymentPercent}%, publikasi, dan serah terima`,
    text: 'Setelah desain disetujui dan pelunasan dibayar, website dipublikasikan dan diserahterimakan.',
  },
] as const;

export const terms = pricingPolicies;

export const faqs = [
  {
    q: 'Berapa biaya membuat website?',
    a: `Biaya jasa mulai ${formatRupiah(Math.min(...prices))} untuk Website Mini sampai ${formatRupiah(Math.max(...prices))} untuk Paket Digital Lengkap. Custom Web Application mulai ${formatRupiah(custom?.price ?? 0)} sesuai persetujuan lingkup kerja. Semua harga paket adalah biaya jasa sekali bayar tanpa langganan bulanan wajib.`,
  },
  {
    q: 'Apakah website bisa dibuka di HP?',
    a: 'Bisa. Setiap website dirancang mobile-first agar ringan, rapi, dan tombol pesan mudah disentuh dari layar HP, tablet, maupun laptop.',
  },
  {
    q: 'Apakah domain dan hosting termasuk?',
    a: `Belum termasuk dalam harga paket jasa. Domain & hosting wajib ada agar website bisa online: jika belum punya wajib beli terpisah per tahun (Domain .my.id mulai ${formatRupiah(myIdDomain?.price ?? 39000)}/tahun, Bundling .my.id + Starter ${formatRupiah(myIdBundle?.price ?? 219000)}/tahun, atau paling worth it Bundling .com + Pro Bisnis ${formatRupiah(comBundle?.price ?? 549000)}/tahun). Jika sudah punya sendiri, boleh langsung dipakai.`,
  },
  {
    q: 'Bagaimana sistem pembayaran?',
    a: `DP ${paymentTerms.downPaymentPercent}% dibayar di awal sebelum pengerjaan dimulai (tidak ada preview khusus gratis sebelum DP). Pelunasan ${paymentTerms.finalPaymentPercent}% dibayar setelah desain Anda setujui sebelum publikasi. Pembayaran hanya sah melalui rekening resmi atas nama Muhammad Aga Putra.`,
  },
  {
    q: 'Apakah bisa meminta revisi?',
    a: `Bisa. Setiap paket termasuk ${revisionTerms.includedMinorRounds} putaran revisi minor gratis saat peninjauan desain. Revisi minor tambahan ${formatRupiah(revisionTerms.additionalMinorRevisionFee)} per putaran, sedangkan perbaikan bug teknis pengerjaan awal tetap gratis selama ${paymentTerms.initialWarrantyDays} hari setelah serah terima.`,
  },
  {
    q: 'Berapa lama pengerjaan?',
    a: 'Estimasi waktu pengerjaan disepakati di awal, menyesuaikan paket yang dipilih, kelengkapan materi (nama usaha, foto, daftar layanan/harga), serta fitur yang dibutuhkan.',
  },
  {
    q: 'Bagaimana cara memesan?',
    a: 'Klik tombol Konsultasi WhatsApp, sebutkan jenis usaha dan paket yang diminati. Setelah ruang lingkup disepakati dan DP 50% dikonfirmasi, jadwal pengerjaan langsung berjalan.',
  },
] as const;
