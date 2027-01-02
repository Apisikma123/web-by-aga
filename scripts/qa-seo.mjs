import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { spawn } from 'node:child_process';
import { join, relative, resolve } from 'node:path';

const repo = resolve(process.cwd());
const dist = join(repo, 'dist');
const origin = 'https://web-by-aga.vercel.app';
const errors = [];
const checks = [];

function record(name, ok, detail = '') {
  checks.push({ name, ok, detail });
  if (!ok) errors.push(`[${name}] ${detail}`);
}

function readDist(rel) {
  return readFileSync(join(dist, rel), 'utf8');
}

function walkFiles(dir, extRe) {
  const out = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkFiles(p, extRe));
    else if (extRe.test(entry.name)) out.push(p);
  }
  return out;
}

function parseHtmlMeta(html) {
  const lang = (html.match(/<html\s+lang="([^"]+)"/) || [])[1] || '';
  const title = (html.match(/<title>([^<]+)<\/title>/) || [])[1] || '';
  const desc = (html.match(/<meta\s+name="description"\s+content="([^"]+)"/) || [])[1] || '';
  const robots = (html.match(/<meta\s+name="robots"\s+content="([^"]+)"/) || [])[1] || '';
  const canonical = (html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/) || [])[1] || '';
  const ogLocale = (html.match(/<meta\s+property="og:locale"\s+content="([^"]+)"/) || [])[1] || '';
  const ogUrl = (html.match(/<meta\s+property="og:url"\s+content="([^"]+)"/) || [])[1] || '';
  const ogTitle = (html.match(/<meta\s+property="og:title"\s+content="([^"]+)"/) || [])[1] || '';
  const ogDesc = (html.match(/<meta\s+property="og:description"\s+content="([^"]+)"/) || [])[1] || '';
  const ogImg = (html.match(/<meta\s+property="og:image"\s+content="([^"]+)"/) || [])[1] || '';
  const twTitle = (html.match(/<meta\s+name="twitter:title"\s+content="([^"]+)"/) || [])[1] || '';
  const twDesc = (html.match(/<meta\s+name="twitter:description"\s+content="([^"]+)"/) || [])[1] || '';
  const h1 = ((html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1] || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const hreflangs = [...html.matchAll(/<link\s+rel="alternate"\s+hreflang="([^"]+)"\s+href="([^"]+)"/g)].map(
    (m) => ({ hl: m[1], href: m[2] })
  );
  const ldRaw = (html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/) || [])[1] || '';
  const hasPrerenderContent = /<div id="root"[^>]*>[\s\S]{200,}<\/div>/.test(html);
  return {
    lang,
    title,
    desc,
    robots,
    canonical,
    ogLocale,
    ogUrl,
    ogTitle,
    ogDesc,
    ogImg,
    twTitle,
    twDesc,
    h1,
    hreflangs,
    ldRaw,
    hasPrerenderContent,
  };
}

// Collect prerendered routes (skip Google verification file)
const allHtmlAbs = walkFiles(dist, /\.html$/);
const routeMap = new Map();
for (const abs of allHtmlAbs) {
  const rel = relative(dist, abs).replace(/\\/g, '/');
  if (/^google[a-f0-9]+\.html$/i.test(rel)) continue;
  if (rel === 'index.html') routeMap.set('/', rel);
  else if (rel === '404.html') routeMap.set('/404', rel);
  else if (rel === 'en/404.html') routeMap.set('/en/404', rel);
  else if (rel.endsWith('/index.html')) routeMap.set('/' + rel.slice(0, -'/index.html'.length), rel);
}

// 1. Prerendered route count & dual homepage checks (/ EN + /id ID)
const rootMeta = parseHtmlMeta(readDist('index.html'));
const idHomeMeta = parseHtmlMeta(readDist('id/index.html'));
record(
  'prerender_routes',
  routeMap.size >= 67 &&
    rootMeta.lang === 'en' &&
    rootMeta.canonical === `${origin}/` &&
    rootMeta.robots.startsWith('index, follow') &&
    rootMeta.hasPrerenderContent &&
    idHomeMeta.lang === 'id' &&
    idHomeMeta.canonical === `${origin}/id` &&
    idHomeMeta.robots.startsWith('index, follow') &&
    idHomeMeta.hasPrerenderContent,
  `routes=${routeMap.size}, rootLang=${rootMeta.lang}, rootCanonical=${rootMeta.canonical}, rootRobots=${rootMeta.robots}, idLang=${idHomeMeta.lang}, idCanonical=${idHomeMeta.canonical}`
);

// 2. Per-route SEO: lang, canonical, title, desc, OG/Twitter, JSON-LD, prerendered HTML, currency isolation
const titles = new Map();
const descs = new Map();
const hreflangGraph = new Map();
const perRouteFailures = [];
const currencyLeaks = [];
const soft404Failures = [];
const heroPreloadFailures = [];

const commercialRoutes = new Set([
  '/',
  '/id',
  '/harga-pembuatan-website',
  '/jasa-website-umkm',
  '/jasa-website-company-profile',
  '/jasa-website-katalog-produk',
  '/jasa-landing-page',
  '/jasa-website-custom',
  '/tentang',
  '/en/pricing',
  '/en/services/business-websites',
  '/en/services/industrial-product-catalogs',
  '/en/services/equipment-rental-websites',
  '/en/services/custom-business-web-applications',
]);

for (const [route, rel] of routeMap.entries()) {
  if (route === '/404' || route === '/en/404') continue;
  const html = readDist(rel);
  const m = parseHtmlMeta(html);
  const isEn = route === '/' || route === '/en' || route.startsWith('/en/');
  const expectLang = isEn ? 'en' : 'id';
  const expectLocale = isEn ? 'en_US' : 'id_ID';
  const expectUrl = route === '/' ? `${origin}/` : `${origin}${route}`;

  if (m.lang !== expectLang) perRouteFailures.push(`${route}: lang=${m.lang} != ${expectLang}`);
  if (m.canonical !== expectUrl) perRouteFailures.push(`${route}: canonical=${m.canonical}`);
  if (!m.title || !m.desc) perRouteFailures.push(`${route}: missing title/desc`);
  if (m.ogLocale !== expectLocale) perRouteFailures.push(`${route}: og:locale=${m.ogLocale}`);
  if (m.ogUrl !== expectUrl) perRouteFailures.push(`${route}: og:url=${m.ogUrl}`);
  if (!m.ogTitle || !m.ogDesc || !m.ogImg || !m.twTitle || !m.twDesc) {
    perRouteFailures.push(`${route}: incomplete OG/Twitter tags`);
  }
  if (!m.hasPrerenderContent) perRouteFailures.push(`${route}: missing prerendered HTML`);

  try {
    const parsed = JSON.parse(m.ldRaw);
    const s = JSON.stringify(parsed);
    if (s.includes(`"${origin}/en"`)) perRouteFailures.push(`${route}: JSON-LD points to redirecting /en`);
  } catch (e) {
    perRouteFailures.push(`${route}: invalid JSON-LD (${e.message})`);
  }

  titles.set(m.title, [...(titles.get(m.title) || []), route]);
  descs.set(m.desc, [...(descs.get(m.desc) || []), route]);
  hreflangGraph.set(route, m.hreflangs);

  const mainHtml = (html.match(/<main[^>]*>([\s\S]*?)<\/main>/) || [])[1] || html;
  const visibleText = mainHtml.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  const wordCount = visibleText ? visibleText.split(' ').length : 0;

  if (/Alamat halaman yang Anda tuju tidak tersedia|Page not found/i.test(m.h1)) {
    soft404Failures.push(`${route}: rendered NotFound H1 (${m.h1})`);
  }
  if (commercialRoutes.has(route)) {
    if (!m.robots.startsWith('index, follow')) {
      soft404Failures.push(`${route}: commercial page is not index, follow (${m.robots})`);
    }
    if (wordCount < 300) {
      soft404Failures.push(`${route}: commercial page too thin (${wordCount} words)`);
    }
  }
  if (route !== '/id' && route !== '/' && /rel="preload"[^>]*href="\/images\/hero\//i.test(html)) {
    heroPreloadFailures.push(`${route}: unused hero preload`);
  }

  if (isEn && /Rp\s?\d/.test(visibleText)) {
    currencyLeaks.push(`${route} -> ${visibleText.match(/Rp\s?[\d.,]+/g)?.join(',')}`);
  }
  if (!isEn && !route.startsWith('/demo/') && /\$\d/.test(visibleText)) {
    currencyLeaks.push(`${route} -> ${visibleText.match(/\$[\d,]+/g)?.join(',')}`);
  }
}

record('per_route_seo_jsonld_ssr', perRouteFailures.length === 0, perRouteFailures.join('; '));
record('no_soft_404_and_commercial_indexability', soft404Failures.length === 0, soft404Failures.join('; '));
record('hero_preload_scoped_to_home', heroPreloadFailures.length === 0, heroPreloadFailures.join('; '));

const dupTitles = [...titles.entries()].filter(([, v]) => v.length > 1);
const dupDescs = [...descs.entries()].filter(([, v]) => v.length > 1);
record(
  'unique_titles_and_descriptions',
  dupTitles.length === 0 && dupDescs.length === 0,
  `dupTitles=${dupTitles.length}, dupDescs=${dupDescs.length}`
);
record('currency_isolation_id_en', currencyLeaks.length === 0, currencyLeaks.join('; '));

// 3. Dual Homepage (/ EN + /id ID) & reciprocal hreflang
const idMeta = parseHtmlMeta(readDist('id/index.html'));
const enMeta = parseHtmlMeta(readDist('index.html'));
const expectedHomeHreflang = JSON.stringify([
  { hl: 'id', href: `${origin}/id` },
  { hl: 'en', href: `${origin}/` },
  { hl: 'x-default', href: `${origin}/` },
]);
const hreflangFailures = [];
if (JSON.stringify(idMeta.hreflangs) !== expectedHomeHreflang) hreflangFailures.push('/id hreflangs mismatch');
if (JSON.stringify(enMeta.hreflangs) !== expectedHomeHreflang) hreflangFailures.push('/ hreflangs mismatch');

for (const [route, alts] of hreflangGraph.entries()) {
  const selfHref = route === '/' ? `${origin}/` : `${origin}${route}`;
  for (const alt of alts) {
    const target = alt.href.replace(origin, '') || '/';
    if (!routeMap.has(target)) {
      hreflangFailures.push(`${route} -> missing target ${target}`);
      continue;
    }
    const targetAlts = hreflangGraph.get(target) || [];
    if (!targetAlts.some((t) => t.href === selfHref)) {
      hreflangFailures.push(`${route} -> ${target} not reciprocal`);
    }
  }
}
record('reciprocal_hreflang', hreflangFailures.length === 0, hreflangFailures.join('; '));

// 4. Legal pages
const legalFailures = [];
for (const lp of ['/id/privacy', '/id/terms', '/en/privacy', '/en/terms']) {
  const html = readDist(`${lp.slice(1)}/index.html`);
  const m = parseHtmlMeta(html);
  if (m.robots !== 'noindex, follow') legalFailures.push(`${lp}: robots=${m.robots}`);
  if (m.hreflangs.length > 0) legalFailures.push(`${lp}: has hreflang on noindex`);
  if (/\bDRAFT\b/.test(html)) legalFailures.push(`${lp}: contains DRAFT`);
  if (lp === '/id/privacy' && /Privacy Notice/i.test(m.h1)) legalFailures.push(`/id/privacy English H1: ${m.h1}`);
}
if (!readDist('id/index.html').includes('href="/id/privacy"') || !readDist('id/index.html').includes('href="/id/terms"')) {
  legalFailures.push('ID footer missing legal links');
}
if (!readDist('index.html').includes('href="/en/privacy"') || !readDist('index.html').includes('href="/en/terms"')) {
  legalFailures.push('EN footer missing legal links');
}
record('legal_noindex_and_language', legalFailures.length === 0, legalFailures.join('; '));

// 5. Sitemap & robots.txt
const sitemap = readDist('sitemap.xml');
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const sitemapFailures = [];
if (!sitemap.startsWith('<?xml version="1.0" encoding="UTF-8"?>')) sitemapFailures.push('missing XML declaration');
for (const forbidden of [
  '/en',
  '/id/privacy',
  '/id/terms',
  '/en/privacy',
  '/en/terms',
  '/404',
  '/en/404',
  '/demo/mini',
  '/en/demos/contractor',
]) {
  if (locs.includes(`${origin}${forbidden}`)) sitemapFailures.push(`forbidden URL in sitemap: ${forbidden}`);
}
for (const required of [
  '/',
  '/id',
  '/demo',
  '/jasa-website-umkm',
  '/jasa-website-company-profile',
  '/jasa-website-katalog-produk',
  '/jasa-landing-page',
  '/jasa-website-custom',
  '/harga-pembuatan-website',
  '/tentang',
  '/panduan',
  '/panduan/website-rental-alat-berat-armada',
  '/panduan/website-jasa-panggilan-teknisi',
  '/id/inquiry',
  '/en/work',
  '/en/services',
  '/en/services/business-websites',
  '/en/services/industrial-product-catalogs',
  '/en/services/equipment-rental-websites',
  '/en/services/custom-business-web-applications',
  '/en/pricing',
  '/en/process',
  '/en/about',
  '/en/inquiry',
]) {
  if (!locs.includes(`${origin}${required}`)) sitemapFailures.push(`missing required URL: ${required}`);
}
record('sitemap_xml', sitemapFailures.length === 0, `urls=${locs.length} ${sitemapFailures.join('; ')}`.trim());

const robotsTxt = readDist('robots.txt');
const robotsOk =
  robotsTxt.includes(`Sitemap: ${origin}/sitemap.xml`) &&
  !/Disallow:\s*\/(id|en)\/(privacy|terms)/i.test(robotsTxt);
record('robots_txt', robotsOk, robotsOk ? 'Allow / + valid sitemap URL' : robotsTxt);

// 6. Stale prices across src/, index.html, public/llms.txt, AND dist/
const staleRe =
  /Rp\s*(?:290\.000|390\.000|490\.000|700\.000|1\.940\.000|450\.000|660\.000)|\$(?:350|750|1,000|1,100|2,500)\b|540\.000/;
const staleHits = [];
for (const abs of [
  ...walkFiles(join(repo, 'src'), /\.(ts|tsx)$/),
  join(repo, 'index.html'),
  join(repo, 'public/llms.txt'),
  ...allHtmlAbs,
]) {
  const txt = readFileSync(abs, 'utf8');
  const m = txt.match(staleRe);
  if (m) staleHits.push(`${relative(repo, abs)}:${m[0]}`);
}
record('no_stale_prices', staleHits.length === 0, staleHits.join('; '));

// 7. Broken internal links across all prerendered HTML
const brokenLinks = new Set();
for (const [route, rel] of routeMap.entries()) {
  const html = readDist(rel);
  for (const m of html.matchAll(/href="(\/[^"#?]*)/g)) {
    const target = m[1].replace(/\/+$/, '') || '/';
    if (target === '/en') {
      brokenLinks.add(`${route} -> /en (redirecting legacy path)`);
      continue;
    }
    if (!routeMap.has(target) && !existsSync(join(dist, target.slice(1)))) {
      brokenLinks.add(`${route} -> ${target}`);
    }
  }
}
record('zero_broken_internal_links', brokenLinks.size === 0, [...brokenLinks].join('; '));

// 8. Vercel config & CSP SHA-256 hash
const vercel = JSON.parse(readFileSync(join(repo, 'vercel.json'), 'utf8'));
const hasRootRedirToId = vercel.redirects?.some(
  (r) => r.source === '/' && r.destination === '/id'
);
const hasEnRedirToRoot = vercel.redirects?.some(
  (r) => r.source === '/en' && r.destination === '/' && r.permanent === true
);
const hasRewrites = Array.isArray(vercel.rewrites) && vercel.rewrites.length > 0;
record(
  'vercel_redirect_config',
  Boolean(!hasRootRedirToId && hasEnRedirToRoot && vercel.trailingSlash === false && !hasRewrites),
  `rootRedirToId=${hasRootRedirToId}, enToRoot308=${hasEnRedirToRoot}, trailingSlash=${vercel.trailingSlash}, rewrites=${hasRewrites}`
);

const indexSrc = readFileSync(join(repo, 'index.html'), 'utf8');
const inlineScript = (indexSrc.match(/<script>([\s\S]*?)<\/script>/) || [])[1] || '';
const cspHash = 'sha256-' + createHash('sha256').update(inlineScript).digest('base64');
const cspHeader = vercel.headers
  ?.flatMap((h) => h.headers || [])
  .find((h) => h.key === 'Content-Security-Policy')?.value || '';
record('csp_inline_script_hash', cspHeader.includes(cspHash), cspHash);

// 9. Content structure, WhatsApp CTAs & accidental duplicate blocks
const idHtml = readDist('id/index.html');
const enHtml = readDist('index.html');
const demoHtml = readDist('demo/index.html');
const enWorkHtml = readDist('en/work/index.html');
const idFeaturedDemos = (idHtml.match(/Buka Demo/g) || []).length;
const catalogDemos = (demoHtml.match(/Buka Demo/g) || []).length;
const waId = (idHtml.match(/https:\/\/wa\.me\/6285169084136/g) || []).length;
const waEn = (enHtml.match(/https:\/\/wa\.me\/6285169084136/g) || []).length;
const roadmapOccurrences = (enWorkHtml.match(/Portfolio Demo Roadmap/g) || []).length;

record(
  'homepage_demo_split_and_no_duplicates',
  idFeaturedDemos === 6 && catalogDemos === 21 && roadmapOccurrences === 1,
  `idDemos=${idFeaturedDemos}, catalogDemos=${catalogDemos}, enWorkRoadmap=${roadmapOccurrences}`
);
record('whatsapp_ctas', waId >= 3 && waEn >= 1, `waId=${waId}, waEn=${waEn}`);

// 10. Local preview HTTP 200 verification + real Headless Chrome runtime check
const previewPort = 4181;
const previewSrv = spawn(
  process.execPath,
  [join(repo, 'node_modules/vite/bin/vite.js'), 'preview', '--host', '127.0.0.1', '--port', String(previewPort), '--strictPort'],
  { cwd: repo, stdio: 'ignore' }
);

async function waitForServer(url, timeoutMs = 8000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const r = await fetch(url);
      if (r.status > 0) return true;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 200));
  }
  return false;
}

function findBrowser() {
  const candidates = [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  ];
  return candidates.find((p) => existsSync(p)) || null;
}

async function runCdpRuntimeCheck(browserPath, baseUrl) {
  const debugPort = 9227;
  const userDataDir = join(tmpdir(), `wba-qa-chrome-${process.pid}`);
  const chrome = spawn(
    browserPath,
    [
      '--headless=new',
      '--disable-gpu',
      '--no-first-run',
      '--no-default-browser-check',
      `--remote-debugging-port=${debugPort}`,
      `--user-data-dir=${userDataDir}`,
      'about:blank',
    ],
    { stdio: 'ignore' }
  );

  try {
    const ready = await waitForServer(`http://127.0.0.1:${debugPort}/json/version`, 8000);
    if (!ready) throw new Error('Headless Chrome CDP did not start');

    const targets = await (await fetch(`http://127.0.0.1:${debugPort}/json/list`)).json();
    const pageTarget = targets.find((t) => t.type === 'page') || targets[0];
    if (!pageTarget?.webSocketDebuggerUrl) throw new Error('No CDP page target');

    const ws = new WebSocket(pageTarget.webSocketDebuggerUrl);
    await new Promise((res, rej) => {
      ws.addEventListener('open', res, { once: true });
      ws.addEventListener('error', rej, { once: true });
    });

    let msgId = 0;
    const pending = new Map();
    const runtimeErrors = [];
    ws.addEventListener('message', (ev) => {
      const data = JSON.parse(String(ev.data));
      if (data.id && pending.has(data.id)) {
        const { res, rej } = pending.get(data.id);
        pending.delete(data.id);
        if (data.error) rej(new Error(data.error.message));
        else res(data.result);
      } else if (data.method === 'Runtime.exceptionThrown') {
        runtimeErrors.push(data.params?.exceptionDetails?.text || 'Runtime exception');
      } else if (data.method === 'Runtime.consoleAPICalled' && data.params?.type === 'error') {
        const txt = (data.params.args || []).map((a) => a.value || a.description || '').join(' ');
        runtimeErrors.push(`console.error: ${txt}`);
      }
    });

    const send = (method, params = {}) =>
      new Promise((res, rej) => {
        const id = ++msgId;
        pending.set(id, { res, rej });
        ws.send(JSON.stringify({ id, method, params }));
      });

    await send('Page.enable');
    await send('Runtime.enable');

    const runtimeRoutes = ['/', '/id', '/en', '/demo', '/harga-pembuatan-website', '/id/privacy', '/en/work'];
    const results = [];

    for (const r of runtimeRoutes) {
      await send('Emulation.setDeviceMetricsOverride', {
        width: 375,
        height: 812,
        deviceScaleFactor: 2,
        mobile: true,
      });
      await send('Page.navigate', { url: `${baseUrl}${r}` });
      const deadline = Date.now() + 5000;
      let snap = null;
      while (Date.now() < deadline) {
        await new Promise((res) => setTimeout(res, 250));
        const evalRes = await send('Runtime.evaluate', {
          expression: `JSON.stringify({
            ready: document.readyState,
            path: location.pathname,
            lang: document.documentElement.lang,
            overflowX: document.documentElement.scrollWidth > window.innerWidth,
            scrollW: document.documentElement.scrollWidth,
            innerW: window.innerWidth,
            h1: (document.querySelector('h1')?.textContent || '').trim().slice(0, 60)
          })`,
          returnByValue: true,
        });
        snap = JSON.parse(evalRes.result.value);
        if (r === '/en' ? snap.path === '/' && snap.h1.length > 0 : snap.ready === 'complete' && snap.h1.length > 0) {
          break;
        }
      }
      results.push({ requested: r, ...snap });
    }

    ws.close();
    return { runtimeErrors, results };
  } finally {
    chrome.kill();
    await new Promise((r) => setTimeout(r, 300));
    try {
      rmSync(userDataDir, { recursive: true, force: true });
    } catch {
      // best effort cleanup
    }
  }
}

try {
  const baseUrl = `http://127.0.0.1:${previewPort}`;
  const up = await waitForServer(`${baseUrl}/id`);
  if (!up) {
    record('local_preview_http', false, 'Preview server did not start');
  } else {
    const httpRoutes = [
      '/',
      '/id',
      '/demo',
      '/jasa-website-umkm',
      '/jasa-website-company-profile',
      '/jasa-website-katalog-produk',
      '/jasa-landing-page',
      '/jasa-website-custom',
      '/harga-pembuatan-website',
      '/tentang',
      '/panduan',
      '/panduan/website-rental-alat-berat-armada',
      '/panduan/website-jasa-panggilan-teknisi',
      '/id/inquiry',
      '/id/privacy',
      '/id/terms',
      '/en/work',
      '/en/services',
      '/en/services/business-websites',
      '/en/services/industrial-product-catalogs',
      '/en/services/equipment-rental-websites',
      '/en/services/custom-business-web-applications',
      '/en/pricing',
      '/en/process',
      '/en/about',
      '/en/inquiry',
      '/en/privacy',
      '/en/terms',
      '/sitemap.xml',
      '/robots.txt',
    ];
    const httpFails = [];
    for (const r of httpRoutes) {
      const res = await fetch(`${baseUrl}${r}`, { redirect: 'follow' });
      const body = await res.text();
      if (res.status !== 200) httpFails.push(`${r}:${res.status}`);
      if (r === '/sitemap.xml' && !body.startsWith('<?xml')) httpFails.push('sitemap-xml-invalid');
    }
    record('local_preview_http', httpFails.length === 0, `checked=${httpRoutes.length} ${httpFails.join('; ')}`.trim());

    const browserPath = findBrowser();
    if (browserPath && typeof WebSocket !== 'undefined') {
      const cdp = await runCdpRuntimeCheck(browserPath, baseUrl);
      const rootNav = cdp.results.find((r) => r.requested === '/');
      const idNav = cdp.results.find((r) => r.requested === '/id');
      const enNav = cdp.results.find((r) => r.requested === '/en');
      const overflowPages = cdp.results.filter((r) => r.overflowX).map((r) => `${r.requested}(${r.scrollW}>${r.innerW})`);
      const dualHomeRuntimeOk =
        rootNav?.path === '/' &&
        rootNav?.lang === 'en' &&
        idNav?.path === '/id' &&
        idNav?.lang === 'id' &&
        enNav?.path === '/';
      record(
        'browser_runtime_console_and_mobile_layout',
        cdp.runtimeErrors.length === 0 && dualHomeRuntimeOk && overflowPages.length === 0,
        `root=${rootNav?.path}(${rootNav?.lang}), id=${idNav?.path}(${idNav?.lang}), enTo=${enNav?.path}, runtimeErrors=${cdp.runtimeErrors.length}, mobileOverflow=${overflowPages.join(',') || 'none'}${
          cdp.runtimeErrors.length ? ' | ' + cdp.runtimeErrors.join('; ') : ''
        }`
      );
    } else {
      record('browser_runtime_console_and_mobile_layout', false, 'No local Chrome/Edge or WebSocket available');
    }
  }
} finally {
  previewSrv.kill();
}

const passed = checks.filter((c) => c.ok).length;
console.log(
  JSON.stringify(
    {
      summary: `${passed}/${checks.length} checks passed`,
      checks,
      errors,
    },
    null,
    2
  )
);
process.exit(errors.length === 0 ? 0 : 1);
