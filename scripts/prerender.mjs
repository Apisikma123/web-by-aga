import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';

const root = process.cwd();
const distDir = join(root, 'dist');
const ssrDir = join(root, 'dist-ssr');
const rawSiteUrl =
  process.env.VITE_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : '') ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : '') ||
  process.env.URL ||
  process.env.CF_PAGES_URL ||
  '';

function normalizeOrigin(candidate) {
  if (!candidate) return '';
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return '';
    return parsed.origin;
  } catch {
    return '';
  }
}

function escapeAttr(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

const siteUrl = normalizeOrigin(rawSiteUrl) || 'https://web-by-aga.vercel.app';

await build({
  build: {
    ssr: 'src/entry-server.tsx',
    outDir: 'dist-ssr',
    emptyOutDir: true,
    minify: false,
  },
  logLevel: 'silent',
});

const mod = await import(pathToFileURL(join(ssrDir, 'entry-server.js')).href);
const template = readFileSync(join(distDir, 'index.html'), 'utf8');
const routes = mod.prerenderRoutes;

for (const route of routes) {
  const appHtml = mod.render(route.path);
  const safeTitle = escapeAttr(route.title);
  const safeDesc = escapeAttr(route.description);
  const safeRobots = escapeAttr(route.robots);
  const safeOgAlt = escapeAttr(route.ogImageAlt);
  const jsonLd = mod.buildJsonLd(route.path, siteUrl);
  const isNotFound = route.path === '/404' || route.path === '/en/404';

  let html = template
    .replace(/<html\s+lang="[^"]*">/, () => `<html lang="${route.lang}">`)
    .replace('<div id="root"></div>', () => `<div id="root" data-prerendered="${route.path}">${appHtml}</div>`)
    .replace(/<title>[^<]*<\/title>/, () => `<title>${safeTitle}</title>`)
    .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, (_, a, b) => `${a}${safeDesc}${b}`)
    .replace(/(<meta\s+name="robots"\s+content=")[^"]*(")/, (_, a, b) => `${a}${safeRobots}${b}`)
    .replace(/(<meta\s+property="og:type"\s+content=")[^"]*(")/, (_, a, b) => `${a}${route.ogType}${b}`)
    .replace(/(<meta\s+property="og:locale"\s+content=")[^"]*(")/, (_, a, b) => `${a}${route.ogLocale}${b}`)
    .replace(/(<meta\s+property="og:title"\s+content=")[^"]*(")/, (_, a, b) => `${a}${safeTitle}${b}`)
    .replace(/(<meta\s+property="og:description"\s+content=")[^"]*(")/, (_, a, b) => `${a}${safeDesc}${b}`)
    .replace(/(<meta\s+property="og:image:alt"\s+content=")[^"]*(")/, (_, a, b) => `${a}${safeOgAlt}${b}`)
    .replace(/(<meta\s+name="twitter:title"\s+content=")[^"]*(")/, (_, a, b) => `${a}${safeTitle}${b}`)
    .replace(/(<meta\s+name="twitter:description"\s+content=")[^"]*(")/, (_, a, b) => `${a}${safeDesc}${b}`)
    .replace(
      /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
      () => `<script type="application/ld+json">${jsonLd}</script>`
    );

  if (siteUrl) {
    const absUrl = `${siteUrl}${route.path === '/' ? '/' : route.path}`;
    const absOg = `${siteUrl}${route.ogImage}`;
    const alternates = isNotFound ? [] : mod.getHreflangLinks(route.path);
    const hreflangTags = alternates
      .map(
        (alt) =>
          `    <link rel="alternate" hreflang="${alt.hrefLang}" href="${siteUrl}${alt.path === '/' ? '/' : alt.path}" />`
      )
      .join('\n');

    const headAdditions = isNotFound
      ? `    <meta property="og:image:secure_url" content="${absOg}" />\n  </head>`
      : [
          `    <link rel="canonical" href="${absUrl}" />`,
          hreflangTags,
          `    <meta property="og:url" content="${absUrl}" />`,
          `    <meta property="og:image:secure_url" content="${absOg}" />`,
          '  </head>',
        ]
          .filter(Boolean)
          .join('\n');

    html = html
      .replace('</head>', headAdditions)
      .replace(/content="\/images\/og-cover\.jpg(?:\?v=\d+)?"/g, `content="${absOg}"`);
  }

  const dest = join(distDir, route.outFile);
  mkdirSync(dirname(dest), { recursive: true });
  writeFileSync(dest, html, 'utf8');
}

if (siteUrl) {
  const rootRedirectHtml = template
    .replace(/(<meta\s+name="robots"\s+content=")[^"]*(")/, (_, a, b) => `${a}noindex, follow${b}`)
    .replace(
      '</head>',
      `    <link rel="canonical" href="${siteUrl}/id" />\n  </head>`
    );
  writeFileSync(join(distDir, 'index.html'), rootRedirectHtml, 'utf8');

  const today = new Date().toISOString().slice(0, 10);
  const indexableRoutes = routes.filter((r) => r.sitemapPriority !== null);
  const urlEntries = indexableRoutes
    .map((r) => {
      const alternates = mod.getHreflangLinks(r.path);
      const altLines = alternates
        .map(
          (alt) =>
            `    <xhtml:link rel="alternate" hreflang="${alt.hrefLang}" href="${siteUrl}${alt.path === '/' ? '/' : alt.path}" />`
        )
        .join('\n');
      return [
        '  <url>',
        `    <loc>${siteUrl}${r.path === '/' ? '/' : r.path}</loc>`,
        altLines,
        `    <lastmod>${today}</lastmod>`,
        `    <priority>${r.sitemapPriority}</priority>`,
        '  </url>',
      ]
        .filter(Boolean)
        .join('\n');
    })
    .join('\n');
  writeFileSync(
    join(distDir, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urlEntries}\n</urlset>\n`,
    'utf8'
  );
  writeFileSync(
    join(distDir, 'robots.txt'),
    [
      'User-agent: *',
      'Allow: /',
      '',
      'User-agent: Googlebot',
      'Allow: /',
      '',
      'User-agent: Bingbot',
      'Allow: /',
      '',
      'User-agent: OAI-SearchBot',
      'Allow: /',
      '',
      'User-agent: GPTBot',
      'Disallow: /',
      '',
      `Sitemap: ${siteUrl}/sitemap.xml`,
      '',
    ].join('\n'),
    'utf8'
  );
}

rmSync(ssrDir, { recursive: true, force: true });
const indexedCount = routes.filter((r) => r.sitemapPriority !== null).length;
console.log(
  `Prerendered ${routes.length} routes (${indexedCount} in sitemap.xml, external cached CSS) -> ${siteUrl}`
);
