import {
  ArrowRight,
  Browsers,
  CheckCircle,
  Code,
  Coins,
  Globe,
  Handshake,
  Info,
  Package,
  Plus,
  Prohibit,
  ShieldCheck,
  Truck,
} from '@phosphor-icons/react';
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { PUBLIC_LEGAL_PAGES_ENABLED } from '../../config/site';
import { EnContactBand } from '../../components/sections/EnContactBand';
import { EnUsdCalculator } from '../../components/sections/EnUsdCalculator';
import { Breadcrumbs } from '../../components/ui/Breadcrumbs';
import { Container } from '../../components/ui/Container';
import { Icon3DBadge } from '../../components/ui/Icon3DBadge';
import { StaticVsCustomDiagram } from '../../components/ui/VisualDiagrams';

const tierIcons = [Browsers, Globe, Package, Truck, Code];
const separationIcons = [Code, Globe, Coins, Plus, ShieldCheck, Handshake];
import {
  enAddonQuotationScopeNote,
  enComplexQuoteItems,
  enPricingAddons,
  enPricingComparison,
  enPricingCostSeparation,
  enPricingFaqs,
  enPricingTiers,
  enThirdPartyCosts,
} from '../../data/en/pricing';
import { getRouteSeo } from '../../data/seo';
import { trackEvent } from '../../lib/analytics';

export default function EnPricingPage() {
  const meta = getRouteSeo('/en/pricing');
  const location = useLocation();
  const [addonsOpen, setAddonsOpen] = useState(true);

  useEffect(() => {
    if (location.hash === '#google-reviews-embed' || location.hash === '#google-business-profile') {
      setAddonsOpen(true);
      const el = document.getElementById('google-reviews-embed');
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
      }
    }
  }, [location.hash]);

  return (
    <div className="bg-paper text-ink">
      <section className="border-b border-white/10 bg-[#06181e] pb-14 pt-24 text-white sm:pb-18 sm:pt-28">
        <Container>
          <Breadcrumbs items={meta.breadcrumbs} dark />
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#e7c37e]">
            Transparent USD Starting Prices
          </p>
          <h1 className="font-display mt-3 max-w-4xl text-balance text-3xl font-bold leading-[1.08] tracking-[-0.025em] text-white sm:text-5xl">
            Straightforward starting rates with everything clearly spelled out.
          </h1>
          <p className="mt-4 max-w-[64ch] text-sm leading-relaxed text-white/85 sm:text-base">
            Listed USD figures show realistic starting prices for defined website packages. Before you commit, I review your content and confirm the exact scope, timeline, and final price in writing.
          </p>

          <div className="mt-6 flex max-w-3xl items-start gap-3 rounded-2xl border border-[#e7c37e]/35 bg-white/[0.05] p-4 text-xs leading-relaxed text-white/90">
            <Info size={18} weight="bold" className="mt-0.5 shrink-0 text-[#e7c37e]" aria-hidden="true" />
            <p>
              <strong>Starting Prices, Exclusions &amp; Manual Milestone Billing:</strong> Listed USD figures ($349 to $1,099) are starting package fees for fixed-scope static websites, and From $2,499 is the minimum for a bounded custom MVP in a written SOW. <strong>Domain registration, hosting/VPS, client copy/photos, and third-party tool fees are billed separately outside package fees.</strong> Final scope, 50/50 payment milestones, and handover terms are confirmed in writing before kickoff (no automatic card checkout).
            </p>
          </div>

          <div className="mt-4 flex flex-wrap gap-2 text-[11px] font-semibold text-white/85">
            <span className="rounded-full border border-white/20 bg-white/5 px-3 py-1">Direct Developer</span>
            <span className="rounded-full border border-white/20 bg-white/5 px-3 py-1">Written SOW Before Deposit</span>
            <span className="rounded-full border border-white/20 bg-white/5 px-3 py-1">2–3 Included Minor Revisions</span>
            <span className="rounded-full border border-white/20 bg-white/5 px-3 py-1">Client Owns Domain &amp; Source Code</span>
            <span className="rounded-full border border-white/20 bg-white/5 px-3 py-1">14-Day Scope Bug Warranty</span>
          </div>
        </Container>
      </section>

      {/* 1. WEBSITE PACKAGES WITH REAL STARTING PRICES & STRICT BOUNDARIES */}
      <section className="border-b border-line bg-paper py-14 sm:py-18">
        <Container>
          <div className="mb-8 max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-forest">
              1. Website Packages &amp; Specialized Solutions
            </p>
            <h2 className="font-display mt-2 text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
              Fixed-Scope Packages &amp; Custom Web Applications
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {enPricingTiers.map((tier, idx) => {
              const TierIcon = tierIcons[idx % tierIcons.length] ?? Browsers;
              return (
              <article
                key={tier.id}
                className="flex flex-col justify-between rounded-2xl border border-ink/14 bg-white p-6 shadow-soft"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-mist px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-forest">
                      <TierIcon size={14} weight="duotone" aria-hidden="true" />
                      {tier.modelType}
                    </span>
                    <span className="text-xs font-bold text-accent">{tier.priceStatus}</span>
                  </div>

                  <p className="font-display mt-4 text-4xl font-bold tracking-tight text-forest">
                    {tier.startingPrice}
                  </p>
                  <p className="mt-1 text-xs font-medium text-ink-muted tabular-nums">
                    50/50 split: {tier.depositAmount} deposit · {tier.balanceAmount} balance
                  </p>
                  <p className="mt-1.5 rounded-lg border border-line bg-paper px-2.5 py-1.5 text-[11px] leading-snug text-ink-muted">
                    <strong className="text-ink">Outside package fee:</strong>{' '}
                    {tier.id === 'en-custom-app'
                      ? 'Client VPS/cloud server, database, domain, content & external API bills.'
                      : 'Domain registration, hosting (Cloudflare Pages $0/mo static tier available), content copy/photos & third-party fees.'}
                  </p>
                  <h2 className="font-display mt-1 text-xl font-bold text-ink">{tier.name}</h2>
                  <p className="mt-2 text-xs leading-relaxed text-ink-muted sm:text-sm">{tier.summary}</p>
                  <p className="mt-3 border-t border-line pt-3 text-xs font-semibold text-forest">
                    Ideal for: <span className="font-normal text-ink">{tier.idealFor}</span>
                  </p>

                  <div className="mt-4 border-t border-line pt-3">
                    <p className="text-xs font-bold uppercase tracking-wider text-ink">Included Scope</p>
                    <ul className="mt-2.5 space-y-2 text-xs text-ink">
                      {tier.deliverables.map((d) => (
                        <li key={d} className="flex items-start gap-2">
                          <CheckCircle size={15} weight="bold" className="mt-0.5 shrink-0 text-forest" aria-hidden="true" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <details className="mt-4 border-t border-line pt-3">
                    <summary className="cursor-pointer text-xs font-bold uppercase tracking-wider text-ink-muted hover:text-forest">
                      Exclusions &amp; Scope Limits ({tier.boundaries.length})
                    </summary>
                    <ul className="mt-2.5 space-y-1.5 text-xs text-ink-muted">
                      {tier.boundaries.map((b) => (
                        <li key={b} className="flex items-start gap-2">
                          <Prohibit size={14} weight="bold" className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </details>
                </div>

                <div className="mt-6 border-t border-line pt-4">
                  <Link
                    to={`/en/inquiry?service=${tier.serviceSlug}`}
                    onClick={() => {
                      trackEvent('whatsapp_package_click', {
                        label: tier.name,
                        package: tier.name,
                        service: tier.serviceSlug,
                        location: 'en-pricing-cards',
                      });
                    }}
                    className="inline-flex min-h-11 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-forest px-5 text-xs font-bold text-white transition-base hover:bg-forest-soft"
                  >
                    Request a Project Quote
                    <ArrowRight size={14} weight="bold" aria-hidden="true" />
                  </Link>
                </div>
              </article>
              );
            })}
          </div>
        </Container>
      </section>

            {/* 2. INTERACTIVE USD CALCULATOR */}
      <EnUsdCalculator />

      {/* FINAL OPTIONAL US ADD-ONS (SCOPED, NO CUSTOM-APP DISGUISE) */}
      <section className="border-b border-line bg-white py-14 sm:py-18">
        <Container>
          <div className="max-w-3xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-forest">
              3. Optional Website Add-Ons
            </p>
            <h2 className="font-display mt-2 text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
              Optional Add-Ons Within Clear Scope Boundaries
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              Add only what your website actually needs. Every optional item below is server-rendered with its exact scope, exclusions, client content requirements, and one-time fee.
            </p>
          </div>

          <details
            open={addonsOpen}
            onToggle={(e) => setAddonsOpen((e.currentTarget as HTMLDetailsElement).open)}
            className="mt-8 rounded-2xl border border-line bg-paper p-5 sm:p-6"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-display text-base font-bold text-ink sm:text-lg">
              <span className="inline-flex items-center gap-3">
                <Icon3DBadge icon={Plus} tone="petrol" size="sm" />
                <span>Optional Add-Ons &amp; Extensions ({enPricingAddons.length} items)</span>
              </span>
              <span className="shrink-0 rounded-full border border-line bg-white px-3 py-1 text-xs font-semibold text-forest">
                Expand / Collapse
              </span>
            </summary>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {enPricingAddons.map((addon) => (
                <article
                  key={addon.id}
                  id={addon.id === 'us-google-reviews-embed' ? 'google-reviews-embed' : undefined}
                  className={`flex flex-col justify-between rounded-2xl border border-line bg-white p-5 sm:p-6 ${
                    addon.id === 'us-google-reviews-embed' ? 'scroll-mt-24' : ''
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-lg font-bold text-ink">{addon.name}</h3>
                      <div className="text-right">
                        <span className="font-display text-lg font-bold tabular-nums text-forest">
                          {addon.priceLabel}
                        </span>
                        <span className="ml-1.5 text-xs font-medium text-ink-muted">
                          ({addon.unitOrCap})
                        </span>
                      </div>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-ink sm:text-sm">{addon.summary}</p>
                  </div>
                  <dl className="mt-3 space-y-1 border-t border-line pt-2.5 text-xs leading-relaxed text-ink-muted">
                    <div>
                      <dt className="inline font-semibold text-ink">Excluded: </dt>
                      <dd className="inline">{addon.excluded}</dd>
                    </div>
                    <div>
                      <dt className="inline font-semibold text-ink">Client content: </dt>
                      <dd className="inline">{addon.clientContentRequired}</dd>
                    </div>
                    <div>
                      <dt className="inline font-semibold text-ink">Third-party fees: </dt>
                      <dd className="inline">{addon.thirdPartyNote}</dd>
                    </div>
                    <div>
                      <dt className="inline font-semibold text-ink">Scope note: </dt>
                      <dd className="inline">{addon.guardrail}</dd>
                    </div>
                  </dl>
                </article>
              ))}
            </div>
          </details>

          {/* COMPLEX CUSTOM-QUOTE BOUNDARIES & SEPARATE THIRD-PARTY COSTS */}
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-line bg-paper p-5 sm:p-6">
              <h3 className="font-display text-lg font-bold text-ink">
                Scope Boundaries — Request a Custom Quote
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                Complex workflows are never given misleading fixed prices without written technical review:
              </p>
              <ul className="mt-3 space-y-2 text-xs text-ink">
                {enComplexQuoteItems.map((item) => (
                  <li key={item.id} className="border-t border-line/70 pt-2 first:border-t-0 first:pt-0">
                    <strong className="text-ink">{item.name}:</strong>{' '}
                    <span className="text-ink-muted">{item.reason}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-line bg-paper p-5 sm:p-6">
              <h3 className="font-display text-lg font-bold text-ink">
                Third-Party &amp; Recurring Costs (Shown Separately)
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                No mandatory monthly fees from Web by Aga for standard static packages. External provider costs remain separate and client-owned:
              </p>
              <ul className="mt-3 space-y-2 text-xs text-ink">
                {enThirdPartyCosts.map((c) => (
                  <li key={c.item} className="border-t border-line/70 pt-2 first:border-t-0 first:pt-0">
                    <strong className="text-ink">{c.item}:</strong>{' '}
                    <span className="text-ink-muted">{c.detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-forest/20 bg-mist p-5 sm:flex-row sm:items-center">
            <div className="max-w-3xl space-y-1.5 text-xs leading-relaxed text-ink sm:text-sm">
              <p>
                <strong>Multi-Page Projects (2–5 Pages):</strong> Business Launch ($349) stays strictly 1 landing route and cannot be expanded with $49 Additional Standard Page add-ons. Multi-page navigation starts on <strong>Business Growth ($749, max 5 pages)</strong>; Additional Standard Page ($49/page) applies beyond included limits.
              </p>
              <p>
                <strong>Custom-Scoped Requests:</strong> {enAddonQuotationScopeNote}
              </p>
            </div>
            <Link
              to="/en/inquiry"
              onClick={() =>
                trackEvent('pricing_cta_click', { label: 'EN Add-Ons Inquiry CTA', service: 'business-websites' })
              }
              className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-forest px-5 text-xs font-bold text-white transition-base hover:bg-forest-soft"
            >
              Request a Project Quote
              <ArrowRight size={14} weight="bold" aria-hidden="true" />
            </Link>
          </div>
        </Container>
      </section>

      {/* SIX-PART TRANSPARENT COST SEPARATION */}
      <section className="border-b border-line bg-mist py-14 sm:py-18">
        <Container>
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
              Clear Separation of Included Work, Hosting &amp; Add-Ons
            </h2>
            <p className="mt-2 text-sm text-ink-muted">
              Scope boundaries, optional add-ons, domain, hosting, third-party tools, and additional work are disclosed and agreed in writing before kickoff.
            </p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {enPricingCostSeparation.map((item, idx) => {
              const SepIcon = separationIcons[idx % separationIcons.length] ?? Code;
              return (
                <article key={item.title} className="rounded-2xl border border-line bg-white p-6">
                  <h3 className="font-display flex items-center gap-2 text-lg font-bold text-ink">
                    <SepIcon size={18} weight="duotone" className="shrink-0 text-forest" aria-hidden="true" />
                    <span>{item.title}</span>
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-ink-muted sm:text-sm">{item.detail}</p>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* FIXED-SCOPE VS CUSTOM COMPARISON */}
      <section className="border-b border-line bg-paper py-14 sm:py-18">
        <Container>
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
              Website Packages vs. Custom Web Applications
            </h2>
            <p className="mt-2 text-sm text-ink-muted">
              Knowing when a lightweight static website solves your problem cleanly versus when relational SQL workflows are needed.
            </p>
          </div>

          <div className="mt-8">
            <StaticVsCustomDiagram lang="en" />
          </div>

          <div className="mt-8 overflow-x-auto rounded-2xl border border-line bg-white">
            <table className="w-full border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-line bg-forest text-white">
                  <th className="px-5 py-3.5 font-bold">Aspect</th>
                  <th className="px-5 py-3.5 font-bold">Fixed-Scope Packages ($349-$1,099)</th>
                  <th className="px-5 py-3.5 font-bold">Custom Web Apps (From $2,499)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {enPricingComparison.map((row) => (
                  <tr key={row.dimension}>
                    <td className="px-5 py-4 font-bold text-ink">{row.dimension}</td>
                    <td className="px-5 py-4 text-ink-muted">{row.fixed}</td>
                    <td className="px-5 py-4 text-ink-muted">{row.custom}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      {/* PRICING FAQ */}
      <section className="bg-mist py-14 sm:py-18">
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
              Quoting, Ownership &amp; Milestone Questions
            </h2>
            <div className="mt-5 border-t border-line">
              {enPricingFaqs.map((faq) => (
                <details key={faq.q} className="group border-b border-line">
                  <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 py-3 text-left text-sm font-semibold text-ink hover:text-forest [&::-webkit-details-marker]:hidden">
                    <span>{faq.q}</span>
                    <span className="grid size-8 shrink-0 place-items-center rounded-full text-forest transition-transform duration-200 group-open:rotate-45 group-open:bg-forest group-open:text-[#e7c37e]">
                      <Plus size={16} weight="bold" aria-hidden="true" />
                    </span>
                  </summary>
                  <p className="pb-4 pr-8 text-sm leading-relaxed text-ink-muted">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="rounded-2xl border border-line bg-white p-6">
              <h2 className="font-display text-xl font-bold text-ink">How Agreements &amp; Delivery Work</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Review the 6-step ordering &amp; delivery workflow, revision limits, handover checklist, and 14-day scope-defect warranty boundaries before requesting a quote.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  to="/en/process"
                  className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-full bg-forest px-5 text-xs font-bold text-white transition-base hover:bg-forest-soft"
                >
                  Read Process &amp; Handover Terms
                  <ArrowRight size={14} weight="bold" aria-hidden="true" />
                </Link>
                {PUBLIC_LEGAL_PAGES_ENABLED && (
                  <Link
                    to="/en/terms"
                    className="inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap rounded-full border border-line px-4 text-xs font-semibold text-forest transition-base hover:border-forest"
                  >
                    Website Terms of Use
                  </Link>
                )}
              </div>
            </div>
          </aside>
        </Container>
      </section>

      <EnContactBand
        heading="Ready for a written scope quotation?"
        summary="Share your project track, materials, and timeline through the Project Inquiry form so I can prepare a written estimate."
      />
    </div>
  );
}
