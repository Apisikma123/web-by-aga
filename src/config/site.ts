export interface SiteConfig {
  readonly name: string;
  readonly owner: string;
  readonly tagline: string;
  /** Domain produksi tanpa slash akhir (diisi lewat env VITE_SITE_URL saat deploy). */
  readonly siteUrl: string;
  readonly whatsappConfigured: boolean;
}

const WA_OBF = [59, 55, 61, 58, 54, 59, 62, 53, 61, 57, 54, 56, 59] as const;

function resolveWhatsAppDigits(): string {
  const envRaw = (import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined) ?? '';
  const raw = envRaw.trim()
    ? envRaw
    : WA_OBF.map((code) => String.fromCharCode(code - 5)).join('');
  const digits = raw.replace(/\D/g, '');
  return /^628\d{7,12}$/.test(digits) ? digits : '';
}

export const siteConfig: SiteConfig = {
  name: 'Web by Aga',
  owner: 'Muhammad Aga Putra',
  tagline: 'Jasa Pembuatan Website',
  siteUrl: (import.meta.env.VITE_SITE_URL as string | undefined)?.replace(/\/+$/, '') ?? '',
  whatsappConfigured: WA_OBF.length > 0 || Boolean(import.meta.env.VITE_WHATSAPP_NUMBER),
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
  const digits = resolveWhatsAppDigits();
  if (!digits) return null;
  const safeMessage = String(message || '').slice(0, 2000);
  return `https://wa.me/${digits}?text=${encodeURIComponent(safeMessage)}`;
}

export function hasWhatsAppConfigured(): boolean {
  return Boolean(resolveWhatsAppDigits());
}
