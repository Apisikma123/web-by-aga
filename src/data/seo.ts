import { faqs, pricingFaqs } from './content';
import { enPricingFaqs, enPricingTiers } from './en/pricing';
import { enTrustFaqs } from './en/process';
import { enServices, getEnServiceByPath } from './en/services';
import { enConceptDemos, enHomeFaqs } from './en/site';
import { guideArticles, getGuideBySlug } from './guides';
import { PUBLIC_LEGAL_PAGES_ENABLED } from '../config/site';
import { getHreflangLinks, isEnglishPath, normalizePathname, type SiteLocale } from './i18n';
import { portfolioItems } from './portfolio';
import { pricingPackages } from './pricing';
import { getStandardBundle } from '../lib/calculator';
import { getServicePageByPath, servicePages } from './servicePages';

export const DEFAULT_SITE_URL = 'https://web-by-aga.vercel.app';
export const PORTFOLIO_URL = 'https://porto-aga.vercel.app/';
export const INSTAGRAM_URL = 'https://www.instagram.com/website_by_aga/';
export const GOOGLE_BUSINESS_URL = 'https://share.google/isQGyGIH6n2D5ixnO';
export const BRAND_NAME = 'Web by Aga';
export const FOUNDER_NAME = 'Muhammad Aga Putra';
export const OG_IMAGE_PATH = '/images/og-cover.jpg?v=4';
export const OG_IMAGE_EN_PATH = '/images/og-cover-en.jpg?v=2';
export const OG_ID_PRICING_PATH = '/images/og/id-pricing.jpg?v=1';
export const OG_ID_SERVICES_PATH = '/images/og/id-services.jpg?v=1';
export const OG_ID_COMPANY_PATH = '/images/og/id-company.jpg?v=1';
export const OG_ID_CATALOG_PATH = '/images/og/id-catalog.jpg?v=1';
export const OG_ID_GUIDES_PATH = '/images/og/id-guides.jpg?v=1';
export const OG_EN_WORK_PATH = '/images/og/en-work.jpg?v=1';
export const OG_EN_SERVICES_PATH = '/images/og/en-services.jpg?v=1';
export const OG_EN_PRICING_PATH = '/images/og/en-pricing.jpg?v=1';

export interface SeoRouteMeta {
  readonly path: string;
  readonly outFile: string;
  readonly lang: SiteLocale;
  readonly ogLocale: 'id_ID' | 'en_US';
  readonly ogImage: string;
  readonly ogImageAlt: string;
  readonly title: string;
  readonly description: string;
  readonly robots: string;
  readonly sitemapPriority: string | null;
  readonly lastmod?: string;
  readonly ogType: 'website' | 'article';
  readonly breadcrumbs: readonly { readonly name: string; readonly path: string }[];
}

const INDEX_ROBOTS = 'index, follow, max-image-preview:large, max-snippet:-1';
const DEMO_ROBOTS = 'noindex, follow';
const LEGAL_ROBOTS = 'noindex, follow';
const NOINDEX_ROBOTS = 'noindex, nofollow';

const ID_OG_ALT = 'Web by Aga: Solusi Website Bisnis & UMKM Indonesia';
const EN_OG_ALT = 'Web by Aga: Independent Business Website Studio';

function resolveIdServiceOg(path: string): { ogImage: string; ogImageAlt: string } {
  if (path === '/jasa-website-company-profile') {
    return { ogImage: OG_ID_COMPANY_PATH, ogImageAlt: 'Web by Aga: Jasa Website Company Profile & Portofolio Proyek' };
  }
  if (path === '/jasa-website-katalog-produk') {
    return { ogImage: OG_ID_CATALOG_PATH, ogImageAlt: 'Web by Aga: Website Katalog Produk & Rental Armada' };
  }
  return { ogImage: OG_ID_SERVICES_PATH, ogImageAlt: 'Web by Aga: Jasa Website UMKM & Landing Page Bisnis' };
}

const homeMeta: SeoRouteMeta = {
  path: '/id',
  outFile: 'id/index.html',
  lang: 'id',
  ogLocale: 'id_ID',
  ogImage: OG_IMAGE_PATH,
  ogImageAlt: ID_OG_ALT,
  title: 'Jasa Pembuatan Website Usaha & Bisnis | Web by Aga',
  description:
    'Jasa pembuatan web dan website profesional untuk usaha, UMKM, company profile, katalog produk & web custom di Indonesia mulai Rp199.999, bayar 50/50.',
  robots: INDEX_ROBOTS,
  sitemapPriority: '1.0',
  lastmod: '2027-01-02',
  ogType: 'website',
  breadcrumbs: [{ name: 'Beranda', path: '/id' }],
};

const staticCorePages: readonly SeoRouteMeta[] = [
  homeMeta,
  ...servicePages.map(
    (sp): SeoRouteMeta => {
      const og = resolveIdServiceOg(sp.path);
      return {
        path: sp.path,
        outFile: `${sp.path.slice(1)}/index.html`,
        lang: 'id',
        ogLocale: 'id_ID',
        ogImage: og.ogImage,
        ogImageAlt: og.ogImageAlt,
        title: sp.seoTitle,
        description: sp.seoDescription,
        robots: INDEX_ROBOTS,
        sitemapPriority: '0.9',
        lastmod: '2027-01-02',
        ogType: 'website',
        breadcrumbs: [
          { name: 'Beranda', path: '/id' },
          { name: sp.navLabel, path: sp.path },
        ],
      };
    }
  ),
  {
    path: '/harga-pembuatan-website',
    outFile: 'harga-pembuatan-website/index.html',
    lang: 'id',
    ogLocale: 'id_ID',
    ogImage: OG_ID_PRICING_PATH,
    ogImageAlt: 'Web by Aga: Daftar Harga & Paket Pembuatan Website Transparan',
    title: 'Harga Jasa & Biaya Pembuatan Website UMKM | Web by Aga',
    description:
      'Daftar harga jasa pembuatan website Web by Aga: Website Mini Rp199.999, Profil Usaha & Katalog Rp489.999, Digital Lengkap Rp699.999, bayar 50/50.',
    robots: INDEX_ROBOTS,
    sitemapPriority: '0.9',
    lastmod: '2027-01-02',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Beranda', path: '/id' },
      { name: 'Harga Pembuatan Website', path: '/harga-pembuatan-website' },
    ],
  },
  {
    path: '/tentang',
    outFile: 'tentang/index.html',
    lang: 'id',
    ogLocale: 'id_ID',
    ogImage: OG_ID_GUIDES_PATH,
    ogImageAlt: 'Tentang Web by Aga: Studio Web Independen Muhammad Aga Putra',
    title: 'Tentang Web by Aga | Studio Web Independen Muhammad Aga Putra',
    description:
      'Web by Aga adalah studio pengembangan website independen yang dikelola oleh Muhammad Aga Putra di Indonesia untuk melayani berbagai jenis usaha.',
    robots: INDEX_ROBOTS,
    sitemapPriority: '0.8',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Beranda', path: '/id' },
      { name: 'Tentang Web by Aga', path: '/tentang' },
    ],
  },
  {
    path: '/demo',
    outFile: 'demo/index.html',
    lang: 'id',
    ogLocale: 'id_ID',
    ogImage: OG_ID_SERVICES_PATH,
    ogImageAlt: 'Katalog 21 Demo Konsep Website Usaha | Web by Aga',
    title: 'Katalog 21 Demo Konsep Website Usaha | Web by Aga',
    description:
      'Jelajahi 21 contoh demo konsep website interaktif untuk kontraktor, teknisi panggilan, supplier B2B, rental alat berat, katalog produk, kuliner, klinik, dan UMKM.',
    robots: INDEX_ROBOTS,
    sitemapPriority: '0.8',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Beranda', path: '/id' },
      { name: 'Katalog Demo Konsep', path: '/demo' },
    ],
  },
  {
    path: '/panduan',
    outFile: 'panduan/index.html',
    lang: 'id',
    ogLocale: 'id_ID',
    ogImage: OG_ID_GUIDES_PATH,
    ogImageAlt: 'Panduan Website UMKM, Harga & Katalog Online | Web by Aga',
    title: 'Panduan Website UMKM, Harga & Katalog Online | Web by Aga',
    description:
      'Kumpulan panduan praktis memilih website UMKM, perbandingan Website Mini vs Company Profile, katalog WhatsApp, serta rincian biaya domain dan hosting.',
    robots: INDEX_ROBOTS,
    sitemapPriority: '0.8',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Beranda', path: '/id' },
      { name: 'Panduan Website UMKM', path: '/panduan' },
    ],
  },
  {
    path: '/id/inquiry',
    outFile: 'id/inquiry/index.html',
    lang: 'id',
    ogLocale: 'id_ID',
    ogImage: OG_ID_GUIDES_PATH,
    ogImageAlt: 'Konsultasi & Ringkasan Kebutuhan Website | Web by Aga',
    title: 'Konsultasi & Ringkasan Kebutuhan Website | Web by Aga',
    description:
      'Susun ringkasan kebutuhan website usaha Anda secara singkat dan lanjutkan manual ke WhatsApp Web by Aga. Tanpa kirim otomatis dan tanpa penyimpanan server.',
    robots: INDEX_ROBOTS,
    sitemapPriority: '0.8',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Beranda', path: '/id' },
      { name: 'Konsultasi & Brief Proyek', path: '/id/inquiry' },
    ],
  },
  {
    path: '/id/terms',
    outFile: 'id/terms/index.html',
    lang: 'id',
    ogLocale: 'id_ID',
    ogImage: OG_ID_GUIDES_PATH,
    ogImageAlt: ID_OG_ALT,
    title: 'Syarat Layanan | Web by Aga',
    description:
      'Ketentuan penggunaan situs web-by-aga.vercel.app: status demo konsep, hak cipta konten, kalkulator harga, layanan Web Care, dan konsultasi non-mengikat.',
    robots: LEGAL_ROBOTS,
    sitemapPriority: null,
    ogType: 'website',
    breadcrumbs: [
      { name: 'Beranda', path: '/id' },
      { name: 'Syarat Layanan', path: '/id/terms' },
    ],
  },
  {
    path: '/id/privacy',
    outFile: 'id/privacy/index.html',
    lang: 'id',
    ogLocale: 'id_ID',
    ogImage: OG_ID_GUIDES_PATH,
    ogImageAlt: ID_OG_ALT,
    title: 'Pemberitahuan Privasi | Web by Aga',
    description:
      'Pemberitahuan privasi Web by Aga: penyusunan ringkasan proyek lokal di browser, pengalihan manual ke WhatsApp, log hosting Vercel, dan permintaan data.',
    robots: LEGAL_ROBOTS,
    sitemapPriority: null,
    ogType: 'website',
    breadcrumbs: [
      { name: 'Beranda', path: '/id' },
      { name: 'Pemberitahuan Privasi', path: '/id/privacy' },
    ],
  },
  ...guideArticles.map(
    (g): SeoRouteMeta => ({
      path: `/panduan/${g.slug}`,
      outFile: `panduan/${g.slug}/index.html`,
      lang: 'id',
      ogLocale: 'id_ID',
      ogImage: OG_ID_GUIDES_PATH,
      ogImageAlt: `${g.title} | Web by Aga`,
      title: g.seoTitle,
      description: g.seoDescription,
      robots: INDEX_ROBOTS,
      sitemapPriority: '0.7',
      lastmod: g.updatedAt,
      ogType: 'article',
      breadcrumbs: [
        { name: 'Beranda', path: '/id' },
        { name: 'Panduan', path: '/panduan' },
        { name: g.title, path: `/panduan/${g.slug}` },
      ],
    })
  ),
];

const englishCorePages: readonly SeoRouteMeta[] = [
  {
    path: '/',
    outFile: 'index.html',
    lang: 'en',
    ogLocale: 'en_US',
    ogImage: OG_IMAGE_EN_PATH,
    ogImageAlt: EN_OG_ALT,
    title: 'Business Website & Web App Development | Web by Aga',
    description:
      'Independent business website & custom web application studio operated by Muhammad Aga Putra in Indonesia ($349+ USD, remote).',
    robots: INDEX_ROBOTS,
    sitemapPriority: '1.0',
    lastmod: '2027-01-02',
    ogType: 'website',
    breadcrumbs: [{ name: 'Home', path: '/' }],
  },
  {
    path: '/en/work',
    outFile: 'en/work/index.html',
    lang: 'en',
    ogLocale: 'en_US',
    ogImage: OG_EN_WORK_PATH,
    ogImageAlt: 'Web by Aga: Verified Commercial Websites & Concept Demos',
    title: 'Portfolio, Case Studies & Concept Demos | Web by Aga',
    description:
      'Verified commercial client websites, institutional portal delivery, and interactive industrial concept demonstrations by Web by Aga.',
    robots: INDEX_ROBOTS,
    sitemapPriority: '0.9',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Work & Portfolio', path: '/en/work' },
    ],
  },
  {
    path: '/en/pricing',
    outFile: 'en/pricing/index.html',
    lang: 'en',
    ogLocale: 'en_US',
    ogImage: OG_EN_PRICING_PATH,
    ogImageAlt: 'Web by Aga: Clear USD Scope, Starting Packages & Handover Terms',
    title: 'USD Pricing & Included Scope | Web by Aga',
    description:
      'Clear USD starting rates from $349 (One-Page) to $1,099 (B2B Catalog) & Custom Web Apps from $2,499 with written scope and source handover.',
    robots: INDEX_ROBOTS,
    sitemapPriority: '0.9',
    lastmod: '2026-12-29',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Pricing', path: '/en/pricing' },
    ],
  },
  {
    path: '/en/process',
    outFile: 'en/process/index.html',
    lang: 'en',
    ogLocale: 'en_US',
    ogImage: OG_EN_PRICING_PATH,
    ogImageAlt: 'Web by Aga: Project Process, Written Scope & Source Handover',
    title: 'Project Process, Ordering Steps & Handover | Web by Aga',
    description:
      'How Web by Aga works from WhatsApp project inquiry and written SOW quotation to staging review, final payment, launch, and source code handover.',
    robots: INDEX_ROBOTS,
    sitemapPriority: '0.8',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Process & Trust', path: '/en/process' },
    ],
  },
  {
    path: '/en/inquiry',
    outFile: 'en/inquiry/index.html',
    lang: 'en',
    ogLocale: 'en_US',
    ogImage: OG_EN_PRICING_PATH,
    ogImageAlt: 'Request a Project Quote | Project Brief Builder | Web by Aga',
    title: 'Request a Project Quote | Project Brief Builder | Web by Aga',
    description:
      'Prepare a structured project inquiry brief for business websites, industrial product catalogs, equipment rental sites, or custom web applications.',
    robots: INDEX_ROBOTS,
    sitemapPriority: '0.8',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Project Inquiry', path: '/en/inquiry' },
    ],
  },
  {
    path: '/en/terms',
    outFile: 'en/terms/index.html',
    lang: 'en',
    ogLocale: 'en_US',
    ogImage: OG_EN_PRICING_PATH,
    ogImageAlt: EN_OG_ALT,
    title: 'Terms of Service | Web by Aga',
    description:
      'Website terms of use for web-by-aga.vercel.app covering concept demos, intellectual property, pricing calculators, and non-binding inquiries.',
    robots: LEGAL_ROBOTS,
    sitemapPriority: null,
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Terms of Service', path: '/en/terms' },
    ],
  },
  {
    path: '/en/privacy',
    outFile: 'en/privacy/index.html',
    lang: 'en',
    ogLocale: 'en_US',
    ogImage: OG_EN_PRICING_PATH,
    ogImageAlt: EN_OG_ALT,
    title: 'Privacy Notice | Web by Aga',
    description:
      'Privacy notice explaining factual data handling on Web by Aga: browser-only brief preparation, manual WhatsApp handoff, Vercel logs, and GA4 status.',
    robots: LEGAL_ROBOTS,
    sitemapPriority: null,
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Privacy Notice', path: '/en/privacy' },
    ],
  },
  ...enConceptDemos.map(
    (demo): SeoRouteMeta => ({
      path: demo.demoPath,
      outFile: `${demo.demoPath.slice(1)}/index.html`,
      lang: 'en',
      ogLocale: 'en_US',
      ogImage: OG_EN_WORK_PATH,
      ogImageAlt: `${demo.title} | Concept Demonstration | Web by Aga`,
      title: `${demo.title} | Concept Demonstration | Web by Aga`,
      description: `Interactive concept demonstration with sample data: ${demo.summary}`,
      robots: DEMO_ROBOTS,
      sitemapPriority: null,
      ogType: 'website',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Work', path: '/en/work' },
        { name: demo.title, path: demo.demoPath },
      ],
    })
  ),
  {
    path: '/en/about',
    outFile: 'en/about/index.html',
    lang: 'en',
    ogLocale: 'en_US',
    ogImage: OG_EN_PRICING_PATH,
    ogImageAlt: 'About Web by Aga | Independent Web Studio by Muhammad Aga Putra',
    title: 'About Web by Aga | Independent Web Development Studio',
    description:
      'About Web by Aga by Muhammad Aga Putra: an independent web studio in Indonesia building business websites, product catalogs & custom web apps remotely.',
    robots: INDEX_ROBOTS,
    sitemapPriority: '0.8',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'About', path: '/en/about' },
    ],
  },
  {
    path: '/en/services',
    outFile: 'en/services/index.html',
    lang: 'en',
    ogLocale: 'en_US',
    ogImage: OG_EN_SERVICES_PATH,
    ogImageAlt: 'Web by Aga: Business Websites, Catalogs & Custom Web Apps',
    title: 'Business Website Development Services & Solutions | Web by Aga',
    description:
      'Ten structured web solution categories from single-page business websites and company profiles to B2B product catalogs and custom web applications.',
    robots: INDEX_ROBOTS,
    sitemapPriority: '0.9',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/en/services' },
    ],
  },
  ...enServices.map(
    (sp): SeoRouteMeta => ({
      path: sp.path,
      outFile: `${sp.path.slice(1)}/index.html`,
      lang: 'en',
      ogLocale: 'en_US',
      ogImage: OG_EN_SERVICES_PATH,
      ogImageAlt: `${sp.title} | Web by Aga`,
      title: sp.seoTitle,
      description: sp.seoDescription,
      robots: INDEX_ROBOTS,
      sitemapPriority: '0.9',
      ogType: 'website',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/en/services' },
        { name: sp.title, path: sp.path },
      ],
    })
  ),
];

const demoRoutes: readonly SeoRouteMeta[] = portfolioItems.map((item) => ({
  path: item.demoPath,
  outFile: `${item.demoPath.slice(1)}/index.html`,
  lang: 'id',
  ogLocale: 'id_ID',
  ogImage: OG_ID_GUIDES_PATH,
  ogImageAlt: `${item.brand} | Demo Konsep | Web by Aga`,
  title: `${item.brand} | Demo Konsep | Web by Aga`,
  description: `Demo konsep ${item.brand} untuk ${item.fitsBusinesses}. Contoh struktur website dari studio Web by Aga.`,
  robots: DEMO_ROBOTS,
  sitemapPriority: null,
  ogType: 'website',
  breadcrumbs: [
    { name: 'Beranda', path: '/id' },
    { name: 'Katalog Demo Konsep', path: '/demo' },
    { name: `Demo ${item.brand}`, path: item.demoPath },
  ],
}));

export const notFoundMeta: SeoRouteMeta = {
  path: '/404',
  outFile: '404.html',
  lang: 'id',
  ogLocale: 'id_ID',
  ogImage: OG_IMAGE_PATH,
  ogImageAlt: ID_OG_ALT,
  title: 'Halaman Tidak Ditemukan (404) | Web by Aga',
  description: 'Halaman yang Anda cari tidak tersedia. Kembali ke beranda atau lihat daftar layanan pembuatan website Web by Aga.',
  robots: NOINDEX_ROBOTS,
  sitemapPriority: null,
  ogType: 'website',
  breadcrumbs: [{ name: 'Beranda', path: '/id' }],
};

export const enNotFoundMeta: SeoRouteMeta = {
  path: '/en/404',
  outFile: 'en/404.html',
  lang: 'en',
  ogLocale: 'en_US',
  ogImage: OG_IMAGE_EN_PATH,
  ogImageAlt: EN_OG_ALT,
  title: 'Page Not Found (404) | Web by Aga',
  description: 'The requested page could not be found. Return to the English homepage or browse Web by Aga services.',
  robots: NOINDEX_ROBOTS,
  sitemapPriority: null,
  ogType: 'website',
  breadcrumbs: [{ name: 'Home', path: '/' }],
};

const LEGAL_ROUTE_PATHS = new Set(['/id/terms', '/id/privacy', '/en/terms', '/en/privacy']);

export const prerenderRoutes: readonly SeoRouteMeta[] = [
  ...staticCorePages,
  ...englishCorePages,
  ...demoRoutes,
  notFoundMeta,
  enNotFoundMeta,
].filter((r) => PUBLIC_LEGAL_PAGES_ENABLED || !LEGAL_ROUTE_PATHS.has(r.path));

export function normalizeRoutePath(pathname: string): string {
  return normalizePathname(pathname);
}

export function getRouteSeo(pathname: string): SeoRouteMeta {
  const clean = normalizeRoutePath(pathname);
  return (
    prerenderRoutes.find((r) => r.path === clean) ??
    (isEnglishPath(clean) ? enNotFoundMeta : notFoundMeta)
  );
}

export { getHreflangLinks };

function makeBreadcrumbSchema(origin: string, meta: SeoRouteMeta) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${origin}${meta.path === '/' ? '/' : meta.path}#breadcrumb`,
    itemListElement: meta.breadcrumbs.map((b, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: b.name,
      item: `${origin}${b.path === '/' ? '/' : b.path}`,
    })),
  };
}

function makeOrganizationEntity(origin: string) {
  return {
    '@type': ['Organization', 'ProfessionalService'],
    '@id': `${origin}/#organization`,
    name: BRAND_NAME,
    alternateName: 'Web by Aga Indonesia',
    url: `${origin}/id`,
    sameAs: [INSTAGRAM_URL, GOOGLE_BUSINESS_URL, PORTFOLIO_URL],
    logo: {
      '@type': 'ImageObject',
      url: `${origin}/web-by-aga-icon.png`,
      width: 512,
      height: 512,
    },
    image: `${origin}${OG_IMAGE_PATH}`,
    description:
      'Penyedia solusi digital dan jasa pembuatan website bisnis, profil usaha, katalog produk, dan aplikasi web dikelola langsung oleh Muhammad Aga Putra mulai Rp199.999.',
    founder: {
      '@type': 'Person',
      '@id': `${PORTFOLIO_URL}#person`,
      name: FOUNDER_NAME,
      url: PORTFOLIO_URL,
      sameAs: ['https://github.com/Apisikma123'],
      worksFor: { '@id': `${origin}/#organization` },
      knowsAbout: [
        'Jasa Pembuatan Website',
        'Website UMKM',
        'Website Company Profile',
        'Website Katalog Produk',
        'Aplikasi Web Custom',
        'React',
        'TypeScript',
      ],
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'sales',
      url: 'https://wa.me/6285169084136',
      availableLanguage: ['Indonesian', 'English'],
    },
    areaServed: [{ '@type': 'Country', name: 'Indonesia' }],
    knowsAbout: [
      'Jasa Pembuatan Website UMKM',
      'Jasa Website Company Profile',
      'Website Katalog Produk WhatsApp',
      'Landing Page Bisnis',
      'Aplikasi Web Custom',
    ],
    priceRange: 'Rp199.999 - Rp1.939.999',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Paket Jasa Pembuatan Website UMKM & Bisnis',
      itemListElement: pricingPackages.map((pkg) => {
        const bundle = getStandardBundle(pkg.id);
        return {
          '@type': 'Offer',
          name: `${pkg.name} (Bundling Siap Online Tahun Ke-1)`,
          description: pkg.summary,
          url: `${origin}/harga-pembuatan-website`,
          ...(pkg.startingFrom
            ? {
                priceSpecification: {
                  '@type': 'PriceSpecification',
                  minPrice: String(bundle.firstYearTotal),
                  priceCurrency: 'IDR',
                },
              }
            : {
                price: String(bundle.firstYearTotal),
                priceCurrency: 'IDR',
              }),
        };
      }),
    },
  };
}

function makeEnglishOrganizationEntity(origin: string) {
  return {
    '@type': ['Organization', 'ProfessionalService'],
    '@id': `${origin}/#organization`,
    name: BRAND_NAME,
    url: `${origin}/`,
    sameAs: [INSTAGRAM_URL, GOOGLE_BUSINESS_URL, PORTFOLIO_URL],
    logo: {
      '@type': 'ImageObject',
      url: `${origin}/web-by-aga-icon.png`,
      width: 512,
      height: 512,
    },
    image: `${origin}${OG_IMAGE_EN_PATH}`,
    description:
      'Independent Web Studio operated by Muhammad Aga Putra in Indonesia, building business websites, product catalogs, and custom web apps for remote English and USD inquiries (UTC+7).',
    founder: {
      '@type': 'Person',
      '@id': `${PORTFOLIO_URL}#person`,
      name: FOUNDER_NAME,
      url: PORTFOLIO_URL,
      sameAs: ['https://github.com/Apisikma123'],
      worksFor: { '@id': `${origin}/#organization` },
      knowsAbout: [
        'Web Development',
        'Business Websites',
        'Company Profile Websites',
        'Product Catalog Websites',
        'Custom Web Applications',
        'React',
        'TypeScript',
      ],
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'sales',
      url: 'https://wa.me/6285169084136',
      availableLanguage: ['English', 'Indonesian'],
    },
    areaServed: [{ '@type': 'Country', name: 'Indonesia' }],
    knowsAbout: [
      'Business Website Development',
      'Company Website Design',
      'B2B Product Catalog Websites',
      'Equipment Rental Websites',
      'Custom Web Applications',
    ],
    priceRange: '$349 - $2,499+',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Business Website Starting Packages (USD)',
      itemListElement: enPricingTiers.map((tier) => {
        const numericPrice = tier.startingPrice.replace(/[^0-9]/g, '');
        return {
          '@type': 'Offer',
          name: tier.name,
          description: tier.summary,
          ...(numericPrice ? { price: numericPrice, priceCurrency: 'USD' } : {}),
        };
      }),
    },
  };
}

function buildEnglishJsonLd(cleanPath: string, cleanOrigin: string, meta: SeoRouteMeta): string {
  const pageUrl = cleanPath === '/' ? `${cleanOrigin}/` : `${cleanOrigin}${cleanPath}`;

  if (meta.path === '/en/404' || cleanPath.startsWith('/en/demos/')) {
    return JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          '@id': `${pageUrl}#webpage`,
          url: pageUrl,
          name: meta.title,
          description: meta.description,
          inLanguage: 'en',
          isPartOf: { '@id': `${cleanOrigin}/#website-en` },
        },
      ],
    });
  }

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'WebSite',
      '@id': `${cleanOrigin}/#website-en`,
      url: `${cleanOrigin}/`,
      name: BRAND_NAME,
      inLanguage: 'en',
      description:
        'Independent Web Studio building business websites, product catalogs, and custom web applications from Indonesia with clear written scope.',
      publisher: { '@id': `${cleanOrigin}/#organization` },
    },
    makeEnglishOrganizationEntity(cleanOrigin),
  ];

  if (cleanPath === '/') {
    graph.push({
      '@type': 'WebPage',
      '@id': `${pageUrl}#webpage`,
      url: pageUrl,
      name: meta.title,
      description: meta.description,
      inLanguage: 'en',
      isPartOf: { '@id': `${cleanOrigin}/#website-en` },
      about: { '@id': `${cleanOrigin}/#organization` },
    });
    graph.push({
      '@type': 'FAQPage',
      '@id': `${pageUrl}#faq`,
      mainEntity: enHomeFaqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    });
    return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
  }

  if (cleanPath === '/en/about') {
    graph.push({
      '@type': 'AboutPage',
      '@id': `${pageUrl}#webpage`,
      url: pageUrl,
      name: meta.title,
      description: meta.description,
      inLanguage: 'en',
      isPartOf: { '@id': `${cleanOrigin}/#website-en` },
      mainEntity: { '@id': `${cleanOrigin}/#organization` },
      breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
    });
    graph.push(makeBreadcrumbSchema(cleanOrigin, meta));
    return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
  }

  if (
    cleanPath === '/en/services' ||
    cleanPath === '/en/work' ||
    cleanPath === '/en/pricing' ||
    cleanPath === '/en/process' ||
    cleanPath === '/en/inquiry' ||
    cleanPath === '/en/terms' ||
    cleanPath === '/en/privacy'
  ) {
    graph.push({
      '@type': cleanPath === '/en/inquiry' ? 'ContactPage' : cleanPath === '/en/services' || cleanPath === '/en/work' ? 'CollectionPage' : 'WebPage',
      '@id': `${pageUrl}#webpage`,
      url: pageUrl,
      name: meta.title,
      description: meta.description,
      inLanguage: 'en',
      isPartOf: { '@id': `${cleanOrigin}/#website-en` },
      breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
    });
    graph.push(makeBreadcrumbSchema(cleanOrigin, meta));
    if (cleanPath === '/en/pricing' || cleanPath === '/en/process') {
      const faqList = cleanPath === '/en/pricing' ? enPricingFaqs : enTrustFaqs;
      graph.push({
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: faqList.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      });
    }
    return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
  }

  const enService = getEnServiceByPath(cleanPath);
  if (enService) {
    graph.push({
      '@type': 'WebPage',
      '@id': `${pageUrl}#webpage`,
      url: pageUrl,
      name: meta.title,
      description: meta.description,
      inLanguage: 'en',
      isPartOf: { '@id': `${cleanOrigin}/#website-en` },
      breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
    });
    graph.push(makeBreadcrumbSchema(cleanOrigin, meta));
    graph.push({
      '@type': 'Service',
      '@id': `${pageUrl}#service`,
      name: enService.schemaName,
      description: enService.seoDescription,
      provider: { '@id': `${cleanOrigin}/#organization` },
      url: pageUrl,
    });
    graph.push({
      '@type': 'FAQPage',
      '@id': `${pageUrl}#faq`,
      mainEntity: enService.faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.a,
        },
      })),
    });
    return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
  }

  graph.push({
    '@type': 'WebPage',
    '@id': `${pageUrl}#webpage`,
    url: pageUrl,
    name: meta.title,
    description: meta.description,
    inLanguage: 'en',
    isPartOf: { '@id': `${cleanOrigin}/#website-en` },
  });
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
}

export function buildJsonLd(pathname: string, origin = DEFAULT_SITE_URL): string {
  const cleanOrigin = origin.replace(/\/+$/, '') || DEFAULT_SITE_URL;
  const cleanPath = normalizeRoutePath(pathname);
  const meta = getRouteSeo(cleanPath);

  if (isEnglishPath(cleanPath)) {
    return buildEnglishJsonLd(cleanPath, cleanOrigin, meta);
  }

  const pageUrl = `${cleanOrigin}${cleanPath === '/' ? '/' : cleanPath}`;

  if (cleanPath.startsWith('/demo/') || meta.path === '/404') {
    return JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          '@id': `${pageUrl}#webpage`,
          url: pageUrl,
          name: meta.title,
          description: meta.description,
          inLanguage: 'id-ID',
          isPartOf: { '@id': `${cleanOrigin}/#website` },
        },
      ],
    });
  }

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'WebSite',
      '@id': `${cleanOrigin}/#website`,
      url: `${cleanOrigin}/id`,
      name: BRAND_NAME,
      inLanguage: 'id-ID',
      description:
        'Solusi website bisnis, profil usaha, katalog produk, dan aplikasi web dikelola langsung oleh Muhammad Aga Putra mulai Rp199.999.',
      publisher: { '@id': `${cleanOrigin}/#organization` },
    },
    makeOrganizationEntity(cleanOrigin),
  ];

  if (cleanPath === '/id') {
    graph.push({
      '@type': 'WebPage',
      '@id': `${pageUrl}#webpage`,
      url: pageUrl,
      name: meta.title,
      description: meta.description,
      inLanguage: 'id-ID',
      isPartOf: { '@id': `${cleanOrigin}/#website` },
      about: { '@id': `${cleanOrigin}/#organization` },
    });
    graph.push({
      '@type': 'FAQPage',
      '@id': `${pageUrl}#faq`,
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.a,
        },
      })),
    });
    return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
  }

  const servicePage = getServicePageByPath(cleanPath);
  if (servicePage) {
    graph.push({
      '@type': 'WebPage',
      '@id': `${pageUrl}#webpage`,
      url: pageUrl,
      name: meta.title,
      description: meta.description,
      inLanguage: 'id-ID',
      isPartOf: { '@id': `${cleanOrigin}/#website` },
      breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
    });
    graph.push(makeBreadcrumbSchema(cleanOrigin, meta));
    graph.push({
      '@type': 'Service',
      '@id': `${pageUrl}#service`,
      name: servicePage.serviceSchemaName,
      description: servicePage.directAnswer,
      provider: { '@id': `${cleanOrigin}/#organization` },
      areaServed: { '@type': 'Country', name: 'Indonesia' },
      url: pageUrl,
    });
    graph.push({
      '@type': 'FAQPage',
      '@id': `${pageUrl}#faq`,
      mainEntity: servicePage.faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.a,
        },
      })),
    });
    return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
  }

  if (cleanPath === '/tentang') {
    graph.push({
      '@type': 'AboutPage',
      '@id': `${pageUrl}#webpage`,
      url: pageUrl,
      name: meta.title,
      description: meta.description,
      inLanguage: 'id-ID',
      isPartOf: { '@id': `${cleanOrigin}/#website` },
      mainEntity: { '@id': `${cleanOrigin}/#organization` },
      breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
    });
    graph.push(makeBreadcrumbSchema(cleanOrigin, meta));
    return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
  }

  if (cleanPath === '/harga-pembuatan-website') {
    graph.push({
      '@type': 'WebPage',
      '@id': `${pageUrl}#webpage`,
      url: pageUrl,
      name: meta.title,
      description: meta.description,
      inLanguage: 'id-ID',
      isPartOf: { '@id': `${cleanOrigin}/#website` },
      mainEntity: { '@id': `${cleanOrigin}/#organization` },
      breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
    });
    graph.push({
      '@type': 'FAQPage',
      '@id': `${pageUrl}#faq`,
      mainEntity: pricingFaqs.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      })),
    });
    graph.push(makeBreadcrumbSchema(cleanOrigin, meta));
    return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
  }

  if (cleanPath === '/panduan' || cleanPath === '/demo') {
    graph.push({
      '@type': 'CollectionPage',
      '@id': `${pageUrl}#webpage`,
      url: pageUrl,
      name: meta.title,
      description: meta.description,
      inLanguage: 'id-ID',
      isPartOf: { '@id': `${cleanOrigin}/#website` },
      breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
    });
    graph.push(makeBreadcrumbSchema(cleanOrigin, meta));
    return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
  }

  if (cleanPath.startsWith('/panduan/')) {
    const slug = cleanPath.replace('/panduan/', '');
    const guide = getGuideBySlug(slug);
    if (guide) {
      graph.push({
        '@type': 'Article',
        '@id': `${pageUrl}#article`,
        headline: guide.title,
        description: guide.seoDescription,
        inLanguage: 'id-ID',
        datePublished: guide.publishedAt,
        dateModified: guide.updatedAt,
        author: {
          '@type': 'Person',
          '@id': `${PORTFOLIO_URL}#person`,
          name: FOUNDER_NAME,
          url: PORTFOLIO_URL,
        },
        publisher: { '@id': `${cleanOrigin}/#organization` },
        mainEntityOfPage: pageUrl,
        image: `${cleanOrigin}${OG_ID_GUIDES_PATH}`,
      });
      graph.push(makeBreadcrumbSchema(cleanOrigin, meta));
      return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
    }
  }

  graph.push({
    '@type': 'WebPage',
    '@id': `${pageUrl}#webpage`,
    url: pageUrl,
    name: meta.title,
    description: meta.description,
    inLanguage: 'id-ID',
    isPartOf: { '@id': `${cleanOrigin}/#website` },
  });
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
}
