import { ArrowRight, CheckCircle, Info, Plus, Prohibit } from '@phosphor-icons/react';
import { Link } from 'react-router-dom';
import { EnContactBand } from '../../components/sections/EnContactBand';
import { Breadcrumbs } from '../../components/ui/Breadcrumbs';
import { Container } from '../../components/ui/Container';
import {
  enPricingComparison,
  enPricingCostSeparation,
  enPricingFaqs,
  enPricingTiers,
} from '../../data/en/pricing';
import { getRouteSeo } from '../../data/seo';
import { trackEvent } from '../../lib/analytics';

export default function EnPricingPage() {
  const meta = getRouteSeo('/en/pricing');

  return (
    <div className="bg-paper text-ink">
      <section className="border-b border-white/10 bg-[#06181e] pb-14 pt-24 text-white sm:pb-18 sm:pt-28">
        <Container>
          <Breadcrumbs items={meta.breadcrumbs} dark />
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#e7c37e]">
            Introductory International Starting Prices
          </p>
          <h1 className="font-display mt-3 max-w-4xl text-balance text-3xl font-bold leading-[1.08] tracking-[-0.025em] text-white sm:text-5xl">
            Starting prices built around explicit page, SKU, and fleet caps.
          </h1>
          <p className="mt-4 max-w-[64ch] text-sm leading-relaxed text-white/85 sm:text-base">
            Every listed USD figure is an introductory, scope-bounded starting price for clearly defined deliverables, distinct from a final written quotation. Final scope, timeline, and pricing are confirmed in a written Statement of Work after reviewing your materials.
          </p>

          <div className="mt-6 flex max-w-3xl items-start gap-3 rounded-2xl border border-[#e7c37e]/35 bg-white/[0.05] p-4 text-xs leading-relaxed text-white/90">
            <Info size={18} weight="bold" className="mt-0.5 shrink-0 text-[#e7c37e]" aria-hidden="true" />
            <p>
              <strong>Written Quotation Process:</strong> Website builds are commissioned by agreement, not instant online booking or card checkout. Fixed-scope website packages cover explicit caps ($350 to $1,100), while custom web applications (from $2,500) are quoted strictly from a written Functional Specification &amp; SOW.
            </p>
          </div>
        </Container>
      </section>

      {/* FIVE SERVICE TIERS WITH REAL STARTING PRICES & STRICT BOUNDARIES */}
      <section className="border-b border-line bg-paper py-14 sm:py-18">
        <Container>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {enPricingTiers.map((tier) => (
              <article
                key={tier.id}
                className="flex flex-col justify-between rounded-2xl border border-ink/14 bg-white p-6 shadow-soft"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-mist px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-forest">
                      {tier.modelType}
                    </span>
                    <span className="text-xs font-bold text-accent">{tier.priceStatus}</span>
                  </div>

                  <p className="font-display mt-4 text-4xl font-bold tracking-tight text-forest">
                    {tier.startingPrice}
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
                          <CheckCircle size={15} weight="fill" className="mt-0.5 shrink-0 text-forest" aria-hidden="true" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-4 border-t border-line pt-3">
                    <p className="text-xs font-bold uppercase tracking-wider text-ink-muted">Exclusions &amp; Caps</p>
                    <ul className="mt-2 space-y-1.5 text-xs text-ink-muted">
                      {tier.boundaries.map((b) => (
                        <li key={b} className="flex items-start gap-2">
                          <Prohibit size={14} weight="bold" className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 border-t border-line pt-4">
                  <Link
                    to={`/en/inquiry?service=${tier.serviceSlug}`}
                    onClick={() =>
                      trackEvent('pricing_cta_click', { label: tier.name, service: tier.serviceSlug })
                    }
                    className="inline-flex min-h-11 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-forest px-5 text-xs font-bold text-white transition-base hover:bg-forest-soft"
                  >
                    Request a Project Quote
                    <ArrowRight size={14} weight="bold" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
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
              No hidden recurring agency markups. Infrastructure, optional requests, and out-of-scope additions stay transparently separated.
            </p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {enPricingCostSeparation.map((item) => (
              <article key={item.title} className="rounded-2xl border border-line bg-white p-6">
                <h3 className="font-display text-lg font-bold text-ink">{item.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-ink-muted sm:text-sm">{item.detail}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* FIXED-SCOPE VS CUSTOM COMPARISON */}
      <section className="border-b border-line bg-paper py-14 sm:py-18">
        <Container>
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
              Starting Tiers vs. Custom Business Web Applications
            </h2>
            <p className="mt-2 text-sm text-ink-muted">
              Knowing when a lightweight static website solves your problem cleanly versus when relational SQL workflows are needed.
            </p>
          </div>

          <div className="mt-8 overflow-x-auto rounded-2xl border border-line bg-white">
            <table className="w-full border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-line bg-forest text-white">
                  <th className="px-5 py-3.5 font-bold">Aspect</th>
                  <th className="px-5 py-3.5 font-bold">Fixed-Scope Packages ($350-$1,100)</th>
                  <th className="px-5 py-3.5 font-bold">Custom Web Apps (From $2,500)</th>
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
                Review our 6-step ordering &amp; delivery workflow, revision limits, handover checklist, and 14-day scope-defect warranty boundaries before requesting a quote.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  to="/en/process"
                  className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-full bg-forest px-5 text-xs font-bold text-white transition-base hover:bg-forest-soft"
                >
                  Read Process &amp; Handover Terms
                  <ArrowRight size={14} weight="bold" aria-hidden="true" />
                </Link>
                <Link
                  to="/en/terms"
                  className="inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap rounded-full border border-line px-4 text-xs font-semibold text-forest transition-base hover:border-forest"
                >
                  Terms (Draft)
                </Link>
              </div>
            </div>
          </aside>
        </Container>
      </section>

      <EnContactBand
        heading="Ready for a written scope quotation?"
        summary="Share your project track, materials, and timeline through the Project Inquiry form so we can prepare a written estimate."
      />
    </div>
  );
}
