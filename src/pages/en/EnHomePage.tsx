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
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { EnContactBand } from '../../components/sections/EnContactBand';
import { Hero } from '../../components/sections/Hero';
import { BrowserFrame, PhoneFrame } from '../../components/ui/DeviceFrames';
import { Container } from '../../components/ui/Container';
import { EnSolutionGrid } from '../../components/ui/EnSolutionGrid';
import { Reveal } from '../../components/ui/MotionPrimitives';
import { StaticVsCustomDiagram, WorkflowProcessDiagram } from '../../components/ui/VisualDiagrams';
import { enPricingTiers } from '../../data/en/pricing';
import { enServices } from '../../data/en/services';
import { enConceptDemos, enSite, enVerifiedProjects } from '../../data/en/site';
import { trackEvent } from '../../lib/analytics';

type PortfolioTab = 'commercial' | 'institutional' | 'concepts';

const trustFacts = [
  {
    icon: Code,
    text: `Direct work with ${enSite.developer} · Indonesia (UTC+7), async remote delivery worldwide`,
  },
  {
    icon: Compass,
    text: 'Written scope, USD starting prices, and manual milestone billing (no instant checkout)',
  },
  {
    icon: ShieldCheck,
    text: 'Client-owned domain, full source code handover, and 14-day scope bug-fix window',
  },
] as const;

interface GoalPathway {
  readonly id: string;
  readonly goal: string;
  readonly serviceName: string;
  readonly startingPrice: string;
  readonly problem: string;
  readonly customerOutcome: string;
  readonly included: string;
  readonly exclusion: string;
  readonly demoLabel: string;
  readonly demoPath: string;
  readonly inquiryService: string;
}

const goalPathways: readonly GoalPathway[] = [
  {
    id: 'presence',
    goal: 'Establish a credible online presence',
    serviceName: 'Business Launch Website',
    startingPrice: '$350',
    problem: 'Customers cannot quickly tell what you offer, where you operate, or how to reach you.',
    customerOutcome: 'Visitors read your core offer on desktop or phone and send an inquiry in one tap.',
    included: '1 focused page (up to 6 sections), responsive build, basic SEO metadata, 2 minor revision rounds.',
    exclusion: 'Excludes multi-page sites, user logins, CMS admin panels, and online checkout.',
    demoLabel: 'Preview Saffron & Hearth Bistro Demo',
    demoPath: '/en/demos/restaurant-bistro',
    inquiryService: 'business-websites',
  },
  {
    id: 'growth',
    goal: 'Explain company services & completed work',
    serviceName: 'Business Growth Website',
    startingPrice: '$750',
    problem: 'A single page is too cramped to present multiple services, company background, and past projects.',
    customerOutcome: 'Buyers review services, inspect project proof, and submit a structured project brief.',
    included: 'Up to 5 static pages, up to 12 portfolio items, structured inquiry handoff, 3 minor revision rounds.',
    exclusion: 'Excludes dynamic database portals, multi-user accounts, and automated booking locks.',
    demoLabel: 'Preview Pilar Engineering Demo',
    demoPath: '/en/demos/contractor',
    inquiryService: 'business-websites',
  },
  {
    id: 'catalog',
    goal: 'Show searchable products & collect quote requests',
    serviceName: 'Industrial Catalog & RFQ',
    startingPrice: '$1,100',
    problem: 'Buyers waste time asking for PDFs, SKU specs, and model lists over scattered messages.',
    customerOutcome: 'Visitors filter products by category or SKU, check specifications, and build a quote list.',
    included: 'Up to 5 pages, max 25 SKUs in 5 categories, search & filters, RFQ shortlist builder, 3 revision rounds.',
    exclusion: 'Not an online shopping cart with live payment checkout or ERP stock synchronization.',
    demoLabel: 'Preview Prima Industrial Supply Demo',
    demoPath: '/en/demos/industrial-catalog',
    inquiryService: 'industrial-product-catalogs',
  },
  {
    id: 'rental',
    goal: 'Showcase equipment fleet & rental terms',
    serviceName: 'Equipment Rental Website',
    startingPrice: '$1,000',
    problem: 'Renters repeatedly ask for machine specs, minimum hire terms, and unit availability.',
    customerOutcome: 'Customers compare equipment specs, review hire terms, and send a manual availability inquiry.',
    included: 'Up to 5 pages, max 20 units across 4 categories, specification cards, availability inquiry flow.',
    exclusion: 'Manual confirmation only; excludes automated live calendar locking or payment deposits.',
    demoLabel: 'Preview Apex Heavy Fleet Demo',
    demoPath: '/en/demos/equipment-rental',
    inquiryService: 'equipment-rental-websites',
  },
  {
    id: 'custom',
    goal: 'Manage logins, live bookings, or custom workflows',
    serviceName: 'Custom Business Web Application',
    startingPrice: 'From $2,500',
    problem: 'Static pages cannot handle staff accounts, relational databases, live slot locking, or internal ops.',
    customerOutcome: 'Your team or customers log in to manage structured records, bookings, or orders reliably.',
    included: 'Bounded MVP scoped in a written SOW (auth, database schema, core workflow, staging QA, code handover).',
    exclusion: '$2,500 covers a tightly scoped MVP only; complex multi-role portals or third-party ERP integrations are quoted separately.',
    demoLabel: 'Inspect Process & SOW Scope',
    demoPath: '/en/process',
    inquiryService: 'custom-business-web-applications',
  },
];

const homeFaqs = [
  {
    q: 'Why work directly with one developer instead of a multi-layer agency?',
    a: 'You speak directly with me from planning through final source code handover. There are no account managers, recurring studio retainers, or hidden layers of outsourcing.',
  },
  {
    q: 'Are the listed USD figures final quotes for unlimited pages?',
    a: 'No. The USD amounts shown here ($350 to From $2,500) are starting prices with defined page, SKU, equipment unit, and revision limits. Every project gets a written scope quote before you pay a deposit.',
  },
  {
    q: 'Which industries and countries do you work with?',
    a: 'I work remotely from Indonesia with businesses worldwide across industries and sizes, including solo owners, retail shops, restaurants, hospitality venues, consultants, contractors, suppliers, and teams needing custom web software.',
  },
  {
    q: 'Do you build both simple business websites and custom web applications?',
    a: 'Yes. Profiles, landing pages, menus, portfolios, product catalogs, and rental showcases run on fast static hosting without mandatory monthly fees. Logins, live booking locks, ecommerce checkouts, and SQL databases are scoped separately under Custom Business Web Applications.',
  },
  {
    q: 'Who owns the domain name and source code once launched?',
    a: 'Your business registers and owns its domain directly. Upon final balance settlement, I transfer the complete source repository and handover notes straight to you.',
  },
] as const;

export default function EnHomePage() {
  const [portfolioTab, setPortfolioTab] = useState<PortfolioTab>('commercial');
  const [activeGoalId, setActiveGoalId] = useState<string>(goalPathways[0]!.id);
  const activeGoal = goalPathways.find((g) => g.id === activeGoalId) ?? goalPathways[0]!;
  const commercialProjects = enVerifiedProjects.filter((p) => p.classification === 'Commercial Client');
  const institutionalProject = enVerifiedProjects.find(
    (p) => p.classification === 'Institutional / Academic Project'
  );
  const [selectedClientIdx, setSelectedClientIdx] = useState(0);
  const activeCommercial = commercialProjects[selectedClientIdx] ?? commercialProjects[0];

  const fixedTiers = enPricingTiers.filter((t) => t.id !== 'en-custom-app');
  const customTier = enPricingTiers.find((t) => t.id === 'en-custom-app');

  return (
    <div className="bg-paper text-ink">
      {/* 1. HERO & DIRECT VALUE PROPOSITION */}
      <Hero
        eyebrow="Web by Aga · Independent Web Studio · Indonesia (UTC+7) · Worldwide"
        titleLead="A website that makes your business"
        titleAccent="easier to understand, trust, and contact."
        subtitle={enSite.subheadline}
        primaryCta={{ label: 'Explore Solutions', to: '/#solutions' }}
        secondaryCta={
          <Link
            to="/en/inquiry"
            onClick={() => trackEvent('primary_cta_click', { label: 'Request a Project Quote', location: 'en-hero' })}
            className="inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-full border border-[#82c9d6]/45 bg-[#071e26]/85 px-7 text-sm font-semibold text-white transition-base hover:border-[#e7c37e]/75 hover:bg-[#0c2d38] active:scale-[0.98]"
          >
            Request a Project Quote
          </Link>
        }
      />

      {/* 2. SHORT FACTUAL TRUST STRIP */}
      <section className="border-b border-line bg-mist py-6">
        <Container>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <ul className="grid flex-1 gap-4 md:grid-cols-3">
              {trustFacts.map((fact) => {
                const Icon = fact.icon;
                return (
                  <li key={fact.text} className="flex items-center gap-3 text-xs font-semibold text-ink sm:text-sm">
                    <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-forest text-[#e7c37e]">
                      <Icon size={20} weight="bold" aria-hidden="true" />
                    </span>
                    <span>{fact.text}</span>
                  </li>
                );
              })}
            </ul>
            <Link
              to="/en/work"
              className="inline-flex min-h-10 shrink-0 items-center gap-1.5 text-xs font-bold text-forest underline decoration-forest/35 hover:text-accent sm:text-sm"
            >
              View Verified Work
              <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
            </Link>
          </div>
        </Container>
      </section>

      {/* 3. PROBLEM-BASED SOLUTION DISCOVERY & 10 CATEGORIES */}
      <section id="solutions" className="border-b border-line bg-paper py-14 sm:py-20">
        <Container>
          {/* Plain-English Business Goal Finder (No Technical Jargon Needed) */}
          <div className="mb-14 rounded-2xl border border-forest/18 bg-white p-5 shadow-soft sm:p-7">
            <div className="max-w-2xl">
              <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
                Start from what your business needs, not technical jargon
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-ink-muted sm:text-sm">
                Pick the goal closest to your situation to see the matching website track, starting USD price, included scope, and clear boundaries.
              </p>
            </div>

            <div role="tablist" aria-label="Choose your business goal" className="mt-5 flex flex-wrap gap-2">
              {goalPathways.map((item) => {
                const active = item.id === activeGoal.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveGoalId(item.id)}
                    className={`min-h-11 rounded-xl px-4 text-left text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest sm:text-sm ${
                      active
                        ? 'bg-forest text-white'
                        : 'border border-line bg-mist/60 text-ink hover:border-forest'
                    }`}
                  >
                    {item.goal}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 grid gap-6 rounded-xl border border-line bg-mist/55 p-5 lg:grid-cols-12 lg:items-center">
              <div className="space-y-2.5 lg:col-span-8">
                <div className="flex flex-wrap items-baseline gap-3">
                  <h3 className="font-display text-xl font-bold text-ink">{activeGoal.serviceName}</h3>
                  <span className="font-display text-lg font-bold text-forest tabular-nums">
                    {activeGoal.startingPrice}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-ink sm:text-sm">
                  <strong>Problem solved:</strong> {activeGoal.problem}
                </p>
                <p className="text-xs leading-relaxed text-ink-muted sm:text-sm">
                  <strong className="text-ink">What visitors can do:</strong> {activeGoal.customerOutcome}
                </p>
                <p className="text-xs leading-relaxed text-ink-muted sm:text-sm">
                  <strong className="text-ink">Included:</strong> {activeGoal.included}
                </p>
                <p className="text-xs leading-relaxed text-accent">
                  <strong>Boundary:</strong> {activeGoal.exclusion}
                </p>
              </div>
              <div className="flex flex-col gap-2.5 lg:col-span-4">
                <Link
                  to={`/en/inquiry?service=${activeGoal.inquiryService}`}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-forest px-4 text-xs font-bold text-white transition-colors hover:bg-forest-soft sm:text-sm"
                >
                  Request a Project Quote
                  <ArrowRight size={15} weight="bold" aria-hidden="true" />
                </Link>
                <Link
                  to={activeGoal.demoPath}
                  className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-forest/25 bg-white px-4 text-xs font-semibold text-forest transition-colors hover:border-forest"
                >
                  {activeGoal.demoLabel}
                  <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:sticky lg:top-24 lg:col-span-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-accent">
                10 Solution Categories
              </p>
              <h2 className="font-display mt-2 text-balance text-3xl font-bold leading-[1.08] tracking-[-0.025em] text-ink sm:text-4xl">
                Built around how your business operates.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-[15px]">
                Every website is scoped around your goals, content, and customer workflow, rather than forced into one narrow industry template.
              </p>
              <Link
                to="/en/services"
                className="mt-6 inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-forest underline decoration-forest/35 hover:text-accent"
              >
                Explore all 10 business categories
                <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
              </Link>
            </div>

            <div className="lg:col-span-8">
              <EnSolutionGrid cardTone="mist" />
            </div>
          </div>

          <Reveal className="mt-14 border-t border-line pt-12">
            <div className="max-w-2xl">
              <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
                Detailed scope guides across common project types
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Inspect exact deliverables, maximum page/item caps, and exclusions across each core build track before requesting a quote.
              </p>
            </div>

            <div className="mt-7 grid gap-5 md:grid-cols-2">
              {enServices.map((service) => (
                <article
                  key={service.slug}
                  className="flex flex-col justify-between rounded-2xl border border-ink/14 bg-white p-6 shadow-soft transition-base hover:border-forest/40"
                >
                  <div>
                    <span className="inline-block rounded-full bg-mist px-3 py-1 text-xs font-bold text-forest">
                      {service.startingPriceBadge}
                    </span>
                    <h4 className="font-display mt-3 text-xl font-bold tracking-[-0.02em] text-ink sm:text-2xl">
                      {service.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">{service.summary}</p>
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
          </Reveal>
        </Container>
      </section>

      {/* 4. SELECTED PORTFOLIO WITH DESKTOP + MOBILE LIVE CAPTURES (MATCHING REF 03) */}
      <section className="border-b border-line bg-mist py-14 sm:py-20">
        <Container>
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <h2 className="font-display text-balance text-3xl font-bold leading-[1.08] tracking-[-0.025em] text-ink sm:text-4xl">
                Built for Clarity &amp; Real Inquiries
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                Commercial client websites, institutional academic work, and interactive concept demos are separated transparently. No invented traffic or conversion figures.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter portfolio classification"
              className="flex flex-wrap gap-2"
            >
              {(
                [
                  { id: 'commercial', label: 'Client Websites' },
                  { id: 'institutional', label: 'Institutional Project' },
                  { id: 'concepts', label: 'Concept Demos' },
                ] as const
              ).map((tab) => {
                const active = portfolioTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setPortfolioTab(tab.id)}
                    className={`min-h-11 rounded-full px-4 text-xs font-bold transition-base ${
                      active
                        ? 'bg-forest text-white shadow-xs'
                        : 'border border-line bg-white text-ink-muted hover:border-forest hover:text-ink'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {portfolioTab === 'commercial' && activeCommercial && (
            <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="relative pb-6 lg:col-span-7">
                <div className="w-[90%] sm:w-[88%]">
                  <BrowserFrame
                    src={activeCommercial.image}
                    alt={`Desktop screenshot of live commercial client website ${activeCommercial.title}`}
                  />
                </div>
                {activeCommercial.mobileImage && (
                  <div className="absolute bottom-0 right-0 w-[26%] max-w-[148px]">
                    <PhoneFrame
                      src={activeCommercial.mobileImage}
                      alt={`Mobile view of ${activeCommercial.title}`}
                    />
                  </div>
                )}
              </div>

              <div className="flex flex-col justify-between gap-6 lg:col-span-5">
                <div>
                  <p className="font-mono text-xs font-semibold text-accent">
                    {activeCommercial.classification} · {activeCommercial.domainLabel}
                  </p>
                  <h3 className="font-display mt-2 text-2xl font-bold text-ink sm:text-3xl">
                    {activeCommercial.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {activeCommercial.clientNeed} {activeCommercial.workCompleted}
                  </p>
                  <p className="mt-3 text-xs font-semibold text-forest">
                    {activeCommercial.sector} · {activeCommercial.stack.join(' · ')}
                  </p>
                </div>

                <div className="space-y-2.5">
                  {commercialProjects.map((proj, idx) => {
                    const selected = idx === selectedClientIdx;
                    return (
                      <button
                        key={proj.id}
                        type="button"
                        onClick={() => setSelectedClientIdx(idx)}
                        className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left transition-base ${
                          selected
                            ? 'border-forest bg-white shadow-soft'
                            : 'border-line bg-paper/75 hover:border-forest/40 hover:bg-white'
                        }`}
                      >
                        <div>
                          <p className="font-display text-sm font-bold text-ink">{proj.title}</p>
                          <p className="text-xs text-ink-muted">{proj.sector}</p>
                        </div>
                        <span className="font-mono text-[11px] font-semibold text-forest">
                          {proj.domainLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href={activeCommercial.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-forest px-5 text-xs font-bold text-white transition-base hover:bg-forest-soft"
                  >
                    Visit {activeCommercial.domainLabel}
                    <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
                  </a>
                  <Link
                    to="/en/work"
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-forest/25 bg-white px-5 text-xs font-bold text-forest transition-base hover:border-forest"
                  >
                    Read All Case Studies
                    <ArrowRight size={14} weight="bold" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          )}

          {portfolioTab === 'institutional' && institutionalProject && (
            <div className="mt-10 rounded-2xl border border-forest/20 bg-white p-6 shadow-soft sm:p-8">
              <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                <div className="relative pb-5 lg:col-span-6">
                  <div className="w-[88%]">
                    <BrowserFrame
                      src={institutionalProject.image}
                      alt={`Institutional portal screenshot ${institutionalProject.title}`}
                    />
                  </div>
                  {institutionalProject.mobileImage && (
                    <div className="absolute bottom-0 right-0 w-[25%] max-w-[132px]">
                      <PhoneFrame
                        src={institutionalProject.mobileImage}
                        alt={`Mobile view of ${institutionalProject.title}`}
                      />
                    </div>
                  )}
                </div>
                <div className="lg:col-span-6">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-mist px-3 py-1 text-xs font-bold text-forest">
                    <GraduationCap size={15} weight="bold" aria-hidden="true" />
                    {institutionalProject.classification}
                  </span>
                  <h3 className="font-display mt-3 text-2xl font-bold text-ink sm:text-3xl">
                    {institutionalProject.title}: Database Web Application Reference
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {institutionalProject.purpose} {institutionalProject.technicalConsideration}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {institutionalProject.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-line bg-mist px-3 py-1 text-xs font-semibold text-forest"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={institutionalProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-forest px-5 text-xs font-bold text-white hover:bg-forest-soft"
                    >
                      Inspect Portal ({institutionalProject.domainLabel})
                      <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
                    </a>
                    <Link
                      to="/en/work"
                      className="inline-flex min-h-11 items-center gap-1.5 text-xs font-bold text-forest underline hover:text-accent"
                    >
                      Full Institutional Details
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}

          {portfolioTab === 'concepts' && (
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {enConceptDemos.map((concept) => (
                <article
                  key={concept.id}
                  className="flex flex-col justify-between overflow-hidden rounded-2xl border border-ink/14 bg-white shadow-soft"
                >
                  <div>
                    <div className="aspect-[16/10] w-full overflow-hidden border-b border-line bg-paper">
                      <img
                        src={concept.image}
                        alt={`${concept.title} concept demonstration`}
                        width={1200}
                        height={750}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="p-5">
                      <p className="text-[11px] font-bold uppercase tracking-wide text-accent">
                        Concept Demo · Sample Data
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
          )}
        </Container>
      </section>

      {/* 5. INTERACTIVE CONCEPT DEMONSTRATIONS BAR (ALWAYS ACCESSIBLE DIRECTLY) */}
      <section className="border-b border-line bg-paper py-12 sm:py-16">
        <Container>
          <div className="max-w-2xl">
            <h2 className="font-display text-balance text-2xl font-bold leading-[1.1] tracking-[-0.025em] text-ink sm:text-3xl">
              Try interactive concept prototypes by sector
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              Five interactive demos covering F&amp;B hospitality, retail fashion, industrial SKU catalogs, equipment rentals, and engineering contractors. All use clearly labeled sample data.
            </p>
          </div>

          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {enConceptDemos.map((concept) => (
              <Link
                key={concept.id}
                to={concept.demoPath}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-line bg-white transition-base hover:border-forest/45"
              >
                <div>
                  <div className="aspect-[16/10] w-full overflow-hidden border-b border-line bg-mist">
                    <img
                      src={concept.image}
                      alt={`${concept.title} concept demo preview`}
                      width={640}
                      height={400}
                      loading="eager"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-4">
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-accent">
                      <Flask size={12} weight="bold" aria-hidden="true" />
                      Demo Sample
                    </span>
                    <h3 className="font-display mt-1 text-sm font-bold text-ink group-hover:text-forest">
                      {concept.title}
                    </h3>
                  </div>
                </div>
                <div className="flex items-center justify-between border-t border-line px-4 py-2.5 text-xs font-bold text-forest">
                  <span>Open Demo</span>
                  <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* 6. WORKFLOW & ARCHITECTURE SCHEMATIC (MATCHING REF 04) */}
      <section className="border-b border-white/10 bg-forest py-14 text-white sm:py-20">
        <Container className="space-y-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-balance text-3xl font-bold leading-[1.08] tracking-[-0.025em] text-white sm:text-4xl">
              How a project moves from message to launch
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-white/80">
              Work directly with developer Muhammad Aga Putra from initial WhatsApp brief through full source code handover.
            </p>
          </div>

          <WorkflowProcessDiagram lang="en" />
          <StaticVsCustomDiagram lang="en" />

          <div>
            <Link
              to="/en/process"
              className="inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-[#e7c37e] underline decoration-[#e7c37e]/45 hover:text-white"
            >
              Inspect full process timeline, milestones, and 14-day warranty terms
              <ArrowRight size={15} weight="bold" aria-hidden="true" />
            </Link>
          </div>
        </Container>
      </section>

      {/* 7. ASYMMETRIC PRICING OVERVIEW (MATCHING REF 05) */}
      <section className="border-b border-line bg-paper py-14 sm:py-20">
        <Container>
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-accent">
              Transparent Investment
            </p>
            <h2 className="font-display mt-2 text-balance text-3xl font-bold leading-[1.08] tracking-[-0.025em] text-ink sm:text-4xl">
              Clear USD starting prices, zero hidden fees.
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
              Fixed-scope static websites cover exact page, SKU, unit, and revision limits. Custom web applications are quoted from a written technical specification.
            </p>
          </div>

          <div className="mt-9 grid gap-6 lg:grid-cols-12 lg:items-stretch">
            <div className="space-y-3.5 lg:col-span-7">
              {fixedTiers.map((tier) => (
                <article
                  key={tier.id}
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-line bg-mist/70 p-5 transition-base hover:border-forest/35 sm:flex-row sm:items-center"
                >
                  <div className="min-w-0">
                    <h3 className="font-display text-lg font-bold text-ink">{tier.name}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-ink-muted sm:text-[13px]">
                      {tier.deliverables[0]} · {tier.deliverables[1]}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center justify-between gap-4 sm:justify-end">
                    <span className="font-display text-2xl font-bold tabular-nums text-ink sm:text-3xl">
                      {tier.startingPrice}
                    </span>
                    <Link
                      to={`/en/inquiry?service=${tier.serviceSlug}`}
                      onClick={() =>
                        trackEvent('pricing_cta_click', { label: tier.name, service: tier.serviceSlug })
                      }
                      className="inline-flex min-h-10 items-center gap-1 rounded-full bg-forest px-4 text-xs font-bold text-white hover:bg-forest-soft"
                    >
                      Quote
                      <ArrowRight size={13} weight="bold" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            {customTier && (
              <aside className="flex flex-col justify-between rounded-2xl border border-[#0a343f] bg-[#0a343f] p-6 text-white shadow-soft sm:p-7 lg:col-span-5">
                <div>
                  <span className="inline-block rounded-full border border-[#e7c37e]/45 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#e7c37e]">
                    {customTier.modelType}
                  </span>
                  <h3 className="font-display mt-4 text-2xl font-bold text-white">{customTier.name}</h3>
                  <p className="font-display mt-2 text-3xl font-bold text-[#e7c37e]">
                    {customTier.startingPrice}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-white/80">
                    {customTier.summary}
                  </p>
                  <ul className="mt-5 space-y-2.5 border-t border-white/15 pt-4 text-xs text-white/90 sm:text-[13px]">
                    {customTier.deliverables.slice(0, 3).map((d) => (
                      <li key={d} className="flex items-start gap-2">
                        <CheckCircle size={16} weight="bold" className="mt-0.5 shrink-0 text-[#e7c37e]" aria-hidden="true" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to={`/en/inquiry?service=${customTier.serviceSlug}`}
                  onClick={() =>
                    trackEvent('pricing_cta_click', {
                      label: customTier.name,
                      service: customTier.serviceSlug,
                    })
                  }
                  className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#e7c37e] px-5 text-sm font-bold text-[#06181e] transition-base hover:bg-[#f0d195]"
                >
                  Request Written Spec
                  <ArrowRight size={15} weight="bold" aria-hidden="true" />
                </Link>
              </aside>
            )}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-xs text-ink-muted sm:text-sm">
            <p>USD figures are starting prices. Final scope, manual milestone schedule, and accepted transfer methods are confirmed in writing before kickoff (no instant checkout).</p>
            <Link
              to="/en/pricing"
              className="inline-flex items-center gap-1 font-bold text-forest underline decoration-forest/35 hover:text-accent"
            >
              See full scope &amp; exclusions breakdown
              <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
            </Link>
          </div>
        </Container>
      </section>

      {/* 8. SHORT FAQ */}
      <section className="border-b border-line bg-mist py-14 sm:py-16">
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

      {/* 9. FINAL INQUIRY CTA */}
      <EnContactBand />
    </div>
  );
}
