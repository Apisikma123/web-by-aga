export interface SiteConfig {
  readonly name: string;
  readonly owner: string;
  readonly tagline: string;
  readonly brandMessage: string;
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
  tagline: 'Building Digital Presence for Growing Businesses',
  brandMessage: 'Website yang membantu bisnis lebih mudah dipahami, dipercaya, dan dihubungi.',
  siteUrl: (import.meta.env.VITE_SITE_URL as string | undefined)?.replace(/\/+$/, '') ?? '',
  whatsappConfigured: WA_OBF.length > 0 || Boolean(import.meta.env.VITE_WHATSAPP_NUMBER),
};

export const navLinks = [
  { label: 'Beranda', to: '/' },
  { label: 'Contoh', to: '/#contoh' },
  { label: 'Proyek', to: '/#proyek' },
  { label: 'Layanan & Harga', to: '/#harga' },
  { label: 'Kalkulator', to: '/#kalkulator' },
  { label: 'Proses', to: '/#proses' },
  { label: 'FAQ', to: '/#faq' },
] as const;

export const waMessages = {
  general: 'Halo Aga, saya ingin konsultasi mengenai pembuatan website untuk bisnis saya.',
  pricing: 'Halo Aga, saya ingin konsultasi untuk memilih paket website yang sesuai dengan kebutuhan bisnis saya.',
  supplier: 'Halo Aga, saya ingin mendiskusikan pembuatan Website Katalog Produk untuk usaha supplier/distributor kami.',
  contractor: 'Halo Aga, saya ingin mendiskusikan Website Profil Perusahaan dan portofolio proyek untuk bisnis kontraktor kami.',
  technical: 'Halo Aga, saya ingin membuat website untuk menampilkan layanan jasa teknis dan area pengerjaan kami.',
  logistics: 'Halo Aga, saya ingin mengembangkan profil digital untuk perusahaan logistik/rental armada kami.',
  package: (name: string, price: string) =>
    `Halo Aga, saya tertarik dengan paket ${name} ${price}. Saya ingin konsultasi mengenai website untuk bisnis saya.`,
  estimate: (summary: string) => summary,
  demo: (title: string) =>
    `Halo Aga, saya sudah melihat demo ${title} dan ingin konsultasi pembuatan website dengan konsep serupa untuk usaha saya.`,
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
