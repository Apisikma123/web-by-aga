import { ArrowRight, CheckCircle, Plus, Prohibit } from '@phosphor-icons/react';
import { Link } from 'react-router-dom';
import { EnContactBand } from '../../components/sections/EnContactBand';
import { Breadcrumbs } from '../../components/ui/Breadcrumbs';
import { Container } from '../../components/ui/Container';
import { enPricingComparison, enPricingFaqs, enPricingTiers } from '../../data/en/pricing';
import { getRouteSeo } from '../../data/seo';

export default function EnPricingPage() {
  const meta = getRouteSeo('/en/pricing');

  return (
    <div className="bg-paper text-ink">
      <section className="border-b border-white/10 bg-[#06181e] pb-14 pt-24 text-white sm:pb-18 sm:pt-28">
        <Container>
          <Breadcrumbs items={meta.breadcrumbs} dark />
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#e7c37e]">
            Scope &amp; Inquiry-Based Pricing
          </p>
          <h1 className="font-display mt-3 max-w-4xl text-balance text-3xl font-bold leading-[1.08] tracking-[-0.025em] text-white sm:text-5xl">
            Five structured service tracks quoted around verified scope.
          </h1>
          <p className="mt-4 max-w-[62ch] text-sm leading-relaxed text-white/85 sm:text-base">
            Every project receives a written scope breakdown and quotation before commitment. Fixed-scope brochure and catalog builds carry a clear one-time project fee; custom database applications are quoted per functional Statement of Work.
          </p>
        </Container>
      </section>

      {/* FIVE SERVICE TIERS */}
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
                    <span className="text-xs font-bold text-accent">{tier.quoteLabel}</span>
                  </div>

                  <h2 className="font-display mt-3 text-xl font-bold text-ink">{tier.name}</h2>
                  <p className="mt-2 text-xs leading-relaxed text-ink-muted sm:text-sm">{tier.summary}</p>
                  <p className="mt-3 border-t border-line pt-3 text-xs font-semibold text-forest">
                    Ideal for: <span className="font-normal text-ink">{tier.idealFor}</span>
                  </p>

                  <div className="mt-4 border-t border-line pt-3">
                    <p className="text-xs font-bold uppercase tracking-wider text-ink">Deliverables</p>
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
                    <p className="text-xs font-bold uppercase tracking-wider text-ink-muted">Scope Boundaries</p>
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
                    className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-forest px-5 text-xs font-bold text-white transition-base hover:bg-forest-soft"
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

      {/* FIXED-SCOPE VS CUSTOM COMPARISON */}
      <section className="border-b border-line bg-mist py-14 sm:py-18">
        <Container>
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
              Fixed-Scope Packages vs. Custom Business Web Applications
            </h2>
            <p className="mt-2 text-sm text-ink-muted">
              Understanding when a fixed-scope static architecture is enough versus when custom database engineering is required.
            </p>
          </div>

          <div className="mt-8 overflow-x-auto rounded-2xl border border-line bg-white">
            <table className="w-full border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-line bg-forest text-white">
                  <th className="px-5 py-3.5 font-bold">Aspect</th>
                  <th className="px-5 py-3.5 font-bold">Fixed-Scope Packages</th>
                  <th className="px-5 py-3.5 font-bold">Custom Business Web Applications</th>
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
      <section className="bg-paper py-14 sm:py-18">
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
            <div className="rounded-2xl border border-line bg-mist p-6">
              <h2 className="font-display text-xl font-bold text-ink">How Agreements &amp; Delivery Work</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Review our 4-step workflow, revision limits, handover checklist, and 14-day scope-defect warranty boundaries before requesting a quote.
              </p>
              <Link
                to="/en/process"
                className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-forest px-5 text-xs font-bold text-white transition-base hover:bg-forest-soft"
              >
                Read Process &amp; Handover Terms
                <ArrowRight size={14} weight="bold" aria-hidden="true" />
              </Link>
            </div>
          </aside>
        </Container>
      </section>

      <EnContactBand
        heading="Ready for a written project quote?"
        summary="Use the Project Brief Builder to outline your requirements, deliverables, and timeline without obligation."
      />
    </div>
  );
}
