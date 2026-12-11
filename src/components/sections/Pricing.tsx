import type { Icon as PhosphorIcon } from '@phosphor-icons/react/dist/lib/types';
import { Globe as PhGlobe } from '@phosphor-icons/react/dist/ssr/Globe';
import { HardDrives } from '@phosphor-icons/react/dist/ssr/HardDrives';
import { Package as PhPackage } from '@phosphor-icons/react/dist/ssr/Package';
import { AlertCircle, ArrowUpRight, Calculator, Check } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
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
  type PricingPackage,
} from '../../data/pricing';
import {
  OWN_DOMAIN_ID,
  OWN_HOSTING_ID,
  buildCalculatorWaMessage,
  computeEstimate,
  getStandardBundle,
  resolveCompatibleHostingId,
  standardBundlePriceLabel,
} from '../../lib/calculator';
import { Container } from '../ui/Container';
import { Icon3DBadge } from '../ui/Icon3DBadge';
import { SnapCarousel } from '../ui/SnapCarousel';
import { WhatsAppLink } from '../ui/WhatsAppLink';
import { btn } from '../ui/button';

type PricingTab = 'featured' | 'business' | 'specialist' | 'all';
type EstimatorTab = 'calc' | 'infra' | 'transparency';

const demoByPackage = new Map(portfolioItems.map((item) => [item.packageId, item]));

const byTier = (tier: PricingPackage['tier']) =>
  pricingPackages.filter((p) => p.tier === tier);

const featuredPackages = entryPackageIds
  .map((id) => pricingPackages.find((p) => p.id === id))
  .filter((p): p is PricingPackage => Boolean(p));

const pricingTabs: readonly {
  id: PricingTab;
  label: string;
  count: number;
}[] = [
  { id: 'featured', label: 'Utama (Entry · Business · Recommended)', count: featuredPackages.length },
  { id: 'business', label: 'Business', count: byTier('business').length },
  { id: 'specialist', label: 'Specialist', count: byTier('specialist').length },
  { id: 'all', label: 'Semua Paket', count: pricingPackages.length },
];

/** Panduan kecocokan faktual per paket serta perbandingan jelas Rp490rb vs Rp700rb tanpa bahasa manipulatif. */
const valueCueByPackage: Record<string, string> = {
  PKG_WEB_MINI:
    'Entry Rp200.000 siap online: Jasa inti Rp99.000 (DP Rp49.500) + Pin Maps & QR Rp61.000 (DP bundling jasa total Rp160.000 = Rp80.000) + .my.id Rp40.000.',
  PKG_PROFIL_USAHA:
    'Business Rp490.000 siap online (.my.id): tepat bila hanya butuh 1 halaman profil dasar & daftar layanan tanpa SEO/Maps.',
  PKG_PORTOFOLIO:
    'Business Rp490.000 siap online (.my.id): menampilkan galeri proyek terstruktur per kategori + rincian paket.',
  PKG_KATALOG_PRODUK:
    'Business Rp540.000 siap online (.my.id): etalase SKU berfilter kategori + tombol inquiry langsung ke WhatsApp.',
  PKG_KOST_RENTAL:
    'Business Rp540.000 siap online (.my.id): daftar unit sewa/armada dengan tarif & syarat sewa ke WhatsApp.',
  PKG_DIGITAL_LENGKAP:
    'Recommended Rp700.000 siap online (.my.id): selisih Rp210.000 dari Profil Usaha (Rp490rb) menambah Logo Simple, Google Maps & QR, SEO Teknis, Search Console, Favicon, Open Graph & total 3x revisi minor.',
  PKG_MENU_DIGITAL:
    'Specialist Rp290.000 siap online (.my.id): menu berfoto + QR meja siap cetak + rekap order WhatsApp.',
  PKG_BOOKING_LITE:
    'Specialist Rp640.000 siap online (.my.id): formulir pilih layanan, tanggal & jam yang diteruskan rapi ke WhatsApp admin.',
  PKG_CUSTOM_APP:
    'Specialist mulai Rp1.940.000 thn-1 (jasa mulai Rp1.500.000 + .my.id Rp40.000 + Server Pro cPanel Rp400.000) setelah ruang lingkup disepakati.',
};

/** 3 Preset Utama di Kalkulator: Entry (Mini Rp200rb) · Business (Profil Rp490rb) · Recommended (Lengkap Rp700rb). */
const quickPresets = [
  {
    id: 'preset-entry',
    label: 'Entry · Website Mini',
    priceTag: 'Rp200.000',
    sub: 'Jasa Rp99.000 + Pin Maps & QR Rp61.000 + .my.id Rp40.000 + Cloudflare Rp0',
    note: 'Total jasa & add-on Rp160.000 (DP 50% Rp80.000) · Thn ke-2 est. Rp60.000/thn',
    pkgId: 'PKG_WEB_MINI',
    domainId: 'DOM_MY_ID',
    hostingId: 'HOST_FREE',
    addonIds: ['ADD_PIN_QR_BUNDLE'],
    highlight: false,
  },
  {
    id: 'preset-business',
    label: 'Business · Profil Usaha',
    priceTag: 'Rp490.000',
    sub: 'Jasa Profil Usaha Rp450.000 + .my.id Rp40.000 + Cloudflare Static Rp0',
    note: '1 halaman profil dasar (tanpa Maps/SEO) · DP 50% jasa Rp225.000 · Thn ke-2 est. Rp60.000/thn',
    pkgId: 'PKG_PROFIL_USAHA',
    domainId: 'DOM_MY_ID',
    hostingId: 'HOST_FREE',
    addonIds: [],
    highlight: false,
  },
  {
    id: 'preset-recommended',
    label: 'Recommended · Digital Lengkap',
    priceTag: 'Rp700.000',
    sub: 'Jasa Rp660.000 + .my.id Rp40.000 + Cloudflare Static Rp0 (selisih Rp210rb dr Profil)',
    note: 'Multi-bagian + Logo, Maps & QR, SEO Teknis, Search Console, Favicon, OG & 3x revisi',
    pkgId: 'PKG_DIGITAL_LENGKAP',
    domainId: 'DOM_MY_ID',
    hostingId: 'HOST_FREE',
    addonIds: [],
    highlight: true,
  },
] as const;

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
  const valueCue = valueCueByPackage[pkg.id];
  const bundle = getStandardBundle(pkg.id);
  const waFullMessage = buildCalculatorWaMessage(bundle);

  return (
    <article
      className={`flex flex-col justify-between rounded-2xl p-4 transition-base duration-300 hover:-translate-y-0.5 sm:p-5 ${
        featured
          ? 'bg-forest text-white shadow-float'
          : 'border border-forest/14 bg-white text-ink shadow-soft hover:border-forest/35'
      } ${className}`}
    >
      <div>
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <span
            className={`inline-flex rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
              featured ? 'bg-lime/20 text-lime' : 'bg-mist text-forest'
            }`}
          >
            {pkg.tierLabel}
          </span>
        </div>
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
            Ubah Domain/Server
          </button>
        </div>

        <div className={`mt-2 border-y py-2.5 ${featured ? 'border-white/15' : 'border-ink/10'}`}>
          <div className="flex flex-wrap items-baseline justify-between gap-x-2">
            <p
              className={`font-display text-[1.75rem] font-bold leading-none tracking-[-0.02em] tabular-nums ${
                featured ? 'text-lime' : 'text-forest'
              }`}
            >
              {standardBundlePriceLabel(bundle)}
            </p>
            <span className={`text-[11px] font-semibold ${featured ? 'text-white/80' : 'text-ink-muted'}`}>
              Total paket thn ke-1
            </span>
          </div>
          <dl className={`mt-2 space-y-0.5 text-[11px] ${featured ? 'text-white/85' : 'text-ink-muted'}`}>
            <div className="flex justify-between gap-2">
              <dt>
                {bundle.oneTimeAddonTotal > 0
                  ? `Jasa inti (${priceLabel(pkg)}) + add-on (DP 50%: ${formatRupiah(bundle.serviceDpAmount)})`
                  : `Jasa buat (DP 50%: ${downPaymentLabel(pkg)})`}
              </dt>
              <dd className={`shrink-0 whitespace-nowrap font-semibold tabular-nums ${featured ? 'text-white' : 'text-ink'}`}>
                {pkg.startingFrom ? priceLabel(pkg) : formatRupiah(bundle.serviceTotal)}
              </dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt>Domain bawaan ({bundle.domain?.name ?? 'Domain .my.id'})</dt>
              <dd className={`shrink-0 whitespace-nowrap font-semibold tabular-nums ${featured ? 'text-white' : 'text-ink'}`}>
                {formatRupiah(bundle.domainFirstYear)}/thn
              </dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt>{pkg.id === 'PKG_DIGITAL_LENGKAP' ? 'Paket Bonus (Logo, Maps+QR, SEO, GSC, OG, +1 Revisi)' : 'Bonus Logo Simple'}</dt>
              <dd className={`shrink-0 whitespace-nowrap font-semibold ${featured ? 'text-lime' : 'text-forest'}`}>Gratis (Rp0)</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt>Hosting bawaan ({bundle.hosting?.name ?? 'Cloudflare Static'})</dt>
              <dd className={`font-semibold tabular-nums ${featured ? 'text-white' : 'text-ink'}`}>
                {bundle.hostingFirstYear === 0 ? 'Rp0/thn' : `${formatRupiah(bundle.hostingFirstYear)}/thn`}
              </dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt>Perpanjangan thn ke-2 (est.)</dt>
              <dd className={`font-semibold tabular-nums ${featured ? 'text-white/90' : 'text-ink-muted'}`}>
                {formatRupiah(bundle.renewalAnnualEstimate)}/thn
              </dd>
            </div>
          </dl>
          <p className={`mt-1.5 text-[10px] ${featured ? 'text-white/70' : 'text-ink-muted'}`}>
            Biaya jasa sekali bayar (DP 50% hanya setelah scope disepakati). Add-on lain bersifat opsional.
          </p>
        </div>

        <p className={`mt-2.5 text-xs font-medium leading-snug ${featured ? 'text-white/95' : 'text-ink'}`}>
          {pkg.benefit}
        </p>
        {valueCue && (
          <p className={`mt-1 text-[11px] leading-snug ${featured ? 'text-lime/90' : 'text-accent'}`}>{valueCue}</p>
        )}
        <p className={`mt-1.5 text-[11px] leading-snug ${featured ? 'text-white/75' : 'text-ink-muted'}`}>
          <strong className={`font-semibold ${featured ? 'text-white' : 'text-ink'}`}>Cocok untuk:</strong>{' '}
          {pkg.targetNiche}
        </p>

        <ul className={`mt-2.5 space-y-1 border-t pt-2.5 ${featured ? 'border-white/15' : 'border-ink/10'}`}>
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
          className={`mt-2.5 border-t pt-2 text-[11px] leading-snug ${
            featured ? 'border-white/15 text-white/75' : 'border-ink/10 text-ink-muted'
          }`}
        >
          <strong className={`font-semibold ${featured ? 'text-white' : 'text-ink'}`}>Batasan paket:</strong>{' '}
          {pkg.limits}
        </p>
      </div>

      <div className="mt-3.5 flex items-center gap-2 pt-1">
        <WhatsAppLink
          message={waFullMessage}
          className={btn(featured ? 'lime' : 'forest', 'min-h-10 flex-1 px-3 text-xs font-semibold')}
        >
          Diskusikan Kebutuhan
        </WhatsAppLink>
        {demo && (
          <Link
            to={demo.demoPath}
            className={`inline-flex min-h-10 shrink-0 items-center justify-center gap-1 rounded-full border px-3 text-xs font-semibold transition-base ${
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
  const [activePricingTab, setActivePricingTab] = useState<PricingTab>('featured');
  const [activeEstimatorTab, setActiveEstimatorTab] = useState<EstimatorTab>('calc');

  // Default paling ekonomis & kompatibel: Website Mini (Rp99.000) + Pin Maps & QR (Rp61.000) + .my.id (Rp40.000) + Cloudflare Static (Rp0) = Rp200.000
  const [pkgId, setPkgId] = useState<string>('PKG_WEB_MINI');
  const [domainId, setDomainId] = useState<string>('DOM_MY_ID');
  const [hostingId, setHostingId] = useState<string>('HOST_FREE');
  const [selectedAddons, setSelectedAddons] = useState<string[]>(['ADD_PIN_QR_BUNDLE']);
  const [autoSwitchNotice, setAutoSwitchNotice] = useState<string | null>(null);
  const [discoveryBiz, setDiscoveryBiz] = useState<string>('');
  const [discoveryGoal, setDiscoveryGoal] = useState<string>('Profil perusahaan / layanan');
  const [discoveryContent, setDiscoveryContent] = useState<string>('Company Profile');
  const [discoveryFeature, setDiscoveryFeature] = useState<string>('Website informasi + tombol WhatsApp');
  const [discoveryDomain, setDiscoveryDomain] = useState<string>('Belum punya domain');

  const handlePackageChange = (nextPkgId: string) => {
    setPkgId(nextPkgId);
    const check = resolveCompatibleHostingId(nextPkgId, hostingId);
    if (check.adjusted) {
      setHostingId(check.hostingId);
      setAutoSwitchNotice(
        'Tempat simpan website otomatis dipindah ke Server Pro cPanel karena Custom Web Application membutuhkan infrastruktur backend & database aktif.'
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

  const applyPreset = (p: (typeof quickPresets)[number]) => {
    setPkgId(p.pkgId);
    setDomainId(p.domainId);
    setHostingId(p.hostingId);
    setSelectedAddons([...p.addonIds]);
    setAutoSwitchNotice(null);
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

  const baseWaMessage = buildCalculatorWaMessage(estimate);
  const waMessage = discoveryBiz.trim()
    ? `${baseWaMessage}\n\nRingkasan kebutuhan awal:\n- Jenis usaha: ${discoveryBiz.trim()}\n- Tujuan utama: ${discoveryGoal}\n- Format konten: ${discoveryContent}\n- Kebutuhan fitur: ${discoveryFeature}\n- Status domain: ${discoveryDomain}`
    : baseWaMessage;

  const businessPackages = byTier('business');
  const specialistPackages = byTier('specialist');

  const activePackages =
    activePricingTab === 'featured'
      ? featuredPackages
      : activePricingTab === 'business'
        ? businessPackages
        : activePricingTab === 'specialist'
          ? specialistPackages
          : pricingPackages;

  const cardWidthClass =
    'w-[88%] shrink-0 snap-start sm:w-[64%] lg:w-[calc(33.333%-11px)]';

  return (
    <>
      {/* SECTION 1: LAYANAN & HARGA (PAS 1 LAYAR DESKTOP & MOBILE) */}
      <section id="harga" className="section-stage overflow-x-clip border-b border-ink/12 bg-paper py-6 sm:py-8">
        <Container>
          <div className="flex flex-col gap-3 border-b border-ink/12 pb-3.5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-accent">
                Pricing Architecture · Entry · Business · Recommended · Specialist
              </p>
              <h2 className="font-display mt-1.5 text-balance text-2xl font-bold leading-[1.08] tracking-[-0.03em] text-ink sm:text-4xl">
                Website usaha siap online mulai Rp200.000.
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-muted sm:text-sm">
                Harga jasa 1x bayar + domain default <strong>.my.id (Rp40.000/thn)</strong> &amp; Cloudflare Static{' '}
                <strong>Rp0</strong> (opsi <strong>.com Rp250.000/thn</strong> di kalkulator). Semua lini—termasuk
                paket specialist—dapat dipilih sesuai kebutuhan usaha.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  setActiveEstimatorTab('infra');
                  scrollSmoothTo('kalkulator');
                }}
                className="inline-flex min-h-9 w-fit items-center gap-1.5 rounded-full border border-ink/16 bg-white px-3.5 text-xs font-semibold text-ink shadow-xs transition-base hover:border-forest hover:text-forest"
              >
                Paket Domain & Hosting
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveEstimatorTab('calc');
                  scrollSmoothTo('kalkulator');
                }}
                className="inline-flex min-h-9 w-fit items-center gap-1.5 rounded-full border border-forest/25 bg-white px-4 text-xs font-semibold text-forest shadow-xs transition-base hover:bg-forest hover:text-white"
              >
                <Calculator className="size-3.5" aria-hidden="true" />
                Hitung di Kalkulator
              </button>
            </div>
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
            className="scroll-step-rise mt-3.5"
          >
            {activePackages.map((pkg) => (
              <PackageCard
                key={pkg.id}
                pkg={pkg}
                featured={pkg.id === 'PKG_DIGITAL_LENGKAP'}
                onSelectForCalculator={handleSelectForCalculator}
                className={cardWidthClass}
              />
            ))}
          </SnapCarousel>

          <div className="mt-5 rounded-xl border border-forest/16 bg-white p-4 text-xs text-ink sm:flex sm:items-center sm:justify-between sm:gap-6">
            <div>
              <p className="font-display text-sm font-bold text-ink">
                Mengapa selisih Rp210.000 ke Paket Digital Lengkap (Rp700.000 vs Profil Usaha Rp490.000)?
              </p>
              <p className="mt-1 leading-relaxed text-ink-muted">
                <strong>Profil Usaha (Rp490rb)</strong> tepat untuk 1 halaman profil dasar. Tambahan{' '}
                <strong className="text-forest">Rp210.000</strong> pada{' '}
                <strong className="text-forest">Paket Digital Lengkap (Rp700rb)</strong> menghadirkan{' '}
                <strong>
                  Logo Simple, Pin Google Maps &amp; QR Code, SEO Teknis, pendaftaran Search Console, Favicon, Open
                  Graph, total 3x revisi minor, dan presentasi bisnis multi-bagian
                </strong>
                .
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleSelectForCalculator('PKG_DIGITAL_LENGKAP')}
              className="mt-3 inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-full bg-forest px-4 text-xs font-semibold text-white transition-base hover:bg-forest-soft sm:mt-0"
            >
              Simulasikan Digital Lengkap
            </button>
          </div>
        </Container>
      </section>

      {/* SECTION 2: PAKET TERIMA BERES & KALKULATOR (PAS 1 LAYAR DESKTOP & MOBILE) */}
      <section id="kalkulator" className="section-stage overflow-x-clip border-b border-ink/12 bg-mist py-6 sm:py-8">
        <Container>
          <div className="flex flex-col gap-3 border-b border-ink/12 pb-3.5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <h2 className="font-display text-balance text-2xl font-bold leading-[1.08] tracking-[-0.03em] text-ink sm:text-4xl">
                Bandingkan paket atau hitung estimasi tahun pertama.
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-ink-muted sm:text-sm">
                <strong>Entry Website Mini Rp200.000</strong> (.my.id + Pin Maps/QR),{' '}
                <strong>Business Profil Usaha Rp490.000</strong> (.my.id), hingga{' '}
                <strong>Recommended Paket Digital Lengkap Rp700.000</strong> (.my.id) — semua transparan biaya jasa,
                DP, domain, server &amp; perpanjangan tahun ke-2.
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
                  { id: 'infra', label: 'Paket Domain & Hosting' },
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
              <div className="grid gap-4 lg:grid-cols-12 lg:items-stretch">
                {/* Kiri: 3 Preset Paket Terima Beres (Psikologi Perbandingan) + Kustomisasi */}
                <div className="flex flex-col justify-between rounded-2xl border border-forest/14 bg-white p-4 shadow-soft sm:p-5 lg:col-span-7">
                  <div className="space-y-3">
                    <div>
                      <p className="text-xs font-bold text-ink">
                        Pilihan cepat 3 level solusi{' '}
                        <span className="font-normal text-ink-muted">(gabungan jasa + domain + hosting tahun ke-1)</span>
                      </p>
                      <div className="mt-2 grid gap-2 sm:grid-cols-3">
                        {quickPresets.map((p) => {
                          const isCurrent =
                            pkgId === p.pkgId &&
                            domainId === p.domainId &&
                            estimate.effectiveHostingId === p.hostingId &&
                            selectedAddons.length === p.addonIds.length &&
                            p.addonIds.every((id) => selectedAddons.includes(id));
                          return (
                            <button
                              key={p.id}
                              type="button"
                              onClick={() => applyPreset(p)}
                              className={`flex flex-col justify-between rounded-xl border p-2.5 text-left transition-base ${
                                isCurrent
                                  ? 'border-forest bg-forest text-white shadow-soft'
                                  : p.highlight
                                    ? 'border-forest/45 bg-mist/80 text-ink hover:border-forest'
                                    : 'border-ink/14 bg-paper text-ink hover:border-forest'
                              }`}
                            >
                              <div>
                                <div className="flex items-baseline justify-between gap-1">
                                  <span className="text-[11px] font-bold leading-tight">{p.label}</span>
                                </div>
                                <p
                                  className={`font-display mt-1 text-base font-bold tabular-nums ${
                                    isCurrent ? 'text-lime' : 'text-forest'
                                  }`}
                                >
                                  {p.priceTag}
                                </p>
                                <p
                                  className={`mt-0.5 text-[10px] leading-snug ${
                                    isCurrent ? 'text-white/85' : 'text-ink-muted'
                                  }`}
                                >
                                  {p.sub}
                                </p>
                              </div>
                              <p
                                className={`mt-1.5 border-t pt-1 text-[10px] font-semibold leading-tight ${
                                  isCurrent
                                    ? 'border-white/15 text-lime'
                                    : p.highlight
                                      ? 'border-forest/15 text-forest'
                                      : 'border-ink/10 text-ink-muted'
                                }`}
                              >
                                {p.note}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="border-t border-ink/10 pt-3">
                      <label htmlFor="sim-package" className="block text-xs font-bold text-ink">
                        1. Paket Website <span className="font-normal text-ink-muted">(jasa buat, bayar 1x)</span>
                      </label>
                      <select
                        id="sim-package"
                        value={pkgId}
                        onChange={(e) => handlePackageChange(e.target.value)}
                        className="mt-1 min-h-10 w-full rounded-xl border border-ink/18 bg-paper px-3 text-sm font-medium text-ink transition-base focus:border-forest"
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
                          2. Estimasi Nama Website / Domain (Tahunan)
                        </label>
                        <select
                          id="sim-domain"
                          value={domainId}
                          onChange={(e) => setDomainId(e.target.value)}
                          className="mt-1 min-h-10 w-full rounded-xl border border-ink/18 bg-paper px-3 text-sm font-medium text-ink transition-base focus:border-forest"
                        >
                          {domainHostingOptions.domains.map((d) => (
                            <option key={d.id} value={d.id}>
                              {d.name} ({d.customPriceLabel ?? `est. ${formatRupiah(d.price)}/tahun`})
                            </option>
                          ))}
                          <option value={OWN_DOMAIN_ID}>Sudah punya domain sendiri (Rp0)</option>
                        </select>
                      </div>

                      <div>
                        <label htmlFor="sim-hosting" className="block text-xs font-bold text-ink">
                          3. Tempat Simpan Web (Hosting)
                        </label>
                        <select
                          id="sim-hosting"
                          value={estimate.effectiveHostingId}
                          onChange={(e) => handleHostingChange(e.target.value)}
                          className="mt-1 min-h-10 w-full rounded-xl border border-ink/18 bg-paper px-3 text-sm font-medium text-ink transition-base focus:border-forest"
                        >
                          {domainHostingOptions.hosting.map((h) => {
                            const incompatible = Boolean(estimate.pkg.requiresBackend && !h.supportsBackend);
                            return (
                              <option key={h.id} value={h.id} disabled={incompatible}>
                                {h.name} ({h.customPriceLabel ?? `est. ${formatRupiah(h.price)}/tahun`})
                                {incompatible ? ' - Butuh server pendukung backend' : ''}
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

                    <div className="border-t border-ink/10 pt-2.5">
                      <p className="text-xs font-bold text-ink">
                        4. Tambahan Opsional{' '}
                        <span className="font-normal text-ink-muted">(tidak wajib, boleh dilewati)</span>
                      </p>
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        {pricingAddons.map((addon) => {
                          const checked = selectedAddons.includes(addon.id);
                          return (
                            <label
                              key={addon.id}
                              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-2 py-1 text-[11px] transition-base ${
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

                    <div className="border-t border-ink/10 pt-2.5">
                      <p className="text-xs font-bold text-ink">
                        5. Catatan Konsultasi Singkat{' '}
                        <span className="font-normal text-ink-muted">(opsional — boleh langsung klik WhatsApp)</span>
                      </p>
                      <div className="mt-2 grid gap-2 sm:grid-cols-2">
                        <input
                          type="text"
                          value={discoveryBiz}
                          onChange={(e) => setDiscoveryBiz(e.target.value)}
                          placeholder="Jenis usaha (mis. kontraktor / supplier)"
                          aria-label="Jenis usaha"
                          className="min-h-9 rounded-lg border border-ink/16 bg-paper px-2.5 text-xs text-ink placeholder:text-ink-muted/70 focus:border-forest"
                        />
                        <select
                          value={discoveryGoal}
                          onChange={(e) => setDiscoveryGoal(e.target.value)}
                          aria-label="Tujuan utama website"
                          className="min-h-9 rounded-lg border border-ink/16 bg-paper px-2.5 text-xs text-ink focus:border-forest"
                        >
                          <option value="Profil perusahaan / layanan">Tujuan: Profil perusahaan / layanan</option>
                          <option value="Katalog produk B2B / retail">Tujuan: Katalog produk / daftar harga</option>
                          <option value="Portofolio proyek / dokumentasi">Tujuan: Portofolio proyek</option>
                          <option value="Pemesanan / booking layanan">Tujuan: Pemesanan / booking WA</option>
                        </select>
                        <select
                          value={discoveryContent}
                          onChange={(e) => setDiscoveryContent(e.target.value)}
                          aria-label="Format kebutuhan konten"
                          className="min-h-9 rounded-lg border border-ink/16 bg-paper px-2.5 text-xs text-ink focus:border-forest"
                        >
                          <option value="Company Profile">Kebutuhan: Company Profile</option>
                          <option value="Portofolio Proyek">Kebutuhan: Portofolio Proyek</option>
                          <option value="Katalog Produk">Kebutuhan: Katalog Produk</option>
                          <option value="Kombinasi Profil + Katalog/Portofolio">Kebutuhan: Kombinasi</option>
                        </select>
                        <select
                          value={discoveryFeature}
                          onChange={(e) => setDiscoveryFeature(e.target.value)}
                          aria-label="Kebutuhan fitur khusus"
                          className="min-h-9 rounded-lg border border-ink/16 bg-paper px-2.5 text-xs text-ink focus:border-forest"
                        >
                          <option value="Website informasi + tombol WhatsApp">Fitur: Informasi + tombol WA</option>
                          <option value="Formulir jadwal / permintaan harga">Fitur: Form permintaan harga/jadwal</option>
                          <option value="Aplikasi / database khusus (Custom)">Fitur: Sistem / database khusus</option>
                        </select>
                      </div>
                      <div className="mt-2">
                        <select
                          value={discoveryDomain}
                          onChange={(e) => setDiscoveryDomain(e.target.value)}
                          aria-label="Status kepemilikan domain"
                          className="min-h-9 w-full rounded-lg border border-ink/16 bg-paper px-2.5 text-xs text-ink focus:border-forest"
                        >
                          <option value="Belum punya domain">Status domain: Belum punya domain</option>
                          <option value="Sudah punya domain aktif">Status domain: Sudah punya domain sendiri</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Kanan: Card Ringkasan Pembayaran + Nudge Upgrade Berbasis Benefit Nyata */}
                <div className="scroll-focal-pop flex flex-col justify-between rounded-2xl bg-forest p-4 text-white shadow-float sm:p-5 lg:col-span-5">
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-display text-lg font-bold tracking-[-0.02em]">{estimate.pkg.name}</h3>
                      <span className="text-xs text-white/70">Ringkasan biaya</span>
                    </div>

                    <div className="mt-2.5 border-t border-white/15 pt-2.5">
                      <p className="text-[11px] font-semibold text-white/70">A. Jasa pembuatan (bayar 1x saja)</p>
                      <dl className="mt-1.5 space-y-1 text-xs">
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

                    <div className="mt-2.5 border-t border-white/15 pt-2.5">
                      <p className="text-[11px] font-semibold text-white/70">
                        B. Domain & hosting (tahunan, dibayar penuh sebelum aktivasi)
                      </p>
                      <dl className="mt-1.5 space-y-1 text-xs">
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

                    {/* Perbandingan Benefit Nyata Gratis vs Berbayar */}
                    {estimate.hostingFirstYear === 0 && estimate.hosting && (
                      <div className="mt-2.5 rounded-xl border border-white/15 bg-white/[0.06] px-3 py-2 text-[11px] leading-snug text-white/85">
                        Cloudflare Static menyerahkan file website & source code sesuai paket (tanpa cPanel & akses akun
                        Cloudflare internal).{' '}
                        <button
                          type="button"
                          onClick={() => {
                            setDomainId('DOM_COM');
                            setHostingId('HOST_PRO');
                          }}
                          className="font-semibold text-lime underline hover:text-white"
                        >
                          Pilih .com + cPanel (hemat Rp100rb)
                        </button>
                      </div>
                    )}
                    {estimate.bundleDiscount > 0 && (
                      <p className="mt-2.5 rounded-xl border border-lime/35 bg-lime/12 px-3 py-2 text-[11px] font-semibold text-lime">
                        Potongan bundling {formatRupiah(estimate.bundleDiscount)} di tahun ke-1. Karena memakai hosting
                        cPanel, akses cPanel & file website diserahkan saat lunas.
                      </p>
                    )}

                    <div className="mt-3 border-t border-white/20 pt-2.5">
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="text-xs font-semibold text-white">Estimasi total tahun pertama</span>
                        <span
                          className="font-display text-2xl font-bold tracking-tight text-lime tabular-nums"
                          data-testid="calc-first-year"
                        >
                          {estimate.pkg.startingFrom ? 'Mulai ' : ''}
                          {formatRupiah(estimate.firstYearTotal)}
                        </span>
                      </div>
                      <div className="mt-1 flex items-baseline justify-between gap-3 text-xs text-white/85">
                        <span>Estimasi perpanjangan thn ke-2 (tarif registrar/server)</span>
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

                  <div className="mt-3.5">
                    <WhatsAppLink message={waMessage} className={btn('lime', 'min-h-11 w-full text-xs font-bold')}>
                      Diskusikan Kebutuhan Website
                    </WhatsAppLink>
                    <p className="mt-2 text-[10px] leading-snug text-white/75" data-testid="calc-handover-note">
                      DP 50% hanya untuk jasa; domain & hosting dibayar penuh sebelum aktivasi. Maksimal 2 putaran revisi
                      minor gratis (di luar tambah fitur/scope besar).{' '}
                      {estimate.hosting && estimate.hostingFirstYear > 0
                        ? 'Lunas: file website, source code & akses cPanel diserahkan.'
                        : estimate.hosting
                          ? 'Lunas: file website & source code sesuai paket diserahkan (tanpa cPanel).'
                          : 'Lunas: file website & source code diserahkan untuk hosting Anda.'}{' '}
                      Tarif perpanjangan dapat berubah sesuai penyedia.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeEstimatorTab === 'infra' && (
              <div id="domain-hosting" className="space-y-3">
                <div className="grid gap-2.5 lg:grid-cols-2">
                  <div className="rounded-2xl border border-forest/20 bg-white px-4 py-2.5 text-xs text-ink shadow-xs">
                    <strong>Perbandingan Nilai Domain:</strong> <strong className="text-forest">.my.id</strong> promo
                    thn ke-1 <span className="tabular-nums">Rp40.000</span> (perpanjangan est. Rp60.000),{' '}
                    <strong className="text-forest">.com</strong> ={' '}
                    <strong className="tabular-nums text-forest">Rp250.000</strong> (paling masuk akal untuk bisnis,
                    lebih hemat dari <span className="tabular-nums">.id Rp270.000</span> &{' '}
                    <span className="tabular-nums">.co.id Rp330.000</span>).
                  </div>
                  <div className="rounded-2xl border border-forest/20 bg-white px-4 py-2.5 text-xs text-ink shadow-xs">
                    <strong>Perbandingan Nilai Server:</strong> Bundling{' '}
                    <strong className="text-forest">.com + Server cPanel Medium</strong> ={' '}
                    <span className="tabular-nums">Rp550.000</span> (potongan Rp50rb), sedangkan{' '}
                    <strong className="text-forest">.com + Server Pro cPanel</strong> juga{' '}
                    <strong className="tabular-nums text-forest">Rp550.000</strong> (potongan Rp100rb) dengan spek
                    lebih tinggi & dukungan backend.
                  </div>
                </div>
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
