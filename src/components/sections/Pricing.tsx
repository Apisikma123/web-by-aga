import type { Icon as PhosphorIcon } from '@phosphor-icons/react/dist/lib/types';
import { Globe as PhGlobe } from '@phosphor-icons/react/dist/ssr/Globe';
import { HardDrives } from '@phosphor-icons/react/dist/ssr/HardDrives';
import { Package as PhPackage } from '@phosphor-icons/react/dist/ssr/Package';
import { AlertCircle, ArrowUpRight, Calculator, Check } from 'lucide-react';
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
}[] = [
  { id: 'entry', label: 'Paling Sering Dipilih', count: entryPackages.length },
  { id: 'groupA', label: 'Profil & Portofolio', count: byGroups(['start']).length },
  { id: 'groupB', label: 'Menu, Katalog & Booking', count: byGroups(['sell']).length },
  { id: 'groupC', label: 'Lengkap & Aplikasi', count: byGroups(['complete', 'custom']).length },
];

function scrollSmoothTo(id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  const header = document.querySelector('header');
  const offset = header ? header.getBoundingClientRect().height : window.innerWidth >= 1024 ? 72 : 64;
  const top = Math.max(0, Math.round(target.getBoundingClientRect().top + window.scrollY - offset));
  window.scrollTo({ top, behavior: 'smooth' });
}

function PackageCard({
  pkg,
  featured = false,
  onSelectForCalculator,
  className = '',
}: {
  pkg: PricingPackage;
  featured?: boolean;
  onSelectForCalculator: (pkgId: string) => void;
  className?: string;
}) {
  const demo = demoByPackage.get(pkg.id);

  return (
    <article
      className={`flex flex-col justify-between rounded-2xl p-5 transition-base duration-300 hover:-translate-y-0.5 ${
        featured
          ? 'bg-forest text-white shadow-float'
          : 'border border-forest/14 bg-white text-ink shadow-soft hover:border-forest/35'
      } ${className}`}
    >
      <div>
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="font-display text-lg font-bold tracking-[-0.02em]">{pkg.name}</h3>
          <button
            type="button"
            onClick={() => onSelectForCalculator(pkg.id)}
            className={`inline-flex shrink-0 items-center gap-1 text-[11px] font-semibold underline transition-base ${
              featured
                ? 'text-lime decoration-lime/40 hover:text-white'
                : 'text-forest decoration-forest/35 hover:text-accent'
            }`}
          >
            <Calculator className="size-3" aria-hidden="true" />
            Hitung
          </button>
        </div>

        <div className={`mt-2.5 border-y py-3 ${featured ? 'border-white/15' : 'border-ink/10'}`}>
          <p
            className={`font-display text-[1.8rem] font-bold leading-none tracking-[-0.02em] tabular-nums ${
              featured ? 'text-lime' : 'text-forest'
            }`}
          >
            {priceLabel(pkg)}
          </p>
          <p className={`mt-1.5 text-xs ${featured ? 'text-white/80' : 'text-ink-muted'}`}>
            Bayar jasa 1x · Mulai cukup DP{' '}
            <strong className={featured ? 'text-white' : 'text-ink'}>{downPaymentLabel(pkg)}</strong>
          </p>
        </div>

        <p className={`mt-3 text-xs leading-relaxed ${featured ? 'text-white/92' : 'text-ink'}`}>{pkg.benefit}</p>
        <p className={`mt-1.5 text-[11px] leading-snug ${featured ? 'text-white/75' : 'text-ink-muted'}`}>
          <strong className={`font-semibold ${featured ? 'text-white' : 'text-ink'}`}>Untuk siapa:</strong>{' '}
          {pkg.targetNiche}
        </p>

        <ul className={`mt-3 space-y-1.5 border-t pt-3 ${featured ? 'border-white/15' : 'border-ink/10'}`}>
          {pkg.scope.map((item) => (
            <li
              key={item}
              className={`flex gap-2 text-xs leading-snug ${featured ? 'text-white/92' : 'text-ink'}`}
            >
              <Check
                className={`mt-0.5 size-3.5 shrink-0 ${featured ? 'text-lime' : 'text-forest'}`}
                strokeWidth={2.3}
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <p
          className={`mt-3 border-t pt-2.5 text-[11px] leading-snug ${
            featured ? 'border-white/15 text-white/75' : 'border-ink/10 text-ink-muted'
          }`}
        >
          <strong className={`font-semibold ${featured ? 'text-white' : 'text-ink'}`}>Catatan:</strong> {pkg.limits}
        </p>
      </div>

      <div className="mt-4 flex items-center gap-2 pt-1">
        <WhatsAppLink
          message={waMessages.package(pkg.name, priceLabel(pkg))}
          className={btn(featured ? 'lime' : 'forest', 'min-h-10 flex-1 px-3 text-xs font-semibold')}
        >
          Pesan via WA
        </WhatsAppLink>
        {demo && (
          <Link
            to={demo.demoPath}
            className={`inline-flex min-h-10 shrink-0 items-center justify-center gap-1 rounded-full border px-3.5 text-xs font-semibold transition-base ${
              featured
                ? 'border-white/25 bg-white/10 text-white hover:bg-white/20'
                : 'border-forest/20 bg-paper text-forest hover:border-forest'
            }`}
          >
            Contoh
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </Link>
        )}
      </div>
    </article>
  );
}

function InfraColumn({
  title,
  subtitle,
  items,
  icon,
  className = '',
}: {
  title: string;
  subtitle: string;
  items: readonly DomainHostingItem[];
  icon: PhosphorIcon;
  className?: string;
}) {
  return (
    <div
      className={`flex flex-col rounded-2xl border border-forest/14 bg-white p-5 shadow-soft ${className}`}
    >
      <div className="flex items-start gap-3">
        <Icon3DBadge icon={icon} tone="ivory" size="sm" />
        <div>
          <h3 className="font-display text-sm font-bold text-ink">{title}</h3>
          <p className="mt-0.5 text-[11px] text-ink-muted">{subtitle}</p>
        </div>
      </div>
      <ul className="mt-3.5 divide-y divide-ink/10 border-t border-ink/10 pt-2">
        {items.map((item) => (
          <li key={item.id} className="py-2.5 first:pt-1 last:pb-0">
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
                Lebih hemat {formatRupiah(item.saving)} di tahun pertama
              </p>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Pricing() {
  const [activePricingTab, setActivePricingTab] = useState<PricingTab>('entry');
  const [activeEstimatorTab, setActiveEstimatorTab] = useState<EstimatorTab>('calc');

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
        'Tempat simpan website otomatis dipindah ke Server Pro Unlimited karena aplikasi web custom butuh server & database aktif.'
      );
    } else {
      setAutoSwitchNotice(null);
    }
  };

  const handleSelectForCalculator = (nextPkgId: string) => {
    handlePackageChange(nextPkgId);
    setActiveEstimatorTab('calc');
    scrollSmoothTo('kalkulator');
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

  return (
    <>
      {/* SECTION 1: LAYANAN & HARGA (PAS 1 LAYAR DESKTOP & MOBILE) */}
      <section id="harga" className="section-stage overflow-x-clip border-b border-ink/12 bg-paper py-6 sm:py-8">
        <Container>
          <div className="flex flex-col gap-3 border-b border-ink/12 pb-3.5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="font-display text-balance text-2xl font-bold leading-[1.08] tracking-[-0.03em] text-ink sm:text-4xl">
                Pilih paket website sesuai usaha Anda.
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-muted sm:text-sm">
                Jasa pembuatan dibayar <strong>sekali saja</strong> (bukan langganan bulanan). Klik{' '}
                <strong>Hitung</strong> di paket mana pun untuk melihat total dengan domain & hosting.
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                setActiveEstimatorTab('calc');
                scrollSmoothTo('kalkulator');
              }}
              className="inline-flex min-h-9 w-fit items-center gap-1.5 rounded-full border border-forest/25 bg-white px-4 text-xs font-semibold text-forest shadow-xs transition-base hover:bg-forest hover:text-white"
            >
              <Calculator className="size-3.5" aria-hidden="true" />
              Buka Kalkulator Biaya
            </button>
          </div>

          <div
            role="tablist"
            aria-label="Kelompok paket harga website"
            className="no-scrollbar mt-3.5 flex gap-2 overflow-x-auto pb-1 lg:overflow-visible"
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
                      : 'border border-ink/14 bg-white text-ink-muted hover:border-forest hover:text-ink'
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
            className="scroll-step-rise mt-4"
          >
            {activePackages.map((pkg) => (
              <PackageCard
                key={pkg.id}
                pkg={pkg}
                featured={pkg.id === 'PKG_PROFIL_USAHA' || pkg.id === 'PKG_LENGKAP'}
                onSelectForCalculator={handleSelectForCalculator}
                className={cardWidthClass}
              />
            ))}
          </SnapCarousel>
        </Container>
      </section>

      {/* SECTION 2: KALKULATOR, DOMAIN/HOSTING & ATURAN (PAS 1 LAYAR DESKTOP & MOBILE) */}
      <section id="kalkulator" className="section-stage overflow-x-clip border-b border-ink/12 bg-mist py-6 sm:py-8">
        <Container>
          <div className="flex flex-col gap-3 border-b border-ink/12 pb-3.5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <h2 className="font-display text-balance text-2xl font-bold leading-[1.08] tracking-[-0.03em] text-ink sm:text-4xl">
                Hitung total biaya website Anda.
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-muted sm:text-sm">
                Biaya cuma 2 bagian: <strong>Jasa Buat (1x bayar)</strong> + <strong>Nama Website/Domain (per tahun)</strong>.
                Hosting bisa pakai yang Gratis Rp0.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Rincian kalkulator, domain hosting, dan aturan"
              className="no-scrollbar flex gap-2 overflow-x-auto pb-1 lg:overflow-visible"
            >
              {(
                [
                  { id: 'calc', label: 'Hitung Biaya' },
                  { id: 'infra', label: 'Daftar Domain & Server' },
                  { id: 'transparency', label: 'Aturan & Kepemilikan' },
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
                        : 'border border-ink/14 bg-white text-ink-muted hover:border-forest hover:text-ink'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-4">
            {activeEstimatorTab === 'calc' && (
              <div className="grid gap-5 lg:grid-cols-12 lg:items-stretch">
                {/* Kiri: Card Pilihan (Tuntas & Bahasa Awam) */}
                <div className="flex flex-col justify-between rounded-2xl border border-forest/14 bg-white p-5 shadow-soft lg:col-span-7">
                  <div className="space-y-3.5">
                    <div>
                      <label htmlFor="sim-package" className="block text-xs font-bold text-ink">
                        1. Pilih Paket Website{' '}
                        <span className="font-normal text-ink-muted">(jasa buat, bayar 1x saja)</span>
                      </label>
                      <select
                        id="sim-package"
                        value={pkgId}
                        onChange={(e) => handlePackageChange(e.target.value)}
                        className="mt-1.5 min-h-10 w-full rounded-xl border border-ink/18 bg-paper px-3.5 text-sm font-medium text-ink transition-base focus:border-forest"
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
                          2. Pilih Nama Website (Domain)
                        </label>
                        <p className="text-[11px] text-ink-muted">Alamat web usaha Anda, aktif 1 tahun</p>
                        <select
                          id="sim-domain"
                          value={domainId}
                          onChange={(e) => setDomainId(e.target.value)}
                          className="mt-1 min-h-10 w-full rounded-xl border border-ink/18 bg-paper px-3 text-sm font-medium text-ink transition-base focus:border-forest"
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
                          3. Tempat Simpan Website (Hosting)
                        </label>
                        <p className="text-[11px] text-ink-muted">Bisa Gratis Rp0, atau cPanel untuk email bisnis</p>
                        <select
                          id="sim-hosting"
                          value={estimate.effectiveHostingId}
                          onChange={(e) => handleHostingChange(e.target.value)}
                          className="mt-1 min-h-10 w-full rounded-xl border border-ink/18 bg-paper px-3 text-sm font-medium text-ink transition-base focus:border-forest"
                        >
                          {domainHostingOptions.hosting.map((h) => {
                            const incompatible = Boolean(estimate.pkg.requiresBackend && h.id === 'HOST_FREE');
                            return (
                              <option key={h.id} value={h.id} disabled={incompatible}>
                                {h.name} ({h.customPriceLabel ?? `${formatRupiah(h.price)}/tahun`})
                                {incompatible ? ' - Tidak cocok untuk aplikasi backend' : ''}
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
                        className="flex items-start gap-2 rounded-xl border border-forest/25 bg-mist px-3 py-2 text-xs leading-snug text-ink"
                      >
                        <AlertCircle className="mt-0.5 size-4 shrink-0 text-forest" aria-hidden="true" />
                        <p>{autoSwitchNotice ?? estimate.backendWarning}</p>
                      </div>
                    )}

                    <div className="border-t border-ink/10 pt-3">
                      <p className="text-xs font-bold text-ink">
                        4. Tambahan Opsional{' '}
                        <span className="font-normal text-ink-muted">(tidak wajib, boleh dilewati)</span>
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {pricingAddons.map((addon) => {
                          const checked = selectedAddons.includes(addon.id);
                          return (
                            <label
                              key={addon.id}
                              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs transition-base ${
                                checked
                                  ? 'border-forest bg-forest text-white'
                                  : 'border-ink/14 bg-paper text-ink hover:border-forest'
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
                </div>

                {/* Kanan: Card Ringkasan Pembayaran Super Jelas */}
                <div className="scroll-focal-pop flex flex-col justify-between rounded-2xl bg-forest p-5 text-white shadow-float lg:col-span-5">
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-display text-lg font-bold tracking-[-0.02em]">{estimate.pkg.name}</h3>
                      <span className="text-xs text-white/70">Ringkasan biaya</span>
                    </div>

                    {/* Bagian 1: Biaya Jasa 1x Bayar */}
                    <div className="mt-3 border-t border-white/15 pt-3">
                      <p className="text-[11px] font-semibold text-white/70">A. Jasa pembuatan (bayar 1x saja)</p>
                      <dl className="mt-1.5 space-y-1.5 text-xs">
                        <div className="flex justify-between gap-3">
                          <dt className="text-white/85">Harga jasa paket</dt>
                          <dd className="font-semibold tabular-nums">{priceLabel(estimate.pkg)}</dd>
                        </div>
                        {estimate.oneTimeAddonTotal > 0 && (
                          <div className="flex justify-between gap-3">
                            <dt className="text-white/85">Tambahan 1x bayar</dt>
                            <dd className="font-semibold tabular-nums">{formatRupiah(estimate.oneTimeAddonTotal)}</dd>
                          </div>
                        )}
                        <div className="flex justify-between gap-3 text-lime">
                          <dt className="font-semibold">Bayar di awal (DP 50% jasa)</dt>
                          <dd className="font-bold tabular-nums" data-testid="calc-dp-jasa">
                            {estimate.pkg.startingFrom
                              ? '50% dari kesepakatan jasa'
                              : formatRupiah(estimate.serviceDpAmount)}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-3 text-[11px] text-white/75">
                          <dt>Bayar saat selesai (sisa 50% jasa)</dt>
                          <dd className="font-semibold tabular-nums">
                            {estimate.pkg.startingFrom
                              ? '50% dari kesepakatan jasa'
                              : formatRupiah(estimate.serviceFinalAmount)}
                          </dd>
                        </div>
                      </dl>
                    </div>

                    {/* Bagian 2: Domain & Hosting Tahunan */}
                    <div className="mt-3 border-t border-white/15 pt-3">
                      <p className="text-[11px] font-semibold text-white/70">B. Nama web & hosting (per tahun)</p>
                      <dl className="mt-1.5 space-y-1.5 text-xs">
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
                            <dt className="font-semibold">Potongan bundling tahun ke-1</dt>
                            <dd className="font-bold tabular-nums" data-testid="calc-discount">
                              -{formatRupiah(estimate.bundleDiscount)}
                            </dd>
                          </div>
                        )}
                      </dl>
                    </div>

                    {/* Bagian 3: Total & Perpanjangan */}
                    <div className="mt-3.5 border-t border-white/20 pt-3">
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
                      <div className="mt-1 flex items-baseline justify-between gap-3 text-xs text-white/85">
                        <span>Perpanjangan tahun ke-2 (jasa tidak bayar lagi)</span>
                        <span className="shrink-0 font-semibold tabular-nums" data-testid="calc-renewal">
                          {estimate.hasCustomDomainQuote
                            ? 'Menyesuaikan tarif domain'
                            : `${formatRupiah(estimate.renewalAnnualEstimate)}/tahun`}
                        </span>
                      </div>
                      {estimate.monthlyAddonTotal > 0 && (
                        <div className="mt-1 flex items-baseline justify-between gap-3 text-xs text-white/80">
                          <span>Tambahan bulanan opsional</span>
                          <span className="font-semibold tabular-nums">
                            {formatRupiah(estimate.monthlyAddonTotal)}/bulan
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="mt-4">
                    <WhatsAppLink message={waMessage} className={btn('lime', 'min-h-11 w-full text-xs font-bold')}>
                      Kirim Rincian Ini ke WhatsApp
                    </WhatsAppLink>
                    <p className="mt-2 text-[11px] leading-snug text-white/75">
                      Maksimal 2x revisi minor gratis (ekstra Rp50.000/putaran). Setelah lunas, akses cPanel & file web
                      diserahkan. Perpanjangan mengikuti tarif registrar/server.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeEstimatorTab === 'infra' && (
              <div id="domain-hosting">
                <SnapCarousel label="Pilihan domain, hosting, dan bundling" count={3}>
                  <InfraColumn
                    title="Pilihan Nama Web (Domain)"
                    subtitle="Alamat website usaha Anda (bayar per tahun)"
                    items={domainHostingOptions.domains}
                    icon={PhGlobe}
                    className="w-[88%] shrink-0 snap-start sm:w-[68%] lg:w-[calc(33.333%-11px)]"
                  />
                  <InfraColumn
                    title="Tempat Simpan Web (Hosting)"
                    subtitle="Mulai Gratis Rp0 sampai server cPanel bisnis"
                    items={domainHostingOptions.hosting}
                    icon={HardDrives}
                    className="w-[88%] shrink-0 snap-start sm:w-[68%] lg:w-[calc(33.333%-11px)]"
                  />
                  <InfraColumn
                    title="Paket Gabungan Lebih Hemat"
                    subtitle="Domain + Server dalam 1 paket tahun pertama"
                    items={domainHostingOptions.bundling}
                    icon={PhPackage}
                    className="w-[88%] shrink-0 snap-start sm:w-[68%] lg:w-[calc(33.333%-11px)]"
                  />
                </SnapCarousel>
                <p className="mt-3 text-xs leading-relaxed text-ink-muted">{domainHostingOptions.note}</p>
              </div>
            )}

            {activeEstimatorTab === 'transparency' && (
              <div id="transparansi-biaya" className="grid gap-5 lg:grid-cols-12">
                <div className="rounded-2xl border border-forest/14 bg-white p-5 shadow-soft lg:col-span-5">
                  <p className="text-xs leading-relaxed text-ink-muted">
                    Jasa buat website dibayar <strong>sekali saja</strong>. Domain & hosting dipilih terpisah sesuai
                    kebutuhan, tersedia hosting statis gratis Rp0.
                  </p>

                  <div className="mt-3.5 overflow-x-auto border-t border-ink/12 pt-1">
                    <table className="w-full border-collapse text-left text-xs">
                      <thead>
                        <tr className="border-b border-ink/12 text-[11px] font-bold text-forest">
                          <th className="py-2 pr-3">Komponen</th>
                          <th className="py-2">Cara Bayar</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-ink/10">
                        {costComparisonRows.map((row) => (
                          <tr key={row.component}>
                            <td className="py-2 pr-3 font-semibold text-ink">{row.component}</td>
                            <td className="py-2 text-ink-muted">{row.payment}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
                  {transparencyDetails.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-forest/14 bg-white p-4 shadow-soft"
                    >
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
