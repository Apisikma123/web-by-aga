import { WarningCircle, ArrowUpRight, Calculator, Check, Globe, HardDrive, Package } from '@phosphor-icons/react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { portfolioItems } from '../../data/portfolio';
import {
  costComparisonRows,
  domainHostingOptions,
  formatRupiah,
  logoPolicyDetails,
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
  getComplimentaryIncludedAddonIds,
  getIncludedAddonIds,
  getStandardBundle,
  resolveCompatibleHostingId,
  standardBundlePriceLabel,
} from '../../lib/calculator';
import { Container } from '../ui/Container';
import { Icon3DBadge } from '../ui/Icon3DBadge';
import { SnapCarousel } from '../ui/SnapCarousel';
import { WhatsAppLink } from '../ui/WhatsAppLink';
import { btn } from '../ui/button';

type EstimatorTab = 'calc' | 'infra' | 'transparency';

const demoByPackage = new Map(portfolioItems.map((item) => [item.packageId, item]));

const businessSolutionIds = [
  'PKG_PROFIL_USAHA',
  'PKG_KATALOG_PRODUK',
  'PKG_KOST_RENTAL',
  'PKG_PORTOFOLIO',
] as const;

const specialistPackageIds = [
  'PKG_MENU_DIGITAL',
  'PKG_BOOKING_LITE',
] as const;

const miniPackage = pricingPackages.find((p) => p.id === 'PKG_WEB_MINI');
const completePackage = pricingPackages.find((p) => p.id === 'PKG_DIGITAL_LENGKAP');
const businessPackages = businessSolutionIds
  .map((id) => pricingPackages.find((p) => p.id === id))
  .filter((p): p is PricingPackage => Boolean(p));

const specialistPackages = specialistPackageIds
  .map((id) => pricingPackages.find((p) => p.id === id))
  .filter((p): p is PricingPackage => Boolean(p));

const customPackage = pricingPackages.find((p) => p.id === 'PKG_CUSTOM_APP');

type NeedFinderId = 'entry' | 'business' | 'complete' | 'specialist' | 'custom';

const businessNeedOptions: readonly {
  readonly id: NeedFinderId;
  readonly badge: string;
  readonly need: string;
  readonly recommendation: string;
  readonly priceRange: string;
  readonly defaultPkgId: string;
}[] = [
  {
    id: 'entry',
    badge: 'ENTRY',
    need: 'Baru mulai online, cukup 1 halaman hemat & kontak WA',
    recommendation: 'Website Mini',
    priceRange: 'Rp200.000',
    defaultPkgId: 'PKG_WEB_MINI',
  },
  {
    id: 'business',
    badge: 'BUSINESS SOLUTIONS',
    need: 'Jelaskan jasa, etalase 20 produk, sewa unit, atau 12 proyek',
    recommendation: 'Profil / Katalog / Rental / Portofolio',
    priceRange: 'Rp490.000',
    defaultPkgId: 'PKG_KATALOG_PRODUK',
  },
  {
    id: 'complete',
    badge: 'COMPLETE',
    need: 'Tampil paling lengkap: multi-bagian, galeri, Maps/QR & Logo Pro',
    recommendation: 'Paket Digital Lengkap',
    priceRange: 'Rp700.000',
    defaultPkgId: 'PKG_DIGITAL_LENGKAP',
  },
  {
    id: 'specialist',
    badge: 'SPECIALIST',
    need: 'Khusus menu kafe QR meja atau form janji temu klinik via WA',
    recommendation: 'Menu QR (Rp290rb) / Booking WA (Rp390rb)',
    priceRange: 'Rp290rb–390rb',
    defaultPkgId: 'PKG_MENU_DIGITAL',
  },
  {
    id: 'custom',
    badge: 'CUSTOM',
    need: 'Butuh login member, database SQL, admin stok, atau sistem khusus',
    recommendation: 'Custom Web Application',
    priceRange: 'Mulai Rp1.940.000',
    defaultPkgId: 'PKG_CUSTOM_APP',
  },
];

const businessSolutionFitMeta: Record<string, { readonly tabLabel: string; readonly capLabel: string; readonly bestFor: string }> = {
  PKG_PROFIL_USAHA: {
    tabLabel: 'Profil Usaha',
    capLabel: 'Maks. 6 layanan + profil',
    bestFor: 'Jasa teknis, bengkel, konsultan, kontraktor lokal yang fokus menjelaskan layanan & wilayah kerja.',
  },
  PKG_KATALOG_PRODUK: {
    tabLabel: 'Katalog Produk',
    capLabel: 'Maks. 20 produk + filter',
    bestFor: 'Supplier B2B, katering, grosir, packaging & retail yang butuh etalase kategori + pesan item ke WA.',
  },
  PKG_KOST_RENTAL: {
    tabLabel: 'Kost & Rental',
    capLabel: 'Maks. 20 unit / armada',
    bestFor: 'Rental alat berat, sewa mobil, atau kost/villa yang menampilkan tarif, spesifikasi & cek unit ke WA.',
  },
  PKG_PORTOFOLIO: {
    tabLabel: 'Portofolio',
    capLabel: 'Maks. 12 proyek + galeri',
    bestFor: 'Arsitek, interior, fotografi, wedding & kontraktor proyek yang menonjolkan bukti hasil karya.',
  },
};

const essentialAddonIds = new Set([
  'ADD_LOGO_SIMPLE',
  'ADD_PIN_QR_BUNDLE',
  'ADD_GMAPS_SETUP',
  'ADD_FORM_BOOKING',
  'ADD_BILINGUAL',
  'ADD_BRANCH_PAGE',
  'ADD_EXTRA_REV',
  'ADD_THEME_TOGGLE',
  'ADD_SERVER_CARE',
]);

/** Panduan faktual tiap paket utama (DP 50% dari total paket tahun pertama; selisih Digital Lengkap Rp210rb tanpa double-count). */
const valueCueByPackage: Record<string, string> = {
  PKG_WEB_MINI:
    'Bundling siap online Rp200.000 (skema 50/50: DP Rp100.000 awal, pelunasan Rp100.000 sebelum live): Jasa Rp99.000 + Pin Maps & QR Rp61.000 + Domain .my.id + pengaturan awal Rp40.000.',
  PKG_PROFIL_USAHA:
    'Pembanding inti (Business) Rp490.000 (DP 50% Rp245.000, sisa Rp245.000): Jasa Rp450.000 + .my.id Rp40.000. Tepat bila hanya butuh 1 halaman profil esensial tanpa galeri & Maps/QR.',
  PKG_DIGITAL_LENGKAP:
    'Recommended Rp700.000 (DP 50% Rp350.000, sisa Rp350.000): Tambah Rp210.000 dari Profil Usaha untuk multi-bagian + galeri, Pin Maps & QR, Favicon, Open Graph, Logo Pro & +2 revisi minor.',
};

/** 3 Preset Utama di Kalkulator: Entry (Mini Rp200rb) · Anchor (Profil Usaha Rp490rb) · Recommended (Digital Lengkap Rp700rb). */
const quickPresets = [
  {
    id: 'preset-entry',
    label: 'Entry · Website Mini',
    priceTag: 'Rp200.000',
    sub: 'Jasa Rp99.000 + Maps & QR Rp61.000 + .my.id & setup Rp40.000',
    note: 'DP 50% awal Rp100.000 · Pelunasan Rp100.000 · Thn 2+ Rp60.000/thn',
    pkgId: 'PKG_WEB_MINI',
    domainId: 'DOM_MY_ID',
    hostingId: 'HOST_FREE',
    addonIds: ['ADD_PIN_QR_BUNDLE'],
    highlight: false,
  },
  {
    id: 'preset-business',
    label: 'Anchor · Profil Usaha',
    priceTag: 'Rp490.000',
    sub: 'Jasa Profil Usaha Rp450.000 + .my.id & setup Rp40.000 + Cloudflare Rp0',
    note: '1 halaman profil esensial · DP 50% Rp245.000 · Pelunasan Rp245.000 · Thn 2+ Rp60.000/thn',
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
    sub: 'Jasa Rp660.000 + .my.id & setup Rp40.000 + Cloudflare Rp0 (+Rp210rb dr Profil)',
    note: 'Multi-bagian + Maps & QR, Favicon, OG, Logo Pro & 4x revisi · DP 50% Rp350.000',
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
              <dt>Jasa pembuatan (1x bayar)</dt>
              <dd className={`shrink-0 whitespace-nowrap font-semibold tabular-nums ${featured ? 'text-white' : 'text-ink'}`}>
                {priceLabel(pkg)}
              </dd>
            </div>
            {bundle.oneTimeAddonTotal > 0 && (
              <div className="flex justify-between gap-2">
                <dt>Bundling Pin Maps &amp; QR (awal)</dt>
                <dd className={`shrink-0 whitespace-nowrap font-semibold tabular-nums ${featured ? 'text-white' : 'text-ink'}`}>
                  {formatRupiah(bundle.oneTimeAddonTotal)}
                </dd>
              </div>
            )}
            <div className="flex justify-between gap-2">
              <dt>
                {bundle.domain?.id === 'DOM_MY_ID'
                  ? 'Domain .my.id + pengaturan awal'
                  : `Domain bawaan (${bundle.domain?.name ?? 'Domain .my.id'})`}
              </dt>
              <dd className={`shrink-0 whitespace-nowrap font-semibold tabular-nums ${featured ? 'text-white' : 'text-ink'}`}>
                {formatRupiah(bundle.domainFirstYear)}
              </dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt>{pkg.id === 'PKG_DIGITAL_LENGKAP' ? 'Logo Profesional' : 'Logo Simple (semua paket)'}</dt>
              <dd className={`shrink-0 whitespace-nowrap font-semibold tabular-nums ${featured ? 'text-lime' : 'text-forest'}`}>
                {pkg.id === 'PKG_DIGITAL_LENGKAP' ? (
                  <>
                    <del className="mr-1.5 text-white/60 decoration-white/70">Rp200.000</del>
                    <span>Rp0</span>
                  </>
                ) : (
                  'Gratis (Rp0)'
                )}
              </dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt>Hosting bawaan ({bundle.hosting?.name ?? 'Cloudflare Static'})</dt>
              <dd className={`shrink-0 whitespace-nowrap font-semibold tabular-nums ${featured ? 'text-white' : 'text-ink'}`}>
                {bundle.hostingFirstYear === 0 ? 'Rp0/thn' : `${formatRupiah(bundle.hostingFirstYear)}/thn`}
              </dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt>Perpanjangan domain + pengelolaan DNS (thn 2+)</dt>
              <dd className={`shrink-0 whitespace-nowrap font-semibold tabular-nums ${featured ? 'text-white/90' : 'text-ink-muted'}`}>
                {formatRupiah(bundle.renewalAnnualEstimate)}/tahun
              </dd>
            </div>
          </dl>
          <p className={`mt-1.5 text-[10px] ${featured ? 'text-white/70' : 'text-ink-muted'}`}>
            {pkg.startingFrom
              ? `Skema 50/50 dari kesepakatan proyek (DP 50% di awal, pelunasan 50% sebelum live).`
              : `Skema 50/50: DP 50% awal ${formatRupiah(bundle.initialUpfrontTotal)}; pelunasan 50% ${formatRupiah(bundle.finalPaymentAmount)} setelah web selesai.`}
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
                weight="bold"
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

      <div className="mt-3.5 flex flex-wrap items-center gap-2 pt-1">
        <WhatsAppLink
          message={waFullMessage}
          className={btn(
            featured ? 'lime' : 'forest',
            '!min-h-10 min-w-0 flex-1 !px-3.5 !text-xs font-semibold sm:!px-4',
          )}
        >
          Konsultasi Paket Ini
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
  icon: typeof Globe;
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
  const [selectedNeed, setSelectedNeed] = useState<NeedFinderId>('complete');
  const [activeBusinessId, setActiveBusinessId] = useState<string>('PKG_KATALOG_PRODUK');
  const [activeEstimatorTab, setActiveEstimatorTab] = useState<EstimatorTab>('calc');

  // Default minimum paket siap online: Website Mini (Rp99.000) + Maps & QR (Rp61.000) + .my.id (Rp40.000) + Cloudflare (Rp0) = Rp200.000
  const [pkgId, setPkgId] = useState<string>('PKG_WEB_MINI');
  const [domainId, setDomainId] = useState<string>('DOM_MY_ID');
  const [hostingId, setHostingId] = useState<string>('HOST_FREE');
  const [selectedAddons, setSelectedAddons] = useState<string[]>(['ADD_PIN_QR_BUNDLE']);
  const [branchCount, setBranchCount] = useState<number>(0);
  const [autoSwitchNotice, setAutoSwitchNotice] = useState<string | null>(null);
  const [discoveryBiz, setDiscoveryBiz] = useState<string>('');
  const [discoveryGoal, setDiscoveryGoal] = useState<string>('Profil perusahaan / layanan');
  const [discoveryContent, setDiscoveryContent] = useState<string>('Company Profile');
  const [discoveryFeature, setDiscoveryFeature] = useState<string>('Website informasi + tombol WhatsApp');
  const [discoveryDomain, setDiscoveryDomain] = useState<string>('Belum punya domain');

  const handlePackageChange = (nextPkgId: string) => {
    setPkgId(nextPkgId);
    const complimentaryIds = getComplimentaryIncludedAddonIds(nextPkgId);
    setSelectedAddons((prev) => {
      const cleaned = prev.filter((id) => !complimentaryIds.includes(id));
      if (nextPkgId === 'PKG_WEB_MINI') {
        return cleaned.includes('ADD_PIN_QR_BUNDLE') ? cleaned : [...cleaned, 'ADD_PIN_QR_BUNDLE'];
      }
      return cleaned.filter((id) => id !== 'ADD_PIN_QR_BUNDLE');
    });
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
    setBranchCount(0);
    setAutoSwitchNotice(null);
  };

  const handleHostingChange = (nextHostId: string) => {
    setHostingId(nextHostId);
    setAutoSwitchNotice(null);
  };

  const toggleAddon = (id: string) => {
    if (getIncludedAddonIds(pkgId).includes(id)) return;
    setSelectedAddons((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const effectiveAddonIds =
    branchCount > 0 && !selectedAddons.includes('ADD_BRANCH_PAGE')
      ? [...selectedAddons, 'ADD_BRANCH_PAGE']
      : branchCount === 0
        ? selectedAddons.filter((id) => id !== 'ADD_BRANCH_PAGE')
        : selectedAddons;

  const estimate = computeEstimate({
    packageId: pkgId,
    domainId,
    hostingId,
    addonIds: effectiveAddonIds,
    addonQuantities: branchCount > 0 ? { ADD_BRANCH_PAGE: branchCount } : undefined,
  });

  const baseWaMessage = buildCalculatorWaMessage(estimate);
  const waMessage = discoveryBiz.trim()
    ? `${baseWaMessage}\n\nRingkasan kebutuhan awal:\n- Jenis usaha: ${discoveryBiz.trim()}\n- Tujuan utama: ${discoveryGoal}\n- Format konten: ${discoveryContent}\n- Kebutuhan fitur: ${discoveryFeature}\n- Status domain: ${discoveryDomain}`
    : baseWaMessage;

  const customBundle = customPackage ? getStandardBundle(customPackage.id) : null;
  const activeBusinessPkg =
    businessPackages.find((p) => p.id === activeBusinessId) ?? businessPackages[0] ?? null;
  const activeBusinessBundle = activeBusinessPkg ? getStandardBundle(activeBusinessPkg.id) : null;
  const activeBusinessMeta = activeBusinessPkg ? businessSolutionFitMeta[activeBusinessPkg.id] : null;
  const activeBusinessDemo = activeBusinessPkg ? demoByPackage.get(activeBusinessPkg.id) : null;

  return (
    <>
      {/* SECTION 1: 5 LEVEL SOLUSI BERDASARKAN KEBUTUHAN BISNIS */}
      <section id="harga" className="section-stage overflow-x-clip border-b border-ink/12 bg-paper py-6 sm:py-8">
        <Container>
          <div className="flex flex-col gap-3 border-b border-ink/12 pb-3.5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-accent">
                5 Level Solusi Usaha · Harga Transparan Tahun Ke-1
              </p>
              <h2 className="font-display mt-1.5 text-balance text-2xl font-bold leading-[1.08] tracking-[-0.03em] text-ink sm:text-4xl">
                Pilih paket sesuai tahap &amp; kebutuhan usaha Anda.
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-muted sm:text-sm">
                Jasa pembuatan 1x bayar + <strong>.my.id Rp40.000</strong> (Thn 2+ Rp60.000/thn) &amp; Cloudflare Static{' '}
                <strong>Rp0</strong>. Skema bayar 50/50 (DP 50% di awal, 50% sebelum live).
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

          {/* ALUR PEMILIHAN BERDASARKAN KEBUTUHAN BISNIS */}
          <div className="mt-4 rounded-2xl border border-forest/16 bg-white p-4 shadow-xs">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <p className="text-xs font-bold uppercase tracking-wider text-forest">
                Langkah 1 · Apa kebutuhan utama website usaha Anda saat ini?
              </p>
              <span className="text-[11px] text-ink-muted">Klik salah satu untuk menyorot paket &amp; menyinkronkan kalkulator</span>
            </div>
            <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
              {businessNeedOptions.map((opt) => {
                const active = selectedNeed === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setSelectedNeed(opt.id);
                      if (opt.id === 'business') setActiveBusinessId('PKG_KATALOG_PRODUK');
                      handlePackageChange(opt.defaultPkgId);
                    }}
                    className={`flex flex-col justify-between rounded-xl border p-3 text-left transition-base ${
                      active
                        ? 'border-forest bg-forest text-white shadow-soft'
                        : 'border-ink/12 bg-paper text-ink hover:border-forest/45'
                    }`}
                  >
                    <div>
                      <span
                        className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                          active ? 'bg-lime text-forest' : 'bg-mist text-forest'
                        }`}
                      >
                        {opt.badge}
                      </span>
                      <p className={`mt-2 text-xs font-semibold leading-snug ${active ? 'text-white' : 'text-ink'}`}>
                        {opt.need}
                      </p>
                    </div>
                    <div className={`mt-2.5 border-t pt-2 text-[11px] ${active ? 'border-white/15' : 'border-ink/10'}`}>
                      <span className={`block font-bold ${active ? 'text-lime' : 'text-forest'}`}>
                        {opt.recommendation}
                      </span>
                      <span className={`tabular-nums ${active ? 'text-white/85' : 'text-ink-muted'}`}>
                        {opt.priceRange}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* BARIS 1: ENTRY (Rp200rb) · BUSINESS SOLUTIONS 4-IN-1 (Rp490rb) · COMPLETE (Rp700rb) */}
          <div className="mt-5 grid gap-4 lg:grid-cols-12 lg:items-stretch">
            {miniPackage && (
              <div className="flex lg:col-span-4">
                <PackageCard
                  pkg={miniPackage}
                  onSelectForCalculator={handleSelectForCalculator}
                  className={`w-full ${selectedNeed === 'entry' ? 'ring-2 ring-forest' : ''}`}
                />
              </div>
            )}

            {/* BUSINESS SOLUTIONS — PEMILIH 4 JENIS USAHA (Rp490.000) */}
            {activeBusinessPkg && activeBusinessBundle && (
              <article
                id="business-solutions-card"
                className={`flex flex-col justify-between rounded-2xl border bg-white p-4 shadow-soft sm:p-5 lg:col-span-4 ${
                  selectedNeed === 'business' ? 'border-forest ring-2 ring-forest' : 'border-ink/14'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="inline-block rounded-full bg-mist px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-forest">
                        BUSINESS SOLUTIONS · 4 PILIHAN
                      </span>
                      <h3 className="font-display mt-1.5 text-lg font-bold tracking-[-0.02em] text-ink">
                        {activeBusinessPkg.name}
                      </h3>
                    </div>
                    <div className="text-right">
                      <p className="font-display text-2xl font-bold tracking-tight text-forest tabular-nums">
                        {standardBundlePriceLabel(activeBusinessBundle)}
                      </p>
                      <span className="text-[10px] font-semibold text-ink-muted">Total siap online thn-1</span>
                    </div>
                  </div>

                  {/* 4-Way Business Type Selector */}
                  <div className="mt-3 grid grid-cols-2 gap-1.5 rounded-xl bg-mist p-1.5" role="tablist" aria-label="Pilih tipe Business Solutions Rp490.000">
                    {businessPackages.map((bp) => {
                      const active = bp.id === activeBusinessPkg.id;
                      const meta = businessSolutionFitMeta[bp.id];
                      return (
                        <button
                          key={bp.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => {
                            setSelectedNeed('business');
                            setActiveBusinessId(bp.id);
                          }}
                          className={`min-h-9 rounded-lg px-2 py-1 text-left text-[11px] font-bold transition-base ${
                            active
                              ? 'bg-forest text-white shadow-xs'
                              : 'text-ink-muted hover:bg-white hover:text-ink'
                          }`}
                        >
                          <span className="block leading-tight">{meta?.tabLabel ?? bp.name}</span>
                          <span className={`block text-[9px] font-medium ${active ? 'text-lime' : 'text-ink-muted'}`}>
                            {meta?.capLabel}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-3 rounded-xl border border-ink/10 bg-paper px-3 py-2.5 text-[11px]">
                    <dl className="space-y-0.5 text-ink-muted">
                      <div className="flex justify-between gap-2">
                        <dt>Jasa {activeBusinessPkg.name} (1x bayar)</dt>
                        <dd className="font-semibold text-ink tabular-nums">{priceLabel(activeBusinessPkg)}</dd>
                      </div>
                      <div className="flex justify-between gap-2">
                        <dt>Domain .my.id + setup · Cloudflare</dt>
                        <dd className="font-semibold text-ink tabular-nums">Rp40.000 · Rp0</dd>
                      </div>
                      <div className="flex justify-between gap-2 font-semibold text-forest">
                        <dt>DP 50% awal · Pelunasan 50%</dt>
                        <dd className="tabular-nums">
                          {formatRupiah(activeBusinessBundle.initialUpfrontTotal)} ·{' '}
                          {formatRupiah(activeBusinessBundle.finalPaymentAmount)}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-2">
                        <dt>Perpanjangan domain + DNS (thn 2+)</dt>
                        <dd className="font-semibold text-ink tabular-nums">Rp60.000/tahun</dd>
                      </div>
                    </dl>
                  </div>

                  <p className="mt-2.5 text-xs font-medium leading-snug text-ink">{activeBusinessPkg.benefit}</p>
                  {activeBusinessMeta && (
                    <p className="mt-1 text-[11px] leading-snug text-ink-muted">
                      <strong className="text-ink">Beda solusi ini:</strong> {activeBusinessMeta.bestFor}
                    </p>
                  )}

                  <ul className="mt-2.5 space-y-1 border-t border-ink/10 pt-2.5">
                    {activeBusinessPkg.scope.map((item) => (
                      <li key={item} className="flex gap-2 text-xs leading-snug text-ink">
                        <Check className="mt-0.5 size-3.5 shrink-0 text-forest" weight="bold" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-2.5 border-t border-ink/10 pt-2 text-[11px] leading-snug text-ink-muted">
                    <strong className="font-semibold text-ink">Batasan paket:</strong> {activeBusinessPkg.limits}
                  </p>
                </div>

                <div className="mt-3.5 flex flex-wrap items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => handleSelectForCalculator(activeBusinessPkg.id)}
                    className={btn('forest', '!min-h-10 min-w-0 flex-1 !px-3.5 !text-xs font-semibold')}
                  >
                    Hitung {activeBusinessMeta?.tabLabel ?? activeBusinessPkg.name}
                  </button>
                  {activeBusinessDemo && (
                    <Link
                      to={activeBusinessDemo.demoPath}
                      className="inline-flex min-h-10 shrink-0 items-center justify-center gap-1 rounded-full border border-forest/20 bg-paper px-3 text-xs font-semibold text-forest transition-base hover:border-forest"
                    >
                      Contoh
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </article>
            )}

            {completePackage && (
              <div className="flex lg:col-span-4">
                <PackageCard
                  pkg={completePackage}
                  featured
                  onSelectForCalculator={handleSelectForCalculator}
                  className={`w-full ${selectedNeed === 'complete' ? 'ring-2 ring-lime' : ''}`}
                />
              </div>
            )}
          </div>

          {/* ALASAN UPGRADE KE COMPLETE (Rp700rb vs Rp490rb) */}
          <div className="mt-5 rounded-2xl border border-forest/20 bg-white p-4 text-xs text-ink sm:flex sm:items-center sm:justify-between sm:gap-6">
            <div>
              <p className="font-display text-sm font-bold text-ink">
                Kenapa banyak usaha memilih naik ke Paket Digital Lengkap (Rp700.000) dibanding Rp490.000?
              </p>
              <p className="mt-1 leading-relaxed text-ink-muted">
                Tambah <strong className="text-forest">Rp210.000</strong> dari paket Rp490.000 langsung mendapat:{' '}
                <strong>
                  struktur multi-bagian + galeri hingga 15 proyek, Pin Google Maps + QR Code Usaha, upgrade Logo
                  Profesional (<del className="opacity-65">Rp200.000</del> jadi Rp0), Favicon &amp; Open Graph WhatsApp
                  share, serta 4x revisi minor gratis (vs 2x di paket Rp490.000)
                </strong>
                .
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleSelectForCalculator('PKG_DIGITAL_LENGKAP')}
              className="mt-3 inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-full bg-forest px-4 text-xs font-semibold text-white transition-base hover:bg-forest-soft sm:mt-0"
            >
              Hitung Digital Lengkap
            </button>
          </div>

          {/* BARIS 2: SPECIALIST (Menu QR Rp290rb & Booking WA Rp390rb) + CUSTOM (Mulai Rp1.940.000) */}
          <div className="mt-5 grid gap-4 lg:grid-cols-12">
            <div
              id="solusi-khusus"
              className={`rounded-2xl border bg-white p-4 sm:p-5 lg:col-span-7 ${
                selectedNeed === 'specialist' ? 'border-forest ring-2 ring-forest' : 'border-ink/14'
              }`}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-ink/10 pb-2.5">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-accent">
                    SPECIALIST · SOLUSI KHUSUS
                  </span>
                  <h3 className="font-display text-base font-bold text-ink sm:text-lg">
                    Untuk kebutuhan F&amp;B meja QR atau form booking klinik/jasa
                  </h3>
                </div>
                <span className="text-[11px] text-ink-muted">Termasuk .my.id Rp40rb · Thn 2+ Rp60rb/thn</span>
              </div>

              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {specialistPackages.map((sp) => {
                  const spBundle = getStandardBundle(sp.id);
                  const spDemo = demoByPackage.get(sp.id);
                  return (
                    <article
                      key={sp.id}
                      className="flex flex-col justify-between rounded-xl border border-ink/12 bg-paper p-3.5"
                    >
                      <div>
                        <div className="flex items-baseline justify-between gap-2">
                          <h4 className="font-display text-sm font-bold text-ink">{sp.name}</h4>
                          <span className="font-display shrink-0 text-base font-bold text-forest tabular-nums">
                            {standardBundlePriceLabel(spBundle)}
                          </span>
                        </div>
                        <p className="mt-0.5 text-[10px] text-ink-muted tabular-nums">
                          DP 50% {formatRupiah(spBundle.initialUpfrontTotal)} · Lunas{' '}
                          {formatRupiah(spBundle.finalPaymentAmount)} (Jasa {formatRupiah(sp.price)} + .my.id Rp40rb)
                        </p>
                        <p className="mt-2 text-[11px] leading-snug text-ink">{sp.benefit}</p>
                        <p className="mt-1 text-[10px] leading-snug text-ink-muted">
                          <strong>Batasan:</strong> {sp.limits}
                        </p>
                      </div>
                      <div className="mt-3 flex items-center gap-1.5 border-t border-ink/10 pt-2.5">
                        <button
                          type="button"
                          onClick={() => handleSelectForCalculator(sp.id)}
                          className="inline-flex min-h-8 flex-1 items-center justify-center rounded-full bg-forest px-2.5 text-[11px] font-semibold text-white transition-base hover:bg-forest-soft"
                        >
                          Pilih &amp; Hitung
                        </button>
                        {spDemo && (
                          <Link
                            to={spDemo.demoPath}
                            className="inline-flex min-h-8 shrink-0 items-center gap-0.5 rounded-full border border-ink/14 bg-white px-2.5 text-[11px] font-semibold text-ink transition-base hover:border-forest hover:text-forest"
                          >
                            Contoh
                            <ArrowUpRight className="size-3" aria-hidden="true" />
                          </Link>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>

            {customPackage && customBundle && (
              <div
                className={`flex flex-col justify-between rounded-2xl border bg-mist/85 p-4 sm:p-5 lg:col-span-5 ${
                  selectedNeed === 'custom' ? 'border-forest ring-2 ring-forest' : 'border-forest/25'
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="rounded-full bg-forest px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-lime">
                      CUSTOM · SESUAI SPESIFIKASI
                    </span>
                    <span className="font-display text-lg font-bold text-forest tabular-nums">
                      {standardBundlePriceLabel(customBundle)} thn-1
                    </span>
                  </div>
                  <h3 className="font-display mt-2 text-lg font-bold text-ink">{customPackage.name}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-ink">
                    Jasa {priceLabel(customPackage)} + Domain .my.id (Rp40.000) + wajib Server Pro cPanel
                    (Rp400.000/thn). Satu-satunya solusi untuk login pengguna, database SQL, admin stok/transaksi, atau
                    alur booking anti-bentrok.
                  </p>
                  <p className="mt-2 text-[11px] leading-relaxed text-ink-muted">
                    <strong>Sistem pembayaran &amp; batas:</strong> Penawaran dan milestone 50/50 disusun tertulis
                    berdasarkan spesifikasi fungsional (SOW). Penambahan modul di luar SOW dicatat melalui Change
                    Request terpisah.
                  </p>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => handleSelectForCalculator(customPackage.id)}
                    className="inline-flex min-h-10 items-center justify-center rounded-full border border-forest/25 bg-white px-4 text-xs font-semibold text-forest transition-base hover:border-forest"
                  >
                    Simulasikan Custom
                  </button>
                  <WhatsAppLink
                    message={buildCalculatorWaMessage(customBundle)}
                    className={btn('forest', 'min-h-10 flex-1 px-4 text-xs font-semibold')}
                  >
                    Diskusikan Spesifikasi
                  </WhatsAppLink>
                </div>
              </div>
            )}
          </div>

          {/* MATRIKS PERBANDINGAN FITUR ANTAR LEVEL */}
          <details className="group mt-5 rounded-2xl border border-ink/12 bg-white p-4">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-xs font-bold text-forest sm:text-sm">
              <span>Bandingkan Fitur &amp; Batas Pengerjaan Seluruh 5 Level (Entry sampai Custom)</span>
              <span className="shrink-0 rounded-full border border-forest/20 bg-mist px-3 py-1 text-[11px] font-semibold">
                Lihat Tabel Perbandingan
              </span>
            </summary>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full border-collapse text-left text-[11px] sm:text-xs">
                <thead>
                  <tr className="border-b border-line bg-mist text-forest">
                    <th className="px-3 py-2.5 font-bold">Aspek</th>
                    <th className="px-3 py-2.5 font-bold">Entry (Mini)</th>
                    <th className="px-3 py-2.5 font-bold">Specialist</th>
                    <th className="px-3 py-2.5 font-bold">Business Solutions</th>
                    <th className="px-3 py-2.5 font-bold">Complete</th>
                    <th className="px-3 py-2.5 font-bold">Custom App</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line text-ink">
                  <tr>
                    <td className="px-3 py-2 font-semibold">Total Thn-1 (.my.id)</td>
                    <td className="px-3 py-2 font-bold tabular-nums">Rp200.000</td>
                    <td className="px-3 py-2 font-bold tabular-nums">Rp290rb / Rp390rb</td>
                    <td className="px-3 py-2 font-bold tabular-nums">Rp490.000</td>
                    <td className="px-3 py-2 font-bold text-forest tabular-nums">Rp700.000</td>
                    <td className="px-3 py-2 font-bold tabular-nums">Mulai Rp1.940.000</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2 font-semibold">DP 50% / Pelunasan</td>
                    <td className="px-3 py-2 tabular-nums">Rp100rb / Rp100rb</td>
                    <td className="px-3 py-2 tabular-nums">Rp145rb / Rp195rb</td>
                    <td className="px-3 py-2 tabular-nums">Rp245rb / Rp245rb</td>
                    <td className="px-3 py-2 tabular-nums">Rp350rb / Rp350rb</td>
                    <td className="px-3 py-2">Sesuai SOW tertulis</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2 font-semibold">Kapasitas Konten</td>
                    <td className="px-3 py-2">Maks. 5 layanan teks</td>
                    <td className="px-3 py-2">25 menu / 8 layanan</td>
                    <td className="px-3 py-2">6 jasa / 20 produk / 20 unit / 12 proyek</td>
                    <td className="px-3 py-2">Multi-bagian + maks. 15 proyek</td>
                    <td className="px-3 py-2">Database SQL dinamis</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2 font-semibold">Maps + QR &amp; Logo</td>
                    <td className="px-3 py-2">Maps + QR, Logo Simple</td>
                    <td className="px-3 py-2">QR Meja (Menu), Logo Simple</td>
                    <td className="px-3 py-2">Logo Simple (Maps opsional)</td>
                    <td className="px-3 py-2 font-semibold text-forest">Maps + QR + Logo Pro Rp0</td>
                    <td className="px-3 py-2">Sesuai spesifikasi</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2 font-semibold">Revisi Minor &amp; Garansi</td>
                    <td className="px-3 py-2">2x revisi · 14 hari bug</td>
                    <td className="px-3 py-2">2x revisi · 14 hari bug</td>
                    <td className="px-3 py-2">2x revisi · 14 hari bug</td>
                    <td className="px-3 py-2 font-semibold text-forest">4x revisi · 14 hari bug</td>
                    <td className="px-3 py-2">2 tahap tinjauan + SOW</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2 font-semibold">Tahun Ke-2+ (.my.id)</td>
                    <td className="px-3 py-2 tabular-nums">Rp60.000/thn</td>
                    <td className="px-3 py-2 tabular-nums">Rp60.000/thn</td>
                    <td className="px-3 py-2 tabular-nums">Rp60.000/thn</td>
                    <td className="px-3 py-2 tabular-nums">Rp60.000/thn</td>
                    <td className="px-3 py-2">Domain + Server Pro cPanel</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </details>

          {/* RINGKASAN BENEFIT UMUM, LOGO & PERPANJANGAN DOMAIN */}
          <div className="mt-4 grid gap-3 lg:grid-cols-2">
            <div className="rounded-xl border border-ink/12 bg-white px-4 py-3 text-xs leading-relaxed text-ink-muted">
              <strong className="text-ink">Benefit Umum &amp; Perpanjangan Domain (.my.id):</strong> Cloudflare Static{' '}
              <strong className="text-ink">Rp0</strong>,{' '}
              <strong className="text-ink">Domain .my.id + pengaturan awal: Rp40.000</strong> (tahun ke-1),{' '}
              <strong className="text-ink">garansi bug 14 hari</strong>, dan{' '}
              <strong className="text-ink">serah terima source code setelah pelunasan</strong>. Mulai tahun ke-2:{' '}
              <strong className="text-ink">Perpanjangan domain + pengelolaan DNS: Rp60.000/tahun</strong>. Skema 50/50:{' '}
              DP 50% dihitung dari <strong className="text-ink">total investasi tahun pertama</strong> saat mulai, pelunasan 50% setelah website selesai sebelum live.
            </div>
            <div className="rounded-xl border border-ink/12 bg-white px-4 py-3 text-xs leading-relaxed text-ink-muted">
              <strong className="text-ink">Ketentuan Logo (Semua Paket):</strong>{' '}
              {logoPolicyDetails.join(' ')}
            </div>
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
                Dari <strong>Website Mini Rp200.000</strong> hingga <strong>Digital Lengkap Rp700.000</strong>, dengan DP 50% dari total investasi tahun pertama.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Rincian kalkulator, domain hosting, dan aturan"
              className="no-scrollbar flex gap-2 overflow-x-auto pb-1 lg:overflow-visible"
            >
              {(
                [
                  { id: 'calc', label: 'Hitung Investasi' },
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
                <div className="flex min-w-0 flex-col justify-between rounded-2xl border border-forest/14 bg-white p-4 shadow-soft sm:p-5 lg:col-span-7">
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
                        <WarningCircle className="mt-0.5 size-4 shrink-0 text-forest" weight="bold" aria-hidden="true" />
                        <p>{autoSwitchNotice ?? estimate.backendWarning}</p>
                      </div>
                    )}

                    <div className="border-t border-ink/10 pt-2.5">
                      <p className="text-xs font-bold text-ink">
                        4. Tambahan Opsional{' '}
                        <span className="font-normal text-ink-muted">(pilih hanya jika perlu, boleh dilewati)</span>
                      </p>
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        {pricingAddons
                          .filter((addon) => essentialAddonIds.has(addon.id))
                          .map((addon) => {
                          if (addon.id === 'ADD_BRANCH_PAGE') {
                            const activeBranch = branchCount > 0;
                            return (
                              <div
                                key={addon.id}
                                className={`inline-flex items-center gap-1.5 rounded-lg border px-2 py-1 text-[11px] transition-base ${
                                  activeBranch
                                    ? 'border-forest bg-forest text-white'
                                    : 'border-ink/14 bg-paper text-ink'
                                }`}
                              >
                                <span className="font-semibold">{addon.name}</span>
                                <span className={`tabular-nums ${activeBranch ? 'text-lime' : 'text-ink-muted'}`}>
                                  {activeBranch
                                    ? `${branchCount}x · ${formatRupiah(addon.price * branchCount)}`
                                    : `${formatRupiah(addon.price)}/divisi`}
                                </span>
                                <div className="ml-0.5 inline-flex items-center gap-1">
                                  <button
                                    type="button"
                                    aria-label="Kurangi cabang anak usaha"
                                    onClick={() => setBranchCount((c) => Math.max(0, c - 1))}
                                    className={`grid size-5 place-items-center rounded border text-xs font-bold leading-none ${
                                      activeBranch
                                        ? 'border-white/30 bg-white/15 text-white hover:bg-white/25'
                                        : 'border-ink/20 bg-white text-ink hover:border-forest'
                                    }`}
                                  >
                                    −
                                  </button>
                                  <span className="min-w-3 text-center font-bold tabular-nums">{branchCount}</span>
                                  <button
                                    type="button"
                                    aria-label="Tambah cabang anak usaha"
                                    onClick={() => setBranchCount((c) => Math.min(10, c + 1))}
                                    className={`grid size-5 place-items-center rounded border text-xs font-bold leading-none ${
                                      activeBranch
                                        ? 'border-white/30 bg-white/15 text-white hover:bg-white/25'
                                        : 'border-ink/20 bg-white text-ink hover:border-forest'
                                    }`}
                                  >
                                    +
                                  </button>
                                </div>
                              </div>
                            );
                          }
                          const isIncludedFree =
                            addon.id === 'ADD_LOGO_SIMPLE' ||
                            (pkgId === 'PKG_DIGITAL_LENGKAP' && addon.id === 'ADD_PIN_QR_BUNDLE') ||
                            (pkgId === 'PKG_BOOKING_LITE' && addon.id === 'ADD_FORM_BOOKING');
                          const isLockedMini = pkgId === 'PKG_WEB_MINI' && addon.id === 'ADD_PIN_QR_BUNDLE';
                          const checked = isIncludedFree || selectedAddons.includes(addon.id);
                          const disabled = isIncludedFree || isLockedMini;
                          return (
                            <label
                              key={addon.id}
                              className={`inline-flex items-center gap-1.5 rounded-lg border px-2 py-1 text-[11px] transition-base ${
                                disabled ? 'cursor-default opacity-85' : 'cursor-pointer'
                              } ${
                                checked
                                  ? 'border-forest bg-forest text-white'
                                  : 'border-ink/14 bg-paper text-ink hover:border-forest'
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                disabled={disabled}
                                onChange={() => toggleAddon(addon.id)}
                                className="size-3.5 accent-lime"
                              />
                              <span className="font-semibold">{addon.name}</span>
                              <span className={`tabular-nums ${checked ? 'text-lime' : 'text-ink-muted'}`}>
                                {isLockedMini
                                  ? `${formatRupiah(addon.price)} (Paket Mini)`
                                  : isIncludedFree
                                    ? addon.price === 0
                                      ? 'Gratis (termasuk)'
                                      : 'Sudah termasuk'
                                    : addon.priceByRequest
                                      ? 'By Request'
                                      : formatRupiah(addon.price)}
                              </span>
                            </label>
                          );
                        })}
                      </div>

                      <details className="mt-2 rounded-xl border border-ink/12 bg-paper px-3 py-2">
                        <summary className="cursor-pointer text-[11px] font-bold text-forest">
                          Tambahan Kreatif, SEO &amp; Iklan Opsional (3D, Foto Sequence, Video Reels, Google/Meta Ads)
                        </summary>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {pricingAddons
                            .filter((addon) => !essentialAddonIds.has(addon.id))
                            .map((addon) => {
                              const checked = selectedAddons.includes(addon.id);
                              return (
                                <label
                                  key={addon.id}
                                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-2 py-1 text-[11px] transition-base ${
                                    checked
                                      ? 'border-forest bg-forest text-white'
                                      : 'border-ink/14 bg-white text-ink hover:border-forest'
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
                                    {addon.priceByRequest ? 'By Request' : formatRupiah(addon.price)}
                                  </span>
                                </label>
                              );
                            })}
                        </div>
                      </details>
                    </div>

                    <div className="border-t border-ink/10 pt-2.5">
                      <p className="text-xs font-bold text-ink">
                        5. Catatan Konsultasi Singkat{' '}
                        <span className="font-normal text-ink-muted">(opsional, boleh langsung klik WhatsApp)</span>
                      </p>
                      <div className="mt-2 grid gap-2 sm:grid-cols-2">
                        <input
                          type="text"
                          value={discoveryBiz}
                          onChange={(e) => setDiscoveryBiz(e.target.value)}
                          placeholder="Jenis usaha (mis. kontraktor / supplier)"
                          aria-label="Jenis usaha"
                          className="min-h-9 w-full min-w-0 rounded-lg border border-ink/16 bg-paper px-2.5 text-xs text-ink placeholder:text-ink-muted/70 focus:border-forest"
                        />
                        <select
                          value={discoveryGoal}
                          onChange={(e) => setDiscoveryGoal(e.target.value)}
                          aria-label="Tujuan utama website"
                          className="min-h-9 w-full min-w-0 rounded-lg border border-ink/16 bg-paper px-2.5 text-xs text-ink focus:border-forest"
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
                          className="min-h-9 w-full min-w-0 rounded-lg border border-ink/16 bg-paper px-2.5 text-xs text-ink focus:border-forest"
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
                          className="min-h-9 w-full min-w-0 rounded-lg border border-ink/16 bg-paper px-2.5 text-xs text-ink focus:border-forest"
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
                          className="min-h-9 w-full min-w-0 rounded-lg border border-ink/16 bg-paper px-2.5 text-xs text-ink focus:border-forest"
                        >
                          <option value="Belum punya domain">Status domain: Belum punya domain</option>
                          <option value="Sudah punya domain aktif">Status domain: Sudah punya domain sendiri</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Kanan: Card Ringkasan Pembayaran + Nudge Upgrade Berbasis Benefit Nyata */}
                <div className="scroll-focal-pop flex min-w-0 flex-col justify-between rounded-2xl bg-forest p-4 text-white shadow-float sm:p-5 lg:col-span-5">
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-display text-lg font-bold tracking-[-0.02em]">{estimate.pkg.name}</h3>
                      <span className="text-xs text-white/70">Ringkasan investasi</span>
                    </div>

                    <div className="mt-2.5 border-t border-white/15 pt-2.5">
                      <p className="text-[11px] font-semibold text-white/70">A. Pembayaran 2 tahap (50/50 total proyek)</p>
                      <dl className="mt-1.5 space-y-1 text-xs">
                        <div className="flex justify-between gap-3">
                          <dt className="text-white/85">Harga jasa paket</dt>
                          <dd className="font-semibold tabular-nums">{priceLabel(estimate.pkg)}</dd>
                        </div>
                        <div className="flex justify-between gap-3 text-lime">
                          <dt className="font-semibold">Tahap 1 · Bayar di awal (DP 50%)</dt>
                          <dd className="font-bold tabular-nums" data-testid="calc-dp-jasa">
                            {estimate.pkg.startingFrom
                              ? '50% dari total kesepakatan'
                              : formatRupiah(estimate.initialUpfrontTotal)}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-3 text-[11px] text-white/75">
                          <dt>Tahap 2 · Pelunasan 50% (sebelum live)</dt>
                          <dd className="font-semibold tabular-nums">
                            {estimate.pkg.startingFrom
                              ? '50% dari total kesepakatan'
                              : formatRupiah(estimate.finalPaymentAmount)}
                          </dd>
                        </div>
                      </dl>
                    </div>

                    <div className="mt-2.5 border-t border-white/15 pt-2.5">
                      <p className="text-[11px] font-semibold text-white/70">
                        B. Rincian tambahan, domain &amp; hosting (masuk total thn-1)
                      </p>
                      <dl className="mt-1.5 space-y-1 text-xs">
                        {estimate.oneTimeAddonTotal > 0 && (
                          <div className="flex justify-between gap-3">
                            <dt className="text-white/85">Add-on / setup awal (1x bayar)</dt>
                            <dd className="font-semibold tabular-nums">{formatRupiah(estimate.oneTimeAddonTotal)}</dd>
                          </div>
                        )}
                        <div className="flex justify-between gap-3">
                          <dt className="truncate text-white/85">
                            {estimate.domain?.id === 'DOM_MY_ID'
                              ? 'Domain .my.id + pengaturan awal'
                              : `Domain (${estimate.domain ? estimate.domain.name : 'Milik sendiri'})`}
                          </dt>
                          <dd className="shrink-0 font-semibold tabular-nums" data-testid="calc-domain">
                            {estimate.domain?.customPriceLabel
                              ? estimate.domain.customPriceLabel
                              : estimate.domainFirstYear > 0
                                ? formatRupiah(estimate.domainFirstYear)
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
                        {!estimate.pkg.startingFrom && (
                          <div className="flex justify-between gap-3 border-t border-white/10 pt-1 font-semibold text-white">
                            <dt>Total bayar di awal (DP 50%)</dt>
                            <dd className="tabular-nums">{formatRupiah(estimate.initialUpfrontTotal)}</dd>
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
                        <span>Perpanjangan domain + pengelolaan DNS (thn 2+)</span>
                        <span className="shrink-0 font-semibold tabular-nums" data-testid="calc-renewal">
                          {estimate.hasCustomDomainQuote
                            ? 'Menyesuaikan tarif domain'
                            : `${formatRupiah(estimate.renewalAnnualEstimate)}/tahun`}
                        </span>
                      </div>
                      <p className="mt-1 text-[10px] leading-snug text-white/70">
                        Termasuk pemrosesan perpanjangan, bantuan DNS, pengingat masa aktif &amp; konfigurasi esensial
                        (kepemilikan domain tetap atas nama usaha Anda).
                      </p>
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
                      Konsultasi Estimasi via WhatsApp
                    </WhatsAppLink>
                    <p className="mt-2 text-[10px] leading-snug text-white/75" data-testid="calc-handover-note">
                      Pembayaran 50/50: DP 50% di awal pengerjaan, pelunasan 50% setelah website selesai sebelum live. Termasuk{' '}
                      {estimate.pkg.id === 'PKG_DIGITAL_LENGKAP' ? '4' : '2'} putaran revisi minor gratis &amp; garansi
                      bug 14 hari.{' '}
                      {estimate.hosting && estimate.hostingFirstYear > 0
                        ? 'Lunas: file website, source code & akses cPanel diserahkan.'
                        : estimate.hosting
                          ? 'Lunas: file website & source code sesuai paket diserahkan (tanpa cPanel).'
                          : 'Lunas: file website & source code diserahkan untuk hosting Anda.'}{' '}
                      Tarif perpanjangan mengikuti harga layanan yang berlaku.
                    </p>
                      <p className="mt-2 text-[10px] leading-snug text-white/75">
                        Konsultasi via WhatsApp membantu menyusun estimasi awal &amp; belum merupakan kontrak kerja atau penguncian jadwal otomatis.{' '}
                        <Link to="/id/privacy" className="font-semibold text-lime underline hover:text-white">
                          Kebijakan Privasi
                        </Link>{' '}
                        ·{' '}
                        <Link to="/id/terms" className="font-semibold text-lime underline hover:text-white">
                          Syarat &amp; Ketentuan
                        </Link>
                        .
                      </p>
                  </div>
                </div>
              </div>
            )}

            {activeEstimatorTab === 'infra' && (
              <div id="domain-hosting" className="space-y-3">
                <div className="grid gap-2.5 lg:grid-cols-2">
                  <div className="rounded-2xl border border-forest/20 bg-white px-4 py-2.5 text-xs text-ink shadow-xs">
                    <strong>Tahun 1 vs Perpanjangan Domain:</strong>{' '}
                    <strong className="text-forest">Domain .my.id + pengaturan awal: Rp40.000</strong>; tahun ke-2 dst{' '}
                    <strong className="text-forest">Perpanjangan domain + pengelolaan DNS: Rp60.000/tahun</strong>{' '}
                    (renewal, bantuan DNS, pengingat &amp; konfigurasi esensial). <strong className="text-forest">.com</strong>{' '}
                    = <strong className="tabular-nums text-forest">Rp250.000</strong>/thn.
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
                    icon={Globe}
                    className="w-[88%] shrink-0 snap-start sm:w-[68%] lg:w-[calc(33.333%-11px)]"
                  />
                  <InfraColumn
                    title="Tempat Simpan Web (Hosting)"
                    subtitle="Mulai Gratis Rp0 sampai server cPanel bisnis"
                    items={domainHostingOptions.hosting}
                    icon={HardDrive}
                    className="w-[88%] shrink-0 snap-start sm:w-[68%] lg:w-[calc(33.333%-11px)]"
                  />
                  <InfraColumn
                    title="Paket Gabungan Lebih Hemat"
                    subtitle="Domain + Server dalam 1 paket tahun pertama"
                    items={domainHostingOptions.bundling}
                    icon={Package}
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

          <div className="mt-5 rounded-2xl border border-forest/15 bg-white p-4 shadow-xs">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs font-bold uppercase tracking-wider text-forest">
                Ringkasan Skema Pembayaran &amp; Kepemilikan Website
              </p>
              <Link
                to="/harga-pembuatan-website"
                className="inline-flex items-center gap-1 text-xs font-bold text-forest underline decoration-forest/35 hover:text-accent"
              >
                Lihat rincian lengkap 9 paket &amp; perbandingan investasi
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-3 grid gap-2.5 text-xs sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-xl border border-line bg-paper p-3">
                <p className="font-bold text-ink">1. Jasa Sekali Bayar</p>
                <p className="mt-1 text-ink-muted">
                  Website Mini Rp200.000 (jasa Rp99rb + Maps/QR Rp61rb + .my.id Rp40rb). Skema 50/50: DP 50% awal Rp100.000, pelunasan Rp100.000 sebelum live.
                </p>
              </div>
              <div className="rounded-xl border border-line bg-paper p-3">
                <p className="font-bold text-ink">2. Investasi Tahunan Jelas</p>
                <p className="mt-1 text-ink-muted">
                  Perpanjangan .my.id + DNS mulai tahun ke-2 adalah Rp60.000/tahun; hosting Cloudflare Static Rp0.
                </p>
              </div>
              <div className="rounded-xl border border-line bg-paper p-3">
                <p className="font-bold text-ink">3. Nol Bulanan Wajib</p>
                <p className="mt-1 text-ink-muted">
                  Tidak ada langganan bulanan wajib untuk 8 paket statis. Website Care Lite opsional Rp100.000/bln.
                </p>
              </div>
              <div className="rounded-xl border border-line bg-paper p-3">
                <p className="font-bold text-ink">4. Aset &amp; Garansi 14 Hari</p>
                <p className="mt-1 text-ink-muted">
                  Domain atas nama bisnis Anda, source code diserahkan saat lunas 100%, plus garansi bug 14 hari kalender.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
