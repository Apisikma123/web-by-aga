import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle,
  Code,
  Compass,
  Flask,
  GraduationCap,
  MapPin,
  Plus,
  ShieldCheck,
  WhatsappLogo,
} from '@phosphor-icons/react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BeforeAfterComparison } from '../../components/sections/BeforeAfterComparison';
import { EnContactBand } from '../../components/sections/EnContactBand';
import { Hero } from '../../components/sections/Hero';
import { GoogleReviewRequestCard } from '../../components/ui/BusinessQrCard';
import { BrowserFrame, PhoneFrame } from '../../components/ui/DeviceFrames';
import { Container } from '../../components/ui/Container';
import { EnSolutionGrid } from '../../components/ui/EnSolutionGrid';
import { Reveal } from '../../components/ui/MotionPrimitives';
import { StaticVsCustomDiagram, WorkflowProcessDiagram } from '../../components/ui/VisualDiagrams';
import { WhatsAppLink } from '../../components/ui/WhatsAppLink';
import { enPricingTiers } from '../../data/en/pricing';
import { businessGoals } from '../../data/en/goals';
import { enServices } from '../../data/en/services';
import { enConceptDemos, enHomeFaqs, enSite, enVerifiedProjects, enWaMessages } from '../../data/en/site';
import { trackEvent } from '../../lib/analytics';

type PortfolioTab = 'commercial' | 'institutional';

const trustFacts = [
  {
    icon: Code,
    text: `Direct work with ${enSite.developer} · Indonesia (UTC+7), async remote collaboration`,
  },
  {
    icon: Compass,
    text: 'Written scope, 50/50 split & 2–3 revisions · Domain/hosting billed separately',
  },
  {
    icon: ShieldCheck,
    text: 'Client-owned domain, full source code handover, and 14-day scope bug-fix window',
  },
] as const;

interface GoalPathwayPlaceholderRemoval { _unused?: never }
const _keep: GoalPathwayPlaceholderRemoval = {}; void _keep;

export default function EnHomePage() {
  const [portfolioTab, setPortfolioTab] = useState<PortfolioTab>('commercial');
  const [activeGoalId, setActiveGoalId] = useState<string>(businessGoals[0]!.id);
  const activeGoal = businessGoals.find((g) => g.id === activeGoalId) ?? businessGoals[0]!;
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
        eyebrow="Web by Aga · Independent Web Studio · Indonesia (UTC+7)"
        titleLead="A website that makes your business"
        titleAccent="easier to understand, trust, and contact."
        subtitle={enSite.subheadline}
        posterAlt="Web by Aga independent web studio background visual"
        primaryAction={
          <Link
            to="/en/inquiry"
            onClick={() => trackEvent('primary_cta_click', { label: 'Request a Project Quote', location: 'en-hero' })}
            className="inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#e7c37e] px-7 text-sm font-bold text-[#06181e] transition-base hover:bg-white active:scale-[0.98]"
          >
            Request a Project Quote
            <ArrowRight size={16} weight="bold" aria-hidden="true" />
          </Link>
        }
        secondaryCta={
          <WhatsAppLink
            message={enWaMessages.general}
            trackLabel="EN Hero Direct WhatsApp"
            trackLocation="en-hero"
            className="inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#82c9d6]/45 bg-[#071e26]/85 px-7 text-sm font-semibold text-white transition-base hover:border-[#e7c37e]/75 hover:bg-[#0c2d38] active:scale-[0.98]"
          >
            <WhatsappLogo size={16} weight="fill" aria-hidden="true" className="shrink-0 text-[#e7c37e]" />
            Chat on WhatsApp
          </WhatsAppLink>
        }
        marketNotice={
          <Link
            to="/id"
            hrefLang="id"
            className="inline-flex min-h-11 items-center gap-1 underline decoration-white/35 transition-base hover:text-[#e7c37e]"
          >
            Usaha di Indonesia? Buka Web by Aga versi Bahasa Indonesia
            <ArrowUpRight size={14} aria-hidden="true" />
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
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-forest/20 bg-white px-4 py-3 text-xs">
            <span className="inline-flex items-center gap-2 font-semibold text-ink">
              <MapPin size={16} weight="fill" className="shrink-0 text-accent" aria-hidden="true" />
              <span>Serving Indonesia &amp; Global Clients (Remote · UTC+7)</span>
            </span>
            <a
              href={enSite.googleBusinessUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-forest/25 bg-mist px-3.5 font-bold text-forest transition-base hover:border-forest hover:bg-forest hover:text-white"
            >
              <span>Open Google Business &amp; Maps Pin</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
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
              {businessGoals.map((item, idx) => {
                const active = item.id === activeGoal.id;
                return (
                  <button
                    key={item.id}
                    id={`goal-tab-${item.id}`}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-controls={`goal-panel-${item.id}`}
                    onClick={() => setActiveGoalId(item.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'ArrowRight') {
                        const next = businessGoals[(idx + 1) % businessGoals.length];
                        if (next) setActiveGoalId(next.id);
                      } else if (e.key === 'ArrowLeft') {
                        const prev = businessGoals[(idx - 1 + businessGoals.length) % businessGoals.length];
                        if (prev) setActiveGoalId(prev.id);
                      }
                    }}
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

            <div
              key={activeGoal.id}
              id={`goal-panel-${activeGoal.id}`}
              role="tabpanel"
              aria-labelledby={`goal-tab-${activeGoal.id}`}
              data-goal-id={activeGoal.id}
              className="mt-6 grid gap-6 rounded-xl border border-line bg-mist/55 p-5 lg:grid-cols-12 lg:items-start"
            >
              <div className="space-y-3 lg:col-span-8">
                <div className="flex flex-wrap items-baseline gap-3">
                  <h3 className="font-display text-xl font-bold text-ink">{activeGoal.serviceName}</h3>
                  <span className="font-display text-lg font-bold text-forest tabular-nums">
                    {activeGoal.startingPrice}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-ink sm:text-sm">
                  <strong>Problem addressed:</strong> {activeGoal.problem}
                </p>
                <p className="text-xs leading-relaxed text-ink-muted sm:text-sm">
                  <strong className="text-ink">Solution:</strong> {activeGoal.solutionSummary} {activeGoal.customerOutcome}
                </p>
                <div className="grid gap-4 border-t border-line pt-3 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-forest">Included Functionality</p>
                    <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs text-ink">
                      {activeGoal.includedFeatures.map((feat) => (
                        <li key={feat}>{feat}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-accent">Scope Boundaries</p>
                    <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs text-ink-muted">
                      {activeGoal.scopeBoundaries.map((bound) => (
                        <li key={bound}>{bound}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-2.5 lg:col-span-4">
                <Link
                  to={activeGoal.ctaHref}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-forest px-4 text-xs font-bold text-white transition-colors hover:bg-forest-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest sm:text-sm"
                >
                  {activeGoal.ctaLabel}
                  <ArrowRight size={15} weight="bold" aria-hidden="true" />
                </Link>
                <Link
                  to={activeGoal.demoDestination}
                  className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-forest/25 bg-white px-4 text-center text-xs font-semibold text-forest transition-colors hover:border-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
                >
                  {activeGoal.demoLinkLabel}
                  <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          <div className="mb-14">
            <div className="max-w-2xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-accent">
                4 Core Service Tracks
              </p>
              <h2 className="font-display mt-2 text-balance text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
                Focused scopes with clear page caps, deliverables, and starting prices
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Web by Aga focuses on four proven project architectures: business profiles, B2B product catalogs, equipment rental directories, and scoped custom web applications.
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
                    <h3 className="font-display mt-3 text-xl font-bold tracking-[-0.02em] text-ink sm:text-2xl">
                      {service.title}
                    </h3>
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
          </div>

          <div id="google-business" className="mb-14 rounded-2xl border border-forest/15 bg-mist/60 p-5 shadow-soft sm:p-8">
            <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
              <div className="min-w-0 lg:col-span-7">
                <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-accent">
                  <MapPin size={14} weight="bold" aria-hidden="true" />
                  OPTIONAL ADD-ON · GOOGLE REVIEWS EMBED — $59 (one-time setup)
                </p>
                <h2 className="font-display mt-2 text-balance text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
                  Show Verified Public Google Reviews on Your Website
                </h2>
                <p className="mt-2.5 max-w-[62ch] text-sm leading-relaxed text-ink-muted">
                  Integrate a simple supported public Google review embed or your verified Google review link and QR card into your website so prospects can verify real customer feedback before reaching out.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Link
                    to="/en/pricing#google-reviews-embed"
                    onClick={() =>
                      trackEvent('google_business_cta_click', {
                        label: 'Explore Google Reviews Embed',
                        location: 'en-home-reviews-embed',
                      })
                    }
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-forest px-5 py-2.5 text-center text-xs font-bold text-white transition-base hover:bg-forest-soft"
                  >
                    Explore Optional Add-Ons &amp; Calculator
                    <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
                  </Link>
                  <WhatsAppLink
                    message={enWaMessages.googleBusiness}
                    trackLabel="EN Google Reviews Embed WA CTA"
                    trackLocation="en-home-reviews-embed"
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-forest/25 bg-white px-5 py-2.5 text-center text-xs font-bold text-forest transition-base hover:border-forest"
                  >
                    <WhatsappLogo size={15} weight="bold" aria-hidden="true" />
                    Ask About Reviews Embed
                  </WhatsAppLink>
                </div>
              </div>

              <div className="min-w-0 rounded-xl border border-line bg-white p-4 sm:p-5 lg:col-span-5">
                <p className="text-xs font-bold uppercase tracking-wider text-forest">Included Add-On Scope ($59)</p>
                <ul className="mt-3 space-y-2 text-xs leading-relaxed text-ink">
                  {[
                    'Simple supported public Google review embed or verified Google review link & QR card.',
                    'Clean mobile-responsive placement integrated into your website layout.',
                    'Uses your verified Google Business Profile URL or supported embed snippet.',
                    'Genuine public reviews only — never alters review meaning or fabricates ratings.',
                  ].map((benefit) => (
                    <li key={benefit} className="flex items-start gap-2">
                      <CheckCircle size={15} weight="bold" className="mt-0.5 shrink-0 text-forest" aria-hidden="true" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 border-t border-line pt-2.5 text-[11px] leading-relaxed text-ink-muted">
                  Excludes paid third-party review widget subscriptions (billed separately by provider if chosen) and full Google Business Profile creation or verification management.
                </p>
              </div>
            </div>
          </div>

          <Reveal className="border-t border-line pt-10">
            <details className="group rounded-2xl border border-line bg-mist/45 p-5 sm:p-6">
              <summary className="flex cursor-pointer list-none flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4 [&::-webkit-details-marker]:hidden">
                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-accent">
                    Additional Supported Industries
                  </p>
                  <h2 className="font-display mt-1 text-xl font-bold tracking-[-0.02em] text-ink sm:text-2xl">
                    Other business setups built within these 4 tracks (10 scenarios)
                  </h2>
                </div>
                <span className="inline-flex min-h-10 shrink-0 items-center rounded-full border border-forest/25 bg-white px-4 py-1.5 text-xs font-bold text-forest">
                  Show / Hide Scenarios
                </span>
              </summary>
              <div className="mt-6 grid gap-10 border-t border-line pt-6 lg:grid-cols-12 lg:items-start">
                <div className="lg:col-span-4">
                  <p className="text-sm leading-relaxed text-ink-muted sm:text-[15px]">
                    Every website is scoped around your goals, content, and customer workflow rather than forced into one narrow template.
                  </p>
                  <Link
                    to="/en/services"
                    className="mt-4 inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-forest underline decoration-forest/35 hover:text-accent"
                  >
                    Explore all 10 business categories
                    <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
                  </Link>
                </div>

                <div className="lg:col-span-8">
                  <EnSolutionGrid cardTone="paper" />
                </div>
              </div>
            </details>
          </Reveal>
        </Container>
      </section>

      {/* BEFORE & AFTER: STRUCTURED BUSINESS INFORMATION */}
      <BeforeAfterComparison lang="en" />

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
                  { id: 'commercial', label: `Client Websites (${commercialProjects.length})` },
                  { id: 'institutional', label: 'Institutional Project (1)' },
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
                    {activeCommercial.classification} · {activeCommercial.buildOrigin} · {activeCommercial.domainLabel}
                  </p>
                  <h3 className="font-display mt-2 text-2xl font-bold text-ink sm:text-3xl">
                    {activeCommercial.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {activeCommercial.clientNeed} {activeCommercial.workCompleted}
                  </p>
                  <p className="mt-2 text-xs text-ink-muted">
                    <strong className="text-ink">Relevant for:</strong> {activeCommercial.relevance}
                  </p>
                  <p className="mt-2.5 text-xs font-semibold text-forest">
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
                    onClick={() =>
                      trackEvent('portfolio_case_click', {
                        label: activeCommercial.title,
                        location: 'en-home-commercial',
                      })
                    }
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
                    onClick={() =>
                      trackEvent('portfolio_case_click', {
                        label: institutionalProject.title,
                        location: 'en-home-institutional',
                      })
                    }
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

          <div className="mt-8 border-t border-line pt-6">
            <GoogleReviewRequestCard
              businessName={enSite.brand}
              reviewUrl={enSite.googleReviewUrl}
              profileUrl={enSite.googleBusinessUrl}
              serviceArea="Serving Indonesia & Global Clients (Remote · UTC+7)"
              lang="en"
              tone="light"
              location="en-portfolio-review"
            />
          </div>
        </Container>
      </section>

      {/* 5. INTERACTIVE CONCEPT DEMONSTRATIONS BAR (SINGLE NON-DUPLICATED SHOWCASE) */}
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
                onClick={() => trackEvent('demo_open', { label: concept.title, location: 'en-home-demos', service: concept.slug })}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-line bg-white transition-base hover:border-forest/45"
              >
                <div>
                  <div className="aspect-[16/10] w-full overflow-hidden border-b border-line bg-mist">
                    <img
                      src={concept.image}
                      srcSet={`${concept.image.replace('-desktop.webp', '-desktop-sm.webp')} 560w, ${concept.image} 1200w`}
                      sizes="(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 240px"
                      alt={`${concept.title} concept demo preview`}
                      width={1200}
                      height={750}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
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
              Work directly with Web by Aga from initial WhatsApp brief through full source code handover.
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
              Clear USD starting prices, agreed in writing before kickoff.
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
              Fixed-scope static websites cover exact page, SKU, unit, and revision limits. Optional services, domain, hosting, third-party fees, and extra requests are disclosed and agreed in writing upfront.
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
            <p>USD figures are starting package fees (domain, hosting, content &amp; third-party fees excluded). Final scope and manual 50/50 milestones are confirmed in writing before kickoff.</p>
            <Link
              to="/en/pricing"
              className="inline-flex min-h-11 items-center gap-1 font-bold text-forest underline decoration-forest/35 hover:text-accent"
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
            {enHomeFaqs.map((faq) => (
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
