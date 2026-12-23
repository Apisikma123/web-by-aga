import { useEffect, useRef } from 'react';
import { ArrowRight, ArrowUpRight, CheckCircle, Code, Compass, ShieldCheck } from '@phosphor-icons/react';
import { Link } from 'react-router-dom';
import { EnContactBand } from '../../components/sections/EnContactBand';
import { Hero } from '../../components/sections/Hero';
import { Container } from '../../components/ui/Container';
import { enServices } from '../../data/en/services';
import { enConceptDemos, enVerifiedProjects } from '../../data/en/site';
import { loadGsap, onFirstInteraction } from '../../lib/gsap';

const studioPrinciples = [
  {
    icon: Code,
    title: 'Direct Developer Execution',
    detail:
      'You work directly with Muhammad Aga Putra from architecture scoping through deployment, without account-manager handoffs.',
  },
  {
    icon: Compass,
    title: 'Right-Sized Architecture',
    detail:
      'Static edge sites for company profiles and catalogs; relational database applications only when logins, live bookings, or reporting require them.',
  },
  {
    icon: ShieldCheck,
    title: 'Truthful Scope & Showcase',
    detail:
      'Verified live client work, institutional projects, and concept demonstrations are always labeled separately. No fabricated metrics or ranking promises.',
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
                { opacity: 0, y: 24 },
                {
                  opacity: 1,
                  y: 0,
                  duration: 0.65,
                  ease: 'power2.out',
                  scrollTrigger: {
                    trigger: el,
                    start: 'top 88%',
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

  const [leadProject, ...secondaryProjects] = enVerifiedProjects;

  return (
    <div ref={pageRef} className="bg-paper text-ink">
      {/* SECTION 1: SCROLL PHOTO SEQUENCE HERO (SHARED WITH ID BRAND IDENTITY) */}
      <Hero
        eyebrow="Web by Aga · Industrial & Service Web Studio"
        titleLead="Digital Experiences"
        titleAccent="Built Around Your Business."
        subtitle="Business websites, industrial catalogs, rental portals, and custom web apps built directly with the developer."
        primaryCta={{ label: 'Explore Services', to: '/en/services' }}
        secondaryCta={
          <Link
            to="/en/inquiry"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#82c9d6]/40 bg-[#071e26]/80 px-7 text-sm font-semibold text-white transition-base hover:border-[#e7c37e]/70 hover:bg-[#0c2d38] active:scale-[0.98]"
          >
            Request a Quote
          </Link>
        }
      />

      {/* SECTION 2: CORE SERVICES — NUMBERED EDITORIAL INDEX (bg-mist matches Hero exit veil #eef3f4) */}
      <section className="border-b border-line bg-mist py-16 sm:py-22">
        <Container>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <h2 className="font-display text-balance text-3xl font-bold leading-[1.1] tracking-[-0.025em] text-ink sm:text-4xl">
                Four focused web tracks for operational businesses.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                Built around how contractors, suppliers, equipment fleets, and commercial service operators actually win inquiries.
              </p>
            </div>
            <Link
              to="/en/pricing"
              className="inline-flex min-h-11 shrink-0 items-center gap-1.5 text-xs font-bold text-forest underline decoration-forest/35 hover:text-accent sm:text-sm"
            >
              Scope &amp; Inquiry Pricing
              <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 border-t border-ink/15">
            {enServices.map((service) => (
              <Link
                key={service.slug}
                to={service.path}
                className="en-reveal group grid gap-4 border-b border-ink/15 py-6 transition-base hover:bg-white/70 sm:px-4 md:grid-cols-12 md:items-center"
              >
                <span className="font-mono text-sm font-bold text-accent md:col-span-1">
                  {service.number}
                </span>
                <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-ink group-hover:text-forest sm:text-2xl md:col-span-4">
                  {service.title}
                </h3>
                <p className="text-sm leading-relaxed text-ink-muted md:col-span-5">
                  {service.summary}
                </p>
                <span className="inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-forest md:col-span-2 md:justify-end">
                  View Service
                  <ArrowUpRight
                    size={16}
                    weight="bold"
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* SECTION 3: VERIFIED WORK SNAPSHOT & SEPARATED CONCEPT REFERENCES */}
      <section className="border-b border-line bg-paper py-16 sm:py-22">
        <Container>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <h2 className="font-display text-balance text-3xl font-bold leading-[1.1] tracking-[-0.025em] text-ink sm:text-4xl">
                Verified live deliveries, clearly separated from demos.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                Every live project links directly to its active domain. Commercial client sites, institutional software, and interactive concept demonstrations are never mixed.
              </p>
            </div>
            <Link
              to="/en/work"
              className="inline-flex min-h-11 shrink-0 items-center gap-1.5 text-xs font-bold text-forest underline decoration-forest/35 hover:text-accent sm:text-sm"
            >
              View All Case Studies
              <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
            </Link>
          </div>

          {/* Lead live project + 3 secondary verified projects */}
          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            <article className="en-reveal flex flex-col overflow-hidden rounded-2xl border border-ink/14 bg-white shadow-soft lg:col-span-7">
              <div className="border-b border-line bg-mist p-3">
                <div className="overflow-hidden rounded-xl border border-line bg-paper">
                  <img
                    src={leadProject.image}
                    alt={`Verified live website for ${leadProject.title}`}
                    width={1200}
                    height={750}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[16/10] w-full object-cover object-top"
                  />
                </div>
              </div>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-accent">{leadProject.classification}</span>
                    <span className="font-mono text-ink-muted">{leadProject.domainLabel}</span>
                  </div>
                  <h3 className="font-display mt-2 text-2xl font-bold text-ink">{leadProject.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{leadProject.purpose}</p>
                </div>
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {leadProject.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-line bg-mist px-2.5 py-0.5 text-[11px] font-semibold text-forest"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <a
                    href={leadProject.liveUrl}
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
              {secondaryProjects.map((proj) => (
                <article
                  key={proj.id}
                  className="en-reveal flex flex-1 flex-col justify-between rounded-2xl border border-ink/14 bg-white p-5 shadow-soft"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-accent">{proj.classification}</span>
                      <span className="font-mono text-ink-muted">{proj.domainLabel}</span>
                    </div>
                    <h3 className="font-display mt-1.5 text-lg font-bold text-ink">{proj.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-muted sm:text-[13px]">
                      {proj.purpose}
                    </p>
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

          {/* Clearly separated Interactive Concept Demonstrations */}
          <div className="mt-12 border-t border-ink/15 pt-10">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h3 className="font-display text-xl font-bold text-ink sm:text-2xl">
                  Interactive Concept Demonstrations
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-ink-muted sm:text-sm">
                  Sample-data architecture demos built internally by our studio, not commercial client deployments.
                </p>
              </div>
              <Link
                to="/en/work"
                className="inline-flex min-h-11 items-center gap-1.5 text-xs font-bold text-forest underline decoration-forest/35 hover:text-accent"
              >
                Explore Full Portfolio
                <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {enConceptDemos.map((concept) => (
                <article
                  key={concept.id}
                  className="en-reveal flex flex-col justify-between overflow-hidden rounded-2xl border border-line bg-mist"
                >
                  <div>
                    <div className="aspect-[16/10] w-full overflow-hidden border-b border-line bg-forest/10">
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
                      <p className="text-xs font-bold text-accent">{concept.classification}</p>
                      <h4 className="font-display mt-1 text-lg font-bold text-ink">{concept.title}</h4>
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
          </div>
        </Container>
      </section>

      {/* SECTION 4: STUDIO OPERATING PRINCIPLES */}
      <section className="bg-forest py-16 text-white sm:py-22">
        <Container>
          <div className="max-w-2xl">
            <h2 className="font-display text-balance text-3xl font-bold leading-[1.1] tracking-[-0.025em] text-white sm:text-4xl">
              How Web by Aga works with industrial and service teams.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">
              Independent engineering discipline, clear communication, and clean code ownership from kickoff to handover.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {studioPrinciples.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="en-reveal rounded-2xl border border-white/14 bg-[#06181e]/70 p-6"
                >
                  <div className="grid size-11 place-items-center rounded-xl border border-[#e7c37e]/35 bg-[#e7c37e]/12 text-[#e7c37e]">
                    <Icon size={22} weight="duotone" aria-hidden="true" />
                  </div>
                  <h3 className="font-display mt-5 text-xl font-bold text-white">{item.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/80">{item.detail}</p>
                </article>
              );
            })}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-6">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-semibold text-white/85">
              <li className="inline-flex items-center gap-2">
                <CheckCircle size={16} weight="fill" className="text-[#e7c37e]" aria-hidden="true" />
                Remote delivery from Indonesia
              </li>
              <li className="inline-flex items-center gap-2">
                <CheckCircle size={16} weight="fill" className="text-[#e7c37e]" aria-hidden="true" />
                14-day scope-defect warranty
              </li>
              <li className="inline-flex items-center gap-2">
                <CheckCircle size={16} weight="fill" className="text-[#e7c37e]" aria-hidden="true" />
                Full source code handover
              </li>
            </ul>
            <Link
              to="/en/process"
              className="inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-[#e7c37e] underline decoration-[#e7c37e]/45 hover:text-white"
            >
              Read Process &amp; Handover Terms
              <ArrowRight size={15} weight="bold" aria-hidden="true" />
            </Link>
          </div>
        </Container>
      </section>

      {/* SECTION 5: OPTIONAL CONTACT & BRIEF BUILDER */}
      <EnContactBand />
    </div>
  );
}
