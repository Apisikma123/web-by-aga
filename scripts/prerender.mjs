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
  const jsonLd = mod.buildJsonLd(route.path, siteUrl);

  let html = template
    .replace('<div id="root"></div>', `<div id="root" data-prerendered="${route.path}">${appHtml}</div>`)
    .replace(/<title>[^<]*<\/title>/, `<title>${safeTitle}</title>`)
    .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${safeDesc}$2`)
    .replace(/(<meta\s+name="robots"\s+content=")[^"]*(")/, `$1${safeRobots}$2`)
    .replace(/(<meta\s+property="og:type"\s+content=")[^"]*(")/, `$1${route.ogType}$2`)
    .replace(/(<meta\s+property="og:title"\s+content=")[^"]*(")/, `$1${safeTitle}$2`)
    .replace(/(<meta\s+property="og:description"\s+content=")[^"]*(")/, `$1${safeDesc}$2`)
    .replace(/(<meta\s+name="twitter:title"\s+content=")[^"]*(")/, `$1${safeTitle}$2`)
    .replace(/(<meta\s+name="twitter:description"\s+content=")[^"]*(")/, `$1${safeDesc}$2`)
    .replace(
      /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
      `<script type="application/ld+json">${jsonLd}</script>`
    );

  if (siteUrl) {
    const absUrl = `${siteUrl}${route.path === '/' ? '/' : route.path}`;
    const absOg = `${siteUrl}/images/og-cover.jpg?v=3`;
    const canonicalHead =
      route.path === '/404'
        ? `  <meta property="og:image:secure_url" content="${absOg}" />\n  </head>`
        : `  <link rel="canonical" href="${absUrl}" />\n    <meta property="og:url" content="${absUrl}" />\n    <meta property="og:image:secure_url" content="${absOg}" />\n  </head>`;
    html = html
      .replace('</head>', canonicalHead)
      .replace(/content="\/images\/og-cover\.jpg(?:\?v=\d+)?"/g, `content="${absOg}"`);
  }

  const dest = join(distDir, route.outFile);
  mkdirSync(dirname(dest), { recursive: true });
  writeFileSync(dest, html, 'utf8');
}

if (siteUrl) {
  const today = new Date().toISOString().slice(0, 10);
  const indexableRoutes = routes.filter((r) => r.sitemapPriority !== null);
  const urlEntries = indexableRoutes
    .map(
      (r) =>
        `  <url>\n    <loc>${siteUrl}${r.path === '/' ? '/' : r.path}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${r.sitemapPriority}</priority>\n  </url>`
    )
    .join('\n');
  writeFileSync(
    join(distDir, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlEntries}\n</urlset>\n`,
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
