import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Buildings, CheckCircle, Flask, GraduationCap } from '@phosphor-icons/react';
import { Link } from 'react-router-dom';
import { EnContactBand } from '../../components/sections/EnContactBand';
import { Breadcrumbs } from '../../components/ui/Breadcrumbs';
import { BrowserFrame, PhoneFrame } from '../../components/ui/DeviceFrames';
import { Container } from '../../components/ui/Container';
import { Icon3DBadge } from '../../components/ui/Icon3DBadge';
import { CONCEPT_DEMO_LABEL, enConceptDemos, enDemoRoadmap, enVerifiedProjects } from '../../data/en/site';
import { getRouteSeo } from '../../data/seo';
import { trackEvent } from '../../lib/analytics';

type WorkTab = 'all' | 'commercial' | 'institutional' | 'concepts';

const commercialProjects = enVerifiedProjects.filter((p) => p.classification === 'Commercial Client');
const institutionalProjects = enVerifiedProjects.filter(
  (p) => p.classification === 'Institutional / Academic Project'
);

export default function EnWorkPage() {
  const [tab, setTab] = useState<WorkTab>('all');
  const meta = getRouteSeo('/en/work');

  const showCommercial = tab === 'all' || tab === 'commercial';
  const showInstitutional = tab === 'all' || tab === 'institutional';
  const showConcepts = tab === 'all' || tab === 'concepts';

  return (
    <div className="overflow-x-clip bg-paper text-ink">
      <section className="border-b border-white/10 bg-[#06181e] pb-14 pt-24 text-white sm:pb-18 sm:pt-28">
        <Container>
          <Breadcrumbs items={meta.breadcrumbs} dark />
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#e7c37e]">
            Portfolio &amp; Case Studies
          </p>
          <h1 className="font-display mt-3 max-w-4xl text-balance text-3xl font-bold leading-[1.08] tracking-[-0.025em] text-white sm:text-5xl">
            Verified deliveries, institutional software, and concept demos.
          </h1>
          <p className="mt-4 max-w-[64ch] text-sm leading-relaxed text-white/85 sm:text-base">
            Commercial client work, academic/institutional portals, and interactive concept demonstrations are separated below. Every real project states factual build scope, verified tech stack, and its active public URL with zero invented metrics, awards, or testimonials.
          </p>

          <div
            role="tablist"
            aria-label="Filter portfolio classification"
            className="mt-7 flex flex-wrap gap-2"
          >
            {(
              [
                { id: 'all', label: 'All Work' },
                { id: 'commercial', label: `Commercial Clients (${commercialProjects.length})` },
                { id: 'institutional', label: `Institutional (${institutionalProjects.length})` },
                { id: 'concepts', label: `Concept Demos (${enConceptDemos.length})` },
              ] as const
            ).map((item) => {
              const selected = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setTab(item.id)}
                  className={`min-h-11 rounded-full px-4 text-xs font-bold transition-base ${
                    selected
                      ? 'bg-[#e7c37e] text-[#06181e]'
                      : 'border border-white/20 bg-white/5 text-white/85 hover:border-[#e7c37e]/60 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </Container>
      </section>

      {showCommercial && (
        <section className="border-b border-line bg-paper py-14 sm:py-18">
          <Container>
            <div className="flex items-center gap-3.5">
              <Icon3DBadge icon={Buildings} tone="petrol" size="sm" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-accent">
                  Commercial Client Projects (Verified Live Domains)
                </p>
                <h2 className="font-display mt-0.5 text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
                  Production websites delivered for commercial businesses
                </h2>
              </div>
            </div>

            <div className="mt-8 space-y-8">
              {commercialProjects.map((proj) => {
                const relatedService =
                  proj.id === 'waja-mulia-indah' ? 'industrial-product-catalogs' : 'business-websites';
                return (
                <article
                  key={proj.id}
                  className="grid gap-6 overflow-hidden rounded-2xl border border-ink/14 bg-white p-5 shadow-soft sm:p-7 lg:grid-cols-12"
                >
                  <div className="lg:col-span-5">
                    <div className="rounded-xl border border-line bg-mist p-2.5">
                      <div className="mb-2 flex items-center justify-between px-1 text-[11px]">
                        <span className="font-mono text-ink-muted">{proj.domainLabel}</span>
                        <span className="font-semibold text-forest">{proj.classification}</span>
                      </div>
                      <div className="relative pb-4">
                        <div className="w-[88%]">
                          <BrowserFrame
                            src={proj.image}
                            alt={`Screenshot of live commercial client website ${proj.title}`}
                          />
                        </div>
                        {proj.mobileImage && (
                          <div className="absolute bottom-0 right-0 w-[26%] max-w-[116px]">
                            <PhoneFrame
                              src={proj.mobileImage}
                              alt={`Mobile view of ${proj.title}`}
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col justify-between lg:col-span-7">
                    <div>
                      <p className="text-xs font-semibold text-accent">
                        {proj.sector} · {proj.location}
                      </p>
                      <h3 className="font-display mt-1 text-2xl font-bold text-ink">{proj.title}</h3>

                      <dl className="mt-4 space-y-2.5 text-sm leading-relaxed">
                        <div>
                          <dt className="inline font-bold text-ink">What the client needed: </dt>
                          <dd className="inline text-ink-muted">{proj.clientNeed}</dd>
                        </div>
                        <div>
                          <dt className="inline font-bold text-ink">Origin: </dt>
                          <dd className="inline text-ink-muted">{proj.buildOrigin}</dd>
                        </div>
                        <div>
                          <dt className="inline font-bold text-ink">Problem addressed: </dt>
                          <dd className="inline text-ink-muted">{proj.challenge}</dd>
                        </div>
                        <div>
                          <dt className="inline font-bold text-ink">What I built / improved: </dt>
                          <dd className="inline text-ink-muted">{proj.workCompleted}</dd>
                        </div>
                        <div>
                          <dt className="inline font-bold text-ink">What the website includes: </dt>
                          <dd className="inline text-ink-muted">{proj.deliverables.join(' · ')}.</dd>
                        </div>
                        <div>
                          <dt className="inline font-bold text-ink">Relevant for: </dt>
                          <dd className="inline text-ink-muted">{proj.relevance}</dd>
                        </div>
                      </dl>

                      <div className="mt-4 flex flex-wrap gap-2">
                        {proj.stack.map((tech) => (
                          <span
                            key={tech}
                            className="inline-flex items-center gap-1 rounded-full border border-line bg-mist px-3 py-1 text-xs font-semibold text-forest"
                          >
                            <CheckCircle size={13} weight="bold" aria-hidden="true" />
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                      <a
                        href={proj.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                          trackEvent('portfolio_case_click', {
                            label: proj.title,
                            location: 'en-work-commercial',
                          })
                        }
                        className="inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-forest underline decoration-forest/35 hover:text-accent"
                      >
                        See It Live ({proj.domainLabel})
                        <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
                      </a>
                      <Link
                        to={`/en/inquiry?service=${relatedService}`}
                        className="inline-flex min-h-11 items-center gap-1.5 text-xs font-bold text-ink hover:text-forest"
                      >
                        Request a Quote for Similar Scope
                        <ArrowRight size={14} weight="bold" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
                );
              })}
            </div>
          </Container>
        </section>
      )}

      {showInstitutional && (
        <section className="border-b border-line bg-mist py-14 sm:py-18">
          <Container>
            <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-wider text-accent">
              <GraduationCap size={16} weight="bold" aria-hidden="true" />
              Institutional / Academic Project (Non-Commercial Context)
            </div>
            <h2 className="font-display mt-2 text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
              Custom web software built for institutional operations
            </h2>

            <div className="mt-8 space-y-6">
              {institutionalProjects.map((proj) => (
                <article
                  key={proj.id}
                  className="grid gap-6 overflow-hidden rounded-2xl border border-forest/18 bg-white p-5 shadow-soft sm:p-7 lg:grid-cols-12"
                >
                  <div className="lg:col-span-5">
                    <div className="rounded-xl border border-line bg-mist p-2.5">
                      <div className="mb-2 flex items-center justify-between px-1 text-[11px]">
                        <span className="font-mono text-ink-muted">{proj.domainLabel}</span>
                        <span className="font-semibold text-forest">{proj.classification}</span>
                      </div>
                      <div className="relative pb-4">
                        <div className="w-[88%]">
                          <BrowserFrame
                            src={proj.image}
                            alt={`Screenshot of live institutional web application ${proj.title}`}
                          />
                        </div>
                        {proj.mobileImage && (
                          <div className="absolute bottom-0 right-0 w-[26%] max-w-[116px]">
                            <PhoneFrame
                              src={proj.mobileImage}
                              alt={`Mobile view of ${proj.title}`}
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col justify-between lg:col-span-7">
                    <div>
                      <p className="text-xs font-semibold text-accent">
                        {proj.sector} · {proj.location}
                      </p>
                      <h3 className="font-display mt-1 text-2xl font-bold text-ink">{proj.title}</h3>
                      <dl className="mt-4 space-y-2.5 text-sm leading-relaxed">
                        <div>
                          <dt className="inline font-bold text-ink">What the institution needed: </dt>
                          <dd className="inline text-ink-muted">{proj.clientNeed}</dd>
                        </div>
                        <div>
                          <dt className="inline font-bold text-ink">Problem addressed: </dt>
                          <dd className="inline text-ink-muted">{proj.challenge}</dd>
                        </div>
                        <div>
                          <dt className="inline font-bold text-ink">What I built: </dt>
                          <dd className="inline text-ink-muted">{proj.workCompleted}</dd>
                        </div>
                        <div>
                          <dt className="inline font-bold text-ink">Deliverables &amp; classification: </dt>
                          <dd className="inline text-ink-muted">
                            {proj.deliverables.join(' · ')}. {proj.displayPermissionNote}
                          </dd>
                        </div>
                      </dl>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {proj.stack.map((tech) => (
                          <span
                            key={tech}
                            className="inline-flex items-center gap-1 rounded-full border border-line bg-mist px-3 py-1 text-xs font-semibold text-forest"
                          >
                            <CheckCircle size={13} weight="bold" aria-hidden="true" />
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                      <a
                        href={proj.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                          trackEvent('portfolio_case_click', {
                            label: proj.title,
                            location: 'en-work-commercial',
                          })
                        }
                        className="inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-forest underline decoration-forest/35 hover:text-accent"
                      >
                        See It Live ({proj.domainLabel})
                        <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
                      </a>
                      <Link
                        to="/en/services/custom-business-web-applications"
                        className="inline-flex min-h-11 items-center gap-1.5 text-xs font-bold text-ink hover:text-forest"
                      >
                        Explore Custom Web Applications
                        <ArrowRight size={14} weight="bold" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-12 rounded-2xl border border-line bg-mist p-6 sm:p-8">
              <div className="max-w-3xl">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-accent">
                  Portfolio Demo Roadmap
                </p>
                <h3 className="font-display mt-1.5 text-xl font-bold text-ink sm:text-2xl">
                  Upcoming concept demonstrations by market demand
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-muted sm:text-sm">
                  These demos are planned next to help non-industrial business owners preview realistic flows before requesting a quote. None are built or sold yet as live client templates.
                </p>
              </div>
              <div className="mt-6 grid gap-4 md:grid-cols-3">
                {enDemoRoadmap.map((item) => (
                  <div
                    key={item.phase}
                    className="flex flex-col justify-between rounded-xl border border-line bg-white p-5"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[11px] font-bold text-accent">{item.phase}</span>
                        <span className="rounded-full bg-mist px-2.5 py-0.5 text-[11px] font-semibold text-forest">
                          {item.status}
                        </span>
                      </div>
                      <p className="mt-2 text-xs font-semibold text-forest">{item.sector}</p>
                      <h4 className="font-display mt-1 text-base font-bold text-ink">{item.title}</h4>
                      <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                        {item.plannedCapabilities}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Container>
        </section>
      )}

      {showConcepts && (
        <section className="border-b border-line bg-paper py-14 sm:py-18">
          <Container>
            <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-wider text-accent">
              <Flask size={16} weight="bold" aria-hidden="true" />
              {CONCEPT_DEMO_LABEL}
            </div>
            <h2 className="font-display mt-2 text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
              Multi-sector capability demos built with sample data
            </h2>
            <p className="mt-2 max-w-[64ch] text-sm text-ink-muted">
              Five interactive prototypes spanning F&amp;B hospitality, fashion/lifestyle retail, B2B industrial supply, equipment rental, and engineering contracting. Every demo uses synthetic sample data, starts with an empty inquiry list, and is never presented as a paid client delivery.
            </p>

            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {enConceptDemos.map((demo) => (
                <article
                  key={demo.id}
                  className="flex flex-col justify-between overflow-hidden rounded-2xl border border-line bg-white shadow-soft"
                >
                  <div>
                    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-line bg-mist">
                      <img
                        src={demo.image}
                        srcSet={`${demo.image.replace('-desktop.webp', '-desktop-sm.webp')} 560w, ${demo.image} 1200w`}
                        sizes="(max-width: 767px) 92vw, (max-width: 1023px) 46vw, 380px"
                        alt={`${demo.title} desktop concept demonstration`}
                        width={1200}
                        height={750}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover object-top"
                      />
                      <div className="absolute bottom-2.5 right-2.5 w-[21%] min-w-[66px] overflow-hidden rounded-[0.75rem] border border-white/25 bg-[#090A0C] p-[2.5px] shadow-md">
                        <img
                          src={demo.mobileImage}
                          alt={`${demo.title} mobile concept preview`}
                          width={480}
                          height={1038}
                          loading="lazy"
                          decoding="async"
                          className="aspect-[390/844] w-full rounded-[0.6rem] object-cover object-top"
                        />
                      </div>
                    </div>
                    <div className="p-5">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-accent">
                        {demo.classification}
                      </p>
                      <h3 className="font-display mt-1.5 text-xl font-bold text-ink">{demo.title}</h3>
                      <p className="mt-2 text-xs leading-relaxed text-ink-muted sm:text-sm">
                        {demo.summary}
                      </p>
                      <ul className="mt-4 space-y-1.5 border-t border-line pt-3 text-xs text-ink">
                        {demo.capabilities.map((cap) => (
                          <li key={cap} className="flex items-center gap-2">
                            <CheckCircle size={13} weight="bold" className="shrink-0 text-forest" aria-hidden="true" />
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="flex flex-col gap-2 px-5 pb-5">
                    <Link
                      to={demo.demoPath}
                      className="inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-full bg-forest px-5 text-xs font-bold text-white transition-base hover:bg-forest-soft"
                    >
                      Launch Interactive Demo
                      <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
                    </Link>
                    <Link
                      to={demo.servicePath}
                      className="inline-flex min-h-10 items-center justify-center text-xs font-semibold text-forest underline decoration-forest/35 hover:text-accent"
                    >
                      Service Scope: {demo.track}
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-12 rounded-2xl border border-line bg-mist p-6 sm:p-8">
              <div className="max-w-3xl">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-accent">
                  Portfolio Demo Roadmap
                </p>
                <h3 className="font-display mt-1.5 text-xl font-bold text-ink sm:text-2xl">
                  Upcoming concept demonstrations by market demand
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-muted sm:text-sm">
                  These demos are planned next to help non-industrial business owners preview realistic flows before requesting a quote. None are built or sold yet as live client templates.
                </p>
              </div>
              <div className="mt-6 grid gap-4 md:grid-cols-3">
                {enDemoRoadmap.map((item) => (
                  <div
                    key={item.phase}
                    className="flex flex-col justify-between rounded-xl border border-line bg-white p-5"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[11px] font-bold text-accent">{item.phase}</span>
                        <span className="rounded-full bg-mist px-2.5 py-0.5 text-[11px] font-semibold text-forest">
                          {item.status}
                        </span>
                      </div>
                      <p className="mt-2 text-xs font-semibold text-forest">{item.sector}</p>
                      <h4 className="font-display mt-1 text-base font-bold text-ink">{item.title}</h4>
                      <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                        {item.plannedCapabilities}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Container>
        </section>
      )}

      <EnContactBand
        heading="Ready to prepare a project brief?"
        summary="Select a verified service track or request a written scope quote tailored to your business."
      />
    </div>
  );
}
