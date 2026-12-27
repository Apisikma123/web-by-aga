import { useEffect } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Buildings,
  CheckCircle,
  CurrencyDollar,
  Globe,
  Plus,
  Prohibit,
  SlidersHorizontal,
  Storefront,
} from '@phosphor-icons/react';
import { Link, useParams } from 'react-router-dom';
import { PUBLIC_LEGAL_PAGES_ENABLED } from '../../config/site';
import { EnContactBand } from '../../components/sections/EnContactBand';
import { Breadcrumbs } from '../../components/ui/Breadcrumbs';
import { Container } from '../../components/ui/Container';
import { Icon3DBadge } from '../../components/ui/Icon3DBadge';
import { btn } from '../../components/ui/button';

const sectorCardIcons = [Buildings, Storefront, Briefcase, Globe];
import { enServices, getEnServiceBySlug } from '../../data/en/services';
import { enWaMessages } from '../../data/en/site';
import { getRouteSeo } from '../../data/seo';
import { trackEvent } from '../../lib/analytics';
import EnNotFound from './EnNotFound';

export default function EnServiceDetailPage() {
  const { slug } = useParams();
  const service = getEnServiceBySlug(slug);

  useEffect(() => {
    if (service) {
      trackEvent('service_page_view', { service: service.slug });
    }
  }, [service]);

  if (!service) {
    return <EnNotFound />;
  }

  const meta = getRouteSeo(service.path);
  const relatedServices = service.relatedPaths
    .map((p) => enServices.find((s) => s.path === p))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <div className="overflow-x-clip bg-paper text-ink">
      {/* HERO */}
      <section className="border-b border-white/10 bg-[#06181e] pb-14 pt-24 text-white sm:pb-18 sm:pt-28">
        <Container className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <Breadcrumbs items={meta.breadcrumbs} dark />
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#e7c37e]">
              Service Track {service.number} · {service.startingPriceBadge}
            </p>
            <h1 className="font-display mt-3 text-balance text-3xl font-bold leading-[1.08] tracking-[-0.025em] text-white sm:text-5xl">
              {service.headline}
            </h1>
            <p className="mt-4 max-w-[58ch] text-sm leading-relaxed text-white/85 sm:text-base">
              {service.lead}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                to={`/en/inquiry?service=${service.slug}`}
                onClick={() =>
                  trackEvent('pricing_cta_click', {
                    label: 'Service Hero Request Quote',
                    service: service.slug,
                  })
                }
                className={btn('lime', 'min-h-12 whitespace-nowrap px-7 text-sm font-bold')}
              >
                Request a Project Quote
                <ArrowRight size={16} weight="bold" aria-hidden="true" />
              </Link>
              <Link
                to={service.referenceLink.to}
                className={btn('outlineLight', 'min-h-12 max-w-full px-6 text-center text-sm font-semibold')}
              >
                {service.referenceLink.label}
                <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-[#79c2cf]/22 bg-[#0a252e] p-3 shadow-float">
              <div className="overflow-hidden rounded-xl border border-white/10">
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  width={1200}
                  height={750}
                  fetchPriority="high"
                  decoding="async"
                  className="aspect-[16/10] w-full object-cover object-top"
                />
              </div>
              <p className="mt-2.5 px-1 text-xs leading-relaxed text-white/75">
                {service.imageCaption}
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* IDEAL SECTORS & PROBLEMS ADDRESSED */}
      <section className="border-b border-line bg-paper py-14 sm:py-18">
        <Container>
          <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
            Who This Service Is For &amp; Problems Addressed
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {service.idealSectors.map((sector, idx) => {
              const SectorIcon = sectorCardIcons[idx % sectorCardIcons.length] ?? Buildings;
              return (
                <article
                  key={sector.name}
                  className="rounded-2xl border border-line bg-white p-5 shadow-soft"
                >
                  <h3 className="font-display flex items-center gap-2 text-base font-bold text-ink">
                    <SectorIcon size={18} weight="duotone" className="shrink-0 text-forest" aria-hidden="true" />
                    <span>{sector.name}</span>
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-ink-muted sm:text-[13px]">
                    {sector.detail}
                  </p>
                </article>
              );
            })}
          </div>

          <div className="mt-8 rounded-2xl border border-line bg-mist p-6">
            <h3 className="font-display text-lg font-bold text-ink">Business Problems Addressed</h3>
            <ul className="mt-4 grid gap-3 md:grid-cols-3">
              {service.problemsAddressed.map((prob) => (
                <li key={prob} className="flex items-start gap-2.5 text-xs leading-relaxed text-ink sm:text-sm">
                  <CheckCircle size={17} weight="bold" className="mt-0.5 shrink-0 text-forest" aria-hidden="true" />
                  <span>{prob}</span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* DELIVERABLES VS SCOPE BOUNDARIES (EXCLUSIONS) */}
      <section className="border-b border-line bg-mist py-14 sm:py-18">
        <Container className="grid gap-8 lg:grid-cols-12">
          <div className="rounded-2xl border border-forest/15 bg-white p-6 lg:col-span-6">
            <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-ink">
              What You Receive (Deliverables)
            </h2>
            <ul className="mt-5 space-y-3">
              {service.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink">
                  <CheckCircle size={18} weight="bold" className="mt-0.5 shrink-0 text-forest" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-line bg-white p-6 lg:col-span-6">
            <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-ink">
              What Is Excluded (Scope Boundaries)
            </h2>
            <ul className="mt-5 space-y-3">
              {service.exclusions.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-muted">
                  <Prohibit size={18} weight="bold" className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* STARTING PRICE COVERAGE & SCOPE GROWTH RULES */}
      <section className="border-b border-line bg-paper py-14 sm:py-18">
        <Container className="grid gap-8 lg:grid-cols-12">
          <div className="rounded-2xl border border-forest/20 bg-mist p-6 lg:col-span-7">
            <div className="flex items-center gap-3">
              <Icon3DBadge icon={CurrencyDollar} tone="champagne" size="sm" />
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-accent">
                  Introductory Scope &amp; Starting Estimate
                </p>
                <h2 className="font-display mt-0.5 text-2xl font-bold tracking-[-0.02em] text-ink">
                  {service.startingPriceBadge}
                </h2>
              </div>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-ink">{service.startingPriceDetail}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                to="/en/pricing"
                className={btn('forest', 'min-h-11 whitespace-nowrap px-5 text-xs font-bold')}
              >
                Compare All Pricing Tiers
                <ArrowRight size={14} weight="bold" aria-hidden="true" />
              </Link>
              <Link
                to={service.referenceLink.to}
                className={btn('outline', 'min-h-11 whitespace-nowrap bg-white px-5 text-xs font-semibold')}
              >
                {service.referenceLink.label}
              </Link>
            </div>
          </div>

          <div className="rounded-2xl border border-line bg-white p-6 lg:col-span-5">
            <div className="flex items-center gap-3">
              <Icon3DBadge icon={SlidersHorizontal} tone="petrol" size="sm" />
              <h2 className="font-display text-xl font-bold text-ink">If Your Scope Grows</h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">{service.scopeGrowthRule}</p>
          </div>
        </Container>
      </section>

      {/* DELIVERY PROCESS, CLIENT INPUTS & OPTIONAL ADD-ONS */}
      <section className="border-b border-line bg-mist py-14 sm:py-18">
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
              How Delivery Works
            </h2>
            <div className="mt-6 space-y-4">
              {service.deliveryProcess.map((step) => (
                <article key={step.phase} className="rounded-2xl border border-line bg-white p-5">
                  <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-accent">
                    {step.phase}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink">{step.detail}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-line bg-white p-6">
              <h2 className="font-display text-xl font-bold text-ink">Materials Needed From You</h2>
              <ul className="mt-4 space-y-2.5">
                {service.clientInputsNeeded.map((input) => (
                  <li key={input} className="flex items-start gap-2.5 text-xs leading-relaxed text-ink sm:text-sm">
                    <CheckCircle size={16} weight="bold" className="mt-0.5 shrink-0 text-forest" aria-hidden="true" />
                    <span>{input}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-line bg-white p-6">
              <h2 className="font-display text-xl font-bold text-ink">Optional Add-Ons</h2>
              <ul className="mt-4 space-y-2 text-xs leading-relaxed text-ink-muted sm:text-sm">
                {service.optionalAddOns.map((addon) => (
                  <li key={addon} className="flex items-start gap-2">
                    <Plus size={14} weight="bold" className="mt-1 shrink-0 text-accent" aria-hidden="true" />
                    <span>{addon}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* PRACTICAL FAQS & RELATED SERVICES */}
      <section className="bg-paper py-14 sm:py-18">
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
              Common Questions
            </h2>
            <div className="mt-5 border-t border-line">
              {service.faqs.map((faq) => (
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
              <h2 className="font-display text-lg font-bold text-ink">Related Services</h2>
              <ul className="mt-4 divide-y divide-line">
                {relatedServices.map((rel) => (
                  <li key={rel.slug}>
                    <Link
                      to={rel.path}
                      className="flex min-h-12 items-center justify-between gap-3 py-2 text-sm font-semibold text-forest transition-base hover:text-accent"
                    >
                      <span>{rel.title}</span>
                      <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
              {PUBLIC_LEGAL_PAGES_ENABLED && (
                <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 border-t border-line pt-3 text-xs font-semibold">
                  <Link to="/en/terms" className="text-forest underline hover:text-accent">
                    Website Terms of Use
                  </Link>
                  <Link to="/en/privacy" className="text-forest underline hover:text-accent">
                    Privacy Notice
                  </Link>
                </div>
              )}
            </div>
          </aside>
        </Container>
      </section>

      <EnContactBand
        heading={`Request a quote for ${service.title}.`}
        summary="Prepare a structured project brief with your scope and timeline, or reach out via Instagram DM or optional WhatsApp."
        serviceSlug={service.slug}
        waMessage={enWaMessages.service(service.title)}
      />
    </div>
  );
}
