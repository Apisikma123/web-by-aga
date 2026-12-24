import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Browsers,
  CheckCircle,
  Code,
  Factory,
  ForkKnife,
  Globe,
  HardHat,
  Layout,
  Package,
  Scissors,
  ShieldWarning,
  ShoppingBag,
  Storefront,
  Truck,
} from '@phosphor-icons/react';
import { Link } from 'react-router-dom';
import { EnContactBand } from '../../components/sections/EnContactBand';
import { Breadcrumbs } from '../../components/ui/Breadcrumbs';
import { Container } from '../../components/ui/Container';
import { EnSolutionGrid } from '../../components/ui/EnSolutionGrid';
import { Icon3DBadge } from '../../components/ui/Icon3DBadge';
import { enServices } from '../../data/en/services';
import { enCustomerJourneys } from '../../data/en/site';
import { getRouteSeo } from '../../data/seo';

const trackIcons = [Browsers, Package, Truck, HardHat, Code];
const scenarioIcons = [
  ForkKnife,
  ShoppingBag,
  Scissors,
  Briefcase,
  HardHat,
  Factory,
  Truck,
  Storefront,
  Globe,
  Code,
];

export default function EnServicesPage() {
  const meta = getRouteSeo('/en/services');

  return (
    <div className="bg-paper text-ink">
      <section className="border-b border-white/10 bg-[#06181e] pb-14 pt-24 text-white sm:pb-18 sm:pt-28">
        <Container>
          <Breadcrumbs items={meta.breadcrumbs} dark />
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#e7c37e]">
            Global Web Development Services
          </p>
          <h1 className="font-display mt-3 max-w-4xl text-balance text-3xl font-bold leading-[1.08] tracking-[-0.025em] text-white sm:text-5xl">
            Web solutions structured around your business goals, across any industry.
          </h1>
          <p className="mt-4 max-w-[64ch] text-sm leading-relaxed text-white/85 sm:text-base">
            I work directly with business owners to build websites matched to real needs. Every project is defined in writing with clear deliverables, pricing, and handover terms.
          </p>
        </Container>
      </section>

      {/* 10 GLOBAL SOLUTION CATEGORIES */}
      <section className="border-b border-line bg-mist py-14 sm:py-18">
        <Container>
          <div className="max-w-3xl">
            <div className="flex items-center gap-3">
              <Icon3DBadge icon={Layout} tone="petrol" size="sm" />
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-accent">
                  10 Solution Categories by Business Need
                </p>
                <h2 className="font-display mt-1 text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
                  Potential project types matched to written scope
                </h2>
              </div>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              These categories show the types of websites I scope and build. Complex features such as live booking locks or online checkout are quoted separately rather than squeezed into entry static packages.
            </p>
          </div>

          <div className="mt-8">
            <EnSolutionGrid cardTone="paper" />
          </div>

          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-forest/20 bg-white p-4 text-xs leading-relaxed text-ink">
            <ShieldWarning size={18} weight="bold" className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
            <p>
              <strong>Complex &amp; Regulated Functionality Assessment:</strong> Projects involving live calendar locking, online payments, user accounts, ecommerce checkout, healthcare/wellness data, financial flows, or sensitive personal data require additional technical, security, privacy, and legal assessment under a written Custom SOW. Read the public{' '}
              <Link to="/en/terms" className="font-semibold text-forest underline hover:text-accent">
                Website Terms of Use
              </Link>{' '}
              and{' '}
              <Link to="/en/privacy" className="font-semibold text-forest underline hover:text-accent">
                Privacy Notice
              </Link>
              .
            </p>
          </div>
        </Container>
      </section>

      <section className="border-b border-line bg-paper py-14 sm:py-20">
        <Container className="space-y-10">
          <div className="max-w-3xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-accent">
              Four Core Delivery Tracks &amp; Scope Blueprints
            </p>
            <h2 className="font-display mt-2 text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
              Detailed deliverables, included limits, and what stays separate
            </h2>
          </div>
          {enServices.map((service, index) => {
            const reversed = index % 2 === 1;
            return (
              <article
                key={service.slug}
                className="grid gap-8 overflow-hidden rounded-2xl border border-ink/14 bg-white p-5 shadow-soft sm:p-8 lg:grid-cols-12 lg:items-center"
              >
                <div className={`lg:col-span-5 ${reversed ? 'lg:order-2' : ''}`}>
                  <div className="overflow-hidden rounded-xl border border-line bg-mist">
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      width={1200}
                      height={750}
                      loading={index === 0 ? 'eager' : 'lazy'}
                      decoding="async"
                      className="aspect-[16/10] w-full object-cover object-top"
                    />
                  </div>
                  <p className="mt-2.5 text-xs text-ink-muted">{service.imageCaption}</p>
                </div>

                <div className={`lg:col-span-7 ${reversed ? 'lg:order-1' : ''}`}>
                  <div className="flex items-center gap-3">
                    <Icon3DBadge
                      icon={trackIcons[index % trackIcons.length] ?? Browsers}
                      tone={index % 2 === 0 ? 'petrol' : 'champagne'}
                      size="sm"
                    />
                    <span className="font-mono text-xs font-bold text-accent">
                      Track {service.number}
                    </span>
                  </div>
                  <h2 className="font-display mt-2 text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-[15px]">
                    {service.lead}
                  </p>

                  <ul className="mt-5 grid gap-2.5 border-t border-line pt-4 sm:grid-cols-2">
                    {service.idealSectors.map((sector) => (
                      <li key={sector.name} className="flex items-start gap-2 text-xs font-semibold text-ink">
                        <CheckCircle size={15} weight="bold" className="mt-0.5 shrink-0 text-forest" aria-hidden="true" />
                        <span>{sector.name}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    <Link
                      to={service.path}
                      className="inline-flex min-h-11 items-center gap-2 rounded-full bg-forest px-6 text-xs font-bold text-white transition-base hover:bg-forest-soft sm:text-sm"
                    >
                      Explore {service.shortTitle}
                      <ArrowRight size={15} weight="bold" aria-hidden="true" />
                    </Link>
                    <Link
                      to={`/en/inquiry?service=${service.slug}`}
                      className="inline-flex min-h-11 items-center gap-1.5 text-xs font-bold text-forest underline decoration-forest/35 hover:text-accent sm:text-sm"
                    >
                      Request a Project Quote
                      <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </Container>
      </section>

      <section className="border-b border-line bg-mist py-14 sm:py-18">
        <Container>
          <div className="max-w-3xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-accent">
              Service-to-Customer Fit Guide (10 Business Scenarios)
            </p>
            <h2 className="font-display mt-2 text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
              Which service fits your business right now?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              Ordinary retail, F&amp;B, and service owners are never forced into an industrial RFQ package. Find your scenario below to compare realistic starting prices, static scope limits, and features that require a custom written quotation.
            </p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {enCustomerJourneys.map((journey, idx) => {
              const ScenarioIcon = scenarioIcons[idx % scenarioIcons.length] ?? Briefcase;
              return (
              <article
                key={journey.number}
                className="flex flex-col justify-between rounded-2xl border border-line bg-white p-5 shadow-xs"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 font-mono text-xs font-bold text-accent">
                      <Icon3DBadge
                        icon={ScenarioIcon}
                        tone={idx % 2 === 0 ? 'petrol' : 'champagne'}
                        size="sm"
                      />
                      Scenario {journey.number}
                    </span>
                    <span className="rounded-full bg-mist px-3 py-1 text-[11px] font-bold text-forest">
                      {journey.startingPrice}
                    </span>
                  </div>
                  <h3 className="font-display mt-2 text-lg font-bold text-ink">{journey.customer}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-ink-muted sm:text-sm">{journey.need}</p>

                  <dl className="mt-3 space-y-1.5 border-t border-line pt-3 text-xs leading-relaxed">
                    <div>
                      <dt className="inline font-bold text-ink">Recommended service: </dt>
                      <dd className="inline text-forest font-semibold">{journey.bestService}</dd>
                    </div>
                    <div>
                      <dt className="inline font-bold text-ink">Scope limit: </dt>
                      <dd className="inline text-ink-muted">{journey.scopeBoundary}</dd>
                    </div>
                    <div>
                      <dt className="inline font-bold text-ink">Requires custom quote: </dt>
                      <dd className="inline text-ink-muted">{journey.customQuoteNote}</dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-line pt-3">
                  <Link
                    to={journey.ctaTo}
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-forest px-4 text-xs font-bold text-white transition-base hover:bg-forest-soft"
                  >
                    {journey.ctaLabel}
                    <ArrowRight size={13} weight="bold" aria-hidden="true" />
                  </Link>
                  {journey.demoTo && (
                    <Link
                      to={journey.demoTo}
                      className="inline-flex min-h-10 items-center gap-1 text-xs font-semibold text-forest underline decoration-forest/35 hover:text-accent"
                    >
                      View Demo
                      <ArrowUpRight size={13} weight="bold" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </article>
              );
            })}
          </div>
        </Container>
      </section>

      <EnContactBand
        heading="Unsure which service architecture fits your operations?"
        summary="Tell me what your business sells, books, or manages. I will recommend the simplest structure that handles your real workflow."
      />
    </div>
  );
}
