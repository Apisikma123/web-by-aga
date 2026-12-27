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

export default function PricingOverviewPage() {
  const meta = getRouteSeo('/harga-pembuatan-website');

  return (
    <div className="overflow-x-clip bg-paper text-ink">
      <section className="border-b border-white/10 bg-[#06181e] pb-12 pt-24 text-white sm:pb-16 sm:pt-32">
        <Container>
          <Breadcrumbs items={meta.breadcrumbs} dark />
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#e7c37e]">
            Daftar Harga Resmi &amp; Transparan
          </p>
          <h1 className="font-display mt-2.5 max-w-4xl text-balance text-3xl font-bold leading-[1.1] tracking-[-0.025em] text-white sm:text-5xl">
            Harga &amp; Biaya Pembuatan Website Transparan Mulai Rp200.000.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
            Fokus pada 4 paket utama UMKM Indonesia (Website Mini Rp200.000, Profil Usaha Rp490.000, Katalog Produk Rp490.000, dan Paket Digital Lengkap Rp700.000) dengan skema 50/50, opsi paket khusus, serta kalkulator transparan.
          </p>
          <div className="mt-6 max-w-3xl rounded-2xl border border-[#e7c37e]/35 bg-white/[0.05] p-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#e7c37e]">Ringkasan Biaya Resmi Web by Aga</p>
            <p className="mt-1.5 text-sm leading-relaxed text-white/90">
              Web by Aga menyediakan jasa pembuatan website UMKM dengan total biaya siap online tahun pertama mulai Rp200.000 untuk paket Website Mini. Rincian Mini: jasa Rp99.000 + Pin Maps &amp; QR Rp61.000 + domain .my.id Rp40.000 + Cloudflare Static Rp0 (tanpa fitur SEO). Tersedia Profil Usaha Rp490.000, Katalog Produk Rp490.000, Paket Digital Lengkap Rp700.000, serta Custom Web Application mulai Rp1.940.000. Skema pembayaran 50/50 (DP 50% di awal dari total paket tahun pertama, 50% saat selesai sebelum live), perpanjangan domain .my.id + DNS tahun ke-2 Rp60.000/tahun, dan source code diserahkan setelah lunas.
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

      <section className="border-b border-line bg-mist py-10 sm:py-14">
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
                <p className="mt-1 font-semibold text-forest tabular-nums">Rp200.000 - Rp700.000 (Custom mulai Rp1.940.000)</p>
                <p className="mt-1 text-ink-muted">Sudah termasuk komponen jasa (Rp99.000 - Rp660.000) &amp; domain .my.id thn-1. DP 50% awal, lunas 50% sebelum live.</p>
              </div>
              <div className="rounded-xl border border-line bg-paper p-3.5 text-xs">
                <p className="font-bold text-ink">2. Tahunan (Domain &amp; Server)</p>
                <p className="mt-1 font-semibold text-forest tabular-nums">.my.id Rp40.000 thn-1 (Rp60.000/thn thn-2+) · Cloudflare Rp0</p>
                <p className="mt-1 text-ink-muted">Domain milik usaha Anda. Server Pro cPanel Rp400.000/thn hanya wajib untuk Custom App.</p>
              </div>
              <div className="rounded-xl border border-line bg-paper p-3.5 text-xs">
                <p className="font-bold text-ink">3. Bulanan (Opsional Saja)</p>
                <p className="mt-1 font-semibold text-forest tabular-nums">Rp0 wajib (Care Lite Rp85.000/bln; Care Plus Rp150.000/bln)</p>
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
                    <td className="px-4 py-3 font-semibold text-forest tabular-nums">Rp200.000 - Rp700.000 (Custom mulai Rp1.940.000)</td>
                    <td className="px-4 py-3 text-ink-muted">Sudah mencakup komponen jasa (Rp99.000 - Rp660.000). DP 50% di awal, pelunasan 50% sebelum live. Source code diserahkan setelah lunas.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-bold text-ink">Tahunan (Domain &amp; Server)</td>
                    <td className="px-4 py-3 text-ink-muted">Nama domain (.my.id / .com / .id) dan Server cPanel (bila dipakai)</td>
                    <td className="px-4 py-3 font-semibold text-forest tabular-nums">.my.id Rp40.000 thn-1, Rp60.000/thn thn-2+; Cloudflare Rp0</td>
                    <td className="px-4 py-3 text-ink-muted">Domain milik usaha Anda. Server Pro cPanel Rp400.000/thn hanya wajib untuk Custom Web Application.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-bold text-ink">Bulanan (Opsional Saja)</td>
                    <td className="px-4 py-3 text-ink-muted">Monitoring status web, SSL, WA &amp; kuota update konten (Care Lite / Care Plus)</td>
                    <td className="px-4 py-3 font-semibold text-forest tabular-nums">Rp0 wajib (Care Lite Rp85.000/bln; Care Plus Rp150.000/bln)</td>
                    <td className="px-4 py-3 text-ink-muted">Tidak wajib berlangganan setelah website live; 8 paket statis aktif tanpa iuran bulanan.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-ink">
                Biaya Domain &amp; Hosting (Tahun Ke-1 vs Perpanjangan)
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

          <div className="min-w-0 lg:col-span-6">
            <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-ink">
              Daftar Layanan Tambahan (Add-On Opsional)
            </h2>
            <p className="mt-1.5 text-xs text-ink-muted">
              Hanya ditambahkan jika usaha Anda membutuhkannya. Fitur yang sudah masuk di paket tidak dijual ulang.
            </p>
            <div className="mt-4 divide-y divide-line rounded-2xl border border-line bg-white px-4">
              {pricingAddons
                .filter((a) => !creativeAddonIds.has(a.id))
                .map((a) => (
                  <div key={a.id} className="py-3">
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="text-xs font-bold text-ink sm:text-sm">{a.name}</span>
                      <span className="shrink-0 text-xs font-bold tabular-nums text-forest">
                        {a.priceByRequest
                          ? 'By Request'
                          : a.price === 0
                            ? 'Gratis'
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

            <details className="group mt-4 rounded-2xl border border-line bg-white px-4 py-3">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-xs font-bold text-forest sm:text-sm">
                <span>Layanan Tambahan Kreatif &amp; Iklan (Terpisah dari Paket Website)</span>
                <span className="shrink-0 rounded-full border border-line bg-mist px-2.5 py-0.5 text-[11px] font-semibold text-ink">
                  Buka / Tutup
                </span>
              </summary>
              <p className="mt-2 border-t border-line pt-2 text-[11px] leading-relaxed text-ink-muted">
                Hanya perlu dilihat bila Anda membutuhkan produksi video Reels, animasi Foto Sequence, objek 3D WebGL, atau pemasangan Google/Meta Ads. Tidak diperlukan untuk memilih paket website utama.
              </p>
              <div className="mt-2 divide-y divide-line border-t border-line pt-1">
                {pricingAddons
                  .filter((a) => creativeAddonIds.has(a.id))
                  .map((a) => (
                    <div key={a.id} className="py-3">
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="text-xs font-bold text-ink sm:text-sm">{a.name}</span>
                        <span className="shrink-0 text-xs font-bold tabular-nums text-forest">
                          {a.priceByRequest
                            ? 'By Request'
                            : a.price === 0
                              ? 'Gratis'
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
            </details>

            <div className="mt-4 rounded-2xl border border-line bg-white p-5">
              <h3 className="font-display text-base font-bold text-ink">
                Panduan Singkat Web Care &amp; Perbandingan Logo
              </h3>
              <div className="mt-3 space-y-3 text-xs leading-relaxed text-ink-muted">
                <div className="rounded-xl border border-line bg-paper p-3.5">
                  <p className="font-bold text-ink">Web Care Lite (Rp85.000/bln) vs Care Plus (Rp150.000/bln) — Opsional</p>
                  <p className="mt-1">
                    <strong>1 poin update</strong> berarti 1 ubahan ringan pada desain yang sudah ada — misalnya ganti 1 foto produk, ubah 1 harga layanan, perbarui nomor WA/jam buka, atau ganti 1 teks promo.
                  </p>
                  <ul className="mt-1.5 list-disc space-y-1 pl-4">
                    <li>
                      <strong>Care Lite (Rp85.000/bln):</strong> cek status web, SSL &amp; tombol WA + kuota <strong>6 poin/bulan</strong> + optimasi foto HP (estimasi maks. 1x24 jam kerja).
                    </li>
                    <li>
                      <strong>Care Plus (Rp150.000/bln):</strong> semua fitur Care Lite + kuota <strong>15 poin/bulan</strong> + gratis 1 banner promo sederhana/bln + prioritas hari yang sama.
                    </li>
                    <li>
                      <strong>Batas pekerjaan:</strong> kuota berlaku per bulan berjalan (tidak terakumulasi), bukan revisi tanpa batas, serta tidak mencakup tambah halaman baru, fitur baru, atau redesign tata letak. Jika jarang update, gunakan <strong>Update Eceran Rp30.000/putaran</strong> (maks. 3 poin, est. 2–3 hari kerja).
                    </li>
                  </ul>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-line bg-paper p-3.5">
                    <p className="font-bold text-ink">Logo Simple (Rp0 · Semua Paket)</p>
                    <p className="mt-1">
                      1 logo SVG/PNG transparan minimalis untuk header website, atau membantu merapikan logo bawaan Anda ke PNG transparan selama memungkinkan.
                    </p>
                  </div>
                  <div className="rounded-xl border border-forest/20 bg-mist p-3.5">
                    <p className="font-bold text-forest">Logo Profesional (Rp200.000 → Rp0 · Digital Lengkap)</p>
                    <p className="mt-1">
                      Pembuatan logo bisnis lebih matang atau penyempurnaan logo Anda, plus <strong>Favicon</strong> tab browser &amp; <strong>Open Graph Meta</strong> agar link rapi saat dibagikan ke WhatsApp/IG.
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border border-line bg-paper p-3.5">
                  <p className="font-bold text-ink">Perbedaan SEO Bawaan vs SEO Advanced (Rp150.000) vs Ongoing SEO</p>
                  <ul className="mt-1.5 list-disc space-y-1 pl-4">
                    <li>
                      <strong>Technical Baseline (otomatis ada di struktur web):</strong> halaman responsif HP, HTTPS, semantic HTML, serta tag judul/deskripsi dasar agar mesin pencari bisa membaca halaman — belum disertai riset kata kunci maupun optimasi per layanan.
                    </li>
                    <li>
                      <strong>On-Page SEO Advanced (opsional Rp150.000, sekali bayar):</strong> riset kata kunci layanan relevan di Indonesia, penataan heading H1–H3 &amp; copy on-page, JSON-LD Schema, serta pengiriman sitemap ke Search Console (tetap tanpa janji peringkat #1 Google).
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

      <section className="border-b border-line bg-paper py-10 sm:py-14">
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
