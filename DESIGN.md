# DESIGN.md — Web by Aga

## Identity & Positioning
- **Brand:** Web by Aga (Studio Pengembangan Website Bisnis Indonesia — Muhammad Aga Putra)
- **Audience:** Pemilik usaha jasa teknis, kontraktor, supplier/distributor B2B, rental, interior, dan UMKM Indonesia.
- **Tone:** Profesional, ringkas, jujur (tanpa klaim garansi penjualan/ranking Google #1, tanpa testimoni atau statistik fiktif).

## Visual Tokens (`src/styles/globals.css`)
- **Primary Dark / Petrol-Teal:** `#0a343f` (`--color-forest`), `#06181e` (hero/footer deep)
- **Accent / Champagne Gold:** `#e7c37e` (`--color-lime`), `#8d5818` (`--color-accent` on light surfaces)
- **Neutral Surfaces:** `#faf9f6` (`--color-paper`), `#eef3f4` (`--color-mist`), `#d6e0e2` (`--color-line`)
- **Ink:** `#0b1e24` (`--color-ink`), `#465b62` (`--color-ink-muted`)
- **Typography:** Display `Bricolage Grotesque`, Body `Manrope`, Editorial-only Serif `Cormorant Garamond` (hanya untuk demo editorial/hospitality seperti `Wedding`, `Salon`, `MenuQr`, `Mini`, `Interior` — bukan default untuk demo teknis/klinik/B2B).

## Layout & Motion Dials (`taste-design-v2`)
- `DESIGN_VARIANCE: 7`
- `MOTION_INTENSITY: 5`
- `VISUAL_DENSITY: 4`

## Hard Quality Rules (`antislop` + `taste-design-v2`)
- Nol em-dash (`—`) pada teks UI; gunakan koma, titik, atau titik dua.
- 1 label CTA utama untuk niat kontak WA di landing utama: `Diskusikan Proyek`.
- Semua viewport penuh memakai `min-h-[100dvh]` (bukan `min-h-screen`).
- Semua tap target interaktif mobile >= `44px` (`min-h-11`), kontras >= WCAG AA (`4.5:1`), fokus keyboard selalu terlihat (`focus-visible:outline-2`).
- Nol emoji dekoratif / Sparkle (`✨`) pada UI demo; gunakan ikon library konsisten.
- Semua 20 demo wajib berlabel `Demo Konsep`; 4 proyek klien wajib domain aktif terverifikasi.
