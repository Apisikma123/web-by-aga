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
 * (per Google Search Central multilingual guidelines: reciprocal indexable pages only).
 */
export const RECIPROCAL_ROUTE_PAIRS: readonly RouteLocalePair[] = [
  { idPath: '/id', enPath: '/' },
  { idPath: '/harga-pembuatan-website', enPath: '/en/pricing' },
  { idPath: '/tentang', enPath: '/en/about' },
  { idPath: '/jasa-website-company-profile', enPath: '/en/services/business-websites' },
  { idPath: '/jasa-website-katalog-produk', enPath: '/en/services/industrial-product-catalogs' },
  { idPath: '/jasa-website-custom', enPath: '/en/services/custom-business-web-applications' },
  { idPath: '/id/inquiry', enPath: '/en/inquiry' },
];

const NOINDEX_OR_REDIRECT_PATHS = new Set([
  '/en',
  '/404',
  '/en/404',
  ...(PUBLIC_LEGAL_PAGES_ENABLED ? ['/id/terms', '/id/privacy', '/en/terms', '/en/privacy'] : []),
]);

/**
 * Contextual switcher fallbacks for routes without a 1-to-1 indexable translated counterpart.
 * Used for LanguageSwitcher navigation only (never emitted as hreflang alternates).
 */
const ID_TO_EN_SWITCH_FALLBACK: Readonly<Record<string, string>> = {
  '/jasa-website-umkm': '/en/services/business-websites',
  '/jasa-landing-page': '/en/services/business-websites',
  '/panduan': '/en/process',
  '/demo': '/en/work',
  '/id/privacy': '/en/privacy',
  '/id/terms': '/en/terms',
};

const EN_TO_ID_SWITCH_FALLBACK: Readonly<Record<string, string>> = {
  '/en/services': '/jasa-website-umkm',
  '/en/services/equipment-rental-websites': '/jasa-website-company-profile',
  '/en/work': '/demo',
  '/en/process': '/id#proses',
  '/en/privacy': '/id/privacy',
  '/en/terms': '/id/terms',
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
  if (clean.startsWith('/en/demos/')) return '/demo';
  return EN_TO_ID_SWITCH_FALLBACK[clean] ?? '/id';
}

export function getHreflangLinks(pathname: string): readonly HreflangLink[] {
  const clean = normalizePathname(pathname);

  if (
    NOINDEX_OR_REDIRECT_PATHS.has(clean) ||
    clean.startsWith('/demo/') ||
    clean.startsWith('/en/demos/')
  ) {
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
    return [{ hrefLang: 'en', path: clean }];
  }

  return [{ hrefLang: 'id', path: clean }];
}
