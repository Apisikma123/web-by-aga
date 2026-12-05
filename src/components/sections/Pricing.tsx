import type { Icon as PhosphorIcon } from '@phosphor-icons/react/dist/lib/types';
import { Globe as PhGlobe } from '@phosphor-icons/react/dist/ssr/Globe';
import { HardDrives } from '@phosphor-icons/react/dist/ssr/HardDrives';
import { Package as PhPackage } from '@phosphor-icons/react/dist/ssr/Package';
import { ArrowUpRight, Calculator, Check, Globe } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { waMessages } from '../../config/site';
import { portfolioItems } from '../../data/portfolio';
import {
  domainHostingOptions,
  downPaymentAmount,
  downPaymentLabel,
  formatRupiah,
  priceLabel,
  pricingAddons,
  pricingPackages,
  readyBundles,
  type DomainHostingItem,
  type PackageGroup,
  type PricingPackage,
} from '../../data/pricing';
import { Container } from '../ui/Container';
import { Icon3DBadge } from '../ui/Icon3DBadge';
import { WhatsAppLink } from '../ui/WhatsAppLink';
import { btn } from '../ui/button';

const byGroup = (g: PackageGroup) => pricingPackages.filter((p) => p.group === g);

const demoByPackage = new Map(portfolioItems.map((item) => [item.packageId, item]));

function Deliverables({ pkg, dark = false }: { pkg: PricingPackage; dark?: boolean }) {
  return (
    <ul className="grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
      {pkg.scope.map((s) => (
        <li key={s} className="flex gap-2.5 text-[15px] leading-snug">
          <Check className={`mt-0.5 size-4 shrink-0 ${dark ? 'text-lime' : 'text-forest'}`} strokeWidth={2.5} aria-hidden="true" />
          {s}
        </li>
      ))}
    </ul>
  );
}

function ConsultButton({ pkg, variant }: { pkg: PricingPackage; variant: 'outline' | 'lime' | 'forest' }) {
  return (
    <WhatsAppLink message={waMessages.package(pkg.name, priceLabel(pkg))} className={btn(variant, 'min-h-11 px-5 text-sm')}>
      Pilih Paket
    </WhatsAppLink>
  );
}

function PackageRow({ pkg }: { pkg: PricingPackage }) {
  const demo = demoByPackage.get(pkg.id);

  return (
    <li className="grid gap-5 py-8 first:pt-2 last:pb-2 lg:grid-cols-[1fr_1.15fr_auto] lg:gap-10">
      <div>
        <h4 className="font-display text-xl font-bold tracking-tight">{pkg.name}</h4>
        <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">{pkg.benefit}</p>
        <p className="mt-3 text-sm text-ink-muted">
          <span className="font-medium text-ink">Cocok untuk:</span> {pkg.targetNiche}
        </p>
        {demo && (
          <Link
            to={demo.demoPath}
            className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-forest transition-base hover:text-accent"
          >
            Lihat Contoh: {demo.brand}
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </Link>
        )}
      </div>
      <div>
        <Deliverables pkg={pkg} />
        <p className="mt-4 text-sm text-ink-muted">Lingkup: {pkg.limits}</p>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-mist p-4 lg:w-56 lg:flex-col lg:items-start lg:justify-start lg:bg-transparent lg:p-0">
        <div>
          <p className="font-display text-[1.65rem] font-bold leading-none tracking-tight tabular-nums">{priceLabel(pkg)}</p>
          <p className="mt-1.5 text-xs font-medium text-forest">
            DP 50%: {downPaymentLabel(pkg)}
          </p>
          <p className="mt-0.5 text-xs text-ink-muted">Biaya jasa sekali bayar</p>
        </div>
        <ConsultButton pkg={pkg} variant="outline" />
      </div>
    </li>
  );
}

function GroupPanel({ title, group }: { title: string; group: PackageGroup }) {
  return (
    <div className="scroll-step-rise rounded-3xl border border-line bg-white p-6 shadow-soft sm:p-8 lg:p-10">
      <h3 className="font-display text-base font-bold text-forest">{title}</h3>
      <ul className="mt-4 divide-y divide-line">
        {byGroup(group).map((p) => (
          <PackageRow key={p.id} pkg={p} />
        ))}
      </ul>
    </div>
  );
}

function InfraColumn({
  title,
  items,
  icon,
  highlight = false,
}: {
  title: string;
  items: readonly DomainHostingItem[];
  icon: PhosphorIcon;
  highlight?: boolean;
}) {
  return (
    <div
      className={`flex flex-col rounded-2xl border p-5 sm:p-6 ${
        highlight ? 'border-forest bg-mist/70' : 'border-line bg-white'
      }`}
    >
      <div className="flex items-center gap-3">
        <Icon3DBadge icon={icon} tone={highlight ? 'champagne' : 'ivory'} size="sm" />
        <h4 className="font-display text-sm font-bold text-forest">{title}</h4>
      </div>
      <ul className="mt-4 divide-y divide-line">
        {items.map((item) => (
          <li key={item.id} className="py-3.5 first:pt-0 last:pb-0">
            <div className="flex items-baseline justify-between gap-3">
              <span className="font-semibold text-ink">{item.name}</span>
              <span className="shrink-0 text-sm font-bold text-forest tabular-nums">
                {item.customPriceLabel ? (
                  item.customPriceLabel
                ) : (
                  <>
                    {formatRupiah(item.price)}
                    <span className="text-xs font-normal text-ink-muted"> / thn</span>
                  </>
                )}
              </span>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-ink-muted">{item.description}</p>
            {(item.saving || item.badge) && (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {item.saving && (
                  <span className="inline-flex rounded-full bg-forest px-2.5 py-0.5 text-[11px] font-semibold text-lime">
                    Hemat {formatRupiah(item.saving)}
                  </span>
                )}
                {item.badge && (
                  <span className="inline-flex rounded-full bg-lime/35 px-2.5 py-0.5 text-[11px] font-bold text-forest">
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

function PackageEstimator() {
  const [pkgId, setPkgId] = useState(pricingPackages[2]!.id);
  const [domainId, setDomainId] = useState<string>('DOM_COM');
  const [hostingId, setHostingId] = useState<string>('HOST_PRO');
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);

  const selectedPkg = pricingPackages.find((p) => p.id === pkgId) ?? pricingPackages[0]!;
  const selectedDomain = domainHostingOptions.domains.find((d) => d.id === domainId) ?? null;
  const selectedHosting = domainHostingOptions.hosting.find((h) => h.id === hostingId) ?? null;
  const activeAddons = pricingAddons.filter((a) => selectedAddons.includes(a.id));

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const oneTimeAddonTotal = activeAddons
    .filter((a) => a.billing !== 'per bulan')
    .reduce((sum, a) => sum + a.price, 0);
  const monthlyAddonTotal = activeAddons
    .filter((a) => a.billing === 'per bulan')
    .reduce((sum, a) => sum + a.price, 0);

  const serviceTotal = selectedPkg.price + oneTimeAddonTotal;
  const domainPrice = selectedDomain?.price ?? 0;
  const hostingPrice = selectedHosting?.price ?? 0;
  const rawDiscount = selectedHosting?.bundleDiscount ?? 0;
  const bundleSaving =
    domainPrice >= 200000 ? rawDiscount : domainPrice > 0 && rawDiscount > 0 ? Math.min(19000, rawDiscount) : 0;
  const infraAmount = Math.max(0, domainPrice + hostingPrice - bundleSaving);
  const firstYearAllIn = serviceTotal + infraAmount;
  const dpAmount = Math.round(firstYearAllIn * 0.5);
  const finalAmount = firstYearAllIn - dpAmount;

  const domainSummary =
    domainId === 'OWN_DOMAIN'
      ? 'Sudah punya domain sendiri (Rp0)'
      : selectedDomain
        ? `${selectedDomain.name} (${selectedDomain.customPriceLabel ?? `${formatRupiah(selectedDomain.price)}/thn`})`
        : '-';
  const hostingSummary =
    hostingId === 'OWN_HOSTING'
      ? 'Sudah punya hosting sendiri (Rp0)'
      : selectedHosting
        ? `${selectedHosting.name} (${selectedHosting.customPriceLabel ?? `${formatRupiah(selectedHosting.price)}/thn`})`
        : '-';

  const estimateSummary = [
    `- Paket Jasa: ${selectedPkg.name} (${priceLabel(selectedPkg)})`,
    `- Domain: ${domainSummary}`,
    `- Server/Hosting: ${hostingSummary}`,
    bundleSaving > 0 ? `- Diskon Bundling Otomatis: -${formatRupiah(bundleSaving)}` : null,
    activeAddons.length > 0
      ? `- Add-on: ${activeAddons.map((a) => `${a.name} (${formatRupiah(a.price)})`).join(', ')}`
      : '- Add-on: Tidak ada',
    `- Total terima beres thn ke-1: ${selectedPkg.startingFrom ? 'Mulai ' : ''}${formatRupiah(firstYearAllIn)}`,
    `- Skema 50:50 -> DP 50% di awal: ${selectedPkg.startingFrom ? '50% kesepakatan' : formatRupiah(dpAmount)} | Pelunasan 50%: ${selectedPkg.startingFrom ? '50% kesepakatan' : formatRupiah(finalAmount)}`,
  ]
    .filter(Boolean)
    .join('\n');

  return (
    <div className="scroll-step-rise rounded-3xl border border-line bg-white p-6 shadow-soft sm:p-8 lg:p-10">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-5">
        <div>
          <p className="inline-flex items-center gap-2 text-xs font-bold text-accent">
            <Calculator className="size-4" aria-hidden="true" />
            Simulasi Custom Pisah / Gabung
          </p>
          <h3 className="font-display mt-1.5 text-2xl font-bold tracking-tight text-ink">
            Racik Sendiri Paket Website + Domain + Server
          </h3>
        </div>
        <p className="text-xs text-ink-muted">Otomatis potong diskon bundling jika ambil domain & server berbayar.</p>
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-7">
          <div>
            <label htmlFor="sim-package" className="block text-sm font-bold text-ink">
              1. Pilih Paket Jasa Website (Sekali Bayar)
            </label>
            <select
              id="sim-package"
              value={pkgId}
              onChange={(e) => setPkgId(e.target.value)}
              className="mt-2 min-h-11 w-full rounded-xl border border-line bg-paper px-3.5 text-sm font-medium text-ink"
            >
              {pricingPackages.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({priceLabel(p)})
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="sim-domain" className="block text-sm font-bold text-ink">
                2. Pilih Domain (Alamat Web)
              </label>
              <select
                id="sim-domain"
                value={domainId}
                onChange={(e) => setDomainId(e.target.value)}
                className="mt-2 min-h-11 w-full rounded-xl border border-line bg-paper px-3.5 text-sm font-medium text-ink"
              >
                {domainHostingOptions.domains.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name} ({d.customPriceLabel ?? `${formatRupiah(d.price)}/thn`})
                  </option>
                ))}
                <option value="OWN_DOMAIN">Sudah punya domain sendiri (Rp0)</option>
              </select>
            </div>

            <div>
              <label htmlFor="sim-hosting" className="block text-sm font-bold text-ink">
                3. Pilih Server / Hosting
              </label>
              <select
                id="sim-hosting"
                value={hostingId}
                onChange={(e) => setHostingId(e.target.value)}
                className="mt-2 min-h-11 w-full rounded-xl border border-line bg-paper px-3.5 text-sm font-medium text-ink"
              >
                {domainHostingOptions.hosting.map((h) => (
                  <option key={h.id} value={h.id}>
                    {h.name} ({h.customPriceLabel ?? `${formatRupiah(h.price)}/thn`})
                  </option>
                ))}
                <option value="OWN_HOSTING">Sudah punya hosting sendiri (Rp0)</option>
              </select>
            </div>
          </div>

          <div>
            <p className="text-sm font-bold text-ink">4. Tambah Add-on Opsional (Tidak Wajib)</p>
            <div className="mt-2 grid gap-2.5 sm:grid-cols-2">
              {pricingAddons.map((addon) => {
                const checked = selectedAddons.includes(addon.id);
                return (
                  <label
                    key={addon.id}
                    className={`flex cursor-pointer items-start gap-2.5 rounded-xl border p-3 text-xs transition-base ${
                      checked ? 'border-forest bg-mist/80' : 'border-line bg-paper hover:border-ink/30'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleAddon(addon.id)}
                      className="mt-0.5 size-4 accent-forest"
                    />
                    <span className="flex-1">
                      <span className="block font-semibold text-ink">{addon.name}</span>
                      <span className="text-ink-muted">
                        {formatRupiah(addon.price)} ({addon.billing})
                      </span>
                    </span>
                  </label>
                );
              })}
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl bg-forest p-6 text-white lg:col-span-5">
          <div>
            <p className="text-xs font-semibold text-lime">Ringkasan Simulasi Custom</p>
            <h4 className="font-display mt-2 text-xl font-bold">{selectedPkg.name}</h4>
            <p className="mt-1 text-xs text-white/75">Cocok untuk: {selectedPkg.targetNiche}</p>

            <dl className="mt-6 space-y-2.5 border-t border-white/15 pt-4 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-white/80">Jasa pembuatan website</dt>
                <dd className="font-bold tabular-nums">
                  {selectedPkg.startingFrom ? 'Mulai ' : ''}
                  {formatRupiah(serviceTotal)}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-white/80">Domain ({selectedDomain?.name ?? 'Mandiri'})</dt>
                <dd className="font-semibold tabular-nums">
                  {selectedDomain?.customPriceLabel
                    ? selectedDomain.customPriceLabel
                    : domainPrice > 0
                      ? `${formatRupiah(domainPrice)}/thn`
                      : 'Rp0'}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-white/80">Server ({selectedHosting?.name ?? 'Mandiri'})</dt>
                <dd className="font-semibold tabular-nums">
                  {selectedHosting?.customPriceLabel
                    ? selectedHosting.customPriceLabel
                    : hostingPrice > 0
                      ? `${formatRupiah(hostingPrice)}/thn`
                      : 'Rp0'}
                </dd>
              </div>
              {bundleSaving > 0 && (
                <div className="flex justify-between gap-4 text-lime">
                  <dt className="font-semibold">Diskon bundling otomatis</dt>
                  <dd className="font-bold tabular-nums">-{formatRupiah(bundleSaving)}</dd>
                </div>
              )}
              <div className="flex justify-between gap-4 border-t border-white/15 pt-3">
                <dt className="font-semibold text-white">Total terima beres thn ke-1</dt>
                <dd className="font-display text-lg font-bold text-white tabular-nums">
                  {selectedPkg.startingFrom ? 'Mulai ' : ''}
                  {formatRupiah(firstYearAllIn)}
                </dd>
              </div>
              <div className="flex justify-between gap-4 text-lime">
                <dt className="font-semibold">DP 50% di awal</dt>
                <dd className="font-bold tabular-nums">
                  {selectedPkg.startingFrom ? '50% kesepakatan' : formatRupiah(dpAmount)}
                </dd>
              </div>
              <div className="flex justify-between gap-4 text-white/85">
                <dt>Pelunasan 50% sebelum live</dt>
                <dd className="font-semibold tabular-nums">
                  {selectedPkg.startingFrom ? '50% kesepakatan' : formatRupiah(finalAmount)}
                </dd>
              </div>
              {monthlyAddonTotal > 0 && (
                <div className="flex justify-between gap-4 text-xs text-white/80">
                  <dt>Add-on bulanan</dt>
                  <dd className="font-semibold tabular-nums">{formatRupiah(monthlyAddonTotal)}/bln</dd>
                </div>
              )}
            </dl>
          </div>

          <div className="mt-6 space-y-2.5 border-t border-white/15 pt-5">
            <WhatsAppLink
              message={waMessages.estimate(estimateSummary)}
              className={btn('lime', 'w-full text-sm font-bold')}
            >
              Kirim Simulasi ke WA
            </WhatsAppLink>
            <p className="text-[11px] leading-relaxed text-white/70">
              Skema 50:50 ({selectedPkg.startingFrom ? 'sesuai scope' : `${formatRupiah(dpAmount)} + ${formatRupiah(finalAmount)}`}),
              2x revisi minor gratis, dan garansi bug teknis 14 hari.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Pricing() {
  const [complete] = byGroup('complete');
  const [custom] = byGroup('custom');

  return (
    <section id="harga" className="overflow-x-clip py-20 sm:py-28">
      <Container>
        <div className="max-w-3xl">
          <h2 className="font-display text-balance text-3xl font-bold leading-tight tracking-[-0.02em] sm:text-[2.6rem]">
            Harga Website yang Jelas dan Terjangkau.
          </h2>
          <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-ink-muted sm:text-lg">
            Semua harga paket adalah biaya jasa sekali bayar dengan sistem DP 50% di awal dan pelunasan 50% setelah desain
            disetujui. Domain dan hosting wajib dimiliki (beli terpisah per tahun jika belum punya).
          </p>
        </div>

        <div className="mt-12 space-y-6">
          {/* 3 Paket Terima Beres (Website + Domain + Server) sesuai Target Market */}
          <div className="rounded-3xl border border-line bg-mist p-6 sm:p-8 lg:p-10">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-bold text-accent">Paket Terima Beres (Web + Domain + Server)</p>
                <h3 className="font-display mt-1 text-2xl font-bold tracking-tight text-ink">
                  Tinggal Pilih, Langsung Online Setahun Penuh
                </h3>
              </div>
              <p className="text-xs text-ink-muted">Mau pisah domain & server sendiri? Gunakan daftar & kalkulator di bawah.</p>
            </div>

            <div className="mt-6 grid gap-5 lg:grid-cols-3">
              {readyBundles.map((b) => {
                const dpBundle = Math.round(b.bundlePrice * 0.5);
                return (
                  <div
                    key={b.id}
                    className={`flex flex-col justify-between rounded-2xl p-6 transition-base ${
                      b.featured
                        ? 'bg-forest text-white shadow-float ring-2 ring-lime'
                        : 'border border-line bg-white text-ink shadow-soft'
                    }`}
                  >
                    <div>
                      {b.badge && (
                        <span
                          className={`inline-flex rounded-full px-3 py-1 text-[11px] font-bold ${
                            b.featured ? 'bg-lime text-forest' : 'bg-mist text-forest'
                          }`}
                        >
                          {b.badge}
                        </span>
                      )}
                      <h4 className="font-display mt-3 text-xl font-bold tracking-tight">{b.name}</h4>
                      <p className={`mt-1.5 text-sm leading-relaxed ${b.featured ? 'text-white/80' : 'text-ink-muted'}`}>
                        {b.tagline}
                      </p>

                      <div className="mt-5 border-y border-current/12 py-4">
                        {b.normalPrice > b.bundlePrice && (
                          <p className={`text-xs line-through tabular-nums ${b.featured ? 'text-white/55' : 'text-ink-muted'}`}>
                            Harga satuan {formatRupiah(b.normalPrice)}
                          </p>
                        )}
                        <p className="font-display text-3xl font-bold tracking-tight tabular-nums">
                          {formatRupiah(b.bundlePrice)}
                        </p>
                        <p className={`mt-1 text-xs font-semibold ${b.featured ? 'text-lime' : 'text-forest'}`}>
                          Mulai pengerjaan cukup DP 50%: {formatRupiah(dpBundle)}
                        </p>
                      </div>

                      <ul className="mt-4 space-y-2.5">
                        {b.includes.map((inc) => (
                          <li key={inc} className="flex gap-2.5 text-sm leading-snug">
                            <Check
                              className={`mt-0.5 size-4 shrink-0 ${b.featured ? 'text-lime' : 'text-forest'}`}
                              strokeWidth={2.5}
                              aria-hidden="true"
                            />
                            <span>{inc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 pt-2">
                      <p className={`mb-3 text-xs ${b.featured ? 'text-white/70' : 'text-ink-muted'}`}>
                        Cocok untuk: {b.targetNiche}
                      </p>
                      <WhatsAppLink
                        message={waMessages.package(
                          `${b.name} (Terima Beres)`,
                          `${formatRupiah(b.bundlePrice)} · DP 50% ${formatRupiah(dpBundle)}`
                        )}
                        className={btn(b.featured ? 'lime' : 'forest', 'w-full text-sm font-bold')}
                      >
                        Ambil Paket Ini
                      </WhatsAppLink>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <GroupPanel title="Jasa Pembuatan Saja: Mulai tampil online" group="start" />
          <GroupPanel title="Jasa Pembuatan Saja: Jualan dan reservasi" group="sell" />

          {complete && (
            <div className="scroll-focal-pop grid gap-8 rounded-3xl bg-forest p-6 text-white sm:p-8 lg:grid-cols-[1fr_1.15fr_auto] lg:gap-10 lg:p-10">
              <div>
                <span className="inline-flex rounded-full bg-lime px-3 py-1 text-xs font-bold text-forest">Paling lengkap</span>
                <h3 className="font-display mt-4 text-2xl font-bold tracking-tight sm:text-3xl">{complete.name}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-white/80">{complete.benefit}</p>
                <p className="mt-3 text-sm text-white/70">
                  <span className="font-medium text-white">Cocok untuk:</span> {complete.targetNiche}
                </p>
                {demoByPackage.get(complete.id) && (
                  <Link
                    to={demoByPackage.get(complete.id)!.demoPath}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-lime transition-base hover:text-white"
                  >
                    Lihat Contoh: {demoByPackage.get(complete.id)!.brand}
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </Link>
                )}
              </div>
              <div>
                <Deliverables pkg={complete} dark />
                <p className="mt-4 text-sm text-white/70">Lingkup: {complete.limits}</p>
              </div>
              <div className="flex flex-col items-start gap-4 lg:w-56">
                <div>
                  <p className="font-display text-4xl font-bold leading-none tracking-tight tabular-nums">{priceLabel(complete)}</p>
                  <p className="mt-2 text-xs font-semibold text-lime">
                    DP 50%: {downPaymentLabel(complete)} (pelunasan {formatRupiah(downPaymentAmount(complete))})
                  </p>
                  <p className="mt-0.5 text-xs text-white/70">Biaya jasa sekali bayar</p>
                </div>
                <ConsultButton pkg={complete} variant="lime" />
              </div>
            </div>
          )}

          {custom && (
            <div className="scroll-step-rise grid gap-8 rounded-3xl border-2 border-dashed border-forest/35 bg-white p-6 sm:p-8 lg:grid-cols-[1fr_1.15fr_auto] lg:gap-10 lg:p-10">
              <div>
                <h3 className="font-display text-2xl font-bold tracking-tight">{custom.name}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-muted">{custom.benefit}</p>
                <p className="mt-3 text-sm text-ink-muted">
                  <span className="font-medium text-ink">Cocok untuk:</span> {custom.targetNiche}
                </p>
                {demoByPackage.get(custom.id) && (
                  <Link
                    to={demoByPackage.get(custom.id)!.demoPath}
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-forest transition-base hover:text-accent"
                  >
                    Lihat Contoh: {demoByPackage.get(custom.id)!.brand}
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </Link>
                )}
              </div>
              <div>
                <Deliverables pkg={custom} />
                <p className="mt-4 text-sm text-ink-muted">Harga final mengikuti lingkup kerja yang disetujui bersama.</p>
              </div>
              <div className="flex flex-col items-start gap-4 lg:w-56">
                <div>
                  <p className="font-display text-[1.65rem] font-bold leading-none tracking-tight tabular-nums">{priceLabel(custom)}</p>
                  <p className="mt-2 text-xs font-semibold text-forest">DP {downPaymentLabel(custom)}</p>
                  <p className="mt-0.5 text-xs text-ink-muted">Wajib approval scope</p>
                </div>
                <ConsultButton pkg={custom} variant="forest" />
              </div>
            </div>
          )}

          {/* Domain, Server/Hosting & Bundling Hemat (Tahunan) */}
          <div id="domain-hosting" className="scroll-step-rise rounded-3xl border border-line bg-paper p-6 sm:p-8 lg:p-10">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="inline-flex items-center gap-2 text-xs font-bold text-forest">
                  <Globe className="size-4" aria-hidden="true" />
                  Domain, Hosting & Bundling
                </p>
                <h3 className="font-display mt-1.5 text-2xl font-bold tracking-tight text-ink">
                  Biaya Alamat Website & Server (Per Tahun)
                </h3>
              </div>
              <p className="text-xs font-medium text-ink-muted">Bisa mulai Rp0 server statis (bayar domain saja) atau cPanel berbayar.</p>
            </div>

            <div className="mt-6 grid gap-4 lg:grid-cols-3">
              <InfraColumn title="Pilihan Domain" items={domainHostingOptions.domains} icon={PhGlobe} />
              <InfraColumn title="Pilihan Server / Hosting" items={domainHostingOptions.hosting} icon={HardDrives} />
              <InfraColumn title="Bundling Hemat" items={domainHostingOptions.bundling} icon={PhPackage} highlight />
            </div>

            <p className="mt-5 text-sm leading-relaxed text-ink-muted">{domainHostingOptions.note}</p>
          </div>

          {/* Simulasi Kalkulator UMKM */}
          <PackageEstimator />
        </div>
      </Container>
    </section>
  );
}
