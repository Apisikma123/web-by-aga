import { faqs, pricingFaqs } from './content';
import { enServices, getEnServiceByPath } from './en/services';
import { enConceptDemos } from './en/site';
import { guideArticles, getGuideBySlug } from './guides';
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
export const OG_IMAGE_PATH = '/images/og-cover.jpg?v=3';
export const OG_IMAGE_EN_PATH = '/images/og-cover-en.jpg?v=1';

export interface SeoRouteMeta {
  readonly path: string;
  readonly outFile: string;
  readonly lang: SiteLocale;
  readonly ogLocale: 'id_ID' | 'en_US';
  readonly ogImageAlt: string;
  readonly title: string;
  readonly description: string;
  readonly robots: string;
  readonly sitemapPriority: string | null;
  readonly ogType: 'website' | 'article';
  readonly breadcrumbs: readonly { readonly name: string; readonly path: string }[];
}

const INDEX_ROBOTS = 'index, follow, max-image-preview:large, max-snippet:-1';
const DEMO_ROBOTS = 'noindex, follow';
const NOINDEX_ROBOTS = 'noindex, nofollow';

const ID_OG_ALT = 'Web by Aga: Jasa Pembuatan Website UMKM & Bisnis Indonesia';
const EN_OG_ALT = 'Web by Aga: Global Web Development Studio for Businesses Across All Industries';

const homeMeta: SeoRouteMeta = {
  path: '/id',
  outFile: 'id/index.html',
  lang: 'id',
  ogLocale: 'id_ID',
  ogImageAlt: ID_OG_ALT,
  title: 'Web by Aga | Jasa Pembuatan Website Bisnis & Solusi Digital',
  description:
    'Jasa pembuatan website bisnis dan perusahaan, katalog produk, serta aplikasi web oleh Muhammad Aga Putra. Solusi sesuai kendala usaha, mulai Rp200.000.',
  robots: INDEX_ROBOTS,
  sitemapPriority: '1.0',
  ogType: 'website',
  breadcrumbs: [{ name: 'Beranda', path: '/id' }],
};

const staticCorePages: readonly SeoRouteMeta[] = [
  homeMeta,
  ...servicePages.map(
    (sp): SeoRouteMeta => ({
      path: sp.path,
      outFile: `${sp.path.slice(1)}/index.html`,
      lang: 'id',
      ogLocale: 'id_ID',
      ogImageAlt: ID_OG_ALT,
      title: sp.seoTitle,
      description: sp.seoDescription,
      robots: INDEX_ROBOTS,
      sitemapPriority: '0.9',
      ogType: 'website',
      breadcrumbs: [
        { name: 'Beranda', path: '/id' },
        { name: sp.navLabel, path: sp.path },
      ],
    })
  ),
  {
    path: '/harga-pembuatan-website',
    outFile: 'harga-pembuatan-website/index.html',
    lang: 'id',
    ogLocale: 'id_ID',
    ogImageAlt: ID_OG_ALT,
    title: 'Harga & Biaya Pembuatan Website Transparan | Web by Aga',
    description:
      'Daftar harga dan biaya pembuatan website Web by Aga: Website Mini Rp200.000, Profil Usaha Rp490.000, Katalog Rp540.000, Digital Lengkap Rp700.000, bayar 50/50.',
    robots: INDEX_ROBOTS,
    sitemapPriority: '0.9',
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
    ogImageAlt: ID_OG_ALT,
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
    path: '/panduan',
    outFile: 'panduan/index.html',
    lang: 'id',
    ogLocale: 'id_ID',
    ogImageAlt: ID_OG_ALT,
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
    ogImageAlt: ID_OG_ALT,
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
    ogImageAlt: ID_OG_ALT,
    title: 'Syarat & Ketentuan Penggunaan Situs (Draf) | Web by Aga',
    description:
      'Draf ketentuan penggunaan situs web-by-aga.vercel.app: status demo konsep, hak cipta konten publikasi, tautan eksternal, dan konsultasi non-mengikat.',
    robots: INDEX_ROBOTS,
    sitemapPriority: '0.4',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Beranda', path: '/id' },
      { name: 'Syarat & Ketentuan', path: '/id/terms' },
    ],
  },
  {
    path: '/id/privacy',
    outFile: 'id/privacy/index.html',
    lang: 'id',
    ogLocale: 'id_ID',
    ogImageAlt: ID_OG_ALT,
    title: 'Kebijakan Privasi Website (Draf) | Web by Aga',
    description:
      'Draf kebijakan privasi yang menjelaskan praktik data aktual di Web by Aga: penyusunan brief di browser, pengalihan manual ke WhatsApp, log hosting, analitik opsional, dan permintaan data.',
    robots: INDEX_ROBOTS,
    sitemapPriority: '0.4',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Beranda', path: '/id' },
      { name: 'Kebijakan Privasi', path: '/id/privacy' },
    ],
  },
  ...guideArticles.map(
    (g): SeoRouteMeta => ({
      path: `/panduan/${g.slug}`,
      outFile: `panduan/${g.slug}/index.html`,
      lang: 'id',
      ogLocale: 'id_ID',
      ogImageAlt: ID_OG_ALT,
      title: g.seoTitle,
      description: g.seoDescription,
      robots: INDEX_ROBOTS,
      sitemapPriority: '0.7',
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
    ogImageAlt: EN_OG_ALT,
    title: 'Web by Aga | Independent Web Developer Studio by Muhammad Aga Putra',
    description:
      'Independent web development studio operated by Muhammad Aga Putra in Indonesia. Clear websites, catalogs, and custom web apps for businesses worldwide across industries.',
    robots: INDEX_ROBOTS,
    sitemapPriority: '1.0',
    ogType: 'website',
    breadcrumbs: [{ name: 'Home', path: '/' }],
  },
  {
    path: '/en/work',
    outFile: 'en/work/index.html',
    lang: 'en',
    ogLocale: 'en_US',
    ogImageAlt: EN_OG_ALT,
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
    ogImageAlt: EN_OG_ALT,
    title: 'USD Pricing & Included Scope | Web by Aga',
    description:
      'Clear USD starting prices from $350 (Launch) to $1,100 (Product Catalog & RFQ) and Custom Web Apps from $2,500 — scope confirmed in writing before starting.',
    robots: INDEX_ROBOTS,
    sitemapPriority: '0.9',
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
    ogImageAlt: EN_OG_ALT,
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
    ogImageAlt: EN_OG_ALT,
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
    ogImageAlt: EN_OG_ALT,
    title: 'Website Terms of Use (Draft) | Web by Aga',
    description:
      'Draft terms governing public use of web-by-aga.vercel.app: interactive concept demos, published website intellectual property, external links, and non-binding inquiries.',
    robots: INDEX_ROBOTS,
    sitemapPriority: '0.4',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Website Terms of Use (Draft)', path: '/en/terms' },
    ],
  },
  {
    path: '/en/privacy',
    outFile: 'en/privacy/index.html',
    lang: 'en',
    ogLocale: 'en_US',
    ogImageAlt: EN_OG_ALT,
    title: 'Website Privacy Notice (Draft) | Web by Aga',
    description:
      'Draft privacy notice explaining actual data handling on Web by Aga: browser-only brief preparation, manual WhatsApp handoff, hosting logs, optional analytics, and data requests.',
    robots: INDEX_ROBOTS,
    sitemapPriority: '0.4',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Website Privacy Notice (Draft)', path: '/en/privacy' },
    ],
  },
  ...enConceptDemos.map(
    (demo): SeoRouteMeta => ({
      path: demo.demoPath,
      outFile: `${demo.demoPath.slice(1)}/index.html`,
      lang: 'en',
      ogLocale: 'en_US',
      ogImageAlt: EN_OG_ALT,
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
    ogImageAlt: EN_OG_ALT,
    title: 'About Web by Aga | Global Web Development Studio',
    description:
      'About Web by Aga by Muhammad Aga Putra: a global independent web development studio building business websites, catalogs, ecommerce, and custom web apps remotely from Indonesia.',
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
    ogImageAlt: EN_OG_ALT,
    title: 'Global Web Development Services & Solution Categories | Web by Aga',
    description:
      'Ten business web solution categories from landing pages, corporate sites, catalogs, portfolios, booking, and ecommerce to specialized B2B/industrial and custom web applications.',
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
      ogImageAlt: EN_OG_ALT,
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
  ogImageAlt: ID_OG_ALT,
  title: `${item.brand} | Demo ${item.category} | Web by Aga`,
  description: `Demo konsep ${item.brand} untuk ${item.fitsBusinesses}. Contoh struktur website dari studio Web by Aga.`,
  robots: DEMO_ROBOTS,
  sitemapPriority: null,
  ogType: 'website',
  breadcrumbs: [
    { name: 'Beranda', path: '/' },
    { name: `Demo ${item.brand}`, path: item.demoPath },
  ],
}));

export const notFoundMeta: SeoRouteMeta = {
  path: '/404',
  outFile: '404.html',
  lang: 'id',
  ogLocale: 'id_ID',
  ogImageAlt: ID_OG_ALT,
  title: 'Halaman Tidak Ditemukan (404) | Web by Aga',
  description: 'Halaman yang Anda cari tidak tersedia. Kembali ke beranda atau lihat daftar layanan pembuatan website Web by Aga.',
  robots: NOINDEX_ROBOTS,
  sitemapPriority: null,
  ogType: 'website',
  breadcrumbs: [{ name: 'Beranda', path: '/' }],
};

export const enNotFoundMeta: SeoRouteMeta = {
  path: '/en/404',
  outFile: 'en/404.html',
  lang: 'en',
  ogLocale: 'en_US',
  ogImageAlt: EN_OG_ALT,
  title: 'Page Not Found (404) | Web by Aga',
  description: 'The requested page could not be found. Return to the English homepage or browse Web by Aga services.',
  robots: NOINDEX_ROBOTS,
  sitemapPriority: null,
  ogType: 'website',
  breadcrumbs: [{ name: 'Home', path: '/en' }],
};

export const prerenderRoutes: readonly SeoRouteMeta[] = [
  ...staticCorePages,
  ...englishCorePages,
  ...demoRoutes,
  notFoundMeta,
  enNotFoundMeta,
];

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
    url: `${origin}/`,
    sameAs: [INSTAGRAM_URL, GOOGLE_BUSINESS_URL],
    logo: {
      '@type': 'ImageObject',
      url: `${origin}/web-by-aga-icon.png`,
      width: 512,
      height: 512,
    },
    image: `${origin}${OG_IMAGE_PATH}`,
    description:
      'penyedia solusi digital dan jasa pembuatan website bisnis, profil usaha, katalog produk, dan aplikasi web dikelola langsung oleh Muhammad Aga Putra mulai Rp200.000.',
    founder: {
      '@type': 'Person',
      '@id': `${PORTFOLIO_URL}#person`,
      name: FOUNDER_NAME,
      url: PORTFOLIO_URL,
      sameAs: ['https://github.com/Apisikma123'],
      worksFor: { '@id': `${origin}/#organization` },
    },
    areaServed: {
      '@type': 'Country',
      name: 'Indonesia',
    },
    priceRange: 'Rp200.000 - Rp1.940.000',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Paket Jasa Pembuatan Website UMKM & Bisnis',
      itemListElement: pricingPackages.map((pkg) => {
        const bundle = getStandardBundle(pkg.id);
        return {
          '@type': 'Offer',
          name: `${pkg.name} (Bundling Siap Online Tahun Ke-1)`,
          description: pkg.summary,
          price: String(bundle.firstYearTotal),
          priceCurrency: 'IDR',
        };
      }),
    },
  };
}

function makeEnglishOrganizationEntity(origin: string) {
  return {
    '@type': ['Organization', 'ProfessionalService'],
    '@id': `${origin}/en#organization`,
    name: BRAND_NAME,
    url: `${origin}/en`,
    sameAs: [INSTAGRAM_URL, GOOGLE_BUSINESS_URL],
    logo: {
      '@type': 'ImageObject',
      url: `${origin}/web-by-aga-icon.png`,
      width: 512,
      height: 512,
    },
    image: `${origin}${OG_IMAGE_PATH}`,
    description:
      'Independent Web Studio operated by Muhammad Aga Putra, based in Indonesia, building business websites, product catalogs, ecommerce, and custom web apps for businesses worldwide.',
    founder: {
      '@type': 'Person',
      '@id': `${PORTFOLIO_URL}#person`,
      name: FOUNDER_NAME,
      url: PORTFOLIO_URL,
      sameAs: ['https://github.com/Apisikma123'],
      worksFor: { '@id': `${origin}/en#organization` },
    },
  };
}

function buildEnglishJsonLd(cleanPath: string, cleanOrigin: string, meta: SeoRouteMeta): string {
  const pageUrl = `${cleanOrigin}${cleanPath}`;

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
          isPartOf: { '@id': `${cleanOrigin}/en#website` },
        },
      ],
    });
  }

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'WebSite',
      '@id': `${cleanOrigin}/en#website`,
      url: `${cleanOrigin}/en`,
      name: BRAND_NAME,
      inLanguage: 'en',
      description:
        'Global Web Development Studio building websites, product catalogs, ecommerce, and custom web applications around business objectives worldwide.',
      publisher: { '@id': `${cleanOrigin}/en#organization` },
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
      isPartOf: { '@id': `${cleanOrigin}/en#website` },
      about: { '@id': `${cleanOrigin}/en#organization` },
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
      isPartOf: { '@id': `${cleanOrigin}/en#website` },
      mainEntity: { '@id': `${cleanOrigin}/en#organization` },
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
      isPartOf: { '@id': `${cleanOrigin}/en#website` },
      breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
    });
    graph.push(makeBreadcrumbSchema(cleanOrigin, meta));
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
      isPartOf: { '@id': `${cleanOrigin}/en#website` },
      breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
    });
    graph.push(makeBreadcrumbSchema(cleanOrigin, meta));
    graph.push({
      '@type': 'Service',
      '@id': `${pageUrl}#service`,
      name: enService.schemaName,
      description: enService.seoDescription,
      provider: { '@id': `${cleanOrigin}/en#organization` },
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
    isPartOf: { '@id': `${cleanOrigin}/en#website` },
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
      url: `${cleanOrigin}/`,
      name: BRAND_NAME,
      inLanguage: 'id-ID',
      description:
        'Solusi website bisnis, profil usaha, katalog produk, dan aplikasi web dikelola langsung oleh Muhammad Aga Putra mulai Rp200.000.',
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

  if (cleanPath === '/panduan') {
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
        image: `${cleanOrigin}${OG_IMAGE_PATH}`,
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
