import { faqs, pricingFaqs } from './content';
import { guideArticles, getGuideBySlug } from './guides';
import { portfolioItems } from './portfolio';
import { pricingPackages } from './pricing';
import { getStandardBundle } from '../lib/calculator';
import { getServicePageByPath, servicePages } from './servicePages';

export const DEFAULT_SITE_URL = 'https://web-by-aga.vercel.app';
export const PORTFOLIO_URL = 'https://porto-aga.vercel.app/';
export const BRAND_NAME = 'Web by Aga';
export const FOUNDER_NAME = 'Muhammad Aga Putra';
export const OG_IMAGE_PATH = '/images/og-cover.jpg?v=3';

export interface SeoRouteMeta {
  readonly path: string;
  readonly outFile: string;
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

export const localMedanFaqs = [
  {
    q: 'Apakah Web by Aga melayani jasa pembuatan website di Medan dan Sumatera Utara?',
    a: 'Ya. Pendiri Web by Aga (Muhammad Aga Putra) berbasis di Medan, Sumatera Utara, dengan pengalaman pembaruan situs perusahaan B2B di Medan (PT. Waja Mulia Indah) serta pengembangan portal sistem institusi di Medan/Deli Serdang. Seluruh konsultasi, review desain, dan serah terima berjalan terstruktur secara online tanpa biaya survei tambahan.',
  },
  {
    q: 'Apakah Web by Aga memiliki kantor fisik untuk kunjungan tanpa janji temu?',
    a: 'Web by Aga beroperasi secara independen berbasis layanan online/remote dari Medan tanpa membuka kantor walk-in ritel. Diskusi kebutuhan, pengiriman materi, pratinjau draf, dan garansi bug 14 hari kalender ditangani langsung melalui WhatsApp resmi.',
  },
  {
    q: 'Berapa harga pembuatan website untuk usaha dan perusahaan di Medan?',
    a: 'Harga resmi Web by Aga sama di seluruh Indonesia: Website Mini Rp200.000 siap online tahun pertama, Menu Digital + QR Rp290.000, Booking WhatsApp Lite Rp390.000, Profil Usaha Rp490.000, Website Portofolio Rp490.000, Katalog Produk Rp540.000, Kost & Rental Rp540.000, Paket Digital Lengkap Rp700.000, dan Custom Web Application mulai Rp1.940.000.',
  },
  {
    q: 'Apakah klien di Medan mendapatkan hak milik domain dan source code penuh?',
    a: 'Ya. Domain (.my.id, .com, .id, atau .co.id) didaftarkan atas nama usaha Anda dan source code/file website diserahkan lengkap setelah pelunasan 100%, disertai garansi perbaikan bug teknis 14 hari kalender.',
  },
] as const;

const homeMeta: SeoRouteMeta = {
  path: '/',
  outFile: 'index.html',
  title: 'Web by Aga | Solusi Website & Sistem Digital Bisnis Indonesia',
  description:
    'Penyedia solusi website perusahaan, profil usaha, katalog produk, dan aplikasi web bisnis oleh Muhammad Aga Putra. Terstruktur sesuai kebutuhan usaha, paket mulai Rp200.000.',
  robots: INDEX_ROBOTS,
  sitemapPriority: '1.0',
  ogType: 'website',
  breadcrumbs: [{ name: 'Beranda', path: '/' }],
};

const staticCorePages: readonly SeoRouteMeta[] = [
  homeMeta,
  ...servicePages.map(
    (sp): SeoRouteMeta => ({
      path: sp.path,
      outFile: `${sp.path.slice(1)}/index.html`,
      title: sp.seoTitle,
      description: sp.seoDescription,
      robots: INDEX_ROBOTS,
      sitemapPriority: '0.9',
      ogType: 'website',
      breadcrumbs: [
        { name: 'Beranda', path: '/' },
        { name: sp.navLabel, path: sp.path },
      ],
    })
  ),
  {
    path: '/harga-pembuatan-website',
    outFile: 'harga-pembuatan-website/index.html',
    title: 'Harga & Biaya Pembuatan Website Transparan | Web by Aga',
    description:
      'Daftar harga dan biaya pembuatan website Web by Aga: Website Mini Rp200.000, Profil Usaha Rp490.000, Katalog Rp540.000, Digital Lengkap Rp700.000, DP 50% jasa.',
    robots: INDEX_ROBOTS,
    sitemapPriority: '0.9',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Beranda', path: '/' },
      { name: 'Harga Pembuatan Website', path: '/harga-pembuatan-website' },
    ],
  },
  {
    path: '/jasa-website-medan',
    outFile: 'jasa-website-medan/index.html',
    title: 'Jasa Pembuatan Website Medan & Sumatera Utara | Web by Aga',
    description:
      'Jasa pembuatan website dan web developer di Medan & Sumatera Utara oleh Muhammad Aga Putra. Mulai Rp200.000 siap online tahun pertama, sekali bayar jasa.',
    robots: INDEX_ROBOTS,
    sitemapPriority: '0.8',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Beranda', path: '/' },
      { name: 'Jasa Website Medan', path: '/jasa-website-medan' },
    ],
  },
  {
    path: '/tentang',
    outFile: 'tentang/index.html',
    title: 'Tentang Web by Aga & Portfolio Klien | Muhammad Aga Putra',
    description:
      'Profil Web by Aga oleh Muhammad Aga Putra: studio pengembangan website UMKM & B2B Indonesia dengan proyek klien aktif terverifikasi dan harga transparan.',
    robots: INDEX_ROBOTS,
    sitemapPriority: '0.8',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Beranda', path: '/' },
      { name: 'Tentang Web by Aga', path: '/tentang' },
    ],
  },
  {
    path: '/panduan',
    outFile: 'panduan/index.html',
    title: 'Panduan Website UMKM, Harga & Katalog Online | Web by Aga',
    description:
      'Kumpulan panduan praktis memilih website UMKM, perbandingan Website Mini vs Company Profile, katalog WhatsApp, serta rincian biaya domain dan hosting.',
    robots: INDEX_ROBOTS,
    sitemapPriority: '0.8',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Beranda', path: '/' },
      { name: 'Panduan Website UMKM', path: '/panduan' },
    ],
  },
  ...guideArticles.map(
    (g): SeoRouteMeta => ({
      path: `/panduan/${g.slug}`,
      outFile: `panduan/${g.slug}/index.html`,
      title: g.seoTitle,
      description: g.seoDescription,
      robots: INDEX_ROBOTS,
      sitemapPriority: '0.7',
      ogType: 'article',
      breadcrumbs: [
        { name: 'Beranda', path: '/' },
        { name: 'Panduan', path: '/panduan' },
        { name: g.title, path: `/panduan/${g.slug}` },
      ],
    })
  ),
];

const demoRoutes: readonly SeoRouteMeta[] = portfolioItems.map((item) => ({
  path: item.demoPath,
  outFile: `${item.demoPath.slice(1)}/index.html`,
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
  title: 'Halaman Tidak Ditemukan (404) | Web by Aga',
  description: 'Halaman yang Anda cari tidak tersedia. Kembali ke beranda atau lihat daftar layanan pembuatan website Web by Aga.',
  robots: NOINDEX_ROBOTS,
  sitemapPriority: null,
  ogType: 'website',
  breadcrumbs: [{ name: 'Beranda', path: '/' }],
};

export const prerenderRoutes: readonly SeoRouteMeta[] = [...staticCorePages, ...demoRoutes, notFoundMeta];

export function normalizeRoutePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  return pathname.replace(/\/+$/, '') || '/';
}

export function getRouteSeo(pathname: string): SeoRouteMeta {
  const clean = normalizeRoutePath(pathname);
  return prerenderRoutes.find((r) => r.path === clean) ?? notFoundMeta;
}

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
    logo: {
      '@type': 'ImageObject',
      url: `${origin}/web-by-aga-icon.png`,
      width: 512,
      height: 512,
    },
    image: `${origin}${OG_IMAGE_PATH}`,
    description:
      'Penyedia solusi digital dan jasa pembuatan website perusahaan, profil usaha, katalog produk, dan aplikasi web di Indonesia dengan paket transparan mulai Rp200.000.',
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

export function buildJsonLd(pathname: string, origin = DEFAULT_SITE_URL): string {
  const cleanOrigin = origin.replace(/\/+$/, '') || DEFAULT_SITE_URL;
  const cleanPath = normalizeRoutePath(pathname);
  const meta = getRouteSeo(cleanPath);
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
        'Beyond Websites. We Build Business Solutions: solusi website perusahaan, profil usaha, katalog produk, dan sistem web bisnis di Indonesia mulai Rp200.000.',
      publisher: { '@id': `${cleanOrigin}/#organization` },
    },
    makeOrganizationEntity(cleanOrigin),
  ];

  if (cleanPath === '/') {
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

  if (cleanPath === '/jasa-website-medan') {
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
      name: 'Jasa Pembuatan Website Medan & Sumatera Utara',
      description: meta.description,
      provider: { '@id': `${cleanOrigin}/#organization` },
      areaServed: [
        { '@type': 'City', name: 'Medan' },
        { '@type': 'AdministrativeArea', name: 'Sumatera Utara' },
      ],
      url: pageUrl,
    });
    graph.push({
      '@type': 'FAQPage',
      '@id': `${pageUrl}#faq`,
      mainEntity: localMedanFaqs.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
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
