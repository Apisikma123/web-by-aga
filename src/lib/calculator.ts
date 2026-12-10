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

export interface CalculatorInput {
  readonly packageId: string;
  readonly domainId: string;
  readonly hostingId: string;
  readonly addonIds: readonly string[];
}

export interface CalculatorResult {
  readonly pkg: PricingPackage;
  readonly domain: DomainHostingItem | null;
  readonly hosting: DomainHostingItem | null;
  readonly effectiveHostingId: string;
  readonly hostingAdjustedForBackend: boolean;
  readonly backendWarning: string | null;
  readonly activeAddons: readonly PricingAddon[];
  readonly oneTimeAddonTotal: number;
  readonly monthlyAddonTotal: number;
  /** Total biaya jasa sekali bayar (paket website + add-on sekali bayar). */
  readonly serviceTotal: number;
  /** DP 50% khusus untuk biaya jasa website (sesuai aturan: bukan dari domain/hosting). */
  readonly serviceDpAmount: number;
  /** Sisa pelunasan 50% biaya jasa website. */
  readonly serviceFinalAmount: number;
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

  const activeAddons = pricingAddons.filter((a) => input.addonIds.includes(a.id));
  const oneTimeAddonTotal = activeAddons
    .filter((a) => a.billing !== 'per bulan')
    .reduce((sum, a) => sum + a.price, 0);
  const monthlyAddonTotal = activeAddons
    .filter((a) => a.billing === 'per bulan')
    .reduce((sum, a) => sum + a.price, 0);

  // Jasa pembuatan website (sekali bayar) & DP 50% khusus jasa
  const serviceTotal = pkg.price + oneTimeAddonTotal;
  const serviceDpAmount = Math.round(serviceTotal * 0.5);
  const serviceFinalAmount = serviceTotal - serviceDpAmount;

  // Biaya domain & hosting dipisah dan diskon bundling hanya dihitung 1x jika syarat terpenuhi
  const domainFirstYear = domain?.price ?? 0;
  const hostingFirstYear = hosting?.price ?? 0;
  const rawBundleDiscount = hosting?.bundleDiscount ?? 0;
  const qualifiesForBundleDiscount = domainFirstYear >= 200000 && hostingFirstYear > 0 && rawBundleDiscount > 0;
  const bundleDiscount = qualifiesForBundleDiscount ? rawBundleDiscount : 0;

  const annualFirstYearNet = Math.max(0, domainFirstYear + hostingFirstYear - bundleDiscount);
  const firstYearTotal = serviceTotal + annualFirstYearNet;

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
    oneTimeAddonTotal,
    monthlyAddonTotal,
    serviceTotal,
    serviceDpAmount,
    serviceFinalAmount,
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
  const defaultDomainId =
    packageId === 'PKG_PROFIL_USAHA' || packageId === 'PKG_DIGITAL_LENGKAP' ? 'DOM_COM' : 'DOM_MY_ID';
  const defaultAddonIds = packageId === 'PKG_WEB_MINI' ? ['ADD_PIN_QR_BUNDLE'] : [];
  return computeEstimate({
    packageId,
    domainId: defaultDomainId,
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
      : `${res.domain.name} (estimasi ${formatRupiah(res.domainFirstYear)}/tahun)`
    : 'Menggunakan domain sendiri (Rp0)';

  const hostingLabel = res.hosting
    ? res.hostingFirstYear === 0
      ? `${res.hosting.name} (Gratis Rp0, tanpa cPanel)`
      : `${res.hosting.name} (estimasi ${formatRupiah(res.hostingFirstYear)}/tahun)`
    : 'Menggunakan hosting sendiri (Rp0)';

  const lines: string[] = [
    'Halo Aga, saya ingin konsultasi website dengan rincian berikut:',
    '',
    `Paket jasa: ${res.pkg.name}`,
    `Harga jasa: ${priceLabel(res.pkg)} (sekali bayar)`,
  ];

  if (res.activeAddons.length > 0) {
    lines.push(
      `Add-on: ${res.activeAddons.map((a) => `${a.name} (${formatRupiah(a.price)} ${a.billing})`).join(', ')}`
    );
    if (res.oneTimeAddonTotal > 0) {
      lines.push(`Total jasa + add-on awal: ${res.pkg.startingFrom ? 'Mulai ' : ''}${formatRupiah(res.serviceTotal)}`);
    }
  }

  lines.push(`Domain: ${domainLabel}`);
  lines.push(`Hosting: ${hostingLabel}`);

  if (res.bundleDiscount > 0) {
    lines.push(`Diskon bundling tahun pertama: -${formatRupiah(res.bundleDiscount)}`);
  }

  lines.push(
    `Total tahun pertama: ${res.pkg.startingFrom ? 'Mulai ' : ''}${formatRupiah(res.firstYearTotal)}${
      res.hasCustomDomainQuote ? ' (belum termasuk tarif domain pilihan)' : ''
    }`
  );
  lines.push(
    `DP 50% biaya jasa: ${res.pkg.startingFrom ? '50% dari kesepakatan jasa' : formatRupiah(res.serviceDpAmount)} (biaya domain & hosting dibayar penuh sebelum aktivasi)`
  );
  lines.push(
    `Estimasi perpanjangan tahun berikutnya: ${
      res.hasCustomDomainQuote
        ? 'Menyesuaikan tarif registrar'
        : `${formatRupiah(res.renewalAnnualEstimate)}/tahun (tarif dapat berubah sesuai penyedia)`
    }`
  );
  lines.push('');
  lines.push('Mohon informasi proses pengerjaannya.');

  return lines.join('\n');
}
