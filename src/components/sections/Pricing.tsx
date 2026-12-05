import type { Icon as PhosphorIcon } from '@phosphor-icons/react/dist/lib/types';
import { Globe as PhGlobe } from '@phosphor-icons/react/dist/ssr/Globe';
import { HardDrives } from '@phosphor-icons/react/dist/ssr/HardDrives';
import { Package as PhPackage } from '@phosphor-icons/react/dist/ssr/Package';
import { AlertCircle, ArrowDownRight, ArrowUpRight, Calculator, Check, Info } from 'lucide-react';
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
      className={`relative flex flex-col justify-between overflow-hidden rounded-[1.4rem] p-4 transition-base duration-300 hover:-translate-y-0.5 sm:p-5 ${
        emphasized
          ? 'bg-forest text-white shadow-float ring-1 ring-lime/35'
          : 'card-gallery border border-forest/12 bg-white text-ink hover:border-forest/35'
      } ${className}`}
    >
      {emphasized && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_90%_8%,rgba(231,195,126,0.2),transparent_52%)]"
        />
      )}

      <div className="relative z-10">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="font-grotesk text-base font-semibold tracking-[-0.02em] sm:text-lg">{pkg.name}</h3>
          {emphasized && (
            <span className="shrink-0 rounded-full border border-lime/40 bg-lime/15 px-2.5 py-0.5 text-[10px] font-semibold text-lime">
              Profil umum
            </span>
          )}
        </div>

        <div
          className={`mt-2 flex flex-wrap items-baseline justify-between gap-x-3 border-y py-2 ${
            emphasized ? 'border-white/15' : 'border-line'
          }`}
        >
          <p
            className={`font-grotesk text-2xl font-bold tracking-tight tabular-nums ${
              emphasized ? 'text-lime' : 'text-forest'
            }`}
          >
            {priceLabel(pkg)}
          </p>
          <p className={`text-[11px] ${emphasized ? 'text-white/75' : 'text-ink-muted'}`}>
            DP 50% jasa:{' '}
            <strong className={emphasized ? 'text-white' : 'text-ink'}>{downPaymentLabel(pkg)}</strong>
          </p>
        </div>

        <p className={`mt-2 text-xs leading-snug ${emphasized ? 'text-white/90' : 'text-ink'}`}>{pkg.benefit}</p>
        <p className={`mt-1 text-[11px] leading-snug ${emphasized ? 'text-white/70' : 'text-ink-muted'}`}>
          <strong className={`font-semibold ${emphasized ? 'text-white' : 'text-ink'}`}>Cocok:</strong>{' '}
          {pkg.targetNiche}
        </p>

        <ul className={`mt-2.5 space-y-1 border-t pt-2.5 ${emphasized ? 'border-white/15' : 'border-line'}`}>
          {pkg.scope.map((item) => (
            <li
              key={item}
              className={`flex gap-1.5 text-[11px] leading-snug sm:text-xs ${
                emphasized ? 'text-white/90' : 'text-ink'
              }`}
            >
              <Check
                className={`mt-0.5 size-3.5 shrink-0 ${emphasized ? 'text-lime' : 'text-forest'}`}
                strokeWidth={2.4}
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <p
          className={`mt-2.5 rounded-xl px-2.5 py-2 text-[11px] leading-snug ${
            emphasized ? 'bg-white/[0.07] text-white/75' : 'bg-paper text-ink-muted'
          }`}
        >
          <strong className={`font-semibold ${emphasized ? 'text-white' : 'text-ink'}`}>Batasan:</strong> {pkg.limits}
        </p>
      </div>

      <div className="relative z-10 mt-3.5 flex items-center gap-2 pt-1">
        <WhatsAppLink
          message={waMessages.package(pkg.name, priceLabel(pkg))}
          className={btn(emphasized ? 'lime' : 'forest', 'min-h-9 flex-1 px-3 text-xs font-semibold')}
        >
          Konsultasi
        </WhatsAppLink>
        {demo && (
          <Link
            to={demo.demoPath}
            className={`inline-flex min-h-9 shrink-0 items-center justify-center gap-1 rounded-full border px-3 text-xs font-semibold transition-base ${
              emphasized
                ? 'border-white/25 bg-white/10 text-white hover:bg-white/20'
                : 'border-line bg-paper text-forest hover:border-forest'
            }`}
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
    <div className={`card-gallery flex flex-col rounded-2xl border border-forest/10 bg-white p-4 ${className}`}>
      <div className="flex items-center gap-2">
        <Icon3DBadge icon={icon} tone="ivory" size="sm" />
        <h3 className="font-grotesk text-sm font-semibold text-forest">{title}</h3>
      </div>
      <ul className="mt-3 divide-y divide-line">
        {items.map((item) => (
          <li key={item.id} className="py-2 first:pt-0 last:pb-0">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-xs font-semibold text-ink">{item.name}</span>
              <span className="font-grotesk shrink-0 text-xs font-bold text-forest tabular-nums">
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
            {(item.saving || item.badge) && (
              <div className="mt-1 flex flex-wrap gap-1">
                {item.saving && (
                  <span className="inline-flex rounded-full bg-mist px-2 py-0.5 text-[10px] font-semibold text-forest">
                    Hemat thn ke-1 {formatRupiah(item.saving)}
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
    <div className="card-gallery rounded-[1.5rem] border border-forest/12 bg-white p-4 sm:p-5">
      <div className="grid gap-4 lg:grid-cols-12 lg:gap-5">
        <div className="space-y-3 lg:col-span-7">
          <div>
            <label htmlFor="sim-package" className="block text-xs font-bold text-ink">
              1. Pilih Paket Jasa Website (Sekali Bayar)
            </label>
            <select
              id="sim-package"
              value={pkgId}
              onChange={(e) => handlePackageChange(e.target.value)}
              className="mt-1 min-h-10 w-full rounded-xl border border-line bg-paper px-3 text-sm font-medium text-ink transition-base focus:border-forest"
            >
              {pricingPackages.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({priceLabel(p)})
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="sim-domain" className="block text-xs font-bold text-ink">
                2. Pilih Domain (Tahunan)
              </label>
              <select
                id="sim-domain"
                value={domainId}
                onChange={(e) => setDomainId(e.target.value)}
                className="mt-1 min-h-10 w-full rounded-xl border border-line bg-paper px-3 text-sm font-medium text-ink transition-base focus:border-forest"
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
                3. Pilih Hosting / Server
              </label>
              <select
                id="sim-hosting"
                value={estimate.effectiveHostingId}
                onChange={(e) => handleHostingChange(e.target.value)}
                className="mt-1 min-h-10 w-full rounded-xl border border-line bg-paper px-3 text-sm font-medium text-ink transition-base focus:border-forest"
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
              className="flex items-start gap-2 rounded-xl border border-forest/25 bg-mist px-3 py-2 text-[11px] leading-snug text-ink"
            >
              <AlertCircle className="mt-0.5 size-3.5 shrink-0 text-forest" aria-hidden="true" />
              <p>{autoSwitchNotice ?? estimate.backendWarning}</p>
            </div>
          )}

          <div>
            <p className="text-xs font-bold text-ink">4. Add-on Opsional (Tidak Wajib)</p>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {pricingAddons.map((addon) => {
                const checked = selectedAddons.includes(addon.id);
                return (
                  <label
                    key={addon.id}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-[11px] transition-base ${
                      checked
                        ? 'border-forest bg-forest text-white shadow-xs'
                        : 'border-line bg-paper text-ink hover:border-forest'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleAddon(addon.id)}
                      className="size-3.5 accent-lime"
                    />
                    <span className="font-semibold">{addon.name}</span>
                    <span className={checked ? 'text-lime' : 'text-ink-muted'}>
                      {formatRupiah(addon.price)}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>
        </div>

        {/* Editorial Studio Receipt */}
        <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl bg-[#06181e] p-4 text-white ring-1 ring-white/10 lg:col-span-5">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#166073] via-[#e7c37e] to-[#8d5818]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -top-10 size-40 rounded-full bg-[radial-gradient(circle,rgba(231,195,126,0.16),transparent_65%)]"
          />

          <div className="relative z-10">
            <div className="flex items-baseline justify-between gap-2 pt-0.5">
              <h3 className="font-grotesk text-base font-semibold tracking-tight">{estimate.pkg.name}</h3>
              <span className="rounded-full border border-lime/35 bg-lime/10 px-2 py-0.5 text-[10px] font-semibold text-lime">
                Estimasi Live
              </span>
            </div>

            {/* Bagian A: Biaya Jasa Sekali Bayar & DP 50% Jasa */}
            <div className="mt-2.5 border-t border-dashed border-white/18 pt-2.5">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-white/60">
                A. Jasa Pembuatan (Sekali Bayar)
              </p>
              <dl className="mt-1.5 space-y-1 text-xs">
                <div className="flex justify-between gap-3">
                  <dt className="text-white/85">Harga paket jasa</dt>
                  <dd className="font-grotesk font-semibold tabular-nums">{priceLabel(estimate.pkg)}</dd>
                </div>
                {estimate.oneTimeAddonTotal > 0 && (
                  <div className="flex justify-between gap-3">
                    <dt className="text-white/85">Add-on sekali bayar</dt>
                    <dd className="font-grotesk font-semibold tabular-nums">
                      {formatRupiah(estimate.oneTimeAddonTotal)}
                    </dd>
                  </div>
                )}
                <div className="flex justify-between gap-3 text-lime">
                  <dt className="font-semibold">DP 50% biaya jasa (di awal)</dt>
                  <dd className="font-grotesk font-bold tabular-nums" data-testid="calc-dp-jasa">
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

            {/* Bagian B: Biaya Domain & Hosting (Tahunan) */}
            <div className="mt-2.5 border-t border-dashed border-white/18 pt-2.5">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-white/60">
                B. Domain & Hosting (Tahunan, Terpisah)
              </p>
              <dl className="mt-1.5 space-y-1 text-xs">
                <div className="flex justify-between gap-3">
                  <dt className="truncate text-white/85">
                    Domain ({estimate.domain ? estimate.domain.name : 'Milik sendiri'})
                  </dt>
                  <dd className="font-grotesk shrink-0 font-semibold tabular-nums" data-testid="calc-domain">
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
                  <dd className="font-grotesk shrink-0 font-semibold tabular-nums" data-testid="calc-hosting">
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
                    <dd className="font-grotesk font-bold tabular-nums" data-testid="calc-discount">
                      -{formatRupiah(estimate.bundleDiscount)}
                    </dd>
                  </div>
                )}
              </dl>
            </div>

            {/* Bagian C: Total Tahun Pertama & Perpanjangan Tahun Berikutnya */}
            <div className="mt-2.5 rounded-xl border border-white/12 bg-white/[0.06] p-2.5">
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-xs font-semibold text-white">Total biaya tahun pertama</span>
                <span
                  className="font-grotesk text-2xl font-bold tracking-tight text-lime tabular-nums"
                  data-testid="calc-first-year"
                >
                  {estimate.pkg.startingFrom ? 'Mulai ' : ''}
                  {formatRupiah(estimate.firstYearTotal)}
                </span>
              </div>
              <div className="mt-1 flex items-baseline justify-between gap-3 border-t border-white/12 pt-1 text-[11px] text-white/85">
                <span>Estimasi perpanjangan tahun ke-2</span>
                <span className="font-semibold tabular-nums" data-testid="calc-renewal">
                  {estimate.hasCustomDomainQuote
                    ? 'Menyesuaikan tarif domain'
                    : `${formatRupiah(estimate.renewalAnnualEstimate)}/tahun`}
                </span>
              </div>
              {estimate.monthlyAddonTotal > 0 && (
                <div className="mt-1 flex items-baseline justify-between gap-3 text-[11px] text-white/80">
                  <span>Add-on bulanan opsional</span>
                  <span className="font-semibold tabular-nums">
                    {formatRupiah(estimate.monthlyAddonTotal)}/bulan
                  </span>
                </div>
              )}
            </div>
          </div>

          <div className="relative z-10 mt-3 space-y-1.5">
            <WhatsAppLink message={waMessage} className={btn('lime', 'min-h-10 w-full text-xs font-bold')}>
              Konsultasi Rincian Ini via WhatsApp
            </WhatsAppLink>
            <p className="text-[10px] leading-snug text-white/70">
              DP 50% hanya dari jasa. Maks 2x revisi gratis (ekstra Rp50.000/putaran). Lunas: akses cPanel & file web
              diserahkan. Perpanjangan mengikuti tarif registrar/server.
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
      <section id="harga" className="section-stage overflow-x-clip border-b border-line bg-paper py-6 sm:py-8">
        <Container>
          <div className="flex flex-col gap-3 border-b border-forest/12 pb-3.5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="font-grotesk text-balance text-xl font-medium leading-[1.12] tracking-[-0.03em] text-ink sm:text-3xl">
                Harga paket yang <span className="italic text-forest">jelas sejak awal.</span>
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-ink-muted sm:text-sm">
                Jasa sekali bayar (maks 2x revisi gratis). Domain & hosting terpisah, tersedia hosting statis gratis.
              </p>
            </div>

            <a
              href="#kalkulator"
              onClick={jumpToCalc}
              className="inline-flex min-h-9 w-fit items-center gap-1.5 rounded-full border border-forest/25 bg-white px-3.5 text-xs font-semibold text-forest transition-base hover:bg-forest hover:text-white"
            >
              <Calculator className="size-3.5" aria-hidden="true" />
              Hitung di Kalkulator
              <ArrowDownRight className="size-3.5" aria-hidden="true" />
            </a>
          </div>

          <div
            role="tablist"
            aria-label="Kelompok paket harga website"
            className="no-scrollbar mt-3.5 flex gap-1.5 overflow-x-auto pb-0.5 lg:flex-wrap lg:overflow-visible"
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
                  className={`inline-flex min-h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 text-xs font-semibold transition-base ${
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

          <SnapCarousel
            label={`Paket harga ${activePricingTab}`}
            count={activePackages.length}
            resetKey={activePricingTab}
            className="mt-3.5"
          >
            {activePackages.map((pkg) => (
              <PackageCard
                key={pkg.id}
                pkg={pkg}
                emphasized={pkg.id === 'PKG_PROFIL_USAHA' || pkg.id === 'PKG_LENGKAP'}
                className={cardWidthClass}
              />
            ))}
          </SnapCarousel>
        </Container>
      </section>

      {/* SECTION 2: KALKULATOR, DOMAIN/HOSTING & TRANSPARANSI (PAS 1 LAYAR DESKTOP & MOBILE) */}
      <section id="kalkulator" className="section-stage overflow-x-clip border-b border-line bg-mist py-6 sm:py-8">
        <Container>
          <div className="flex flex-col gap-3 border-b border-forest/12 pb-3.5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <h2 className="font-grotesk text-balance text-xl font-medium leading-[1.12] tracking-[-0.03em] text-ink sm:text-3xl">
                Simulasi biaya & <span className="italic text-forest">transparansi.</span>
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-ink-muted sm:text-sm">
                Default paling ekonomis: Website Mini + .my.id + Cloudflare Static = Rp138.000 tahun pertama.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Rincian kalkulator, domain hosting, dan transparansi"
              className="no-scrollbar flex gap-1.5 overflow-x-auto pb-0.5 lg:flex-wrap lg:overflow-visible"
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
                    className={`min-h-9 shrink-0 whitespace-nowrap rounded-full px-3.5 text-xs font-semibold transition-base ${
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

          <div className="mt-4">
            {activeEstimatorTab === 'calc' && <PackageEstimatorPanel />}

            {activeEstimatorTab === 'infra' && (
              <div id="domain-hosting" className="rounded-[1.5rem] border border-forest/12 bg-paper p-4 sm:p-5">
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
                <p className="mt-3 text-[11px] leading-relaxed text-ink-muted">{domainHostingOptions.note}</p>
              </div>
            )}

            {activeEstimatorTab === 'transparency' && (
              <div
                id="transparansi-biaya"
                className="card-gallery rounded-[1.5rem] border border-forest/12 bg-white p-4 sm:p-5"
              >
                <div className="grid gap-4 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <div className="flex items-start gap-2">
                      <Info className="mt-0.5 size-4 shrink-0 text-forest" aria-hidden="true" />
                      <p className="text-xs leading-snug text-ink-muted">
                        Jasa website sekali bayar. Domain & hosting terpisah, tersedia hosting statis gratis.
                      </p>
                    </div>

                    <div className="mt-3 overflow-x-auto rounded-xl border border-line">
                      <table className="w-full border-collapse text-left text-xs">
                        <thead>
                          <tr className="border-b border-line bg-mist text-[10px] font-bold uppercase tracking-wider text-forest">
                            <th className="px-3 py-2">Komponen</th>
                            <th className="px-3 py-2">Skema Pembayaran</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-line bg-white">
                          {costComparisonRows.map((row) => (
                            <tr key={row.component}>
                              <td className="px-3 py-2 font-semibold text-ink">{row.component}</td>
                              <td className="px-3 py-2 text-ink-muted">{row.payment}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div className="lg:col-span-7">
                    <div className="grid gap-2.5 sm:grid-cols-2">
                      {transparencyDetails.map((item) => (
                        <div key={item.title} className="rounded-xl border border-forest/10 bg-paper p-3">
                          <h3 className="font-grotesk text-xs font-semibold text-ink">{item.title}</h3>
                          <p className="mt-1 text-[11px] leading-snug text-ink-muted">{item.text}</p>
                        </div>
                      ))}
                    </div>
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
