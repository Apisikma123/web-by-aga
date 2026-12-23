import { useEffect, useRef } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle,
  Code,
  Compass,
  Flask,
  GraduationCap,
  Plus,
  ShieldCheck,
} from '@phosphor-icons/react';
import { Link } from 'react-router-dom';
import { EnContactBand } from '../../components/sections/EnContactBand';
import { Hero } from '../../components/sections/Hero';
import { Container } from '../../components/ui/Container';
import { enPricingTiers } from '../../data/en/pricing';
import { enProcessWorkflow } from '../../data/en/process';
import { enServices } from '../../data/en/services';
import { enConceptDemos, enSolutionCategories, enVerifiedProjects } from '../../data/en/site';
import { trackEvent } from '../../lib/analytics';
import { loadGsap, onFirstInteraction } from '../../lib/gsap';

const trustFacts = [
  {
    icon: Code,
    text: 'Direct execution with founder Muhammad Aga Putra',
  },
  {
    icon: Compass,
    text: 'Serving businesses worldwide across industries & sizes from Indonesia',
  },
  {
    icon: ShieldCheck,
    text: 'Commercial, institutional & concept demos clearly separated',
  },
] as const;

const homeFaqs = [
  {
    q: 'Why work directly with Web by Aga instead of a large multi-layer agency?',
    a: 'You communicate directly with the developer responsible for architecture, frontend code, and deployment. There are no account-manager handoffs, inflated retainers, or ambiguous outsourcing chains.',
  },
  {
    q: 'Are the listed USD figures final fixed-price quotes for unlimited pages?',
    a: 'No. The USD amounts shown here ($350 to From $2,500) are introductory starting prices bounded by exact route, SKU, rental unit, and revision caps. Every project receives a written scope quotation and SOW after brief review.',
  },
  {
    q: 'Which industries and countries do you work with?',
    a: 'Web by Aga builds websites and web solutions remotely from Indonesia for businesses worldwide across all industries and sizes: solo owners, startups, SMEs, retail, food and beverage, hospitality, fashion, education, healthcare (subject to regulations), professional services, property, ecommerce, manufacturing, construction, logistics, and enterprises.',
  },
  {
    q: 'Do you handle both static business sites and database web applications?',
    a: 'Yes. Business profiles, landing pages, portfolios, product catalogs (<=25 SKUs), and booking or rental showcases run on lightweight static edge hosting without mandatory monthly retainers. Authenticated portals, ecommerce checkouts, live booking locks, and dashboards are scoped separately as Custom Business Web Applications.',
  },
  {
    q: 'Who owns the domain name and source code once launched?',
    a: 'You register and own your domain in your business account. Upon final milestone settlement, the full source repository and deployment documentation are transferred directly to you.',
  },
] as const;

export default function EnHomePage() {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let alive = true;
    let revert: (() => void) | null = null;

    const cancelInteract = onFirstInteraction(() => {
      void loadGsap().then(({ gsap }) => {
        if (!alive || !pageRef.current) return;
        const mm = gsap.matchMedia();
        mm.add('(prefers-reduced-motion: no-preference)', () => {
          const ctx = gsap.context(() => {
            gsap.utils.toArray<HTMLElement>('.en-reveal').forEach((el) => {
              gsap.fromTo(
                el,
                { opacity: 0, y: 18 },
                {
                  opacity: 1,
                  y: 0,
                  duration: 0.55,
                  ease: 'power2.out',
                  scrollTrigger: {
                    trigger: el,
                    start: 'top 90%',
                    once: true,
                  },
                }
              );
            });
          }, pageRef);
          return () => ctx.revert();
        });
        revert = () => mm.revert();
      });
    });

    return () => {
      alive = false;
      cancelInteract();
      revert?.();
    };
  }, []);

  const commercialProjects = enVerifiedProjects.filter((p) => p.classification === 'Commercial Client');
  const institutionalProject = enVerifiedProjects.find(
    (p) => p.classification === 'Institutional / Academic Project'
  );
  const [leadCommercial, ...otherCommercial] = commercialProjects;

  return (
    <div ref={pageRef} className="bg-paper text-ink">
      {/* 1. HERO & DIRECT VALUE PROPOSITION */}
      <Hero
        eyebrow="Web by Aga · Global Web Development Studio"
        titleLead="Websites & Web Solutions"
        titleAccent="Built Around Your Business."
        subtitle="Professional websites and web solutions for businesses worldwide across all industries and sizes: solo owners, startups, SMEs, retail, food & beverage, hospitality, fashion, education, healthcare (subject to regulations), professional services, property, ecommerce, manufacturing, construction, logistics, and enterprises."
        primaryCta={{ label: 'Request a Project Quote', to: '/en/inquiry' }}
        secondaryCta={
          <Link
            to="/en/work"
            onClick={() => trackEvent('primary_cta_click', { label: 'View Selected Work', location: 'en-hero' })}
            className="inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-full border border-[#82c9d6]/45 bg-[#071e26]/85 px-7 text-sm font-semibold text-white transition-base hover:border-[#e7c37e]/75 hover:bg-[#0c2d38] active:scale-[0.98]"
          >
            View Selected Work
          </Link>
        }
      />

      {/* 2. SHORT FACTUAL TRUST STRIP */}
      <section className="border-b border-line bg-mist py-6">
        <Container>
          <ul className="grid gap-4 md:grid-cols-3">
            {trustFacts.map((fact) => {
              const Icon = fact.icon;
              return (
                <li key={fact.text} className="flex items-center gap-3 text-xs font-semibold text-ink sm:text-sm">
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-forest text-[#e7c37e]">
                    <Icon size={18} weight="duotone" aria-hidden="true" />
                  </span>
                  <span>{fact.text}</span>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      {/* 3. GLOBAL 10 SOLUTION CATEGORIES & FEATURED SCOPE BLUEPRINTS */}
      <section className="border-b border-line bg-paper py-14 sm:py-20">
        <Container>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-accent">
                10 Solution Categories by Business Need
              </p>
              <h2 className="font-display mt-2 text-balance text-3xl font-bold leading-[1.1] tracking-[-0.025em] text-ink sm:text-4xl">
                Built for businesses worldwide across all industries and sizes.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                Every website or web solution is scoped around your actual business goals, content, and workflow rather than restricted to any single industry.
              </p>
            </div>
            <Link
              to="/en/services"
              className="inline-flex min-h-11 shrink-0 items-center gap-1.5 whitespace-nowrap text-xs font-bold text-forest underline decoration-forest/35 hover:text-accent sm:text-sm"
            >
              Explore All 10 Solution Categories
              <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {enSolutionCategories.map((cat) => (
              <article
                key={cat.number}
                className="flex flex-col justify-between rounded-2xl border border-line bg-mist p-4 shadow-xs"
              >
                <div>
                  <span className="font-mono text-xs font-bold text-accent">{cat.number}</span>
                  <h3 className="font-display mt-1 text-base font-bold leading-snug text-ink">
                    {cat.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">{cat.fits}</p>
                </div>
                <p className="mt-3 border-t border-line pt-2 text-[11px] font-semibold text-forest">
                  {cat.scopeTrack}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-12 border-t border-line pt-10">
            <div className="max-w-2xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-accent">
                Featured Scope Blueprints &amp; Specialized Capabilities
              </p>
              <h3 className="font-display mt-2 text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
                Representative tracks inside our broader global offering.
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Industrial catalogs, equipment rentals, and B2B engineering sites are specialized capabilities alongside our general business, retail, hospitality, portfolio, and custom application work.
              </p>
            </div>

            <div className="mt-7 grid gap-6 md:grid-cols-2">
              {enServices.map((service) => (
                <article
                  key={service.slug}
                  className="en-reveal flex flex-col justify-between rounded-2xl border border-ink/14 bg-white p-6 shadow-soft transition-base hover:border-forest/40"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full bg-mist px-3 py-1 text-xs font-bold text-forest">
                        {service.startingPriceBadge}
                      </span>
                    </div>
                    <h4 className="font-display mt-3 text-2xl font-bold tracking-[-0.02em] text-ink">
                      {service.title}
                    </h4>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">{service.summary}</p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                    <Link
                      to={service.path}
                      className="inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-forest underline decoration-forest/35 hover:text-accent"
                    >
                      Scope &amp; Deliverables
                      <ArrowRight size={15} weight="bold" aria-hidden="true" />
                    </Link>
                    <Link
                      to={`/en/inquiry?service=${service.slug}`}
                      className="inline-flex min-h-11 items-center gap-1 text-xs font-semibold text-ink-muted hover:text-forest"
                    >
                      Request a Project Quote
                      <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 4. SELECTED COMMERCIAL CASE STUDIES */}
      <section className="border-b border-line bg-mist py-14 sm:py-20">
        <Container>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-accent">
                Verified Commercial Clients
              </p>
              <h2 className="font-display mt-2 text-balance text-3xl font-bold leading-[1.1] tracking-[-0.025em] text-ink sm:text-4xl">
                Selected client websites operating on live domains.
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                Factual build scope and verified technical stack only. No invented traffic, conversion, or revenue numbers.
              </p>
            </div>
            <Link
              to="/en/work"
              className="inline-flex min-h-11 shrink-0 items-center gap-1.5 whitespace-nowrap text-xs font-bold text-forest underline decoration-forest/35 hover:text-accent sm:text-sm"
            >
              Read Full Case Studies
              <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
            </Link>
          </div>

          {leadCommercial && (
            <div className="mt-10 grid gap-6 lg:grid-cols-12">
              <article className="en-reveal flex flex-col overflow-hidden rounded-2xl border border-ink/14 bg-white shadow-soft lg:col-span-7">
                <div className="border-b border-line bg-paper p-3">
                  <div className="overflow-hidden rounded-xl border border-line">
                    <img
                      src={leadCommercial.image}
                      alt={`Screenshot of live commercial client website ${leadCommercial.title}`}
                      width={1200}
                      height={750}
                      decoding="async"
                      className="aspect-[16/10] w-full object-cover object-top"
                    />
                  </div>
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-bold text-accent">{leadCommercial.classification}</span>
                      <span className="font-mono text-ink-muted">{leadCommercial.domainLabel}</span>
                    </div>
                    <h3 className="font-display mt-2 text-2xl font-bold text-ink">{leadCommercial.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">{leadCommercial.workCompleted}</p>
                  </div>
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {leadCommercial.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-line bg-mist px-2.5 py-0.5 text-[11px] font-semibold text-forest"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <a
                      href={leadCommercial.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-1.5 text-xs font-bold text-forest underline decoration-forest/35 hover:text-accent"
                    >
                      Visit Live Site
                      <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>

              <div className="flex flex-col gap-5 lg:col-span-5">
                {otherCommercial.map((proj) => (
                  <article
                    key={proj.id}
                    className="en-reveal flex flex-1 flex-col justify-between rounded-2xl border border-ink/14 bg-white p-5 shadow-soft"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="font-bold text-accent">{proj.classification}</span>
                        <span className="font-mono text-ink-muted">{proj.domainLabel}</span>
                      </div>
                      <h3 className="font-display mt-1.5 text-lg font-bold text-ink">{proj.title}</h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-ink-muted sm:text-[13px]">
                        {proj.purpose}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {proj.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-line bg-mist px-2 py-0.5 text-[10px] font-semibold text-forest"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="mt-4 flex items-center justify-between border-t border-line pt-3">
                      <span className="text-xs font-semibold text-forest">{proj.sector}</span>
                      <a
                        href={proj.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center gap-1 text-xs font-bold text-forest underline decoration-forest/35 hover:text-accent"
                      >
                        Open Live Site
                        <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* 5. INSTITUTIONAL WORK CLEARLY SEPARATED */}
          {institutionalProject && (
            <div className="en-reveal mt-10 rounded-2xl border border-forest/20 bg-white p-6 shadow-soft sm:p-7">
              <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-4">
                  <div className="overflow-hidden rounded-xl border border-line bg-mist">
                    <img
                      src={institutionalProject.image}
                      alt={`Institutional portal screenshot ${institutionalProject.title}`}
                      width={1200}
                      height={750}
                      decoding="async"
                      className="aspect-[16/10] w-full object-cover object-top"
                    />
                  </div>
                </div>
                <div className="lg:col-span-8">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-mist px-3 py-1 font-bold text-forest">
                      <GraduationCap size={14} weight="bold" aria-hidden="true" />
                      {institutionalProject.classification}
                    </span>
                    <span className="font-mono text-ink-muted">{institutionalProject.domainLabel}</span>
                  </div>
                  <h3 className="font-display mt-2 text-xl font-bold text-ink sm:text-2xl">
                    {institutionalProject.title}: Custom Web Application Reference
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {institutionalProject.purpose} {institutionalProject.technicalConsideration}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {institutionalProject.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-line bg-mist px-2.5 py-0.5 text-[11px] font-semibold text-forest"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <a
                      href={institutionalProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-1.5 text-xs font-bold text-forest underline decoration-forest/35 hover:text-accent"
                    >
                      Inspect Portal ({institutionalProject.domainLabel})
                      <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}
        </Container>
      </section>

      {/* 6. INTERACTIVE CONCEPT DEMONSTRATIONS CLEARLY LABELED */}
      <section className="border-b border-line bg-paper py-14 sm:py-20">
        <Container>
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-accent">
              <Flask size={14} weight="fill" aria-hidden="true" />
              Interactive Studio Prototypes
            </p>
            <h2 className="font-display mt-2 text-balance text-3xl font-bold leading-[1.1] tracking-[-0.025em] text-ink sm:text-4xl">
              Explore specialized interactive capability demos.
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
              These three specialized B2B, rental, and contractor prototypes show examples of catalog search, filtering, and quote-brief capabilities within our broader cross-industry service offering. All use illustrative sample data and are not commercial client projects.
            </p>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {enConceptDemos.map((concept) => (
              <article
                key={concept.id}
                className="en-reveal flex flex-col justify-between overflow-hidden rounded-2xl border border-ink/14 bg-white shadow-soft"
              >
                <div>
                  <div className="aspect-[16/10] w-full overflow-hidden border-b border-line bg-mist">
                    <img
                      src={concept.image}
                      alt={`${concept.title} concept demonstration`}
                      width={1200}
                      height={750}
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <p className="text-[11px] font-bold uppercase tracking-wide text-accent">
                      {concept.classification}
                    </p>
                    <h3 className="font-display mt-1.5 text-lg font-bold text-ink">{concept.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-muted sm:text-[13px]">
                      {concept.summary}
                    </p>
                  </div>
                </div>
                <div className="px-5 pb-5">
                  <Link
                    to={concept.demoPath}
                    className="inline-flex min-h-11 items-center gap-1.5 text-xs font-bold text-forest underline decoration-forest/35 hover:text-accent"
                  >
                    Launch Interactive Demo
                    <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* 7. HOW PROJECTS WORK */}
      <section className="border-b border-white/10 bg-forest py-14 text-white sm:py-20">
        <Container>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#e7c37e]">
                Project Workflow
              </p>
              <h2 className="font-display mt-2 text-balance text-3xl font-bold leading-[1.1] tracking-[-0.025em] text-white sm:text-4xl">
                Six steps from WhatsApp inquiry to code handover.
              </h2>
            </div>
            <Link
              to="/en/process"
              className="inline-flex min-h-11 shrink-0 items-center gap-1.5 whitespace-nowrap text-xs font-bold text-[#e7c37e] underline decoration-[#e7c37e]/45 hover:text-white sm:text-sm"
            >
              Read Full Process &amp; Warranty
              <ArrowRight size={14} weight="bold" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {enProcessWorkflow.map((stage) => (
              <article
                key={stage.step}
                className="en-reveal rounded-2xl border border-white/14 bg-[#06181e]/75 p-6"
              >
                <span className="font-mono text-xs font-bold text-[#e7c37e]">Step {stage.step}</span>
                <h3 className="font-display mt-2 text-xl font-bold text-white">{stage.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-white/80 sm:text-[13px]">{stage.summary}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* 8. STARTING-PRICE OVERVIEW */}
      <section className="border-b border-line bg-mist py-14 sm:py-20">
        <Container>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-accent">
                Introductory Starting Prices · Written SOW Before Deposit
              </p>
              <h2 className="font-display mt-2 text-balance text-3xl font-bold leading-[1.1] tracking-[-0.025em] text-ink sm:text-4xl">
                Scope-bounded USD starting pricing with clear caps.
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                Every tier has explicit page, product, unit, and revision limits scoped around your business needs. Custom quotes are confirmed in writing prior to any deposit.
              </p>
            </div>
            <Link
              to="/en/pricing"
              className="inline-flex min-h-11 shrink-0 items-center gap-1.5 whitespace-nowrap text-xs font-bold text-forest underline decoration-forest/35 hover:text-accent sm:text-sm"
            >
              See Full Scope Breakdown
              <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {enPricingTiers.map((tier) => (
              <article
                key={tier.id}
                className="flex flex-col justify-between rounded-2xl border border-ink/14 bg-white p-5 shadow-soft"
              >
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-forest">{tier.priceStatus}</p>
                  <p className="font-display mt-2 text-3xl font-bold text-ink">{tier.startingPrice}</p>
                  <h3 className="font-display mt-1.5 text-base font-bold text-ink">{tier.name}</h3>
                  <ul className="mt-3 space-y-1.5 border-t border-line pt-3 text-xs text-ink-muted">
                    {tier.deliverables.slice(0, 3).map((d) => (
                      <li key={d} className="flex items-start gap-1.5">
                        <CheckCircle size={14} weight="fill" className="mt-0.5 shrink-0 text-forest" aria-hidden="true" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to={`/en/inquiry?service=${tier.serviceSlug}`}
                  onClick={() =>
                    trackEvent('pricing_cta_click', { label: tier.name, service: tier.serviceSlug })
                  }
                  className="mt-5 inline-flex min-h-11 w-full items-center justify-center whitespace-nowrap rounded-full bg-forest px-4 text-xs font-bold text-white transition-base hover:bg-forest-soft"
                >
                  Request a Project Quote
                </Link>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* 9. SHORT FAQ */}
      <section className="border-b border-line bg-paper py-14 sm:py-18">
        <Container className="max-w-4xl">
          <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
            Common Questions Before Starting
          </h2>
          <div className="mt-6 border-t border-line">
            {homeFaqs.map((faq) => (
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
        </Container>
      </section>

      {/* 10. FINAL INQUIRY CTA */}
      <EnContactBand />
    </div>
  );
}
