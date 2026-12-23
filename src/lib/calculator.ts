import {
  domainHostingOptions,
  formatRupiah,
  priceLabel,
  pricingAddons,
  pricingPackages,
  type DomainHostingItem,
  type PricingAddon,
  type PricingPackage,
} from '../data/pricing';

export const OWN_DOMAIN_ID = 'OWN_DOMAIN';
export const OWN_HOSTING_ID = 'OWN_HOSTING';

/** Add-on yang sudah termasuk di dalam paket utama agar tidak terjual/tertagih dua kali. */
export function getIncludedAddonIds(packageId: string): readonly string[] {
  if (packageId === 'PKG_WEB_MINI') return ['ADD_LOGO_SIMPLE', 'ADD_PIN_QR_BUNDLE'];
  if (packageId === 'PKG_DIGITAL_LENGKAP') return ['ADD_LOGO_SIMPLE', 'ADD_PIN_QR_BUNDLE'];
  if (packageId === 'PKG_BOOKING_LITE') return ['ADD_LOGO_SIMPLE', 'ADD_FORM_BOOKING'];
  return ['ADD_LOGO_SIMPLE'];
}

/** Add-on berbayar yang SUDAH tercakup dalam harga jasa paket (tidak boleh ditagihkan lagi). */
export function getComplimentaryIncludedAddonIds(packageId: string): readonly string[] {
  if (packageId === 'PKG_DIGITAL_LENGKAP') return ['ADD_LOGO_SIMPLE', 'ADD_PIN_QR_BUNDLE'];
  if (packageId === 'PKG_BOOKING_LITE') return ['ADD_LOGO_SIMPLE', 'ADD_FORM_BOOKING'];
  return ['ADD_LOGO_SIMPLE'];
}

export interface CalculatorInput {
  readonly packageId: string;
  readonly domainId: string;
  readonly hostingId: string;
  readonly addonIds: readonly string[];
  readonly addonQuantities?: Readonly<Record<string, number>>;
}

export interface CalculatorResult {
  readonly pkg: PricingPackage;
  readonly domain: DomainHostingItem | null;
  readonly hosting: DomainHostingItem | null;
  readonly effectiveHostingId: string;
  readonly hostingAdjustedForBackend: boolean;
  readonly backendWarning: string | null;
  readonly activeAddons: readonly PricingAddon[];
  readonly addonQuantities: Readonly<Record<string, number>>;
  readonly oneTimeAddonTotal: number;
  readonly monthlyAddonTotal: number;
  /** Total biaya jasa pembuatan paket + add-on 1x bayar (nilai proyek penuh tahun pertama di luar domain/server). */
  readonly serviceTotal: number;
  /** Pembayaran tahap 1: DP 50% dari total paket tahun pertama (sebelum pengerjaan). */
  readonly serviceDpAmount: number;
  /** Pembayaran tahap 2: Pelunasan 50% dari total paket tahun pertama (setelah selesai, sebelum live). */
  readonly serviceFinalAmount: number;
  /** Total non-jasa (add-on 1x + domain + hosting thn-1) untuk transparansi rincian komponen. */
  readonly upfrontNonServiceTotal: number;
  /** Total pembayaran awal saat mulai proyek (DP 50% dari total paket tahun pertama). */
  readonly initialUpfrontTotal: number;
  /** Total pelunasan setelah website selesai, sebelum live (50% sisanya). */
  readonly finalPaymentAmount: number;
  readonly domainFirstYear: number;
  readonly hostingFirstYear: number;
  /** Diskon bundling tahun pertama (hanya 1x jika domain >= Rp200rb + hosting berbayar). */
  readonly bundleDiscount: number;
  /** Total biaya tahunan di tahun pertama setelah potongan bundling. */
  readonly annualFirstYearNet: number;
  /** Total keseluruhan tahun pertama (jasa sekali bayar + domain & hosting tahun pertama). */
  readonly firstYearTotal: number;
  /** Estimasi biaya perpanjangan tahun ke-2 dst (domain + hosting normal tanpa biaya jasa web). */
  readonly renewalAnnualEstimate: number;
  readonly hasCustomDomainQuote: boolean;
}

/**
 * Memastikan pilihan hosting kompatibel secara teknis dengan paket website.
 * Paket yang membutuhkan backend/database aktif wajib memakai server pendukung backend (atau server milik klien sendiri).
 */
export function resolveCompatibleHostingId(packageId: string, requestedHostingId: string): {
  hostingId: string;
  adjusted: boolean;
} {
  const pkg = pricingPackages.find((p) => p.id === packageId) ?? pricingPackages[0]!;
  if (pkg.requiresBackend && requestedHostingId !== OWN_HOSTING_ID) {
    const requested = domainHostingOptions.hosting.find((h) => h.id === requestedHostingId);
    if (!requested || !requested.supportsBackend) {
      return { hostingId: 'HOST_PRO', adjusted: true };
    }
  }
  return { hostingId: requestedHostingId, adjusted: false };
}

export function computeEstimate(input: CalculatorInput): CalculatorResult {
  const pkg = pricingPackages.find((p) => p.id === input.packageId) ?? pricingPackages[0]!;
  const resolved = resolveCompatibleHostingId(pkg.id, input.hostingId);
  const effectiveHostingId = resolved.hostingId;

  const domain =
    input.domainId === OWN_DOMAIN_ID
      ? null
      : (domainHostingOptions.domains.find((d) => d.id === input.domainId) ?? domainHostingOptions.domains[0]!);

  const hosting =
    effectiveHostingId === OWN_HOSTING_ID
      ? null
      : (domainHostingOptions.hosting.find((h) => h.id === effectiveHostingId) ?? domainHostingOptions.hosting[0]!);

  // Cegah duplikasi fitur yang sudah termasuk di paket utama dan dedupe pilihan add-on
  const complimentaryIds = getComplimentaryIncludedAddonIds(pkg.id);
  const requestedSet = new Set(input.addonIds);
  if (pkg.id === 'PKG_WEB_MINI') {
    requestedSet.add('ADD_PIN_QR_BUNDLE');
  }

  const addonQtyMap: Record<string, number> = {};
  for (const addon of pricingAddons) {
    const rawQty = input.addonQuantities?.[addon.id];
    addonQtyMap[addon.id] = typeof rawQty === 'number' && rawQty > 0 ? Math.min(10, Math.floor(rawQty)) : 1;
  }

  const activeAddons = pricingAddons.filter(
    (a) => requestedSet.has(a.id) && !complimentaryIds.includes(a.id)
  );
  const oneTimeAddonTotal = activeAddons
    .filter((a) => !a.priceByRequest && a.billing !== 'per bulan')
    .reduce((sum, a) => sum + a.price * (addonQtyMap[a.id] ?? 1), 0);
  const monthlyAddonTotal = activeAddons
    .filter((a) => !a.priceByRequest && a.billing === 'per bulan')
    .reduce((sum, a) => sum + a.price, 0);

  // Skema pembayaran 50/50: DP 50% dari total proyek tahun pertama di awal, pelunasan 50% setelah selesai sebelum live.
  const serviceTotal = pkg.price + oneTimeAddonTotal;

  // Biaya domain & hosting dipisah dan diskon bundling hanya dihitung 1x jika syarat terpenuhi
  const domainFirstYear = domain?.price ?? 0;
  const hostingFirstYear = hosting?.price ?? 0;
  const rawBundleDiscount = hosting?.bundleDiscount ?? 0;
  const qualifiesForBundleDiscount = domainFirstYear >= 200000 && hostingFirstYear > 0 && rawBundleDiscount > 0;
  const bundleDiscount = qualifiesForBundleDiscount ? rawBundleDiscount : 0;

  const annualFirstYearNet = Math.max(0, domainFirstYear + hostingFirstYear - bundleDiscount);
  const upfrontNonServiceTotal = oneTimeAddonTotal + annualFirstYearNet;
  const firstYearTotal = serviceTotal + annualFirstYearNet;
  const initialUpfrontTotal = Math.round(firstYearTotal * 0.5);
  const finalPaymentAmount = firstYearTotal - initialUpfrontTotal;
  const serviceDpAmount = initialUpfrontTotal;
  const serviceFinalAmount = finalPaymentAmount;

  // Estimasi perpanjangan tahun berikutnya (tanpa biaya jasa web & tanpa diskon tahun pertama)
  const domainRenewal = domain?.renewalPrice ?? domainFirstYear;
  const hostingRenewal = hosting?.renewalPrice ?? hostingFirstYear;
  const renewalAnnualEstimate = domainRenewal + hostingRenewal;

  let backendWarning: string | null = null;
  if (pkg.requiresBackend) {
    if (hosting && !hosting.supportsBackend) {
      backendWarning =
        'Paket Custom Web Application membutuhkan server pendukung backend & database aktif (minimal Server Pro cPanel atau server khusus Anda sendiri).';
    } else {
      backendWarning =
        'Custom Web Application memerlukan proses backend & database aktif, sehingga opsi statis/tanpa backend tidak tersedia kecuali memakai infrastruktur pendukung sendiri.';
    }
  }

  return {
    pkg,
    domain,
    hosting,
    effectiveHostingId,
    hostingAdjustedForBackend: resolved.adjusted,
    backendWarning,
    activeAddons,
    addonQuantities: addonQtyMap,
    oneTimeAddonTotal,
    monthlyAddonTotal,
    serviceTotal,
    serviceDpAmount,
    serviceFinalAmount,
    upfrontNonServiceTotal,
    initialUpfrontTotal,
    finalPaymentAmount,
    domainFirstYear,
    hostingFirstYear,
    bundleDiscount,
    annualFirstYearNet,
    firstYearTotal,
    renewalAnnualEstimate,
    hasCustomDomainQuote: domain?.id === 'DOM_CUSTOM',
  };
}

export function getStandardBundle(packageId: string): CalculatorResult {
  const defaultAddonIds = packageId === 'PKG_WEB_MINI' ? ['ADD_PIN_QR_BUNDLE'] : [];
  return computeEstimate({
    packageId,
    domainId: 'DOM_MY_ID',
    hostingId: 'HOST_FREE',
    addonIds: defaultAddonIds,
  });
}

export function standardBundlePriceLabel(res: CalculatorResult): string {
  return `${res.pkg.startingFrom ? 'Mulai ' : ''}${formatRupiah(res.firstYearTotal)}`;
}

export function buildCalculatorWaMessage(res: CalculatorResult): string {
  const domainLabel = res.domain
    ? res.hasCustomDomainQuote
      ? `${res.domain.name} (cek tarif registrar)`
      : res.domain.id === 'DOM_MY_ID'
        ? `Domain .my.id + pengaturan awal: ${formatRupiah(res.domainFirstYear)}`
        : `${res.domain.name} (${formatRupiah(res.domainFirstYear)}/tahun)`
    : 'Menggunakan domain sendiri (Rp0)';

  const hostingLabel = res.hosting
    ? res.hostingFirstYear === 0
      ? `${res.hosting.name} (Rp0, tanpa cPanel)`
      : `${res.hosting.name} (${formatRupiah(res.hostingFirstYear)}/tahun)`
    : 'Menggunakan hosting sendiri (Rp0)';

  const lines: string[] = [
    'Halo Aga, saya ingin konsultasi website dengan rincian berikut:',
    '',
    `Paket jasa: ${res.pkg.name}`,
    `Harga jasa pembuatan: ${priceLabel(res.pkg)} (sekali bayar)`,
  ];

  if (res.activeAddons.length > 0) {
    lines.push(
      `Add-on / setup awal: ${res.activeAddons
        .map((a) => {
          if (a.priceByRequest) return `${a.name} (By Request)`;
          const qty = res.addonQuantities[a.id] ?? 1;
          return qty > 1
            ? `${a.name} (${qty}x @ ${formatRupiah(a.price)} = ${formatRupiah(a.price * qty)})`
            : `${a.name} (${formatRupiah(a.price)} ${a.billing})`;
        })
        .join(', ')}`
    );
  }

  lines.push(`Domain: ${domainLabel}`);
  lines.push(`Hosting: ${hostingLabel}`);

  if (res.bundleDiscount > 0) {
    lines.push(`Potongan bundling tahun ke-1: -${formatRupiah(res.bundleDiscount)}`);
  }

  lines.push(
    `Total paket tahun ke-1: ${res.pkg.startingFrom ? 'Mulai ' : ''}${formatRupiah(res.firstYearTotal)}${
      res.hasCustomDomainQuote ? ' (belum termasuk tarif domain pilihan)' : ''
    }`
  );
  lines.push(
    `Skema bayar 50/50 — DP 50% awal: ${res.pkg.startingFrom ? '50% dari kesepakatan' : formatRupiah(res.initialUpfrontTotal)} | Pelunasan 50% sebelum live: ${
      res.pkg.startingFrom ? '50% dari kesepakatan' : formatRupiah(res.finalPaymentAmount)
    }`
  );
  const renewalLabel = res.hasCustomDomainQuote
    ? 'Menyesuaikan tarif registrar'
    : res.domain?.id === 'DOM_MY_ID' && (!res.hosting || res.hostingFirstYear === 0)
      ? `Perpanjangan domain + pengelolaan DNS: ${formatRupiah(res.renewalAnnualEstimate)}/tahun (pemrosesan renewal, bantuan DNS, pengingat & konfigurasi dasar)`
      : `${formatRupiah(res.renewalAnnualEstimate)}/tahun (termasuk perpanjangan domain + pengelolaan DNS${res.hostingFirstYear > 0 ? ' & server' : ''})`;
  lines.push(renewalLabel);
  lines.push('');
  lines.push('Mohon informasi proses pengerjaannya.');

  return lines.join('\n');
}
