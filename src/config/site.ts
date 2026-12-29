export interface SiteConfig {
  readonly name: string;
  readonly owner: string;
  readonly tagline: string;
  readonly brandMessage: string;
  /** Domain produksi tanpa slash akhir (diisi lewat env VITE_SITE_URL saat deploy). */
  readonly siteUrl: string;
  readonly portfolioUrl: string;
  readonly instagramUrl: string;
  readonly googleBusinessUrl: string;
  readonly googleReviewUrl: string;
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

/** Set true ONLY after owner sign-off and qualified legal review remove Draft status. */
export const PUBLIC_LEGAL_PAGES_ENABLED = true;

/** Set false to hide BKJ Group across public portfolios until written client permission is filed. */
export const BKJ_PUBLIC_LISTING_ENABLED = true;

export const siteConfig: SiteConfig = {
  name: 'Web by Aga',
  owner: 'Muhammad Aga Putra',
  tagline: 'Thoughtful Design. Purposeful Development.',
  brandMessage: 'Website yang dirancang untuk menunjukkan kualitas bisnis Anda.',
  siteUrl: (import.meta.env.VITE_SITE_URL as string | undefined)?.replace(/\/+$/, '') ?? '',
  portfolioUrl: 'https://porto-aga.vercel.app/',
  instagramUrl: 'https://www.instagram.com/website_by_aga/',
  googleBusinessUrl: 'https://share.google/isQGyGIH6n2D5ixnO',
  googleReviewUrl: 'https://g.page/r/CdlpT0JoStsSEBM/review',
  whatsappConfigured: WA_OBF.length > 0 || Boolean(import.meta.env.VITE_WHATSAPP_NUMBER),
};

export const navLinks = [
  { label: 'Beranda', to: '/id' },
  { label: 'Website UMKM', to: '/jasa-website-umkm' },
  { label: 'Layanan', to: '/id#solusi' },
  { label: 'Harga', to: '/harga-pembuatan-website' },
  { label: 'Demo Konsep', to: '/id#contoh' },
  { label: 'Panduan', to: '/panduan' },
  { label: 'Tentang', to: '/tentang' },
] as const;

export const waMessages = {
  general: 'Halo Aga, saya ingin mendiskusikan proyek pembuatan website untuk bisnis saya.',
  pricing: 'Halo Aga, saya ingin konsultasi untuk memilih paket website yang sesuai dengan kebutuhan bisnis saya.',
  supplier: 'Halo Aga, saya ingin mendiskusikan pembuatan Website Katalog Produk untuk usaha supplier/distributor kami.',
  contractor: 'Halo Aga, saya ingin mendiskusikan Website Profil Perusahaan dan portofolio proyek untuk bisnis kontraktor kami.',
  technical: 'Halo Aga, saya ingin membuat website untuk menampilkan layanan jasa teknis dan area pengerjaan kami.',
  logistics: 'Halo Aga, saya ingin mengembangkan profil digital untuk perusahaan logistik/rental armada kami.',
  googleBusiness:
    'Halo Aga, saya ingin konsultasi mengenai layanan Penyiapan Profil Bisnis Google (Rp150.000) dan tautan/QR ulasan Google untuk usaha saya.',
  package: (name: string, price: string) =>
    `Halo Aga, saya tertarik dengan paket ${name} ${price}. Saya ingin konsultasi mengenai website untuk bisnis saya.`,
  estimate: (summary: string) => summary,
  demo: (title: string, topic?: string) =>
    `Halo Aga, saya sudah melihat contoh demo ${title}${topic ? ` (${topic})` : ''} dan ingin berdiskusi apakah konsep serupa cocok untuk website usaha saya.`,
};

export function buildWhatsAppUrl(message: string): string | null {
  const digits = resolveWhatsAppDigits();
  if (!digits) return null;
  const raw = String(message || '').trim();
  const safeMessage =
    raw.length > 1950 ? `${raw.slice(0, 1900)}\n\n[Truncated for URL limit - use Copy Project Brief for full text]` : raw;
  return `https://wa.me/${digits}?text=${encodeURIComponent(safeMessage)}`;
}

export function hasWhatsAppConfigured(): boolean {
  return Boolean(resolveWhatsAppDigits());
}
