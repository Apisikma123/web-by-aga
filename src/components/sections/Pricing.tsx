import type { Icon as PhosphorIcon } from '@phosphor-icons/react/dist/lib/types';
import { Globe as PhGlobe } from '@phosphor-icons/react/dist/ssr/Globe';
import { HardDrives } from '@phosphor-icons/react/dist/ssr/HardDrives';
import { Package as PhPackage } from '@phosphor-icons/react/dist/ssr/Package';
import { AlertCircle, ArrowDownRight, ArrowUpRight, Calculator, Check, Info } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { waMessages } from '../../config/site';
import { portfolioItems } from '../../data/portfolio';
import {
  costComparisonRows,
  domainHostingOptions,
  downPaymentLabel,
  entryPackageIds,
  formatRupiah,
  priceLabel,
  pricingAddons,
  pricingPackages,
  transparencyDetails,
  type DomainHostingItem,
  type PackageGroup,
  type PricingPackage,
} from '../../data/pricing';
import {
  OWN_DOMAIN_ID,
  OWN_HOSTING_ID,
  buildCalculatorWaMessage,
  computeEstimate,
  resolveCompatibleHostingId,
} from '../../lib/calculator';
import { Container } from '../ui/Container';
import { Icon3DBadge } from '../ui/Icon3DBadge';
import { SnapCarousel } from '../ui/SnapCarousel';
import { WhatsAppLink } from '../ui/WhatsAppLink';
import { btn } from '../ui/button';

type PricingTab = 'entry' | 'groupA' | 'groupB' | 'groupC';
type EstimatorTab = 'calc' | 'infra' | 'transparency';

const demoByPackage = new Map(portfolioItems.map((item) => [item.packageId, item]));

const byGroups = (groups: readonly PackageGroup[]) =>
  pricingPackages.filter((p) => groups.includes(p.group));

const entryPackages = entryPackageIds
  .map((id) => pricingPackages.find((p) => p.id === id))
  .filter((p): p is PricingPackage => Boolean(p));

const pricingTabs: readonly {
  id: PricingTab;
  label: string;
  count: number;
  subtitle: string;
}[] = [
  {
    id: 'entry',
    label: 'Pilihan Awal',
    count: entryPackages.length,
    subtitle: 'Tiga paket paling mudah dipahami sebagai pintu masuk untuk UMKM.',
  },
  {
    id: 'groupA',
    label: 'A. Mulai Tampil Online',
    count: byGroups(['start']).length,
    subtitle: 'Website Mini, Profil Usaha, dan Website Portofolio.',
  },
  {
    id: 'groupB',
    label: 'B. Jualan & Reservasi',
    count: byGroups(['sell']).length,
    subtitle: 'Menu Digital + QR, Katalog Produk, Kost & Rental, dan Booking WhatsApp Lite.',
  },
  {
    id: 'groupC',
    label: 'C. Bisnis & Sistem',
    count: byGroups(['complete', 'custom']).length,
    subtitle: 'Paket Digital Lengkap dan Custom Web Application berdatabase.',
  },
];

function PackageCard({
  pkg,
  emphasized = false,
  className = '',
}: {
  pkg: PricingPackage;
  emphasized?: boolean;
  className?: string;
}) {
  const demo = demoByPackage.get(pkg.id);

  return (
    <article
      className={`flex flex-col justify-between rounded-2xl p-5 transition-base ${
        emphasized
          ? 'border-2 border-forest bg-white text-ink shadow-soft'
          : 'border border-line bg-white text-ink'
      } ${className}`}
    >
      <div>
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="font-display text-lg font-bold tracking-tight text-ink">{pkg.name}</h3>
          {emphasized && (
            <span className="shrink-0 rounded-full bg-mist px-2.5 py-0.5 text-[11px] font-semibold text-forest">
              Profil umum
            </span>
          )}
        </div>

        <div className="mt-3 border-y border-line py-3">
          <p className="font-display text-2xl font-bold tracking-tight text-forest tabular-nums sm:text-[1.7rem]">
            {priceLabel(pkg)}
          </p>
          <p className="mt-0.5 text-xs text-ink-muted">
            Sekali bayar · DP 50% jasa: <strong className="text-ink">{downPaymentLabel(pkg)}</strong>
          </p>
        </div>

        <p className="mt-3 text-xs leading-relaxed text-ink sm:text-[13px]">{pkg.benefit}</p>
        <p className="mt-2 text-xs leading-relaxed text-ink-muted">
          <strong className="font-semibold text-ink">Cocok untuk:</strong> {pkg.targetNiche}
        </p>

        <ul className="mt-3 space-y-1.5 border-t border-line pt-3">
          {pkg.scope.map((item) => (
            <li key={item} className="flex gap-2 text-xs leading-snug text-ink">
              <Check className="mt-0.5 size-3.5 shrink-0 text-forest" strokeWidth={2.4} aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <p className="mt-3 rounded-xl bg-paper p-2.5 text-[11px] leading-relaxed text-ink-muted">
          <strong className="font-semibold text-ink">Batasan lingkup:</strong> {pkg.limits}
        </p>
      </div>

      <div className="mt-4 flex flex-col gap-2 pt-1">
        <WhatsAppLink
          message={waMessages.package(pkg.name, priceLabel(pkg))}
          className={btn(emphasized ? 'forest' : 'outline', 'min-h-10 w-full text-xs font-semibold')}
        >
          Konsultasi {pkg.name}
        </WhatsAppLink>
        {demo && (
          <Link
            to={demo.demoPath}
            className="inline-flex min-h-9 w-full items-center justify-center gap-1.5 rounded-full text-xs font-semibold text-forest transition-base hover:bg-mist"
          >
            Lihat Demo: {demo.brand}
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </Link>
        )}
      </div>
    </article>
  );
}

function InfraColumn({
  title,
  items,
  icon,
}: {
  title: string;
  items: readonly DomainHostingItem[];
  icon: PhosphorIcon;
}) {
  return (
    <div className="flex flex-col rounded-2xl border border-line bg-white p-5">
      <div className="flex items-center gap-2.5">
        <Icon3DBadge icon={icon} tone="ivory" size="sm" />
        <h3 className="font-display text-sm font-bold text-forest">{title}</h3>
      </div>
      <ul className="mt-3.5 divide-y divide-line">
        {items.map((item) => (
          <li key={item.id} className="py-2.5 first:pt-0 last:pb-0">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-xs font-semibold text-ink sm:text-sm">{item.name}</span>
              <span className="shrink-0 text-xs font-bold text-forest tabular-nums sm:text-sm">
                {item.customPriceLabel ? (
                  item.customPriceLabel
                ) : (
                  <>
                    {formatRupiah(item.price)}
                    <span className="text-[11px] font-normal text-ink-muted">/thn</span>
                  </>
                )}
              </span>
            </div>
            <p className="mt-0.5 text-[11px] leading-relaxed text-ink-muted">{item.description}</p>
            {(item.saving || item.badge) && (
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {item.saving && (
                  <span className="inline-flex rounded-full bg-mist px-2 py-0.5 text-[10px] font-semibold text-forest">
                    Potongan thn ke-1 {formatRupiah(item.saving)}
                  </span>
                )}
                {item.badge && (
                  <span className="inline-flex rounded-full border border-line bg-paper px-2 py-0.5 text-[10px] font-medium text-ink-muted">
                    {item.badge}
                  </span>
                )}
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

function PackageEstimatorPanel() {
  // Default paling ekonomis & kompatibel: Website Mini (Rp99.000) + .my.id (Rp39.000) + Cloudflare Static (Rp0) = Rp138.000
  const [pkgId, setPkgId] = useState<string>('PKG_WEB_MINI');
  const [domainId, setDomainId] = useState<string>('DOM_MY_ID');
  const [hostingId, setHostingId] = useState<string>('HOST_FREE');
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [autoSwitchNotice, setAutoSwitchNotice] = useState<string | null>(null);

  const handlePackageChange = (nextPkgId: string) => {
    setPkgId(nextPkgId);
    const check = resolveCompatibleHostingId(nextPkgId, hostingId);
    if (check.adjusted) {
      setHostingId(check.hostingId);
      setAutoSwitchNotice(
        'Pilihan hosting otomatis disesuaikan ke Server Pro Unlimited karena Custom Web Application membutuhkan server pendukung backend & database aktif.'
      );
    } else {
      setAutoSwitchNotice(null);
    }
  };

  const handleHostingChange = (nextHostId: string) => {
    setHostingId(nextHostId);
    setAutoSwitchNotice(null);
  };

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const estimate = computeEstimate({
    packageId: pkgId,
    domainId,
    hostingId,
    addonIds: selectedAddons,
  });

  const waMessage = buildCalculatorWaMessage(estimate);

  return (
    <div className="rounded-3xl border border-line bg-white p-5 shadow-soft sm:p-7">
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          <div>
            <label htmlFor="sim-package" className="block text-xs font-bold text-ink sm:text-sm">
              1. Pilih Paket Jasa Website (Sekali Bayar)
            </label>
            <select
              id="sim-package"
              value={pkgId}
              onChange={(e) => handlePackageChange(e.target.value)}
              className="mt-1.5 min-h-11 w-full rounded-xl border border-line bg-paper px-3.5 text-sm font-medium text-ink"
            >
              {pricingPackages.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({priceLabel(p)})
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2">
            <div>
              <label htmlFor="sim-domain" className="block text-xs font-bold text-ink sm:text-sm">
                2. Pilih Domain (Tahunan)
              </label>
              <select
                id="sim-domain"
                value={domainId}
                onChange={(e) => setDomainId(e.target.value)}
                className="mt-1.5 min-h-11 w-full rounded-xl border border-line bg-paper px-3.5 text-sm font-medium text-ink"
              >
                {domainHostingOptions.domains.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name} ({d.customPriceLabel ?? `${formatRupiah(d.price)}/tahun`})
                  </option>
                ))}
                <option value={OWN_DOMAIN_ID}>Sudah punya domain sendiri (Rp0)</option>
              </select>
            </div>

            <div>
              <label htmlFor="sim-hosting" className="block text-xs font-bold text-ink sm:text-sm">
                3. Pilih Hosting / Server
              </label>
              <select
                id="sim-hosting"
                value={estimate.effectiveHostingId}
                onChange={(e) => handleHostingChange(e.target.value)}
                className="mt-1.5 min-h-11 w-full rounded-xl border border-line bg-paper px-3.5 text-sm font-medium text-ink"
              >
                {domainHostingOptions.hosting.map((h) => {
                  const incompatible = Boolean(estimate.pkg.requiresBackend && h.id === 'HOST_FREE');
                  return (
                    <option key={h.id} value={h.id} disabled={incompatible}>
                      {h.name} ({h.customPriceLabel ?? `${formatRupiah(h.price)}/tahun`})
                      {incompatible ? ' - Tidak kompatibel untuk aplikasi backend' : ''}
                    </option>
                  );
                })}
                <option value={OWN_HOSTING_ID}>Sudah punya hosting sendiri (Rp0)</option>
              </select>
            </div>
          </div>

          {(autoSwitchNotice || estimate.backendWarning) && (
            <div
              role="status"
              className="flex items-start gap-2 rounded-xl border border-forest/25 bg-mist p-3 text-xs leading-relaxed text-ink"
            >
              <AlertCircle className="mt-0.5 size-4 shrink-0 text-forest" aria-hidden="true" />
              <p>{autoSwitchNotice ?? estimate.backendWarning}</p>
            </div>
          )}

          <div>
            <p className="text-xs font-bold text-ink sm:text-sm">4. Layanan Tambahan Opsional (Tidak Wajib)</p>
            <div className="mt-1.5 grid gap-2 sm:grid-cols-2">
              {pricingAddons.map((addon) => {
                const checked = selectedAddons.includes(addon.id);
                return (
                  <label
                    key={addon.id}
                    className={`flex cursor-pointer items-start gap-2 rounded-xl border p-2.5 text-xs transition-base ${
                      checked ? 'border-forest bg-mist/80' : 'border-line bg-paper hover:border-ink/30'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleAddon(addon.id)}
                      className="mt-0.5 size-4 accent-forest"
                    />
                    <span className="flex-1 leading-snug">
                      <span className="block font-semibold text-ink">{addon.name}</span>
                      <span className="text-[11px] text-ink-muted">
                        {formatRupiah(addon.price)} ({addon.billing})
                      </span>
                    </span>
                  </label>
                );
              })}
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl bg-forest p-5 text-white lg:col-span-5">
          <div>
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold text-lime">Rincian Perhitungan Biaya</p>
              <span className="text-[11px] text-white/70">Real-time</span>
            </div>
            <h3 className="font-display mt-1 text-lg font-bold">{estimate.pkg.name}</h3>
            <p className="text-xs text-white/75">Cocok untuk: {estimate.pkg.targetNiche}</p>

            {/* Bagian A: Biaya Jasa Sekali Bayar & DP 50% Jasa */}
            <div className="mt-3.5 border-t border-white/15 pt-3">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-white/65">
                A. Biaya Jasa Pembuatan (Sekali Bayar)
              </p>
              <dl className="mt-2 space-y-1.5 text-xs sm:text-[13px]">
                <div className="flex justify-between gap-3">
                  <dt className="text-white/85">Harga paket jasa</dt>
                  <dd className="font-semibold tabular-nums">{priceLabel(estimate.pkg)}</dd>
                </div>
                {estimate.oneTimeAddonTotal > 0 && (
                  <div className="flex justify-between gap-3">
                    <dt className="text-white/85">Add-on sekali bayar</dt>
                    <dd className="font-semibold tabular-nums">{formatRupiah(estimate.oneTimeAddonTotal)}</dd>
                  </div>
                )}
                <div className="flex justify-between gap-3 text-lime">
                  <dt className="font-semibold">DP 50% biaya jasa (di awal)</dt>
                  <dd className="font-bold tabular-nums" data-testid="calc-dp-jasa">
                    {estimate.pkg.startingFrom
                      ? '50% dari kesepakatan jasa'
                      : formatRupiah(estimate.serviceDpAmount)}
                  </dd>
                </div>
                <div className="flex justify-between gap-3 text-xs text-white/75">
                  <dt>Pelunasan 50% sisa jasa (sebelum live)</dt>
                  <dd className="font-semibold tabular-nums">
                    {estimate.pkg.startingFrom
                      ? '50% dari kesepakatan jasa'
                      : formatRupiah(estimate.serviceFinalAmount)}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Bagian B: Biaya Domain & Hosting (Tahunan) */}
            <div className="mt-3 border-t border-white/15 pt-3">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-white/65">
                B. Domain & Hosting (Tahunan, Terpisah)
              </p>
              <dl className="mt-2 space-y-1.5 text-xs sm:text-[13px]">
                <div className="flex justify-between gap-3">
                  <dt className="text-white/85">
                    Domain ({estimate.domain ? estimate.domain.name : 'Milik sendiri'})
                  </dt>
                  <dd className="font-semibold tabular-nums" data-testid="calc-domain">
                    {estimate.domain?.customPriceLabel
                      ? estimate.domain.customPriceLabel
                      : estimate.domainFirstYear > 0
                        ? `${formatRupiah(estimate.domainFirstYear)}/thn`
                        : 'Rp0'}
                  </dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-white/85">
                    Hosting ({estimate.hosting ? estimate.hosting.name : 'Milik sendiri'})
                  </dt>
                  <dd className="font-semibold tabular-nums" data-testid="calc-hosting">
                    {estimate.hosting?.customPriceLabel
                      ? estimate.hosting.customPriceLabel
                      : estimate.hostingFirstYear > 0
                        ? `${formatRupiah(estimate.hostingFirstYear)}/thn`
                        : 'Rp0'}
                  </dd>
                </div>
                {estimate.bundleDiscount > 0 && (
                  <div className="flex justify-between gap-3 text-lime">
                    <dt className="font-semibold">Diskon bundling tahun ke-1</dt>
                    <dd className="font-bold tabular-nums" data-testid="calc-discount">
                      -{formatRupiah(estimate.bundleDiscount)}
                    </dd>
                  </div>
                )}
              </dl>
            </div>

            {/* Bagian C: Total Tahun Pertama & Perpanjangan Tahun Berikutnya */}
            <div className="mt-3.5 rounded-xl bg-white/10 p-3">
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-xs font-semibold text-white sm:text-sm">Total biaya tahun pertama</span>
                <span
                  className="font-display text-xl font-bold text-lime tabular-nums sm:text-2xl"
                  data-testid="calc-first-year"
                >
                  {estimate.pkg.startingFrom ? 'Mulai ' : ''}
                  {formatRupiah(estimate.firstYearTotal)}
                </span>
              </div>
              <div className="mt-1.5 flex items-baseline justify-between gap-3 border-t border-white/12 pt-1.5 text-xs text-white/85">
                <span>Estimasi perpanjangan tahun berikutnya</span>
                <span className="font-semibold tabular-nums" data-testid="calc-renewal">
                  {estimate.hasCustomDomainQuote
                    ? 'Menyesuaikan tarif domain'
                    : `${formatRupiah(estimate.renewalAnnualEstimate)}/tahun`}
                </span>
              </div>
              {estimate.monthlyAddonTotal > 0 && (
                <div className="mt-1 flex items-baseline justify-between gap-3 text-xs text-white/80">
                  <span>Add-on bulanan opsional</span>
                  <span className="font-semibold tabular-nums">
                    {formatRupiah(estimate.monthlyAddonTotal)}/bulan
                  </span>
                </div>
              )}
            </div>
          </div>

          <div className="mt-4 space-y-2">
            <WhatsAppLink message={waMessage} className={btn('lime', 'min-h-11 w-full text-xs font-bold sm:text-sm')}>
              Konsultasi Rincian Ini via WhatsApp
            </WhatsAppLink>
            <p className="text-[11px] leading-relaxed text-white/75">
              DP 50% hanya dari biaya jasa. Maksimal 2x revisi minor gratis (ekstra Rp50.000/putaran). Setelah lunas,
              akses cPanel & file website diserahkan. Perpanjangan tahun ke-2 mengikuti tarif registrar/server.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Pricing() {
  const [activePricingTab, setActivePricingTab] = useState<PricingTab>('entry');
  const [activeEstimatorTab, setActiveEstimatorTab] = useState<EstimatorTab>('calc');

  const currentTabMeta = pricingTabs.find((t) => t.id === activePricingTab) ?? pricingTabs[0]!;
  const groupAPackages = byGroups(['start']);
  const groupBPackages = byGroups(['sell']);
  const groupCPackages = byGroups(['complete', 'custom']);

  return (
    <>
      {/* SECTION 1: DAFTAR PAKET (1-LAYAR VIA TAB & CAROUSEL) */}
      <section id="harga" className="section-stage overflow-x-clip border-b border-line bg-paper py-12 sm:py-16">
        <Container>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="font-display text-balance text-2xl font-bold leading-tight tracking-[-0.02em] sm:text-4xl">
                Daftar Harga Paket yang Jelas dan Transparan.
              </h2>
              <p className="mt-2 max-w-[62ch] text-sm leading-relaxed text-ink-muted sm:text-base">
                Harga jasa website dibayar sekali bayar. Domain dan hosting terpisah sesuai kebutuhan, tersedia opsi
                hosting statis gratis.
              </p>
            </div>

            <a
              href="#kalkulator"
              className="inline-flex min-h-10 w-fit items-center gap-1.5 rounded-full border border-forest/25 bg-white px-4 text-xs font-semibold text-forest transition-base hover:bg-forest hover:text-white"
            >
              <Calculator className="size-3.5" aria-hidden="true" />
              Hitung di Kalkulator
              <ArrowDownRight className="size-3.5" aria-hidden="true" />
            </a>
          </div>

          <div
            role="tablist"
            aria-label="Kelompok paket harga website"
            className="mt-5 flex flex-wrap gap-2"
          >
            {pricingTabs.map((tab) => {
              const selected = activePricingTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActivePricingTab(tab.id)}
                  className={`inline-flex min-h-10 items-center gap-2 rounded-full px-4 text-xs font-semibold transition-base sm:text-sm ${
                    selected
                      ? 'bg-forest text-white shadow-soft'
                      : 'border border-line bg-white text-ink-muted hover:border-forest hover:text-ink'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold tabular-nums ${
                      selected ? 'bg-white/18 text-lime' : 'bg-mist text-forest'
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="mt-3 text-xs font-medium text-ink-muted">{currentTabMeta.subtitle}</p>

          <div className="mt-4">
            {activePricingTab === 'entry' && (
              <div className="grid gap-4 lg:grid-cols-3">
                {entryPackages.map((pkg) => (
                  <PackageCard key={pkg.id} pkg={pkg} emphasized={pkg.id === 'PKG_PROFIL_USAHA'} />
                ))}
              </div>
            )}

            {activePricingTab === 'groupA' && (
              <div className="grid gap-4 lg:grid-cols-3">
                {groupAPackages.map((pkg) => (
                  <PackageCard key={pkg.id} pkg={pkg} emphasized={pkg.id === 'PKG_PROFIL_USAHA'} />
                ))}
              </div>
            )}

            {activePricingTab === 'groupB' && (
              <SnapCarousel label="Paket Kelompok B: Jualan dan Reservasi" count={groupBPackages.length}>
                {groupBPackages.map((pkg) => (
                  <PackageCard
                    key={pkg.id}
                    pkg={pkg}
                    className="w-[86%] shrink-0 snap-start sm:w-[62%] lg:w-[calc(33.333%-11px)]"
                  />
                ))}
              </SnapCarousel>
            )}

            {activePricingTab === 'groupC' && (
              <div className="grid gap-4 lg:grid-cols-2">
                {groupCPackages.map((pkg) => (
                  <PackageCard key={pkg.id} pkg={pkg} emphasized={pkg.id === 'PKG_LENGKAP'} />
                ))}
              </div>
            )}
          </div>
        </Container>
      </section>

      {/* SECTION 2: KALKULATOR, DOMAIN/HOSTING & TRANSPARANSI (1-LAYAR VIA TAB) */}
      <section id="kalkulator" className="section-stage overflow-x-clip border-b border-line bg-mist py-12 sm:py-16">
        <Container>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="font-display text-balance text-2xl font-bold leading-tight tracking-[-0.02em] sm:text-4xl">
                Hitung Total Biaya & Perpanjangan Secara Transparan.
              </h2>
              <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-ink-muted sm:text-base">
                Default menggunakan opsi paling ekonomis yang kompatibel (Website Mini + .my.id + Cloudflare Static =
                Rp138.000 tahun pertama).
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Rincian kalkulator, domain hosting, dan transparansi"
              className="flex flex-wrap gap-1.5"
            >
              {(
                [
                  { id: 'calc', label: 'Kalkulator Biaya' },
                  { id: 'infra', label: 'Domain & Hosting' },
                  { id: 'transparency', label: 'Transparansi & Kepemilikan' },
                ] as const
              ).map((tab) => {
                const selected = activeEstimatorTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveEstimatorTab(tab.id)}
                    className={`min-h-10 rounded-full px-4 text-xs font-semibold transition-base sm:text-sm ${
                      selected
                        ? 'bg-forest text-white shadow-soft'
                        : 'border border-line bg-white text-ink-muted hover:border-forest hover:text-ink'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6">
            {activeEstimatorTab === 'calc' && <PackageEstimatorPanel />}

            {activeEstimatorTab === 'infra' && (
              <div id="domain-hosting" className="rounded-3xl border border-line bg-paper p-5 sm:p-6">
                <div className="grid gap-4 lg:grid-cols-3">
                  <InfraColumn title="Pilihan Domain (Tahunan)" items={domainHostingOptions.domains} icon={PhGlobe} />
                  <InfraColumn title="Pilihan Hosting / Server" items={domainHostingOptions.hosting} icon={HardDrives} />
                  <InfraColumn
                    title="Contoh Kombinasi Bundling"
                    items={domainHostingOptions.bundling}
                    icon={PhPackage}
                  />
                </div>
                <p className="mt-4 text-xs leading-relaxed text-ink-muted">{domainHostingOptions.note}</p>
              </div>
            )}

            {activeEstimatorTab === 'transparency' && (
              <div
                id="transparansi-biaya"
                className="rounded-3xl border border-line bg-white p-5 shadow-soft sm:p-7"
              >
                <div className="grid gap-6 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <div className="flex items-start gap-2.5">
                      <Info className="mt-0.5 size-5 shrink-0 text-forest" aria-hidden="true" />
                      <p className="text-xs leading-relaxed text-ink-muted sm:text-sm">
                        Harga jasa website merupakan pembayaran sekali bayar. Domain dan hosting dapat dibeli terpisah
                        sesuai kebutuhan. Tersedia opsi hosting statis gratis untuk website yang kompatibel.
                      </p>
                    </div>

                    <div className="mt-4 overflow-x-auto rounded-2xl border border-line">
                      <table className="w-full border-collapse text-left text-xs sm:text-sm">
                        <thead>
                          <tr className="border-b border-line bg-mist text-[11px] font-bold uppercase tracking-wider text-forest">
                            <th className="px-3.5 py-2.5">Komponen</th>
                            <th className="px-3.5 py-2.5">Skema Pembayaran</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-line bg-white">
                          {costComparisonRows.map((row) => (
                            <tr key={row.component}>
                              <td className="px-3.5 py-2.5 font-semibold text-ink">{row.component}</td>
                              <td className="px-3.5 py-2.5 text-ink-muted">{row.payment}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
                    {transparencyDetails.map((item) => (
                      <div key={item.title} className="rounded-2xl border border-line bg-paper p-3.5">
                        <h3 className="text-xs font-bold text-ink sm:text-sm">{item.title}</h3>
                        <p className="mt-1 text-xs leading-relaxed text-ink-muted">{item.text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </Container>
      </section>
    </>
  );
}
