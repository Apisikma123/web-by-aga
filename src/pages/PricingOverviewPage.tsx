import { useState } from 'react';
import { ArrowUpRight, Check, Globe, Plus } from '@phosphor-icons/react';
import { Link } from 'react-router-dom';
import { Pricing } from '../components/sections/Pricing';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Container } from '../components/ui/Container';
import { Icon3DBadge } from '../components/ui/Icon3DBadge';
import { WhatsAppLink } from '../components/ui/WhatsAppLink';
import { btn } from '../components/ui/button';
import { pricingFaqs } from '../data/content';
import { PUBLIC_LEGAL_PAGES_ENABLED, waMessages } from '../config/site';
import {
  costComparisonRows,
  domainHostingOptions,
  formatRupiah,
  pricingAddons,
  pricingPolicies,
} from '../data/pricing';
import { getRouteSeo } from '../data/seo';

const creativeAddonIds = new Set([
  'ADD_SCROLL_SEQUENCE',
  'ADD_INTERACTIVE_3D',
  'ADD_GOOGLE_ADS',
  'ADD_META_ADS',
  'ADD_VIDEO_STORY_1',
  'ADD_VIDEO_STORY_3',
  'ADD_VIDEO_STORY_5',
  'ADD_VIDEO_STORY_10',
  'ADD_ADS_MGMT',
]);

const maintenanceAddonIds = new Set(['ADD_SERVER_CARE', 'ADD_SERVER_CARE_PLUS']);

const videoAddonIds = new Set([
  'ADD_VIDEO_STORY_1',
  'ADD_VIDEO_STORY_3',
  'ADD_VIDEO_STORY_5',
  'ADD_VIDEO_STORY_10',
]);

export default function PricingOverviewPage() {
  const meta = getRouteSeo('/harga-pembuatan-website');
  const [selectedVideoQty, setSelectedVideoQty] = useState<string>('ADD_VIDEO_STORY_1');
  const videoOptions = pricingAddons.filter((a) => videoAddonIds.has(a.id));
  const activeVideo = videoOptions.find((a) => a.id === selectedVideoQty) ?? videoOptions[0];

  return (
    <div className="overflow-x-clip bg-paper text-ink">
      <section className="border-b border-white/10 bg-[#06181e] pb-12 pt-24 text-white sm:pb-16 sm:pt-32">
        <Container>
          <Breadcrumbs items={meta.breadcrumbs} dark />
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#e7c37e]">
            Daftar Harga Resmi &amp; Transparan
          </p>
          <h1 className="font-display mt-2.5 max-w-4xl text-balance text-3xl font-bold leading-[1.1] tracking-[-0.025em] text-white sm:text-5xl">
            Harga Jasa &amp; Biaya Pembuatan Website Usaha &amp; UMKM Mulai Rp199.999.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
            Fokus pada 4 paket utama (Website Mini Rp199.999, Website Profil Usaha Rp489.999, Website Katalog Produk Rp489.999, dan Website Profil &amp; Galeri Proyek Rp699.999) dengan skema 50/50, solusi khusus, serta kalkulator transparan.
          </p>
          <div className="mt-6 max-w-3xl rounded-2xl border border-[#e7c37e]/35 bg-white/[0.05] p-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#e7c37e]">Ringkasan Biaya Resmi Web by Aga</p>
            <p className="mt-1.5 text-sm leading-relaxed text-white/90">
              Web by Aga menyediakan pengembangan website bisnis dengan total biaya siap online tahun pertama mulai Rp199.999 untuk paket Website Mini. Rincian Mini: jasa Rp99.000 + Pin Lokasi Google Maps &amp; QR Rp60.999 + domain .my.id Rp40.000 + Cloudflare Static Rp0 (belum termasuk Optimasi SEO On-Page Lanjutan). Tersedia Website Profil Usaha Rp489.999, Website Katalog Produk Rp489.999, Website Profil &amp; Galeri Proyek Rp699.999, serta Aplikasi Web Custom mulai Rp1.939.999. Skema pembayaran 50/50 (DP 50% di awal dari total paket tahun pertama, 50% saat selesai sebelum live), perpanjangan domain .my.id + DNS tahun ke-2 Rp60.000/tahun, dan source code diserahkan setelah lunas.
            </p>
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#kalkulator" className={btn('lime', 'min-h-12 px-7 text-sm font-bold')}>
              Buka Kalkulator Interaktif
            </a>
            <WhatsAppLink
              message={waMessages.pricing}
              trackLabel="Pricing Page Hero"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/25 px-6 text-sm font-semibold text-white transition-base hover:border-[#e7c37e] hover:text-[#e7c37e]"
            >
              Konsultasi via WhatsApp
            </WhatsAppLink>
          </div>
        </Container>
      </section>

      <Pricing />

      <section id="domain-hosting" className="border-b border-line bg-mist py-10 sm:py-14">
        <Container className="space-y-8">
          <div className="rounded-2xl border border-line bg-white p-5 sm:p-6">
            <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-ink">
              Perbandingan Model Biaya: Sekali Bayar vs Tahunan vs Bulanan
            </h2>
            <p className="mt-1.5 text-xs text-ink-muted sm:text-sm">
              Memahami pemisahan antara jasa pembuatan, sewa domain/hosting tahunan, dan biaya bulanan agar UMKM terhindar dari tagihan berulang yang tidak perlu.
            </p>
            <div className="mt-4 space-y-3 md:hidden">
              <div className="rounded-xl border border-line bg-paper p-3.5 text-xs">
                <p className="font-bold text-ink">1. Paket Siap Online (Sekali Bayar)</p>
                <p className="mt-1 font-semibold text-forest tabular-nums">Rp199.999 - Rp699.999 (Custom mulai Rp1.939.999)</p>
                <p className="mt-1 text-ink-muted">Sudah termasuk komponen jasa (Rp99.000 - Rp659.999) &amp; domain .my.id thn-1. DP 50% awal, lunas 50% sebelum live.</p>
              </div>
              <div className="rounded-xl border border-line bg-paper p-3.5 text-xs">
                <p className="font-bold text-ink">2. Tahunan (Domain &amp; Server)</p>
                <p className="mt-1 font-semibold text-forest tabular-nums">.my.id Rp40.000 thn-1 (Rp60.000/thn thn-2+) · Cloudflare Rp0</p>
                <p className="mt-1 text-ink-muted">Domain milik usaha Anda. Server Pro cPanel Rp400.000/thn hanya wajib untuk Custom App.</p>
              </div>
              <div className="rounded-xl border border-line bg-paper p-3.5 text-xs">
                <p className="font-bold text-ink">3. Bulanan (Opsional Saja)</p>
                <p className="mt-1 font-semibold text-forest tabular-nums">Rp0 wajib (Care Lite Rp84.999/bln; Care Plus Rp149.999/bln)</p>
                <p className="mt-1 text-ink-muted">Tidak wajib berlangganan setelah live; 8 paket statis aktif tanpa iuran bulanan.</p>
              </div>
            </div>
            <div className="mt-4 hidden overflow-x-auto rounded-xl border border-line md:block">
              <table className="w-full border-collapse text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-line bg-paper text-forest">
                    <th className="px-4 py-3 font-bold">Model Biaya</th>
                    <th className="px-4 py-3 font-bold">Yang Masuk Komponen Ini</th>
                    <th className="px-4 py-3 font-bold">Nominal Resmi di Web by Aga</th>
                    <th className="px-4 py-3 font-bold">Keterangan &amp; Kepemilikan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  <tr>
                    <td className="px-4 py-3 font-bold text-ink">Paket Siap Online (Sekali Bayar)</td>
                    <td className="px-4 py-3 text-ink-muted">Desain, penyusunan konten, domain .my.id thn-1 &amp; add-on satu kali</td>
                    <td className="px-4 py-3 font-semibold text-forest tabular-nums">Rp199.999 - Rp699.999 (Custom mulai Rp1.939.999)</td>
                    <td className="px-4 py-3 text-ink-muted">Sudah mencakup komponen jasa (Rp99.000 - Rp659.999). DP 50% di awal, pelunasan 50% sebelum live. Source code diserahkan setelah lunas.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-bold text-ink">Tahunan (Domain &amp; Server)</td>
                    <td className="px-4 py-3 text-ink-muted">Nama domain (.my.id / .com / .id) dan Server cPanel (bila dipakai)</td>
                    <td className="px-4 py-3 font-semibold text-forest tabular-nums">.my.id Rp40.000 thn-1, Rp60.000/thn thn-2+; Cloudflare Rp0</td>
                    <td className="px-4 py-3 text-ink-muted">Domain milik usaha Anda. Server Pro cPanel Rp400.000/thn hanya wajib untuk Aplikasi Web Custom.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-bold text-ink">Bulanan (Opsional Saja)</td>
                    <td className="px-4 py-3 text-ink-muted">Monitoring status web, SSL, WA &amp; kuota update konten (Care Lite / Care Plus)</td>
                    <td className="px-4 py-3 font-semibold text-forest tabular-nums">Rp0 wajib (Care Lite Rp84.999/bln; Care Plus Rp149.999/bln)</td>
                    <td className="px-4 py-3 text-ink-muted">Tidak wajib berlangganan setelah website live; 8 paket statis aktif tanpa iuran bulanan.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-accent">5. Domain dan Hosting</p>
              <h2 className="font-display mt-1 text-2xl font-bold tracking-[-0.02em] text-ink">
                Domain dan Hosting (Tahun Ke-1 vs Perpanjangan)
              </h2>
            <div className="mt-4 overflow-x-auto rounded-2xl border border-line bg-white">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-line bg-paper text-forest">
                    <th className="px-4 py-2.5 font-bold">Komponen</th>
                    <th className="px-4 py-2.5 font-bold">Skema Pembayaran</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {costComparisonRows.map((row) => (
                    <tr key={row.component}>
                      <td className="px-4 py-2.5 font-semibold text-ink">{row.component}</td>
                      <td className="px-4 py-2.5 text-ink-muted">{row.payment}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-4 space-y-2 rounded-2xl border border-line bg-white p-5">
              <div className="flex items-center gap-2.5 pb-1">
                <Icon3DBadge icon={Globe} tone="ivory" size="sm" />
                <p className="text-xs font-bold uppercase tracking-wider text-accent">Opsi Ekstensi Domain</p>
              </div>
              {domainHostingOptions.domains.map((d) => (
                <div key={d.id} className="flex items-baseline justify-between gap-3 border-b border-line pb-2 text-xs last:border-b-0 last:pb-0">
                  <div>
                    <span className="font-semibold text-ink">{d.name}</span>
                    {d.renewalPrice && (
                      <span className="block text-[11px] text-ink-muted">
                        Perpanjangan tahun ke-2+: {formatRupiah(d.renewalPrice)}/tahun
                      </span>
                    )}
                  </div>
                  <span className="shrink-0 font-bold tabular-nums text-forest">
                    {d.customPriceLabel ?? formatRupiah(d.price)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div id="addon-website" className="min-w-0 lg:col-span-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-accent">3. Tambahan Opsional</p>
            <h2 className="font-display mt-1 text-2xl font-bold tracking-[-0.02em] text-ink">
              Tambahan Opsional Website (Sekali Bayar)
            </h2>
            <p className="mt-1.5 text-xs text-ink-muted">
              Hanya ditambahkan jika usaha Anda membutuhkannya. Logo Simple Gratis sudah termasuk di semua paket dan fitur bawaan paket tidak dijual ulang.
            </p>
            <div className="mt-4 divide-y divide-line rounded-2xl border border-line bg-white px-4">
              {pricingAddons
                .filter((a) => !creativeAddonIds.has(a.id) && !maintenanceAddonIds.has(a.id) && a.id !== 'ADD_LOGO_SIMPLE')
                .map((a) => (
                  <div
                    key={a.id}
                    id={a.id === 'ADD_GMAPS_SETUP' ? 'google-business-profile' : undefined}
                    className={a.id === 'ADD_GMAPS_SETUP' ? 'scroll-mt-24 py-3' : 'py-3'}
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="text-xs font-bold text-ink sm:text-sm">{a.name}</span>
                      <span className="shrink-0 text-xs font-bold tabular-nums text-forest">
                        {a.priceByRequest
                          ? 'By Request'
                          : `${formatRupiah(a.price)} (${a.billing})`}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-ink-muted">{a.description}</p>
                    {a.note && (
                      <p className="mt-1 text-[11px] leading-relaxed text-forest/90">{a.note}</p>
                    )}
                  </div>
                ))}
            </div>

            <div id="perawatan-website" className="mt-6 rounded-2xl border border-forest/20 bg-white p-5">
              <div className="mb-4 rounded-xl border border-forest/15 bg-mist/70 p-3.5 text-xs leading-relaxed text-ink">
                <p className="font-bold text-forest">Kenapa 8 Paket Standar Statis (Bukan WordPress) &amp; Cara Update Kontennya?</p>
                <p className="mt-1 text-ink-muted">
                  Delapan paket standar dibangun sebagai website statis ringan di Cloudflare Static (Rp0/bln) sehingga cepat dibuka dari HP dan bebas risiko error plugin atau biaya server bulanan. Bila suatu saat butuh ganti harga, foto, atau teks promo, Anda cukup memakai <strong>Update Konten Tambahan Rp29.999/putaran</strong> (tanpa langganan), <strong>Perawatan Website Rp84.999/bln</strong>, atau memilih <Link to="/jasa-website-custom" className="font-semibold text-forest underline decoration-forest/35 hover:text-accent">Aplikasi Web Custom</Link> bila memerlukan panel login admin/CMS mandiri.
                </p>
              </div>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-accent">4. Perawatan Website (Bulanan Opsional)</p>
              <h3 className="font-display mt-1 text-lg font-bold text-ink">
                Perawatan Website vs Update Konten Tambahan
              </h3>
              <div className="mt-3 space-y-3 text-xs leading-relaxed text-ink-muted">
                <div className="rounded-xl border border-line bg-paper p-3.5">
                  <p className="font-bold text-ink">Perawatan Website (Rp84.999/bln) vs Perawatan Website Prioritas (Rp149.999/bln)</p>
                  <p className="mt-1">
                    <strong>1 poin update</strong> berarti 1 ubahan ringan pada desain yang sudah ada — misalnya ganti 1 foto produk, ubah 1 harga layanan, perbarui nomor WA/jam buka, atau ganti 1 teks promo.
                  </p>
                  <ul className="mt-1.5 list-disc space-y-1 pl-4">
                    <li>
                      <strong>Perawatan Website (Rp84.999/bln · berulang opsional):</strong> cek status web, SSL &amp; tombol WA + kuota <strong>6 poin/bulan</strong> + optimasi foto HP (estimasi maks. 1x24 jam kerja).
                    </li>
                    <li>
                      <strong>Perawatan Website Prioritas (Rp149.999/bln · berulang opsional):</strong> semua cakupan Perawatan Website + kuota <strong>15 poin/bulan</strong> + gratis 1 banner promo sederhana/bln + antrean pengerjaan prioritas di hari yang sama.
                    </li>
                    <li>
                      <strong>Batas pekerjaan:</strong> kuota berlaku per bulan berjalan (tidak terakumulasi), bukan revisi tanpa batas, serta tidak mencakup tambah halaman baru, fitur baru, atau redesign tata letak. Jika hanya butuh ubahan sesekali tanpa langganan bulanan, gunakan <strong>Update Konten Tambahan Rp29.999/putaran</strong> (sekali bayar, maks. 3 poin, est. 2–3 hari kerja).
                    </li>
                  </ul>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-line bg-paper p-3.5">
                    <p className="font-bold text-ink">Logo Simple (Rp0 · Termasuk Semua Paket)</p>
                    <p className="mt-1">
                      1 logo SVG/PNG transparan minimalis untuk header website, atau membantu merapikan logo bawaan Anda ke PNG transparan selama memungkinkan.
                    </p>
                  </div>
                  <div className="rounded-xl border border-forest/20 bg-mist p-3.5">
                    <p className="font-bold text-forest">Logo Profesional (Rp199.999 → Rp0 · Profil &amp; Galeri Proyek)</p>
                    <p className="mt-1">
                      Pembuatan logo bisnis lebih matang atau penyempurnaan logo Anda, plus <strong>Favicon</strong> tab browser &amp; <strong>Open Graph Meta</strong> agar link rapi saat dibagikan ke WhatsApp/IG.
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border border-line bg-paper p-3.5">
                  <p className="font-bold text-ink">Perbedaan SEO Bawaan vs Optimasi SEO On-Page Lanjutan (Rp149.999) vs Ongoing SEO</p>
                  <ul className="mt-1.5 list-disc space-y-1 pl-4">
                    <li>
                      <strong>Technical Baseline (otomatis ada di struktur web):</strong> halaman responsif HP, HTTPS, semantic HTML, serta tag judul/deskripsi dasar agar mesin pencari bisa membaca halaman — belum disertai riset kata kunci maupun optimasi per layanan.
                    </li>
                    <li>
                      <strong>Optimasi SEO On-Page Lanjutan (opsional Rp149.999, sekali bayar):</strong> riset kata kunci layanan relevan di Indonesia, penataan heading H1–H3 &amp; copy on-page, JSON-LD Schema, serta pengiriman sitemap ke Search Console (tetap tanpa janji peringkat #1 Google).
                    </li>
                    <li>
                      <strong>Content &amp; Ongoing SEO (di luar paket standar):</strong> penulisan artikel berkala atau kampanye bulanan terpisah jika dibutuhkan di kemudian hari.
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          </div>
        </Container>
      </section>

      <section id="layanan-kreatif" className="border-b border-line bg-white py-10 sm:py-14">
        <Container>
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-accent">
              6. Layanan Kreatif &amp; Pemasaran (Terpisah dari Paket Website)
            </p>
            <h2 className="font-display mt-1 text-2xl font-bold tracking-[-0.02em] text-ink">
              Layanan Kreatif &amp; Pemasaran (Opsional)
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-ink-muted sm:text-sm">
              Produksi Video Promosi Storytelling, Animasi Scroll Berbasis Foto, Tampilan Produk 3D Interaktif, serta penyiapan &amp; pengelolaan iklan bersifat terpisah dari paket website standar (saldo iklan dibayar langsung ke platform).
            </p>
          </div>
          <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {activeVideo && (
              <article className="flex flex-col justify-between rounded-2xl border border-line bg-paper p-4 sm:p-5">
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-xs font-bold text-ink sm:text-sm">Video Promosi Storytelling</h3>
                    <span className="shrink-0 text-xs font-bold tabular-nums text-forest">
                      {formatRupiah(activeVideo.price)} (sekali bayar)
                    </span>
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-1.5" role="group" aria-label="Pilih jumlah video">
                    {videoOptions.map((opt, idx) => {
                      const qty = [1, 3, 5, 10][idx] ?? idx + 1;
                      const active = opt.id === activeVideo.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setSelectedVideoQty(opt.id)}
                          className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-base ${
                            active
                              ? 'border-forest bg-forest text-white'
                              : 'border-line bg-white text-ink hover:border-forest'
                          }`}
                        >
                          {qty} Video
                        </button>
                      );
                    })}
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-ink-muted">{activeVideo.description}</p>
                </div>
                {activeVideo.note && (
                  <p className="mt-2.5 border-t border-line pt-2 text-[11px] leading-relaxed text-forest/90">{activeVideo.note}</p>
                )}
              </article>
            )}
            {pricingAddons
              .filter((a) => creativeAddonIds.has(a.id) && !videoAddonIds.has(a.id))
              .map((a) => (
                <article key={a.id} className="flex flex-col justify-between rounded-2xl border border-line bg-paper p-4 sm:p-5">
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="text-xs font-bold text-ink sm:text-sm">{a.name}</h3>
                      <span className="shrink-0 text-xs font-bold tabular-nums text-forest">
                        {formatRupiah(a.price)} ({a.billing})
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">{a.description}</p>
                  </div>
                  {a.note && (
                    <p className="mt-2.5 border-t border-line pt-2 text-[11px] leading-relaxed text-forest/90">{a.note}</p>
                  )}
                </article>
              ))}
          </div>
        </Container>
      </section>

      <section id="faq-harga" className="border-b border-line bg-paper py-10 sm:py-14">
        <Container className="grid gap-8 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-ink">
              Ketentuan Pembayaran, Revisi &amp; Kepemilikan
            </h2>
            <ul className="mt-4 space-y-2.5 rounded-2xl border border-line bg-mist p-5">
              {pricingPolicies.map((policy) => (
                <li key={policy} className="flex items-start gap-2.5 text-xs leading-relaxed text-ink sm:text-sm">
                  <Check className="mt-0.5 size-4 shrink-0 text-forest" aria-hidden="true" />
                  <span>{policy}</span>
                </li>
              ))}
            </ul>

            <h2 className="font-display mt-10 text-2xl font-bold tracking-[-0.02em] text-ink">
              Pertanyaan Seputar Harga &amp; Pembayaran
            </h2>
            <div className="mt-4 border-t border-line">
              {pricingFaqs.map((f) => (
                <details key={f.q} className="group border-b border-line">
                  <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 py-3 text-left text-sm font-semibold text-ink hover:text-forest [&::-webkit-details-marker]:hidden">
                    <span>{f.q}</span>
                    <span className="grid size-7 shrink-0 place-items-center rounded-full text-forest group-open:rotate-45 group-open:bg-forest group-open:text-lime">
                      <Plus className="size-4" aria-hidden="true" />
                    </span>
                  </summary>
                  <p className="pb-4 pr-8 text-xs leading-relaxed text-ink-muted sm:text-sm">{f.a}</p>
                </details>
              ))}
            </div>
          </div>

          <div className="min-w-0 lg:col-span-5">
            <div className="rounded-2xl bg-forest p-6 text-white">
              <h2 className="font-display text-xl font-bold text-white">Bingung Memilih Paket?</h2>
              <p className="mt-2 text-xs leading-relaxed text-white/80 sm:text-sm">
                Ceritakan jenis usaha Anda lewat WhatsApp agar saya bantu rekomendasikan paket yang paling pas dan menjelaskan batasannya secara tertulis.
              </p>
              <WhatsAppLink
                message={waMessages.pricing}
                trackLabel="Pricing Bottom CTA"
                className={btn('lime', 'mt-5 min-h-11 w-full text-xs font-bold sm:text-sm')}
              >
                Konsultasi Gratis via WhatsApp
              </WhatsAppLink>
              <p className="mt-3 text-[11px] leading-relaxed text-white/75">
                Konsultasi awal belum mengikat kontrak ataupun memesan jadwal otomatis
                {PUBLIC_LEGAL_PAGES_ENABLED ? (
                  <>
                    ; rincian lengkap mengikuti{' '}
                    <Link to="/id/terms" className="font-semibold text-lime underline hover:text-white">
                      Syarat &amp; Ketentuan
                    </Link>{' '}
                    dan{' '}
                    <Link to="/id/privacy" className="font-semibold text-lime underline hover:text-white">
                      Kebijakan Privasi
                    </Link>
                    .
                  </>
                ) : (
                  '.'
                )}
              </p>
            </div>
            <div className="mt-5 rounded-2xl border border-line bg-white p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-accent">Pilih Layanan Berdasarkan Kebutuhan</p>
              <ul className="mt-3 space-y-2 text-xs font-semibold text-forest sm:text-sm">
                <li>
                  <Link to="/jasa-website-umkm" className="inline-flex min-h-9 items-center gap-1 underline decoration-forest/35 hover:text-accent">
                    Jasa Website UMKM <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </li>
                <li>
                  <Link to="/jasa-website-company-profile" className="inline-flex min-h-9 items-center gap-1 underline decoration-forest/35 hover:text-accent">
                    Jasa Website Company Profile <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </li>
                <li>
                  <Link to="/jasa-website-katalog-produk" className="inline-flex min-h-9 items-center gap-1 underline decoration-forest/35 hover:text-accent">
                    Jasa Website Katalog Produk <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </li>
                <li>
                  <Link to="/jasa-landing-page" className="inline-flex min-h-9 items-center gap-1 underline decoration-forest/35 hover:text-accent">
                    Jasa Landing Page Bisnis <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </li>
                <li>
                  <Link to="/panduan/biaya-domain-hosting-indonesia" className="inline-flex min-h-9 items-center gap-1 underline decoration-forest/35 hover:text-accent">
                    Panduan Biaya Domain .my.id vs .com <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </li>
                <li>
                  <Link to="/panduan/cara-memilih-jasa-website" className="inline-flex min-h-9 items-center gap-1 underline decoration-forest/35 hover:text-accent">
                    Cara Memilih Jasa Website Transparan <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </li>
                <li>
                  <Link to="/panduan/persiapan-materi-revisi-update-website" className="inline-flex min-h-9 items-center gap-1 underline decoration-forest/35 hover:text-accent">
                    Persiapan Materi, Revisi &amp; Update Konten <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
