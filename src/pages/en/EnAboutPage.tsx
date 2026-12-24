import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle,
  Code,
  Compass,
  Globe,
  Handshake,
  Layout,
  ShieldCheck,
} from '@phosphor-icons/react';
import { Link } from 'react-router-dom';
import { EnContactBand } from '../../components/sections/EnContactBand';
import { Breadcrumbs } from '../../components/ui/Breadcrumbs';
import { Container } from '../../components/ui/Container';
import { Icon3DBadge } from '../../components/ui/Icon3DBadge';
import { btn } from '../../components/ui/button';
import { enSite, enVerifiedProjects } from '../../data/en/site';
import { getRouteSeo } from '../../data/seo';

const standards = [
  {
    icon: Handshake,
    text: 'Direct communication with Muhammad Aga Putra from scoping through handover, without account managers or layers of middlemen.',
  },
  {
    icon: Layout,
    text: 'Clear separation between commercial client projects, institutional software, and internal concept demonstrations.',
  },
  {
    icon: ShieldCheck,
    text: 'No fabricated testimonials, no invented office branches, and no unsupported search ranking guarantees.',
  },
  {
    icon: Code,
    text: 'Architecture matched to real needs: lightweight static sites when appropriate, database-backed web apps when workflows require them.',
  },
] as const;

export default function EnAboutPage() {
  const meta = getRouteSeo('/en/about');

  return (
    <div className="bg-paper text-ink">
      <section className="border-b border-white/10 bg-[#06181e] pb-14 pt-24 text-white sm:pb-18 sm:pt-28">
        <Container>
          <Breadcrumbs items={meta.breadcrumbs} dark />
          <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#e7c37e]">
            <Compass size={16} weight="duotone" aria-hidden="true" />
            <span>About Web by Aga</span>
          </div>
          <h1 className="font-display mt-3 max-w-4xl text-balance text-3xl font-bold leading-[1.08] tracking-[-0.025em] text-white sm:text-5xl">
            Global web development built around real business goals.
          </h1>
          <p className="mt-4 max-w-[64ch] text-sm leading-relaxed text-white/85 sm:text-base">
            Web by Aga is an independent web development studio operated by {enSite.developer}, based in Indonesia. I work directly with business owners worldwide across industries and sizes, from solo operators, retail, hospitality, professional services, and ecommerce brands to specialized B2B and custom web projects.
          </p>
        </Container>
      </section>

      <section className="border-b border-line bg-paper py-14 sm:py-18">
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <Icon3DBadge icon={Handshake} tone="petrol" size="sm" />
              <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
                Why work directly with one developer
              </h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-[15px]">
              Many businesses run into bloated agency retainers or vague templates that fail to explain what they actually offer. I focus on plain information architecture, dependable mobile performance, and clear written scope agreed directly between client and developer.
            </p>
            <ul className="mt-6 space-y-3.5">
              {standards.map((point) => {
                const PointIcon = point.icon;
                return (
                  <li key={point.text} className="flex items-start gap-3 text-sm leading-relaxed text-ink">
                    <PointIcon size={18} weight="duotone" className="mt-0.5 shrink-0 text-forest" aria-hidden="true" />
                    <span>{point.text}</span>
                  </li>
                );
              })}
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/en/process" className={btn('forest', 'min-h-11 px-6 text-xs font-bold sm:text-sm')}>
                Workflow &amp; Handover Terms
                <ArrowRight size={15} weight="bold" aria-hidden="true" />
              </Link>
              <Link to="/en/work" className={btn('outline', 'min-h-11 px-6 text-xs font-semibold sm:text-sm')}>
                View Case Studies
              </Link>
            </div>
          </div>

          <aside className="space-y-5 lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-line bg-mist">
              <img
                src="/images/generated/studio-workspace.webp"
                srcSet="/images/generated/studio-workspace-sm.webp 640w, /images/generated/studio-workspace.webp 1200w"
                sizes="(max-width: 1023px) 100vw, 40vw"
                alt="Independent web studio desk workspace in natural morning light"
                width={1200}
                height={900}
                decoding="async"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="rounded-2xl border border-forest/18 bg-mist p-6">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-accent">
                <Globe size={16} weight="bold" aria-hidden="true" />
                Independent Web Developer
              </div>
              <h3 className="font-display mt-2 text-2xl font-bold text-ink">{enSite.developer}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                I build React, TypeScript, Next.js, and Laravel web systems directly from scoping through launch for commercial companies, service operators, and academic institutions.
              </p>
              <dl className="mt-5 space-y-2.5 border-t border-line pt-4 text-xs">
                <div className="flex justify-between gap-4">
                  <dt className="font-semibold text-ink-muted">Operating Base</dt>
                  <dd className="text-right font-semibold text-ink">Indonesia (Remote Global Delivery)</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="font-semibold text-ink-muted">Market Scope</dt>
                  <dd className="text-right font-semibold text-ink">Businesses Worldwide · All Industries</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="font-semibold text-ink-muted">Official Languages</dt>
                  <dd className="text-right font-semibold text-ink">English &amp; Indonesian</dd>
                </div>
              </dl>
              <div className="mt-6 flex flex-col gap-2.5">
                <a
                  href={enSite.portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={btn('forest', 'min-h-11 w-full text-xs font-bold')}
                >
                  Engineering Portfolio
                  <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
                </a>
                <a
                  href={enSite.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={btn('outline', 'min-h-11 w-full bg-white text-xs font-semibold')}
                >
                  GitHub Profile
                  <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
                </a>
              </div>
            </div>
          </aside>
        </Container>
      </section>

      <section className="border-b border-line bg-mist py-14 sm:py-18">
        <Container>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3">
                <Icon3DBadge icon={Globe} tone="champagne" size="sm" />
                <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
                  Verified Live Projects
                </h2>
              </div>
              <p className="mt-2 text-sm text-ink-muted">
                Active public domains delivered by {enSite.developer}, separated from internal concept demonstrations.
              </p>
            </div>
            <Link
              to="/en/work"
              className="inline-flex min-h-11 items-center gap-1.5 text-xs font-bold text-forest underline decoration-forest/35 hover:text-accent"
            >
              Read Full Case Studies
              <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {enVerifiedProjects.map((proj) => (
              <article
                key={proj.id}
                className="flex flex-col justify-between rounded-2xl border border-line bg-white p-5 shadow-soft"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-bold text-accent">{proj.classification}</span>
                    <span className="font-mono text-ink-muted">{proj.domainLabel}</span>
                  </div>
                  <h3 className="font-display mt-2 text-xl font-bold text-ink">{proj.title}</h3>
                  <p className="mt-1 text-xs font-semibold text-forest">{proj.sector}</p>
                  <p className="mt-2 text-xs leading-relaxed text-ink-muted sm:text-sm">{proj.purpose}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {proj.stack.map((tech) => (
                      <li
                        key={tech}
                        className="inline-flex items-center gap-1 rounded-full border border-line bg-mist px-2.5 py-0.5 text-[11px] font-semibold text-forest"
                      >
                        <CheckCircle size={12} weight="bold" aria-hidden="true" />
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-4 border-t border-line pt-3">
                  <a
                    href={proj.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-1.5 text-xs font-bold text-forest underline decoration-forest/35 hover:text-accent"
                  >
                    Visit {proj.domainLabel}
                    <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <EnContactBand
        heading="Want to see if Web by Aga fits your project?"
        summary="Prepare a structured project brief or share your existing site URL so I can advise honestly on scope and fit."
      />
    </div>
  );
}
