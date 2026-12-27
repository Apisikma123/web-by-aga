import { PUBLIC_LEGAL_PAGES_ENABLED } from '../config/site';

export type SiteLocale = 'id' | 'en';

export interface RouteLocalePair {
  readonly idPath: string;
  readonly enPath: string;
}

export interface HreflangLink {
  readonly hrefLang: 'id' | 'en' | 'x-default';
  readonly path: string;
}

/**
 * Genuine 1-to-1 reciprocal equivalents used for BOTH language switching and hreflang tags
 * (per Google Search Central multilingual guidelines: reciprocal only).
 */
export const RECIPROCAL_ROUTE_PAIRS: readonly RouteLocalePair[] = [
  { idPath: '/id', enPath: '/' },
  { idPath: '/harga-pembuatan-website', enPath: '/en/pricing' },
  { idPath: '/tentang', enPath: '/en/about' },
  { idPath: '/jasa-website-company-profile', enPath: '/en/services/business-websites' },
  { idPath: '/jasa-website-katalog-produk', enPath: '/en/services/industrial-product-catalogs' },
  { idPath: '/id/inquiry', enPath: '/en/inquiry' },
  ...(PUBLIC_LEGAL_PAGES_ENABLED
    ? [
        { idPath: '/id/terms', enPath: '/en/terms' },
        { idPath: '/id/privacy', enPath: '/en/privacy' },
      ]
    : []),
];

/**
 * Contextual switcher fallbacks for routes without a 1-to-1 translated counterpart.
 * Used for LanguageSwitcher navigation only (never emitted as hreflang alternates).
 */
const ID_TO_EN_SWITCH_FALLBACK: Readonly<Record<string, string>> = {
  '/jasa-website-umkm': '/en/services/business-websites',
  '/jasa-landing-page': '/en/services/business-websites',
  '/panduan': '/en/process',
};

const EN_TO_ID_SWITCH_FALLBACK: Readonly<Record<string, string>> = {
  '/en/services': '/jasa-website-umkm',
  '/en/services/equipment-rental-websites': '/jasa-website-company-profile',
  '/en/services/custom-business-web-applications': '/panduan/kapan-bisnis-butuh-aplikasi-web-custom',
  '/en/work': '/tentang',
  '/en/process': '/id#proses',
};

export function normalizePathname(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  return pathname.replace(/\/+$/, '') || '/';
}

export function isEnglishPath(pathname: string): boolean {
  const clean = normalizePathname(pathname);
  return clean === '/' || clean === '/en' || clean.startsWith('/en/');
}

export function getLocaleFromPath(pathname: string): SiteLocale {
  return isEnglishPath(pathname) ? 'en' : 'id';
}

export function getAlternatePath(pathname: string, targetLocale: SiteLocale): string {
  const clean = normalizePathname(pathname);
  const currentLocale = getLocaleFromPath(clean);
  if (currentLocale === targetLocale) return clean;

  if (targetLocale === 'en') {
    const pair = RECIPROCAL_ROUTE_PAIRS.find((p) => p.idPath === clean);
    if (pair) return pair.enPath;
    if (clean.startsWith('/demo/')) return '/en/work';
    if (clean.startsWith('/panduan/')) return '/en/process';
    return ID_TO_EN_SWITCH_FALLBACK[clean] ?? '/';
  }

  const pair = RECIPROCAL_ROUTE_PAIRS.find((p) => p.enPath === clean);
  if (pair) return pair.idPath;
  if (clean.startsWith('/en/demos/')) return '/id#contoh';
  return EN_TO_ID_SWITCH_FALLBACK[clean] ?? '/id';
}

export function getHreflangLinks(pathname: string): readonly HreflangLink[] {
  const clean = normalizePathname(pathname);

  if (clean === '/404' || clean === '/en/404' || clean.startsWith('/demo/') || clean.startsWith('/en/demos/')) {
    return [];
  }

  const pair = RECIPROCAL_ROUTE_PAIRS.find((p) => p.idPath === clean || p.enPath === clean);
  if (pair) {
    return [
      { hrefLang: 'id', path: pair.idPath },
      { hrefLang: 'en', path: pair.enPath },
      { hrefLang: 'x-default', path: pair.enPath },
    ];
  }

  if (isEnglishPath(clean)) {
    return [
      { hrefLang: 'en', path: clean },
      { hrefLang: 'x-default', path: clean },
    ];
  }

  return [{ hrefLang: 'id', path: clean }];
}
