import { enPricingAddons, enPricingTiers, type EnPricingAddon, type EnPricingTier } from '../data/en/pricing';

export interface EnCalculatorSelection {
  readonly tierId: string;
  readonly addonQuantities: Readonly<Record<string, number>>;
  readonly complexRequirementIds: readonly string[];
}

export interface EnSelectedAddonLine {
  readonly addon: EnPricingAddon;
  readonly quantity: number;
  readonly lineTotalUsd: number;
}

export interface EnCalculatorResult {
  readonly tier: EnPricingTier;
  readonly compatibleAddons: readonly EnPricingAddon[];
  readonly selectedAddons: readonly EnSelectedAddonLine[];
  readonly addonsSubtotalUsd: number;
  readonly estimatedTotalUsd: number;
  readonly depositUsd: number;
  readonly balanceUsd: number;
  readonly hasStartingPriceItems: boolean;
  readonly hasComplexRequirements: boolean;
  readonly complexRequirementIds: readonly string[];
}

export function isEnAddonCompatible(addon: EnPricingAddon, tierId: string): boolean {
  if (!addon.compatibleTierIds || addon.compatibleTierIds.length === 0) return true;
  return addon.compatibleTierIds.includes(tierId);
}

/**
 * Pure integer-USD calculator for /en/pricing.
 * Guarantees deposit = ceil(total / 2) and balance = total - deposit.
 */
export function computeEnEstimate(input: EnCalculatorSelection): EnCalculatorResult {
  const tier = enPricingTiers.find((t) => t.id === input.tierId) ?? enPricingTiers[0]!;
  const compatibleAddons = enPricingAddons.filter((a) => isEnAddonCompatible(a, tier.id));
  const compatibleIds = new Set(compatibleAddons.map((a) => a.id));

  const selectedAddons: EnSelectedAddonLine[] = [];
  let addonsSubtotalUsd = 0;

  for (const addon of compatibleAddons) {
    if (!compatibleIds.has(addon.id)) continue;
    const rawQty = input.addonQuantities[addon.id] ?? 0;
    if (rawQty <= 0) continue;
    const maxQ = addon.quantityBased ? (addon.maxQuantity ?? 5) : 1;
    const qty = Math.min(maxQ, Math.max(1, Math.floor(rawQty)));
    const lineTotalUsd = addon.unitPriceUsd * qty;
    addonsSubtotalUsd += lineTotalUsd;
    selectedAddons.push({ addon, quantity: qty, lineTotalUsd });
  }

  const estimatedTotalUsd = tier.basePriceUsd + addonsSubtotalUsd;
  const depositUsd = Math.ceil(estimatedTotalUsd / 2);
  const balanceUsd = estimatedTotalUsd - depositUsd;

  const hasStartingPriceItems =
    tier.id === 'en-custom-app' || selectedAddons.some((line) => line.addon.isStartingPrice);
  const hasComplexRequirements = input.complexRequirementIds.length > 0;

  return {
    tier,
    compatibleAddons,
    selectedAddons,
    addonsSubtotalUsd,
    estimatedTotalUsd,
    depositUsd,
    balanceUsd,
    hasStartingPriceItems,
    hasComplexRequirements,
    complexRequirementIds: input.complexRequirementIds,
  };
}
