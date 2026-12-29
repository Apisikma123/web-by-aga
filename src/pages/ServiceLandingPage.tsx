import { useEffect } from 'react';
import {
  ArrowUpRight,
  Briefcase,
  Check,
  Clock,
  Code,
  Coins,
  Compass,
  Devices,
  Plus,
  Receipt,
  ShieldCheck,
  Storefront,
  WhatsappLogo,
} from '@phosphor-icons/react';
import { Link, useLocation } from 'react-router-dom';
import { PUBLIC_LEGAL_PAGES_ENABLED } from '../config/site';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Container } from '../components/ui/Container';
import { BrowserFrame } from '../components/ui/DeviceFrames';
import { Icon3DBadge } from '../components/ui/Icon3DBadge';
import { WhatsAppLink } from '../components/ui/WhatsAppLink';

const idealForIcons = [Storefront, Briefcase, Compass, Devices];
import { btn } from '../components/ui/button';
import { siteConfig } from '../config/site';
import { processSteps } from '../data/content';
import { portfolioItems, realProjects } from '../data/portfolio';
import { formatRupiah, priceLabel, pricingPackages } from '../data/pricing';
import { getRouteSeo } from '../data/seo';
import { getServicePageByPath } from '../data/servicePages';
import { getStandardBundle, standardBundlePriceLabel } from '../lib/calculator';
import { trackEvent } from '../lib/analytics';
import NotFound from './NotFound';

export default function ServiceLandingPage() {
  const { pathname } = useLocation();
  const spec = getServicePageByPath(pathname);

  useEffect(() => {
    if (spec) {
      trackEvent('service_page_view', { service: spec.path, location: spec.path });
    }
  }, [spec]);

  if (!spec) {
    return <NotFound />;
  }

  const meta = getRouteSeo(pathname);
  const packages = spec.packageIds
    .map((id) => pricingPackages.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
  const demos = spec.demoSlugs
    .map((slug) => portfolioItems.find((d) => d.slug === slug))
    .filter((d): d is NonNullable<typeof d> => Boolean(d));
  const clients = spec.clientProjectIds
    .map((id) => realProjects.find((p) => p.id === id && p.publicationStatus === 'PUBLIC'))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="bg-paper text-ink">
      {/* HERO & DIRECT AEO ANSWER */}
      <section className="border-b border-white/10 bg-[#06181e] pb-12 pt-24 text-white sm:pb-16 sm:pt-32">
        <Container>
          <Breadcrumbs items={meta.breadcrumbs} dark />
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#e7c37e]">{spec.eyebrow}</p>
          <h1 className="font-display mt-2.5 max-w-4xl text-balance text-3xl font-bold leading-[1.1] tracking-[-0.025em] text-white sm:text-5xl">
            {spec.h1}
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">{spec.lead}</p>

          <div className="mt-6 max-w-3xl rounded-2xl border border-[#e7c37e]/35 bg-white/[0.05] p-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#e7c37e]">Ringkasan Jawaban</p>
            <p className="mt-1.5 text-sm leading-relaxed text-white/90">{spec.directAnswer}</p>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <WhatsAppLink
              message={spec.waMessage}
              trackLabel={`Service Hero: ${spec.navLabel}`}
              className={btn('lime', 'min-h-12 px-7 text-sm font-bold')}
            >
              <WhatsappLogo className="size-4 shrink-0" weight="fill" aria-hidden="true" />
              Diskusikan Proyek
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </WhatsAppLink>
            <Link
              to="/harga-pembuatan-website#kalkulator"
              onClick={() =>
                trackEvent('pricing_cta_click', { label: `Service Hero Calculator: ${spec.navLabel}`, service: spec.path })
              }
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/25 px-6 text-sm font-semibold text-white transition-base hover:border-[#e7c37e] hover:text-[#e7c37e]"
            >
              Hitung di Kalkulator
            </Link>
          </div>
        </Container>
      </section>

      {/* PROBLEMS SOLVED & TARGET USE CASES */}
      <section className="border-b border-line bg-paper py-10 sm:py-14">
        <Container className="space-y-8">
          <div className="rounded-2xl border border-forest/18 bg-mist/70 p-5 sm:p-6">
            <h2 className="font-display text-xl font-bold tracking-[-0.02em] text-ink sm:text-2xl">
              Masalah Usaha yang Diselesaikan
            </h2>
            <ul className="mt-3.5 grid gap-3 md:grid-cols-3">
              {spec.problemsSolved.map((prob) => (
                <li key={prob} className="flex items-start gap-2.5 rounded-xl border border-line bg-white p-4 text-xs leading-relaxed text-ink sm:text-[13px]">
                  <Check className="mt-0.5 size-4 shrink-0 text-forest" weight="bold" aria-hidden="true" />
                  <span>{prob}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
              Cocok untuk Jenis Usaha Berikut
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {spec.idealFor.map((item, idx) => {
                const IdealIcon = idealForIcons[idx % idealForIcons.length] ?? Storefront;
                return (
                  <article key={item.title} className="rounded-2xl border border-line bg-white p-5 shadow-xs">
                    <h3 className="font-display flex items-center gap-2 text-base font-bold text-ink">
                      <IdealIcon className="size-4.5 shrink-0 text-forest" weight="duotone" aria-hidden="true" />
                      <span>{item.title}</span>
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-ink-muted sm:text-[13px]">{item.detail}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      {/* RELEVANT PACKAGES */}
      <section className="border-b border-line bg-mist py-10 sm:py-14">
        <Container>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
                Pilihan Paket &amp; Rincian Biaya Transparan
              </h2>
              <p className="mt-1.5 text-xs text-ink-muted sm:text-sm">
                Sudah termasuk Domain .my.id tahun ke-1 (Rp40.000) dan Cloudflare Static (Rp0), kecuali Aplikasi Web Custom.
              </p>
            </div>
            <Link
              to="/harga-pembuatan-website"
              className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-forest underline decoration-forest/35 hover:text-accent"
            >
              Lihat semua 9 paket
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {packages.map((pkg) => {
              const bundle = getStandardBundle(pkg.id);
              return (
                <article
                  key={pkg.id}
                  className="flex flex-col justify-between rounded-2xl border border-forest/15 bg-white p-5 shadow-soft"
                >
                  <div>
                    <span className="inline-flex rounded-full bg-mist px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-forest">
                      {pkg.tierLabel}
                    </span>
                    <div className="mt-2 flex items-baseline justify-between gap-2">
                      <h3 className="font-display text-lg font-bold text-ink">{pkg.name}</h3>
                      <p className="font-display text-xl font-bold text-forest tabular-nums">
                        {standardBundlePriceLabel(bundle)}
                      </p>
                    </div>
                    <p className="mt-1 text-[11px] text-ink-muted">
                      Skema 50/50: DP awal {pkg.startingFrom ? '50%' : formatRupiah(bundle.initialUpfrontTotal)} + Lunas{' '}
                      {pkg.startingFrom ? '50%' : formatRupiah(bundle.finalPaymentAmount)} (Jasa {priceLabel(pkg)} + .my.id{' '}
                      {formatRupiah(bundle.domainFirstYear)}
                      {bundle.hostingFirstYear > 0 ? ` + Server ${formatRupiah(bundle.hostingFirstYear)}` : ''})
                    </p>
                    <p className="mt-2.5 text-xs leading-relaxed text-ink">{pkg.benefit}</p>
                    <ul className="mt-3 space-y-1.5 border-t border-line pt-3 text-xs text-ink">
                      {pkg.scope.map((s) => (
                        <li key={s} className="flex items-start gap-2">
                          <Check className="mt-0.5 size-3.5 shrink-0 text-forest" aria-hidden="true" />
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-3 border-t border-line pt-2.5 text-[11px] leading-relaxed text-ink-muted">
                      <strong className="text-ink">Batasan:</strong> {pkg.limits}
                    </p>
                  </div>
                  <WhatsAppLink
                    message={spec.waMessage}
                    trackLabel={`Package Card: ${pkg.name}`}
                    className={btn('forest', 'mt-4 min-h-11 w-full text-xs font-bold')}
                  >
                    Diskusikan Proyek
                  </WhatsAppLink>
                </article>
              );
            })}
          </div>
          <div className="mt-6 rounded-2xl border border-line bg-white p-5">
            <div className="flex items-center gap-3">
              <Icon3DBadge icon={Receipt} tone="petrol" size="sm" />
              <h2 className="font-display text-lg font-bold text-ink">
                Ringkasan Ketentuan Biaya, Perpanjangan &amp; Kepemilikan Website
              </h2>
            </div>
            <div className="mt-3 grid gap-3 text-xs sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <p className="inline-flex items-center gap-1.5 font-bold text-forest">
                  <Coins className="size-4 shrink-0" weight="duotone" aria-hidden="true" />
                  Pembayaran 2 Tahap (50/50)
                </p>
                <p className="mt-1 text-ink-muted">
                  DP 50% di awal setelah lingkup disepakati tertulis; pelunasan 50% setelah website selesai sebelum publikasi.
                </p>
              </div>
              <div>
                <p className="inline-flex items-center gap-1.5 font-bold text-forest">
                  <Clock className="size-4 shrink-0" weight="duotone" aria-hidden="true" />
                  Biaya Tahun Ke-2+
                </p>
                <p className="mt-1 text-ink-muted">
                  Hanya perpanjangan domain (.my.id + DNS Rp60.000/tahun; .com estimasi Rp280.000/tahun). Cloudflare Static Rp0.
                </p>
              </div>
              <div>
                <p className="inline-flex items-center gap-1.5 font-bold text-forest">
                  <ShieldCheck className="size-4 shrink-0" weight="duotone" aria-hidden="true" />
                  Tanpa Bulanan Wajib
                </p>
                <p className="mt-1 text-ink-muted">
                  Tidak ada kewajiban langganan bulanan. Update Konten Tambahan Rp30.000/putaran, Perawatan Website Rp85.000/bln, atau Perawatan Website Prioritas Rp150.000/bln hanya opsional.
                </p>
              </div>
              <div>
                <p className="inline-flex items-center gap-1.5 font-bold text-forest">
                  <Code className="size-4 shrink-0" weight="duotone" aria-hidden="true" />
                  Hak Milik &amp; Garansi 14 Hari
                </p>
                <p className="mt-1 text-ink-muted">
                  Domain atas nama usaha Anda, file website / source code diserahkan saat lunas, dan garansi bug 14 hari.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* COMPARISON TABLE & DELIVERABLES */}
      <section className="border-b border-line bg-paper py-10 sm:py-14">
        <Container className="grid gap-8 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
              {spec.comparisonTitle}
            </h2>
            <div className="mt-5 overflow-x-auto rounded-2xl border border-line bg-white">
              <table className="w-full border-collapse text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-line bg-mist text-forest">
                    {spec.comparisonHeaders.map((h) => (
                      <th key={h} className="px-4 py-3 font-bold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {spec.comparisonRows.map((row) => (
                    <tr key={row[0]}>
                      {row.map((cell, cIdx) => (
                        <td
                          key={`${row[0]}-${cIdx}`}
                          className={`px-4 py-3 ${cIdx === 0 ? 'font-semibold text-ink' : 'text-ink-muted'}`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-5">
            <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
              Yang Anda Terima
            </h2>
            <ul className="mt-5 space-y-2.5 rounded-2xl border border-line bg-white p-5">
              {spec.deliverables.map((d) => (
                <li key={d} className="flex items-start gap-2.5 text-xs leading-relaxed text-ink sm:text-sm">
                  <Check className="mt-0.5 size-4 shrink-0 text-forest" aria-hidden="true" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* DEMOS & VERIFIED CLIENTS */}
      <section className="border-b border-line bg-mist py-10 sm:py-14">
        <Container>
          <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
            Contoh Demo Konsep &amp; Proyek Klien Terkait
          </h2>
          <p className="mt-1.5 text-xs text-ink-muted sm:text-sm">
            Demo konsep adalah simulasi struktur interaktif; proyek klien memiliki domain aktif yang dapat Anda kunjungi.
          </p>

          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {demos.map((d) => (
              <article key={d.slug} className="flex flex-col justify-between rounded-2xl border border-line bg-white p-4">
                <div>
                  <BrowserFrame src={d.desktopImage} alt={`Demo konsep ${d.brand}`} />
                  <p className="mt-3 text-[10px] font-bold uppercase tracking-wider text-accent">{d.status}</p>
                  <h3 className="font-display mt-0.5 text-base font-bold text-ink">{d.brand}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-ink-muted">{d.summary}</p>
                </div>
                <Link
                  to={d.demoPath}
                  className="mt-3 inline-flex min-h-11 items-center gap-1 text-xs font-bold text-forest underline decoration-forest/35 hover:text-accent"
                >
                  Buka Demo Interaktif
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>

          {clients.length > 0 && (
            <div className="mt-8 border-t border-line pt-7">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h3 className="font-display text-xl font-bold text-ink">
                    Proyek Klien Komersial Nyata ({clients.length})
                  </h3>
                  <p className="text-xs text-ink-muted">
                    Domain aktif yang dikerjakan langsung oleh {siteConfig.owner}, terpisah dari demo konsep di atas.
                  </p>
                </div>
                <Link
                  to="/tentang"
                  className="inline-flex min-h-11 items-center gap-1 text-xs font-bold text-forest underline decoration-forest/35 hover:text-accent"
                >
                  Lihat seluruh studi kasus
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </Link>
              </div>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                {clients.map((c) => (
                  <article key={c.id} className="flex flex-col justify-between rounded-2xl border border-forest/20 bg-white p-5 shadow-xs">
                    <div>
                      <div className="overflow-hidden rounded-xl border border-line bg-mist">
                        <img
                          src={c.image}
                          alt={`Tampilan website klien ${c.title}`}
                          width={1200}
                          height={750}
                          loading="lazy"
                          decoding="async"
                          className="aspect-[16/10] w-full object-cover object-top"
                        />
                      </div>
                      <p className="mt-3 text-[11px] font-bold uppercase tracking-wider text-forest">
                        {c.status}{c.location ? ` · ${c.location}` : ''}
                      </p>
                      <h4 className="font-display mt-1 text-lg font-bold text-ink">{c.title}</h4>
                      <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                        <strong className="text-ink">Kebutuhan &amp; solusi:</strong> {c.solution ?? c.summary}
                      </p>
                      {c.outcome && (
                        <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                          <strong className="text-ink">Hasil terverifikasi:</strong> {c.outcome}
                        </p>
                      )}
                    </div>
                    {c.liveUrl && (
                      <a
                        href={c.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                          trackEvent('portfolio_case_click', {
                            label: c.title,
                            location: `service-${spec.path}`,
                          })
                        }
                        className="mt-4 inline-flex min-h-11 items-center gap-1.5 self-start rounded-full bg-forest px-4 text-xs font-bold text-white transition-base hover:bg-forest-soft"
                      >
                        Kunjungi {c.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                        <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* PROCESS & DIRECT DEVELOPER OWNERSHIP */}
          <div className="mt-8 rounded-2xl border border-line bg-white p-5 sm:p-6">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h3 className="font-display text-xl font-bold text-ink">
                  Alur Pengerjaan &amp; Pengembang Langsung
                </h3>
                <p className="mt-1 text-xs text-ink-muted">
                  Dikerjakan langsung oleh{' '}
                  <Link to="/tentang" className="font-semibold text-forest underline decoration-forest/35 hover:text-accent">
                    {siteConfig.owner}
                  </Link>{' '}
                  tanpa perantara — mulai dari diskusi kebutuhan hingga serah terima domain &amp; source code.
                </p>
              </div>
              <Link
                to="/id/inquiry"
                className="inline-flex min-h-11 shrink-0 items-center gap-1 text-xs font-bold text-forest underline decoration-forest/35 hover:text-accent"
              >
                Atau susun Project Brief dulu
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </Link>
            </div>
            <ol className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {processSteps.map((step) => (
                <li key={step.title} className="rounded-xl border border-line bg-paper p-3.5 text-xs">
                  <p className="font-bold text-forest">{step.title}</p>
                  <p className="mt-1 leading-relaxed text-ink-muted">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      {/* VISIBLE FAQ & INTERNAL LINKS */}
      <section className="bg-paper py-10 sm:py-14">
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
              Pertanyaan yang Sering Ditanyakan
            </h2>
            <div className="mt-4 border-t border-line">
              {spec.faqs.map((f) => (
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

          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-forest p-6 text-white">
              <h2 className="font-display text-xl font-bold text-white">Siap Memulai Website Usaha Anda?</h2>
              <p className="mt-2 text-xs leading-relaxed text-white/80 sm:text-sm">
                Konsultasi awal gratis bersama{' '}
                <a
                  href={siteConfig.portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#e7c37e] underline decoration-[#e7c37e]/45 hover:text-white"
                >
                  {siteConfig.owner}
                </a>{' '}
                untuk menentukan paket sesuai isi dan anggaran bisnis Anda.
              </p>
              <WhatsAppLink
                message={spec.waMessage}
                trackLabel={`Service Bottom: ${spec.navLabel}`}
                className={btn('lime', 'mt-5 min-h-11 w-full text-xs font-bold sm:text-sm')}
              >
                Diskusikan Proyek via WhatsApp
              </WhatsAppLink>
            </div>

            <div className="mt-5 rounded-2xl border border-line bg-mist p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-accent">Tautan &amp; Kebijakan Terkait</p>
              <ul className="mt-3 space-y-2 text-xs font-semibold text-forest sm:text-sm">
                {spec.relatedLinks.map((lnk) => (
                  <li key={lnk.to}>
                    <Link to={lnk.to} className="inline-flex min-h-9 items-center gap-1 underline decoration-forest/35 hover:text-accent">
                      {lnk.label}
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
                {PUBLIC_LEGAL_PAGES_ENABLED && (
                  <>
                    <li>
                      <Link to="/id/terms" className="inline-flex min-h-9 items-center gap-1 underline decoration-forest/35 hover:text-accent">
                        Ketentuan Penggunaan Situs
                        <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      </Link>
                    </li>
                    <li>
                      <Link to="/id/privacy" className="inline-flex min-h-9 items-center gap-1 underline decoration-forest/35 hover:text-accent">
                        Pemberitahuan Privasi
                        <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      </Link>
                    </li>
                  </>
                )}
              </ul>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
