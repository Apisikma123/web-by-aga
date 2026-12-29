import { ArrowRight, Calculator, CheckCircle, Info, Minus, Plus, WarningCircle, WhatsappLogo } from '@phosphor-icons/react';
import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Container } from '../ui/Container';
import { WhatsAppLink } from '../ui/WhatsAppLink';
import { enComplexQuoteItems, enPricingTiers } from '../../data/en/pricing';
import { trackEvent } from '../../lib/analytics';
import { computeEnEstimate } from '../../lib/enCalculator';

function formatUsd(amount: number): string {
  return `$${amount.toLocaleString('en-US')}`;
}

export function EnUsdCalculator() {
  const [tierId, setTierId] = useState<string>(enPricingTiers[0]!.id);
  const [addonQuantities, setAddonQuantities] = useState<Record<string, number>>({});
  const [complexIds, setComplexIds] = useState<string[]>([]);
  const startedRef = useRef(false);

  const estimate = useMemo(
    () =>
      computeEnEstimate({
        tierId,
        addonQuantities,
        complexRequirementIds: complexIds,
      }),
    [tierId, addonQuantities, complexIds]
  );

  const markStart = () => {
    if (startedRef.current) return;
    startedRef.current = true;
    trackEvent('pricing_calculator_start', {
      package: tierId,
      location: 'en-pricing-calculator',
      targetMarket: 'EN_USD',
    });
  };

  const emitEstimate = (nextTierId: string, nextAddons: Record<string, number>) => {
    const activeIds = Object.entries(nextAddons)
      .filter(([, q]) => q > 0)
      .map(([id]) => id);
    trackEvent('pricing_estimate_generated', {
      package: nextTierId,
      addon_ids: activeIds,
      calculator_complete: true,
      location: 'en-pricing-calculator',
      targetMarket: 'EN_USD',
    });
  };

  const handleSelectTier = (nextId: string) => {
    markStart();
    setTierId(nextId);
    trackEvent('pricing_package_selected', {
      package: nextId,
      location: 'en-pricing-calculator',
      targetMarket: 'EN_USD',
    });
    emitEstimate(nextId, addonQuantities);
  };

  const handleToggleAddon = (addonId: string) => {
    markStart();
    setAddonQuantities((prev) => {
      const current = prev[addonId] ?? 0;
      const nextQty = current > 0 ? 0 : 1;
      const next = { ...prev, [addonId]: nextQty };
      const activeIds = Object.entries(next)
        .filter(([, q]) => q > 0)
        .map(([id]) => id);
      trackEvent('pricing_addon_selected', {
        package: tierId,
        addon_ids: activeIds,
        location: 'en-pricing-calculator',
        targetMarket: 'EN_USD',
      });
      emitEstimate(tierId, next);
      return next;
    });
  };

  const handleChangeQty = (addonId: string, delta: number, maxQty: number) => {
    markStart();
    setAddonQuantities((prev) => {
      const current = prev[addonId] ?? 1;
      const nextQty = Math.min(maxQty, Math.max(1, current + delta));
      const next = { ...prev, [addonId]: nextQty };
      const activeIds = Object.entries(next)
        .filter(([, q]) => q > 0)
        .map(([id]) => id);
      trackEvent('pricing_addon_selected', {
        package: tierId,
        addon_ids: activeIds,
        location: 'en-pricing-calculator',
        targetMarket: 'EN_USD',
      });
      emitEstimate(tierId, next);
      return next;
    });
  };

  const handleToggleComplex = (id: string) => {
    markStart();
    setComplexIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const inquiryHref = useMemo(() => {
    const params = new URLSearchParams();
    params.set('service', estimate.tier.serviceSlug);
    params.set('tier', estimate.tier.shortName);
    if (estimate.selectedAddons.length > 0) {
      params.set(
        'addons',
        estimate.selectedAddons.map((line) => `${line.addon.id}:${line.quantity}`).join(',')
      );
    }
    if (estimate.complexRequirementIds.length > 0) {
      params.set('complex', estimate.complexRequirementIds.join(','));
    }
    const prefix = estimate.hasStartingPriceItems ? 'From ' : '';
    params.set(
      'estimate',
      estimate.hasComplexRequirements
        ? `${prefix}${formatUsd(estimate.estimatedTotalUsd)} + Custom Quote Required`
        : `${prefix}${formatUsd(estimate.estimatedTotalUsd)}`
    );
    return `/en/inquiry?${params.toString()}`;
  }, [estimate]);

  const waMessage = useMemo(() => {
    const addonSummary =
      estimate.selectedAddons.length > 0
        ? estimate.selectedAddons
            .map((l) => `${l.addon.name} x${l.quantity} (${l.addon.isStartingPrice ? 'from ' : ''}${formatUsd(l.lineTotalUsd)})`)
            .join(', ')
        : 'None';
    const complexNote =
      estimate.hasComplexRequirements
        ? ` | Complex scope (Custom quote required): ${estimate.complexRequirementIds.length} item(s)`
        : '';
    const prefix = estimate.hasStartingPriceItems ? 'From ' : '';
    return `Hello Aga, I used the Web by Aga USD calculator and would like a written quote.\nPackage: ${estimate.tier.shortName} (${estimate.tier.startingPrice})\nOptional Add-Ons: ${addonSummary}\nEstimated One-Time Total: ${prefix}${formatUsd(estimate.estimatedTotalUsd)} (50/50 split: ${formatUsd(estimate.depositUsd)} deposit / ${formatUsd(estimate.balanceUsd)} balance)${complexNote}\nI understand domain, hosting, and third-party tools are billed separately.`;
  }, [estimate]);

  const totalLabel = estimate.hasStartingPriceItems
    ? `From ${formatUsd(estimate.estimatedTotalUsd)}`
    : formatUsd(estimate.estimatedTotalUsd);

  return (
    <section id="usd-calculator" className="border-b border-line bg-mist py-14 sm:py-18">
      <Container>
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-forest">
            <Calculator size={15} weight="bold" aria-hidden="true" />
            <span>Interactive USD Project Estimate Calculator</span>
          </p>
          <h2 className="font-display mt-2 text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
            Estimate Your Website Investment in USD
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            Select a base package, add only the optional extras you need, and preview your 50/50 milestone split before requesting a written quote.
          </p>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-7">
            {/* STEP 1: SELECT PACKAGE */}
            <div className="rounded-2xl border border-line bg-white p-5 sm:p-6">
              <h3 className="font-display text-lg font-bold text-ink">Step 1 — Select a Package</h3>
              <div className="mt-4 grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label="Select base website package">
                {enPricingTiers.map((tier) => {
                  const selected = tier.id === tierId;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => handleSelectTier(tier.id)}
                      className={`flex min-h-12 flex-col justify-between rounded-xl border p-4 text-left transition-base ${
                        selected
                          ? 'border-forest bg-mist ring-2 ring-forest/20'
                          : 'border-line bg-paper hover:border-forest/45'
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="font-display text-sm font-bold text-ink">{tier.shortName}</span>
                        <span className="font-display text-base font-bold tabular-nums text-forest">
                          {tier.startingPrice}
                        </span>
                      </div>
                      <span className="mt-1 text-xs text-ink-muted">{tier.name}</span>
                    </button>
                  );
                })}
              </div>
              {estimate.tier.id === 'en-custom-app' && (
                <p className="mt-3 flex items-start gap-2 rounded-xl border border-forest/20 bg-mist p-3 text-xs text-ink">
                  <Info size={16} weight="bold" className="mt-0.5 shrink-0 text-forest" aria-hidden="true" />
                  <span>
                    <strong>Starting estimate only:</strong> $2,499 is the baseline MVP starting price (1 workflow, up to 2 roles, 4 SQL entities) and requires written Functional Specification &amp; scope confirmation.
                  </span>
                </p>
              )}
            </div>

            {/* STEP 2: OPTIONAL EXTRAS */}
            <div className="rounded-2xl border border-line bg-white p-5 sm:p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-lg font-bold text-ink">Step 2 — Optional Extras (Unselected by Default)</h3>
                <span className="text-xs font-medium text-ink-muted">
                  {estimate.compatibleAddons.length} compatible options
                </span>
              </div>
              {estimate.tier.id === 'en-launch' && (
                <p className="mt-2 text-xs text-ink-muted">
                  Business Launch ($349) stays strictly a 1-page website; multi-page add-ons unlock when selecting Business Growth ($749) or higher.
                </p>
              )}

              <div className="mt-4 space-y-3">
                {estimate.compatibleAddons.map((addon) => {
                  const qty = addonQuantities[addon.id] ?? 0;
                  const checked = qty > 0;
                  const maxQty = addon.maxQuantity ?? 5;
                  return (
                    <div
                      key={addon.id}
                      className={`rounded-xl border p-3.5 transition-base ${
                        checked ? 'border-forest bg-mist/70' : 'border-line bg-paper'
                      }`}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <label className="flex min-h-11 flex-1 cursor-pointer items-start gap-3">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => handleToggleAddon(addon.id)}
                            className="mt-1 size-5 shrink-0 rounded border-ink/30 text-forest focus:ring-forest"
                          />
                          <span>
                            <span className="block text-sm font-bold text-ink">{addon.name}</span>
                            <span className="mt-0.5 block text-xs text-ink-muted">{addon.summary}</span>
                          </span>
                        </label>
                        <div className="text-right">
                          <span className="font-display text-sm font-bold tabular-nums text-forest">
                            {addon.priceLabel}
                          </span>
                          <span className="block text-[11px] text-ink-muted">{addon.unitOrCap}</span>
                        </div>
                      </div>

                      {checked && addon.quantityBased && (
                        <div className="mt-3 flex items-center justify-between border-t border-line/70 pt-2.5 pl-8">
                          <span className="text-xs font-semibold text-ink">Quantity (max {maxQty})</span>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              aria-label={`Decrease quantity for ${addon.name}`}
                              onClick={() => handleChangeQty(addon.id, -1, maxQty)}
                              disabled={qty <= 1}
                              className="grid size-10 place-items-center rounded-full border border-line bg-white text-ink disabled:opacity-40"
                            >
                              <Minus size={14} weight="bold" aria-hidden="true" />
                            </button>
                            <span className="min-w-6 text-center text-sm font-bold tabular-nums text-ink">{qty}</span>
                            <button
                              type="button"
                              aria-label={`Increase quantity for ${addon.name}`}
                              onClick={() => handleChangeQty(addon.id, 1, maxQty)}
                              disabled={qty >= maxQty}
                              className="grid size-10 place-items-center rounded-full border border-line bg-white text-ink disabled:opacity-40"
                            >
                              <Plus size={14} weight="bold" aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* COMPLEX REQUIREMENTS (CUSTOM QUOTE REQUIRED) */}
              <div className="mt-6 border-t border-line pt-5">
                <h4 className="font-display text-sm font-bold text-ink">
                  Need Complex Functionality? (Triggers Written Custom Quote)
                </h4>
                <p className="mt-1 text-xs text-ink-muted">
                  These capabilities are never flat-priced in the calculator and require a written Functional Specification.
                </p>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {enComplexQuoteItems.map((item) => {
                    const checked = complexIds.includes(item.id);
                    return (
                      <label
                        key={item.id}
                        className={`flex min-h-11 cursor-pointer items-start gap-2.5 rounded-xl border p-3 text-xs transition-base ${
                          checked ? 'border-accent bg-white font-semibold text-ink' : 'border-line bg-paper text-ink-muted'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => handleToggleComplex(item.id)}
                          className="mt-0.5 size-4 shrink-0 rounded border-ink/30 text-forest focus:ring-forest"
                        />
                        <span>{item.name}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* STEP 3 & 4: CLEAR ESTIMATE SUMMARY & QUOTE CTA */}
          <aside className="lg:col-span-5">
            <div className="sticky top-24 rounded-2xl border border-forest/25 bg-white p-6 shadow-soft">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-forest">
                Step 3 — Estimate Summary (USD Only)
              </p>
              <h3 className="font-display mt-1 text-xl font-bold text-ink">{estimate.tier.shortName}</h3>
              <p className="text-xs text-ink-muted">{estimate.tier.name}</p>

              <dl className="mt-5 space-y-2.5 border-t border-line pt-4 text-xs sm:text-sm">
                <div className="flex items-baseline justify-between gap-2">
                  <dt className="text-ink-muted">Base package</dt>
                  <dd className="font-semibold tabular-nums text-ink">{estimate.tier.startingPrice}</dd>
                </div>

                {estimate.selectedAddons.length > 0 ? (
                  estimate.selectedAddons.map((line) => (
                    <div key={line.addon.id} className="flex items-baseline justify-between gap-2">
                      <dt className="text-ink-muted">
                        {line.addon.name} {line.quantity > 1 ? `×${line.quantity}` : ''}
                        {line.addon.isStartingPrice ? ' (starting)' : ''}
                      </dt>
                      <dd className="font-semibold tabular-nums text-ink">
                        {line.addon.isStartingPrice ? 'From ' : ''}
                        {formatUsd(line.lineTotalUsd)}
                      </dd>
                    </div>
                  ))
                ) : (
                  <div className="flex items-baseline justify-between gap-2">
                    <dt className="text-ink-muted">Optional add-ons</dt>
                    <dd className="text-ink-muted">$0</dd>
                  </div>
                )}

                <div className="flex items-baseline justify-between gap-2 border-t border-line pt-3">
                  <dt className="font-bold text-ink">One-time project subtotal</dt>
                  <dd className="font-display text-lg font-bold tabular-nums text-forest">{totalLabel}</dd>
                </div>

                <div className="flex items-baseline justify-between gap-2 text-xs">
                  <dt className="text-ink-muted">Initial 50% deposit (ceil)</dt>
                  <dd className="font-semibold tabular-nums text-ink">{formatUsd(estimate.depositUsd)}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-2 text-xs">
                  <dt className="text-ink-muted">Remaining balance before launch</dt>
                  <dd className="font-semibold tabular-nums text-ink">{formatUsd(estimate.balanceUsd)}</dd>
                </div>
              </dl>

              {estimate.hasStartingPriceItems && (
                <p className="mt-4 flex items-start gap-2 rounded-xl border border-line bg-paper p-3 text-xs text-ink-muted">
                  <Info size={15} weight="bold" className="mt-0.5 shrink-0 text-forest" aria-hidden="true" />
                  <span>
                    Includes starting-price items. Exact final fee is confirmed in a written proposal after reviewing your brief.
                  </span>
                </p>
              )}

              {estimate.hasComplexRequirements && (
                <p className="mt-3 flex items-start gap-2 rounded-xl border border-accent/40 bg-mist p-3 text-xs text-ink">
                  <WarningCircle size={16} weight="bold" className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                  <span>
                    <strong>Custom quote required:</strong> You selected {estimate.complexRequirementIds.length} complex requirement(s). Final pricing is scoped via a written Functional Specification.
                  </span>
                </p>
              )}

              <div className="mt-4 rounded-xl border border-line bg-paper p-3.5 text-xs leading-relaxed text-ink-muted">
                <p className="font-bold text-ink">Recurring &amp; Third-Party Costs (Separate)</p>
                <p className="mt-1">
                  Static packages deploy on Cloudflare Pages ($0/mo free plan within limits) with no mandatory monthly fee from Web by Aga. Domain registration, paid VPS/hosting, business email, and external tool subscriptions are billed separately by providers.
                </p>
              </div>

              <div className="mt-5 space-y-2.5">
                <Link
                  to={inquiryHref}
                  onClick={() =>
                    trackEvent('quote_request_started', {
                      package: estimate.tier.id,
                      addon_ids: estimate.selectedAddons.map((l) => l.addon.id),
                      calculator_complete: true,
                      location: 'en-pricing-calculator',
                      targetMarket: 'EN_USD',
                    })
                  }
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-forest px-6 text-sm font-bold text-white transition-base hover:bg-forest-soft"
                >
                  <span>Request a Project Quote</span>
                  <ArrowRight size={16} weight="bold" aria-hidden="true" />
                </Link>

                <WhatsAppLink
                  message={waMessage}
                  trackLabel="EN Calculator WhatsApp Quote"
                  trackLocation="en-pricing-calculator"
                  packageName={estimate.tier.shortName}
                  className="inline-flex min-h-11 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full border border-forest/30 bg-white px-5 text-xs font-bold text-forest transition-base hover:border-forest hover:bg-mist"
                >
                  <WhatsappLogo size={16} weight="fill" aria-hidden="true" />
                  <span>Send Estimate via WhatsApp</span>
                </WhatsAppLink>
              </div>

              <ul className="mt-4 space-y-1.5 border-t border-line pt-3 text-[11px] text-ink-muted">
                <li className="flex items-center gap-1.5">
                  <CheckCircle size={13} weight="bold" className="shrink-0 text-forest" aria-hidden="true" />
                  <span>Deposit + Balance always equals Estimated Total</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle size={13} weight="bold" className="shrink-0 text-forest" aria-hidden="true" />
                  <span>Written SOW confirmed before any deposit</span>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </Container>
    </section>
  );
}
