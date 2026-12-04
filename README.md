# web-by-aga

Website jasa pembuatan website UMKM dan bisnis Indonesia oleh Muhammad Aga Putra.

## Stack

- React 19 + TypeScript + Vite 6 + Tailwind CSS v4
- React Router DOM + GSAP ScrollTrigger
- Static prerendering (`scripts/prerender.mjs`) untuk `/` dan 5 halaman `/demo/*`

## Menjalankan Lokal

```bash
npm install
npm run dev
```

## Build Produksi

```bash
npm run lint
npm run build
```

Set `VITE_SITE_URL` saat build produksi (mis. `https://webbyaga.com`) untuk menghasilkan `canonical`, Open Graph URL, dan `sitemap.xml` otomatis.
