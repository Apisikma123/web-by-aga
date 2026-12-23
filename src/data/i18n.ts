export type SiteLocale = 'id' | 'en';

export interface RouteLocalePair {
  readonly idPath: string;
  readonly enPath: string;
}

export interface HreflangLink {
  readonly hrefLang: 'id-ID' | 'en' | 'x-default';
  readonly path: string;
}

/**
 * Only genuine reciprocal equivalents belong here.
 * Unpaired Indonesian or English routes remain self-referenced without fake cross-links.
 */
export const RECIPROCAL_ROUTE_PAIRS: readonly RouteLocalePair[] = [
  { idPath: '/', enPath: '/en' },
  { idPath: '/tentang', enPath: '/en/about' },
  { idPath: '/jasa-website-company-profile', enPath: '/en/services/business-websites' },
  { idPath: '/jasa-website-katalog-produk', enPath: '/en/services/industrial-product-catalogs' },
];

export function normalizePathname(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  return pathname.replace(/\/+$/, '') || '/';
}

export function isEnglishPath(pathname: string): boolean {
  const clean = normalizePathname(pathname);
  return clean === '/en' || clean.startsWith('/en/');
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
    return pair ? pair.enPath : '/en';
  }

  const pair = RECIPROCAL_ROUTE_PAIRS.find((p) => p.enPath === clean);
  return pair ? pair.idPath : '/';
}

export function getHreflangLinks(pathname: string): readonly HreflangLink[] {
  const clean = normalizePathname(pathname);

  if (clean === '/404' || clean === '/en/404' || clean.startsWith('/demo/')) {
    return [];
  }

  const pair = RECIPROCAL_ROUTE_PAIRS.find((p) => p.idPath === clean || p.enPath === clean);
  if (pair) {
    return [
      { hrefLang: 'id-ID', path: pair.idPath },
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

  return [{ hrefLang: 'id-ID', path: clean }];
}
