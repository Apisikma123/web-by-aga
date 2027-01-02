import { readdirSync, readFileSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';

const repo = resolve(import.meta.dirname, '..');
const distDir = join(repo, 'dist');

function walkHtml(dir) {
  const out = [];
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const abs = join(dir, e.name);
    if (e.isDirectory()) out.push(...walkHtml(abs));
    else if (e.name.endsWith('.html')) out.push(abs);
  }
  return out;
}

const forbiddenPatterns = [
  { code: 'STALE_ID_200K', re: /Rp\s*200\.000\b/gi },
  { code: 'STALE_ID_290K', re: /Rp\s*290\.000\b/gi },
  { code: 'STALE_ID_390K', re: /Rp\s*390\.000\b/gi },
  { code: 'STALE_ID_490K', re: /Rp\s*490\.000\b/gi },
  { code: 'STALE_ID_700K', re: /Rp\s*700\.000\b/gi },
  { code: 'STALE_ID_1940K', re: /Rp\s*1\.940\.000\b/gi },
  { code: 'STALE_ID_61K', re: /Rp\s*61\.000\b/gi },
  { code: 'BAD_DP_349999', re: /DP[^<.]{0,20}Rp\s*349\.999/gi },
  { code: 'BAD_PAIR_349999', re: /Rp\s*349\.999[^<.]{0,25}Rp\s*349\.999/gi },
  { code: 'BAD_PAIR_100K', re: /Rp\s*100\.000[^<.]{0,25}Rp\s*100\.000/gi },
  { code: 'BAD_PAIR_145K', re: /Rp\s*145\.000[^<.]{0,25}Rp\s*145\.000/gi },
  { code: 'BAD_PAIR_195K', re: /Rp\s*195\.000[^<.]{0,25}Rp\s*195\.000/gi },
  { code: 'BAD_PAIR_245K', re: /Rp\s*245\.000[^<.]{0,25}Rp\s*245\.000/gi },
  { code: 'BAD_PAIR_970K', re: /Rp\s*970\.000[^<.]{0,25}Rp\s*970\.000/gi },
  { code: 'STALE_USD_ROUNDED', re: /\$(?:350|750|1,000|1,100|2,500)\b/g },
  { code: 'BAD_USD_PAIR', re: /\$(?:175[^<.]{0,20}\$175|375[^<.]{0,20}\$375|500[^<.]{0,20}\$500|550[^<.]{0,20}\$550|1,250[^<.]{0,20}\$1,250)\b/g },
];

// Tight context-based whitelist for external / non-charm costs (Server Starter, Logo Pro valuation, .com+Server Max bundle)
const allowedContexts = [
  /Server Starter(?:\/Medium)? cPanel[^<]{0,30}Rp\s*200\.000/i,
  /Logo Profesional[^<]{0,25}Rp\s*200\.000/i,
  /Rp\s*200\.000\s+(?:jadi|menjadi)\s+Rp0/i,
  /Domain\s+\.com\s*\+\s*Server\s+Bisnis\s+Max[^<]{0,35}Rp\s*700\.000/i,
  /Rp\s*700\.000[^<]{0,40}\.com\s*\+\s*Server/i,
];

function stripScriptStyle(html) {
  return html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ').replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ');
}

function auditHtml(label, html, isEnglishRoute) {
  const issues = [];
  for (const { code, re } of forbiddenPatterns) {
    re.lastIndex = 0;
    let m;
    while ((m = re.exec(html)) !== null) {
      const ctx = html
        .slice(Math.max(0, m.index - 70), Math.min(html.length, m.index + m[0].length + 70))
        .replace(/<!--\s*-->/g, '')
        .replace(/\s+/g, ' ');
      if (allowedContexts.some((allow) => allow.test(ctx))) continue;
      issues.push({ label, code, match: m[0], ctx });
    }
  }
  // Currency isolation on visible body + metadata (excluding script/style)
  const visible = stripScriptStyle(html);
  if (isEnglishRoute && /\bRp\s*\d/.test(visible)) {
    issues.push({ label, code: 'CURRENCY_LEAK_IDR_ON_EN', match: visible.match(/\bRp\s*[\d.]+/)[0] });
  }
  if (!isEnglishRoute && /\$\d/.test(visible)) {
    issues.push({ label, code: 'CURRENCY_LEAK_USD_ON_ID', match: visible.match(/\$[\d,]+/)[0] });
  }
  return issues;
}

const isLive = process.argv.includes('--live');

async function main() {
  const failures = [];
  let checked = 0;

  if (isLive) {
    const origin = 'https://web-by-aga.vercel.app';
    const sm = await (await fetch(`${origin}/sitemap.xml`)).text();
    const sitemapUrls = [...sm.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
    const extraNonIndexableUrls = [
      `${origin}/id/privacy`,
      `${origin}/id/terms`,
      `${origin}/en/privacy`,
      `${origin}/en/terms`,
      `${origin}/demo/mini`,
      `${origin}/en/demos/contractor`,
      `${origin}/en/demos/equipment-rental`,
      `${origin}/en/demos/industrial-catalog`,
      `${origin}/en/demos/restaurant-bistro`,
    ];
    const allLiveUrls = [...new Set([...sitemapUrls, ...extraNonIndexableUrls])];
    for (const u of allLiveUrls) {
      const pathname = new URL(u).pathname;
      const isEn = pathname === '/' || pathname === '/en' || pathname.startsWith('/en/');
      const html = await (await fetch(u)).text();
      checked++;
      failures.push(...auditHtml(`LIVE:${pathname}`, html, isEn));
    }
  } else {
    const includeNonIndexableDemos = new Set([
      'demo/mini/index.html',
      'en/demos/contractor/index.html',
      'en/demos/equipment-rental/index.html',
      'en/demos/industrial-catalog/index.html',
      'en/demos/restaurant-bistro/index.html',
    ]);
    for (const abs of walkHtml(distDir)) {
      const rel = relative(distDir, abs).replace(/\\/g, '/');
      // Skip fictional individual demo sandboxes except those mentioning Web by Aga package prices
      if (
        /^(?:demo\/[^/]+\/index\.html|en\/demos\/[^/]+\/index\.html|en\/work\/[^/]+\/index\.html)$/.test(rel) &&
        !includeNonIndexableDemos.has(rel)
      ) {
        continue;
      }
      const isEn = rel === 'index.html' || rel === 'en/index.html' || rel.startsWith('en/');
      const html = readFileSync(abs, 'utf8');
      checked++;
      failures.push(...auditHtml(`dist/${rel}`, html, isEn));
    }
  }

  console.log(JSON.stringify({ mode: isLive ? 'live' : 'dist', checked, failureCount: failures.length, failures }, null, 2));
  if (failures.length > 0) process.exit(1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
