export interface SiteConfig {
  readonly name: string;
  readonly owner: string;
  readonly tagline: string;
  /** Domain produksi tanpa slash akhir (diisi lewat env VITE_SITE_URL saat deploy). */
  readonly siteUrl: string;
  /**
   * Nomor WhatsApp bisnis resmi. Format internasional tanpa tanda +,
   * contoh: '6281234567890'. Selama kosong, tombol WhatsApp nonaktif.
   */
  readonly whatsappNumber: string;
}

export const siteConfig: SiteConfig = {
  name: 'Web by Aga',
  owner: 'Muhammad Aga Putra',
  tagline: 'Jasa Pembuatan Website',
  siteUrl: (import.meta.env.VITE_SITE_URL as string | undefined)?.replace(/\/+$/, '') ?? '',
  whatsappNumber: '6285169084136',
};

export const navLinks = [
  { label: 'Beranda', to: '/' },
  { label: 'Contoh Website', to: '/#contoh' },
  { label: 'Proyek', to: '/#proyek' },
  { label: 'Layanan', to: '/#layanan' },
  { label: 'Harga', to: '/#harga' },
  { label: 'FAQ', to: '/#faq' },
] as const;

export const waMessages = {
  general: 'Halo Web by Aga, saya ingin konsultasi pembuatan website untuk usaha saya.',
  pricing: 'Halo Web by Aga, saya ingin konsultasi untuk memilih paket website yang sesuai.',
  package: (name: string, price: string) =>
    `Halo Web by Aga, saya tertarik dengan paket ${name} (${price}). Saya ingin konsultasi lebih lanjut.`,
  estimate: (summary: string) =>
    `Halo Web by Aga, saya baru menghitung simulasi paket website:\n${summary}\nMohon arahan langkah selanjutnya.`,
  demo: (title: string) =>
    `Halo Web by Aga, saya sudah melihat demo ${title}. Saya ingin website dengan konsep serupa.`,
};

export function buildWhatsAppUrl(message: string): string | null {
  const digits = siteConfig.whatsappNumber.replace(/\D/g, '');
  if (!digits) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

if (import.meta.env.DEV && !siteConfig.whatsappNumber) {
  console.warn('[Web by Aga] Nomor WhatsApp belum diisi di src/config/site.ts. Tombol WhatsApp nonaktif.');
}
