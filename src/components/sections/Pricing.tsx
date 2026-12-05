import type { Icon as PhosphorIcon } from '@phosphor-icons/react/dist/lib/types';
import { Globe as PhGlobe } from '@phosphor-icons/react/dist/ssr/Globe';
import { HardDrives } from '@phosphor-icons/react/dist/ssr/HardDrives';
import { Package as PhPackage } from '@phosphor-icons/react/dist/ssr/Package';
import { AlertCircle, ArrowDownRight, ArrowUpRight, Calculator, Check } from 'lucide-react';
import { useState, type MouseEvent } from 'react';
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
}[] = [
  { id: 'entry', label: 'Pilihan Awal', count: entryPackages.length },
  { id: 'groupA', label: 'A. Mulai Tampil', count: byGroups(['start']).length },
  { id: 'groupB', label: 'B. Jualan & Reservasi', count: byGroups(['sell']).length },
  { id: 'groupC', label: 'C. Bisnis & Sistem', count: byGroups(['complete', 'custom']).length },
];

function PackageColumn({
  pkg,
  featured = false,
  className = '',
}: {
  pkg: PricingPackage;
  featured?: boolean;
  className?: string;
}) {
  const demo = demoByPackage.get(pkg.id);

  return (
    <article
      className={`flex flex-col justify-between rounded-[14px] border border-ink/12 p-5 transition-base ${
        featured ? 'bg-mist/70' : 'bg-white'
      } ${className}`}
    >
      <div>
        <h3 className="font-display text-lg font-bold tracking-[-0.02em] text-ink">{pkg.name}</h3>

        <div className="mt-2.5 border-b border-ink/12 pb-3">
          <p className="font-display text-[1.75rem] font-bold leading-none tracking-[-0.02em] text-forest tabular-nums">
            {priceLabel(pkg)}
          </p>
          <p className="mt-1.5 text-xs text-ink-muted">
            Sekali bayar · DP 50% jasa <strong className="font-semibold text-ink">{downPaymentLabel(pkg)}</strong>
          </p>
        </div>

        <p className="mt-3 text-xs leading-relaxed text-ink">{pkg.benefit}</p>
        <p className="mt-1.5 text-[11px] leading-snug text-ink-muted">
          <strong className="font-semibold text-ink">Cocok:</strong> {pkg.targetNiche}
        </p>

        <ul className="mt-3 space-y-1.5 border-t border-ink/10 pt-3">
          {pkg.scope.map((item) => (
            <li key={item} className="flex gap-2 text-xs leading-snug text-ink">
              <Check className="mt-0.5 size-3.5 shrink-0 text-forest" strokeWidth={2.2} aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <p className="mt-3 border-t border-ink/10 pt-2.5 text-[11px] leading-snug text-ink-muted">
          <strong className="font-semibold text-ink">Batasan:</strong> {pkg.limits}
        </p>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3 pt-1">
        <WhatsAppLink
          message={waMessages.package(pkg.name, priceLabel(pkg))}
          className={btn(featured ? 'forest' : 'outline', 'min-h-9 flex-1 px-3 text-xs font-semibold')}
        >
          Konsultasi
        </WhatsAppLink>
        {demo && (
          <Link
            to={demo.demoPath}
            className="inline-flex min-h-9 shrink-0 items-center gap-1 px-2 text-xs font-semibold text-forest underline decoration-forest/35 transition-base hover:text-accent hover:decoration-accent"
          >
            Demo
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
  className = '',
}: {
  title: string;
  items: readonly DomainHostingItem[];
  icon: PhosphorIcon;
  className?: string;
}) {
  return (
    <div className={`flex flex-col border-t-2 border-forest pt-3.5 ${className}`}>
      <div className="flex items-center gap-2.5">
        <Icon3DBadge icon={icon} tone="ivory" size="sm" />
        <h3 className="font-display text-sm font-bold text-ink">{title}</h3>
      </div>
      <ul className="mt-3 divide-y divide-ink/10">
        {items.map((item) => (
          <li key={item.id} className="py-2.5 first:pt-0 last:pb-0">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-xs font-semibold text-ink">{item.name}</span>
              <span className="font-display shrink-0 text-xs font-bold text-forest tabular-nums">
                {item.customPriceLabel ? (
                  item.customPriceLabel
                ) : (
                  <>
                    {formatRupiah(item.price)}
                    <span className="font-sans text-[10px] font-normal text-ink-muted">/thn</span>
                  </>
                )}
              </span>
            </div>
            <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-ink-muted">{item.description}</p>
            {item.saving && (
              <p className="mt-1 text-[10px] font-semibold text-accent">
                Potongan tahun ke-1 {formatRupiah(item.saving)}
              </p>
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
        'Hosting otomatis dialihkan ke Server Pro Unlimited karena Custom Web Application membutuhkan backend & database aktif.'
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
    <div className="grid gap-6 lg:grid-cols-12 lg:items-start lg:gap-8">
      {/* Kiri: Kontrol Terbuka Langsung di Permukaan (Tanpa Nested Card) */}
      <div className="space-y-4 lg:col-span-7">
        <div>
          <label htmlFor="sim-package" className="block text-xs font-bold text-ink">
            1. Paket Jasa Website (Sekali Bayar)
          </label>
          <select
            id="sim-package"
            value={pkgId}
            onChange={(e) => handlePackageChange(e.target.value)}
            className="mt-1.5 min-h-11 w-full rounded-[10px] border border-ink/18 bg-white px-3.5 text-sm font-medium text-ink transition-base focus:border-forest"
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
            <label htmlFor="sim-domain" className="block text-xs font-bold text-ink">
              2. Domain (Tahunan)
            </label>
            <select
              id="sim-domain"
              value={domainId}
              onChange={(e) => setDomainId(e.target.value)}
              className="mt-1.5 min-h-11 w-full rounded-[10px] border border-ink/18 bg-white px-3.5 text-sm font-medium text-ink transition-base focus:border-forest"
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
            <label htmlFor="sim-hosting" className="block text-xs font-bold text-ink">
              3. Hosting / Server
            </label>
            <select
              id="sim-hosting"
              value={estimate.effectiveHostingId}
              onChange={(e) => handleHostingChange(e.target.value)}
              className="mt-1.5 min-h-11 w-full rounded-[10px] border border-ink/18 bg-white px-3.5 text-sm font-medium text-ink transition-base focus:border-forest"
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
            className="flex items-start gap-2 rounded-[10px] border border-forest/25 bg-mist px-3.5 py-2.5 text-xs leading-snug text-ink"
          >
            <AlertCircle className="mt-0.5 size-4 shrink-0 text-forest" aria-hidden="true" />
            <p>{autoSwitchNotice ?? estimate.backendWarning}</p>
          </div>
        )}

        <div className="border-t border-ink/12 pt-3.5">
          <p className="text-xs font-bold text-ink">4. Add-on Opsional (Tidak Wajib)</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {pricingAddons.map((addon) => {
              const checked = selectedAddons.includes(addon.id);
              return (
                <label
                  key={addon.id}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-[8px] border px-2.5 py-1.5 text-xs transition-base ${
                    checked
                      ? 'border-forest bg-forest text-white'
                      : 'border-ink/15 bg-white text-ink hover:border-forest'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleAddon(addon.id)}
                    className="size-3.5 accent-lime"
                  />
                  <span className="font-semibold">{addon.name}</span>
                  <span className={`tabular-nums ${checked ? 'text-lime' : 'text-ink-muted'}`}>
                    {formatRupiah(addon.price)}
                  </span>
                </label>
              );
            })}
          </div>
        </div>
      </div>

      {/* Kanan: Panel Ringkasan Datar Presisi (Zero Nested Box, Zero Gradient Bar) */}
      <div className="scroll-focal-pop rounded-[14px] bg-forest p-5 text-white lg:col-span-5 sm:p-6">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="font-display text-lg font-bold tracking-[-0.02em]">{estimate.pkg.name}</h3>
          <span className="text-xs text-white/65">Rincian biaya</span>
        </div>

        {/* A: Jasa */}
        <div className="mt-3.5 border-t border-white/15 pt-3">
          <p className="text-[11px] font-semibold text-white/65">A. Jasa pembuatan (sekali bayar)</p>
          <dl className="mt-2 space-y-1.5 text-xs">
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
            <div className="flex justify-between gap-3 text-[11px] text-white/70">
              <dt>Pelunasan 50% sisa jasa</dt>
              <dd className="font-semibold tabular-nums">
                {estimate.pkg.startingFrom
                  ? '50% dari kesepakatan jasa'
                  : formatRupiah(estimate.serviceFinalAmount)}
              </dd>
            </div>
          </dl>
        </div>

        {/* B: Domain & Hosting */}
        <div className="mt-3.5 border-t border-white/15 pt-3">
          <p className="text-[11px] font-semibold text-white/65">B. Domain & hosting (tahunan, terpisah)</p>
          <dl className="mt-2 space-y-1.5 text-xs">
            <div className="flex justify-between gap-3">
              <dt className="truncate text-white/85">
                Domain ({estimate.domain ? estimate.domain.name : 'Milik sendiri'})
              </dt>
              <dd className="shrink-0 font-semibold tabular-nums" data-testid="calc-domain">
                {estimate.domain?.customPriceLabel
                  ? estimate.domain.customPriceLabel
                  : estimate.domainFirstYear > 0
                    ? `${formatRupiah(estimate.domainFirstYear)}/thn`
                    : 'Rp0'}
              </dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="truncate text-white/85">
                Hosting ({estimate.hosting ? estimate.hosting.name : 'Milik sendiri'})
              </dt>
              <dd className="shrink-0 font-semibold tabular-nums" data-testid="calc-hosting">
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

        {/* C: Total Tahun Pertama & Perpanjangan */}
        <div className="mt-4 border-t border-white/20 pt-3.5">
          <div className="flex items-baseline justify-between gap-3">
            <span className="text-xs font-semibold text-white">Total tahun pertama</span>
            <span
              className="font-display text-2xl font-bold tracking-tight text-lime tabular-nums"
              data-testid="calc-first-year"
            >
              {estimate.pkg.startingFrom ? 'Mulai ' : ''}
              {formatRupiah(estimate.firstYearTotal)}
            </span>
          </div>
          <div className="mt-1.5 flex items-baseline justify-between gap-3 text-xs text-white/80">
            <span>Estimasi perpanjangan tahun ke-2</span>
            <span className="font-semibold tabular-nums" data-testid="calc-renewal">
              {estimate.hasCustomDomainQuote
                ? 'Menyesuaikan tarif domain'
                : `${formatRupiah(estimate.renewalAnnualEstimate)}/tahun`}
            </span>
          </div>
          {estimate.monthlyAddonTotal > 0 && (
            <div className="mt-1 flex items-baseline justify-between gap-3 text-xs text-white/75">
              <span>Add-on bulanan opsional</span>
              <span className="font-semibold tabular-nums">{formatRupiah(estimate.monthlyAddonTotal)}/bulan</span>
            </div>
          )}
        </div>

        <WhatsAppLink message={waMessage} className={btn('lime', 'mt-4 min-h-11 w-full text-xs font-bold')}>
          Konsultasi Rincian Ini via WhatsApp
        </WhatsAppLink>
        <p className="mt-2.5 text-[11px] leading-snug text-white/72">
          DP 50% hanya dari jasa. Maks 2x revisi gratis (ekstra Rp50.000/putaran). Lunas: akses cPanel & file web
          diserahkan. Perpanjangan mengikuti tarif registrar/server.
        </p>
      </div>
    </div>
  );
}

export function Pricing() {
  const [activePricingTab, setActivePricingTab] = useState<PricingTab>('entry');
  const [activeEstimatorTab, setActiveEstimatorTab] = useState<EstimatorTab>('calc');

  const groupAPackages = byGroups(['start']);
  const groupBPackages = byGroups(['sell']);
  const groupCPackages = byGroups(['complete', 'custom']);

  const activePackages =
    activePricingTab === 'entry'
      ? entryPackages
      : activePricingTab === 'groupA'
        ? groupAPackages
        : activePricingTab === 'groupB'
          ? groupBPackages
          : groupCPackages;

  const cardWidthClass =
    activePricingTab === 'groupC'
      ? 'w-[88%] shrink-0 snap-start sm:w-[70%] lg:w-[calc(50%-8px)]'
      : 'w-[88%] shrink-0 snap-start sm:w-[64%] lg:w-[calc(33.333%-11px)]';

  const jumpToCalc = (e: MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById('kalkulator');
    if (!target) return;
    e.preventDefault();
    const header = document.querySelector('header');
    const offset = header ? header.getBoundingClientRect().height : window.innerWidth >= 1024 ? 72 : 64;
    const top = Math.max(0, Math.round(target.getBoundingClientRect().top + window.scrollY - offset));
    window.scrollTo({ top, behavior: 'smooth' });
  };

  return (
    <>
      {/* SECTION 1: DAFTAR PAKET (PAS 1 LAYAR DESKTOP & MOBILE) */}
      <section id="harga" className="section-stage overflow-x-clip border-b border-ink/12 bg-paper py-6 sm:py-8">
        <Container>
          <div className="flex flex-col gap-3 border-b border-ink/12 pb-3.5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="font-display text-balance text-2xl font-bold leading-[1.08] tracking-[-0.03em] text-ink sm:text-4xl">
                Layanan dan daftar harga paket.
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-muted sm:text-sm">
                Pilih layanan sesuai cara jualan usaha Anda. Jasa sekali bayar (maks 2x revisi gratis), domain & hosting
                terpisah, tersedia hosting statis gratis.
              </p>
            </div>

            <a
              href="#kalkulator"
              onClick={jumpToCalc}
              className="inline-flex min-h-9 w-fit items-center gap-1.5 text-xs font-semibold text-forest underline decoration-forest/35 transition-base hover:text-accent hover:decoration-accent"
            >
              <Calculator className="size-3.5" aria-hidden="true" />
              Hitung di Kalkulator
              <ArrowDownRight className="size-3.5" aria-hidden="true" />
            </a>
          </div>

          <div
            role="tablist"
            aria-label="Kelompok paket harga website"
            className="no-scrollbar mt-4 flex gap-5 overflow-x-auto border-b border-ink/10 pb-1 lg:overflow-visible"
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
                  className={`relative shrink-0 whitespace-nowrap pb-2 text-xs font-semibold transition-base sm:text-[13px] ${
                    selected ? 'text-forest' : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {tab.label} <span className="tabular-nums opacity-70">({tab.count})</span>
                  {selected && <span className="absolute inset-x-0 bottom-0 h-[2px] bg-forest" aria-hidden="true" />}
                </button>
              );
            })}
          </div>

          <SnapCarousel
            label={`Paket harga ${activePricingTab}`}
            count={activePackages.length}
            resetKey={activePricingTab}
            className="scroll-step-rise mt-4"
          >
            {activePackages.map((pkg) => (
              <PackageColumn
                key={pkg.id}
                pkg={pkg}
                featured={pkg.id === 'PKG_PROFIL_USAHA' || pkg.id === 'PKG_LENGKAP'}
                className={cardWidthClass}
              />
            ))}
          </SnapCarousel>
        </Container>
      </section>

      {/* SECTION 2: KALKULATOR, DOMAIN/HOSTING & TRANSPARANSI (PAS 1 LAYAR DESKTOP & MOBILE) */}
      <section id="kalkulator" className="section-stage overflow-x-clip border-b border-ink/12 bg-paper py-6 sm:py-8">
        <Container>
          <div className="flex flex-col gap-3 border-b border-ink/12 pb-3.5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <h2 className="font-display text-balance text-2xl font-bold leading-[1.08] tracking-[-0.03em] text-ink sm:text-4xl">
                Kalkulator biaya dan transparansi.
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-muted sm:text-sm">
                Default paling ekonomis: Website Mini + .my.id + Cloudflare Static = Rp138.000 tahun pertama.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Rincian kalkulator, domain hosting, dan transparansi"
              className="no-scrollbar flex gap-5 overflow-x-auto pb-1 lg:overflow-visible"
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
                    className={`relative shrink-0 whitespace-nowrap pb-1.5 text-xs font-semibold transition-base sm:text-[13px] ${
                      selected ? 'text-forest' : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {tab.label}
                    {selected && <span className="absolute inset-x-0 bottom-0 h-[2px] bg-forest" aria-hidden="true" />}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-5">
            {activeEstimatorTab === 'calc' && <PackageEstimatorPanel />}

            {activeEstimatorTab === 'infra' && (
              <div id="domain-hosting">
                <SnapCarousel label="Pilihan domain, hosting, dan bundling" count={3}>
                  <InfraColumn
                    title="Pilihan Domain (Tahunan)"
                    items={domainHostingOptions.domains}
                    icon={PhGlobe}
                    className="w-[88%] shrink-0 snap-start sm:w-[68%] lg:w-[calc(33.333%-11px)]"
                  />
                  <InfraColumn
                    title="Pilihan Hosting / Server"
                    items={domainHostingOptions.hosting}
                    icon={HardDrives}
                    className="w-[88%] shrink-0 snap-start sm:w-[68%] lg:w-[calc(33.333%-11px)]"
                  />
                  <InfraColumn
                    title="Contoh Kombinasi Bundling"
                    items={domainHostingOptions.bundling}
                    icon={PhPackage}
                    className="w-[88%] shrink-0 snap-start sm:w-[68%] lg:w-[calc(33.333%-11px)]"
                  />
                </SnapCarousel>
                <p className="mt-4 border-t border-ink/10 pt-3 text-xs leading-relaxed text-ink-muted">
                  {domainHostingOptions.note}
                </p>
              </div>
            )}

            {activeEstimatorTab === 'transparency' && (
              <div id="transparansi-biaya" className="grid gap-8 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <p className="text-xs leading-relaxed text-ink-muted sm:text-sm">
                    Harga jasa website merupakan pembayaran sekali bayar. Domain dan hosting dapat dibeli terpisah
                    sesuai kebutuhan. Tersedia opsi hosting statis gratis untuk website yang kompatibel.
                  </p>

                  <div className="mt-4 overflow-x-auto border-y border-ink/14">
                    <table className="w-full border-collapse text-left text-xs">
                      <thead>
                        <tr className="border-b border-ink/14 text-[11px] font-bold text-forest">
                          <th className="py-2.5 pr-3">Komponen</th>
                          <th className="py-2.5">Skema Pembayaran</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-ink/10">
                        {costComparisonRows.map((row) => (
                          <tr key={row.component}>
                            <td className="py-2.5 pr-3 font-semibold text-ink">{row.component}</td>
                            <td className="py-2.5 text-ink-muted">{row.payment}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="grid gap-x-6 gap-y-4 sm:grid-cols-2 lg:col-span-7">
                  {transparencyDetails.map((item) => (
                    <div key={item.title} className="border-t border-ink/14 pt-3">
                      <h3 className="font-display text-sm font-bold text-ink">{item.title}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-ink-muted">{item.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </Container>
      </section>
    </>
  );
}
