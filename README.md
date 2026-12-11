# web-by-aga

Website jasa pembuatan website UMKM dan perusahaan/B2B Indonesia oleh **Muhammad Aga Putra**.

## Positioning & Klasifikasi Portofolio

- **Target Usaha:** Kontraktor & engineering, jasa teknis/maintenance, supplier & distributor B2B, cleaning & facility services, rental alat berat & armada, perusahaan logistik/cargo, interior & manufaktur, hingga UMKM lokal.
- **20 `CONCEPT_DEMO` (`/demo/*`):** Dilabeli eksplisit `Demo Konsep` dengan filter bidang usaha (`Jasa & Teknik`, `Kontraktor`, `Supplier & Katalog`, `Interior & Manufacturing`, `Cleaning & Commercial Services`, `Rental & Logistik`, `Klinik, Kuliner & UMKM`), termasuk 3 demo B2B khusus: `/demo/cargo`, `/demo/alat-berat`, dan `/demo/industrial-catalog`.
- **4 `CLIENT_PROJECT` Publik:** Hanya proyek klien dengan domain aktif terkonfirmasi (`Fastclean Cleaning Service`, `Pratama Tehnik Service`, `PT. Waja Mulia Indah`, `Wilmar Buku`) yang ditampilkan publik di `#proyek`; proyek internal/arsip tetap ditandai non-publik.
- **Harga & Ketentuan (`src/data/pricing.ts`):** Dilindungi penuh tanpa perubahan nominal paket, add-on, DP 50%, maksimal 2 revisi minor gratis, atau garansi bug 14 hari.

## Stack

- React 19 + TypeScript + Vite 6 + Tailwind CSS v4
- React Router DOM + GSAP ScrollTrigger
- Static prerendering (`scripts/prerender.mjs`) untuk `/` dan 20 halaman `/demo/*` + `sitemap.xml` / `robots.txt` + verifikasi Google (`public/googlec3e739d4426414fe.html`)

## Menjalankan & Build Produksi

```bash
npm install
npm run dev
npm run lint
npm run build
```

Set `VITE_SITE_URL` saat build produksi (default fallback `https://web-by-aga.vercel.app`) untuk menghasilkan `canonical`, Open Graph URL, dan `sitemap.xml` otomatis.
