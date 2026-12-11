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

const siteUrl = normalizeOrigin(rawSiteUrl) || 'https://web-by-aga.vercel.app';

const routes = [
  {
    path: '/',
    outFile: 'index.html',
    title: 'Jasa Pembuatan Website Perusahaan, Kontraktor, Supplier & UMKM | Web by Aga',
    description:
      'Web by Aga — Studio pengembangan website bisnis Indonesia oleh Muhammad Aga Putra. Website yang membantu bisnis lebih mudah dipahami, dipercaya, dan dihubungi. Paket siap online mulai Rp200.000.',
  },
  {
    path: '/demo/cargo',
    outFile: 'demo/cargo/index.html',
    title: 'Nusantara Cargo Logistics | Demo Website Logistik & Freight Forwarding | Web by Aga',
    description:
      'Demo konsep website perusahaan logistik dan cargo: profil layanan darat/laut, tabel rute domestik sampel, pilihan armada, dan formulir permintaan tarif ke WhatsApp.',
  },
  {
    path: '/demo/alat-berat',
    outFile: 'demo/alat-berat/index.html',
    title: 'Garuda Heavy Equipment Rental | Demo Website Sewa Alat Berat | Web by Aga',
    description:
      'Demo konsep website rental alat berat (excavator, forklift, crane, wheel loader) dengan katalog kapasitas sampel, skema sewa proyek, dan inquiry ketersediaan WhatsApp.',
  },
  {
    path: '/demo/industrial-catalog',
    outFile: 'demo/industrial-catalog/index.html',
    title: 'Prima Teknik Industrial Supply | Demo Katalog Alat Teknik & Safety B2B | Web by Aga',
    description:
      'Demo konsep website katalog B2B untuk supplier alat teknik, perlengkapan elektrikal, safety K3, dan komponen mekanikal lengkap dengan keranjang permintaan penawaran (RFQ).',
  },
  {
    path: '/demo/servis',
    outFile: 'demo/servis/index.html',
    title: 'LokaServis Teknik | Demo Teknisi Panggilan, AC, Pompa, Elektronik & Las | Web by Aga',
    description:
      'Demo website teknisi panggilan untuk servis AC, kulkas, pompa air, sumur bor, listrik, HP, laptop, TV, bengkel las, CCTV, dan sedot WC lengkap dengan estimasi tarif dan order WhatsApp.',
  },
  {
    path: '/demo/laundry',
    outFile: 'demo/laundry/index.html',
    title: 'BersihKilo | Demo Laundry Kiloan, Shoe Care & Home Cleaning | Web by Aga',
    description:
      'Demo website laundry kiloan, laundry express, cuci sepatu, cuci helm, cuci sofa, dan home cleaning dengan simulasi nota, antar-jemput, dan order WhatsApp.',
  },
  {
    path: '/demo/bengkel',
    outFile: 'demo/bengkel/index.html',
    title: 'Garasi Presisi | Demo Bengkel Motor, Mobil & Detailing | Web by Aga',
    description:
      'Demo website bengkel motor, bengkel mobil, dan auto detailing dengan checklist servis, estimasi biaya otomatis, dan booking slot jam ke WhatsApp.',
  },
  {
    path: '/demo/salon',
    outFile: 'demo/salon/index.html',
    title: 'Atelier Rapi | Demo Barbershop, Salon & Beauty Studio | Web by Aga',
    description:
      'Demo website barbershop, salon kecantikan, salon rambut, dan beauty studio dengan pilihan treatment, stylist/capster, slot jam, dan booking WhatsApp.',
  },
  {
    path: '/demo/petcare',
    outFile: 'demo/petcare/index.html',
    title: 'Teras Paw | Demo Klinik Hewan, Pet Grooming & Pet Hotel | Web by Aga',
    description:
      'Demo website klinik hewan, pet grooming, dan pet hotel dengan tarif kucing dan anjing, pilih layanan, serta booking jadwal ke WhatsApp.',
  },
  {
    path: '/demo/percetakan',
    outFile: 'demo/percetakan/index.html',
    title: 'Lini Cetak & Konveksi | Demo Percetakan, Sablon & Penjahit | Web by Aga',
    description:
      'Demo website percetakan digital, cetak kemasan, sablon kaos, konveksi, dan jasa penjahit dengan simulasi harga jumlah pesanan dan order WhatsApp.',
  },
  {
    path: '/demo/mini',
    outFile: 'demo/mini/index.html',
    title: 'Senandung Florist | Demo Website Mini | Web by Aga',
    description:
      'Demo Website Mini 1 halaman penuh untuk toko buket bunga dengan pilihan ukuran, tulis kartu ucapan, order WhatsApp, dan tautan medsos.',
  },
  {
    path: '/demo/menu-qr',
    outFile: 'demo/menu-qr/index.html',
    title: 'Kedai Kopi Senja | Demo Menu Digital + QR | Web by Aga',
    description:
      'Demo Menu Digital + QR untuk kafe dan kedai dengan kategori menu berfoto, kartu QR meja siap cetak, dan order via WhatsApp.',
  },
  {
    path: '/demo/interior',
    outFile: 'demo/interior/index.html',
    title: 'Ruang Teduh Studio | Demo Arsitektur & Interior Tropis | Web by Aga',
    description:
      'Demo website studio arsitektur dan desain interior tropis dengan katalog proyek, papan material, dan kalkulator estimasi jasa desain.',
  },
  {
    path: '/demo/photography',
    outFile: 'demo/photography/index.html',
    title: 'Kala Frame | Demo Fotografi & Videografi Sinematik | Web by Aga',
    description:
      'Demo website studio fotografi dan videografi gelap sinematik dengan galeri lightbox, kalkulator paket sesi, dan booking jadwal.',
  },
  {
    path: '/demo/wedding',
    outFile: 'demo/wedding/index.html',
    title: 'Sekar Wedding Organizer | Demo Booking WhatsApp Lite & WO | Web by Aga',
    description:
      'Demo website booking jasa dan wedding organizer editorial dengan moodboard interaktif, pilihan paket, dan form konsultasi tanggal ke WA.',
  },
  {
    path: '/demo/contractor',
    outFile: 'demo/contractor/index.html',
    title: 'Pilar Karya Konstruksi | Demo Profil Usaha Kontraktor | Web by Aga',
    description:
      'Demo website profil usaha kontraktor bergaya blueprint industrial dengan kalkulator simulasi RAB, rincian struktur, dan jadwal survei.',
  },
  {
    path: '/demo/catalog',
    outFile: 'demo/catalog/index.html',
    title: 'Rotan Lestari | Demo Katalog Produk UMKM & Order WhatsApp | Web by Aga',
    description:
      'Demo website katalog produk UMKM lengkap dengan pencarian, sortir harga, quick-view varian finishing, keranjang, dan rekap pesanan WhatsApp.',
  },
  {
    path: '/demo/rental',
    outFile: 'demo/rental/index.html',
    title: 'Nusantara Rent & Stay | Demo Kost & Rental | Web by Aga',
    description:
      'Demo website kost dan rental armada dengan daftar unit, fasilitas, tarif transparan, status ketersediaan, dan booking via WhatsApp.',
  },
  {
    path: '/demo/booking',
    outFile: 'demo/booking/index.html',
    title: 'Klinik Gigi Senyum Prima | Demo Booking WhatsApp Lite | Web by Aga',
    description:
      'Demo Booking WhatsApp Lite untuk klinik, salon, dan detailing dengan pilih layanan, tanggal & slot jam, validasi data, dan rekap ke WA.',
  },
  {
    path: '/demo/lengkap',
    outFile: 'demo/lengkap/index.html',
    title: 'PT. Gulali Marpaung | Demo Paket Digital Lengkap | Web by Aga',
    description:
      'Demo Paket Digital Lengkap mencakup website profil usaha premium, integrasi lokasi Google Maps resmi, dan optimasi SEO lokal dasar.',
  },
  {
    path: '/demo/custom-app',
    outFile: 'demo/custom-app/index.html',
    title: 'AgaOps Panel | Demo Custom Web Application | Web by Aga',
    description:
      'Simulasi Custom Web Application untuk UMKM: panel dashboard admin, antrean order real-time, input transaksi, dan pantauan stok gudang.',
  },
];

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
const baseTemplate = readFileSync(join(distDir, 'index.html'), 'utf8');

// Inline compiled stylesheet once and move main module script to end of body
let template = baseTemplate.replace(
  /<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/,
  (_, href) => {
    const css = readFileSync(join(distDir, href.slice(1)), 'utf8');
    return `<style>${css}</style>`;
  }
);

let moduleTag = '';
template = template.replace(/<script type="module"[^>]*src="\/assets\/[^"]+"[^>]*><\/script>\s*/, (m) => {
  moduleTag = m.trim();
  return '';
});
if (moduleTag) {
  template = template.replace('</body>', `${moduleTag}</body>`);
}

for (const route of routes) {
  const appHtml = mod.render(route.path);
  let html = template
    .replace('<div id="root"></div>', `<div id="root" data-prerendered="${route.path}">${appHtml}</div>`)
    .replace(/<title>[^<]*<\/title>/, `<title>${route.title}</title>`)
    .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${route.description}$2`)
    .replace(/(<meta\s+property="og:title"\s+content=")[^"]*(")/, `$1${route.title}$2`)
    .replace(/(<meta\s+property="og:description"\s+content=")[^"]*(")/, `$1${route.description}$2`)
    .replace(/(<meta\s+name="twitter:title"\s+content=")[^"]*(")/, `$1${route.title}$2`)
    .replace(/(<meta\s+name="twitter:description"\s+content=")[^"]*(")/, `$1${route.description}$2`);

  if (siteUrl) {
    const absUrl = `${siteUrl}${route.path === '/' ? '/' : route.path}`;
    const absOg = `${siteUrl}/images/og-cover.jpg?v=2`;
    html = html
      .replace(
        '</head>',
        `  <link rel="canonical" href="${absUrl}" />\n    <meta property="og:url" content="${absUrl}" />\n    <meta property="og:image:secure_url" content="${absOg}" />\n  </head>`
      )
      .replace(/content="\/images\/og-cover\.jpg(?:\?v=\d+)?"/g, `content="${absOg}"`);
  }

  const dest = join(distDir, route.outFile);
  mkdirSync(dirname(dest), { recursive: true });
  writeFileSync(dest, html, 'utf8');
}

if (siteUrl) {
  const today = new Date().toISOString().slice(0, 10);
  const urlEntries = routes
    .map(
      (r) =>
        `  <url>\n    <loc>${siteUrl}${r.path === '/' ? '/' : r.path}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${r.path === '/' ? '1.0' : '0.8'}</priority>\n  </url>`
    )
    .join('\n');
  writeFileSync(
    join(distDir, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlEntries}\n</urlset>\n`,
    'utf8'
  );
  writeFileSync(
    join(distDir, 'robots.txt'),
    `User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\n`,
    'utf8'
  );
}

rmSync(ssrDir, { recursive: true, force: true });
console.log(`Prerendered ${routes.length} routes with inlined CSS${siteUrl ? ` + sitemap.xml (${siteUrl})` : ''}`);
