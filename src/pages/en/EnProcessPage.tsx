import {
  ArrowRight,
  CheckCircle,
  ClipboardText,
  Globe,
  Handshake,
  Plus,
  Prohibit,
  ShieldCheck,
} from '@phosphor-icons/react';
import { Link } from 'react-router-dom';
import { PUBLIC_LEGAL_PAGES_ENABLED } from '../../config/site';
import { EnContactBand } from '../../components/sections/EnContactBand';
import { Breadcrumbs } from '../../components/ui/Breadcrumbs';
import { Container } from '../../components/ui/Container';
import { Icon3DBadge } from '../../components/ui/Icon3DBadge';
import { HandoverOwnershipDiagram, StaticVsCustomDiagram } from '../../components/ui/VisualDiagrams';
import {
  enAgreementWalkthrough,
  enProcessWorkflow,
  enTrustFaqs,
  enWarrantyPolicy,
} from '../../data/en/process';
import { enSite } from '../../data/en/site';
import { getRouteSeo } from '../../data/seo';

export default function EnProcessPage() {
  const meta = getRouteSeo('/en/process');

  return (
    <div className="bg-paper text-ink">
      <section className="border-b border-white/10 bg-[#06181e] pb-14 pt-24 text-white sm:pb-18 sm:pt-28">
        <Container>
          <Breadcrumbs items={meta.breadcrumbs} dark />
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#e7c37e]">
            How I Work &amp; Project Governance
          </p>
          <h1 className="font-display mt-3 max-w-4xl text-balance text-3xl font-bold leading-[1.08] tracking-[-0.025em] text-white sm:text-5xl">
            Clear workflow, direct development, and honest scope boundaries.
          </h1>
          <p className="mt-4 max-w-[62ch] text-sm leading-relaxed text-white/85 sm:text-base">
            Operated remotely from Indonesia by {enSite.developer}. Projects move from WhatsApp brief to written quotation and manual milestone payment (no instant online booking or automated card checkout).
          </p>
        </Container>
      </section>

      {/* 5-STEP VISUAL TIMELINE FROM CONSULTATION TO HANDOVER */}
      <section className="border-b border-line bg-paper py-14 sm:py-18">
        <Container>
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
              Simple 5-Step Project Workflow
            </h2>
            <p className="mt-2 text-sm text-ink-muted">
              Clear direct workflow with Muhammad Aga Putra—from first WhatsApp chat to domain launch.
            </p>
          </div>

          <ol className="relative mt-10 max-w-4xl space-y-6 before:absolute before:bottom-4 before:left-[19px] before:top-4 before:w-[2px] before:bg-forest/20">
            {enProcessWorkflow.map((item, idx) => (
              <li key={item.step} className="relative pl-14">
                <span
                  className={`absolute left-0 top-1 grid size-10 place-items-center rounded-full border-2 font-mono text-xs font-bold shadow-xs ${
                    idx === 0 || idx === 4
                      ? 'border-forest bg-forest text-[#e7c37e]'
                      : 'border-forest/35 bg-paper text-forest'
                  }`}
                >
                  {item.step}
                </span>
                <div className="border-b border-line pb-5 last:border-b-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-lg font-bold text-ink sm:text-xl">{item.title}</h3>
                    <span className="font-mono text-[11px] font-semibold text-accent">
                      {idx === 0
                        ? 'Starting Point'
                        : idx === 1
                          ? 'Written Scope'
                          : idx === 2
                            ? 'Kickoff (50% Deposit)'
                            : idx === 3
                              ? 'Staging Review'
                              : 'Final 50% · Live & 14-Day Warranty'}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm font-semibold text-forest">{item.summary}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-muted sm:text-sm">{item.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* REMOTE COLLABORATION, REVISIONS & OWNERSHIP */}
      <section className="border-b border-line bg-mist py-14 sm:py-18">
        <Container className="space-y-10">
          <div className="space-y-6">
            <HandoverOwnershipDiagram lang="en" />
            <StaticVsCustomDiagram lang="en" />
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
          <article className="rounded-2xl border border-line bg-white p-6">
            <Globe size={22} weight="bold" className="text-forest" aria-hidden="true" />
            <h2 className="font-display mt-4 text-lg font-bold text-ink">
              Timeline &amp; Remote Collaboration
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-ink-muted sm:text-sm">
              Delivery schedules are confirmed in writing before kickoff based on your selected scope and when required materials arrive. Operating from Indonesia (UTC+7), communication uses written briefs and staging links so teams review async without mandatory calls.
            </p>
          </article>

          <article className="rounded-2xl border border-line bg-white p-6">
            <ClipboardText size={22} weight="bold" className="text-forest" aria-hidden="true" />
            <h2 className="font-display mt-4 text-lg font-bold text-ink">
              Client Inputs &amp; Material Support
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-ink-muted sm:text-sm">
              You provide your business overview, service or SKU list, contact details, and authentic photos/logo. If copy is only in rough bullet points or notes, I structure it cleanly into readable sections during build—no polished brochure required upfront.
            </p>
          </article>

          <article className="rounded-2xl border border-line bg-white p-6">
            <ShieldCheck size={22} weight="bold" className="text-forest" aria-hidden="true" />
            <h2 className="font-display mt-4 text-lg font-bold text-ink">
              Revisions, Ownership &amp; Handover
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-ink-muted sm:text-sm">
              Fixed-scope builds include bundled minor revision rounds (2 on Launch, 3 on Growth/Catalog/Rental). Your domain stays under your business account, and upon final settlement you receive the full source code with zero vendor lock-in.
            </p>
          </article>
          </div>
        </Container>
      </section>

      {/* CLIENT AGREEMENT PROCESS & 14-DAY WARRANTY BOUNDARIES */}
      <section className="border-b border-line bg-paper py-14 sm:py-18">
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3">
              <Icon3DBadge icon={Handshake} tone="petrol" size="sm" />
              <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-ink">
                Client Agreement Process
              </h2>
            </div>
            <p className="mt-2 text-sm text-ink-muted">
              No online payment gateway or instant click-through contract booking is active on this website. Written project documents are reviewed and agreed per project:
            </p>
            <ol className="mt-6 space-y-4">
              {enAgreementWalkthrough.map((doc, idx) => (
                <li key={doc.stage} className="rounded-2xl border border-line bg-white p-4">
                  <p className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-accent">
                    <ClipboardText size={14} weight="duotone" aria-hidden="true" />
                    0{idx + 1} · {doc.stage}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-ink sm:text-sm">{doc.note}</p>
                </li>
              ))}
            </ol>

            <div className="mt-6 rounded-2xl border border-forest/20 bg-mist p-5">
              <h3 className="font-display text-base font-bold text-ink">
                What You Receive Before Paying the Deposit
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                Before any 50% deposit is transferred, you receive a written quotation &amp; SOW summary covering:
              </p>
              <ul className="mt-3 grid gap-1.5 text-xs text-ink sm:grid-cols-2">
                {[
                  'Selected package & project objective',
                  'Page count & included features',
                  'Product, service, or unit limits',
                  'Explicit scope exclusions',
                  'Domain, hosting & optional fees',
                  'Included minor revision rounds',
                  'Estimated schedule after materials',
                  '50/50 payment, preview & handover steps',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-1.5">
                    <CheckCircle size={14} weight="bold" className="mt-0.5 shrink-0 text-forest" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <details className="mt-3 rounded-xl border border-line bg-white p-3">
                <summary className="cursor-pointer text-xs font-bold text-forest hover:text-accent">
                  View Sample Written Scope &amp; Quotation (Placeholder Only)
                </summary>
                <div className="mt-2 space-y-1 border-t border-line pt-2 text-[11px] leading-relaxed text-ink-muted">
                  <p className="font-bold text-accent">SAMPLE ONLY · PLACEHOLDER EXAMPLE (NOT A SIGNED CLIENT CONTRACT)</p>
                  <p><strong>Client:</strong> [Your Business Name] · <strong>Goal:</strong> [Clear service overview &amp; quote inquiries]</p>
                  <p><strong>Package:</strong> Multi-Page Business Website ($749, max 5 static pages, up to 12 projects, Schema.org)</p>
                  <p><strong>Outside package:</strong> Client-registered domain, static hosting, custom DB/login workflows</p>
                  <p><strong>Milestones &amp; Handover:</strong> $375 deposit upon scope sign-off · $374 balance after staging preview (3 minor revisions) -&gt; source code handover + 14-day scope bug warranty.</p>
                </div>
              </details>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-forest/20 bg-white p-6 shadow-soft">
              <div className="flex items-center gap-3">
                <Icon3DBadge icon={ShieldCheck} tone="champagne" size="sm" />
                <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-ink">
                  {enWarrantyPolicy.window}
                </h2>
              </div>
              <p className="mt-2 text-sm text-ink-muted">
                Every completed project includes a 14-day post-launch bug-fix window starting at final handover, strictly bounded as follows:
              </p>

              <div className="mt-5">
                <p className="text-xs font-bold uppercase tracking-wider text-forest">Covered</p>
                <ul className="mt-2.5 space-y-2 text-xs text-ink sm:text-sm">
                  {enWarrantyPolicy.covered.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle size={16} weight="bold" className="mt-0.5 shrink-0 text-forest" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 border-t border-line pt-4">
                <p className="text-xs font-bold uppercase tracking-wider text-accent">Excluded</p>
                <ul className="mt-2.5 space-y-2 text-xs text-ink-muted sm:text-sm">
                  {enWarrantyPolicy.excluded.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Prohibit size={16} weight="bold" className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 11-QUESTION BUYER QUICK FACTS */}
      <section className="border-b border-line bg-paper py-14 sm:py-18">
        <Container>
          <div className="max-w-3xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-accent">
              Buyer Quick Reference
            </p>
            <h2 className="font-display mt-2 text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
              Direct answers to the 11 decisions buyers check first
            </h2>
          </div>

          <dl className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { q: 'Who provides the service?', a: 'Web by Aga, an independent studio led directly by Muhammad Aga Putra in Indonesia (UTC+7). No anonymous outsourcing.' },
              { q: 'Which businesses can be served?', a: 'Solo owners, startups, SMBs, F&B, retail, consultants, contractors, suppliers, and rental operators via remote collaboration, subject to written scope fit.' },
              { q: 'What website can I get?', a: 'Static business sites, menus, retail/B2B catalogs, rental directories, portfolios, or custom database web apps scoped in writing.' },
              { q: 'What does it cost?', a: 'Introductory USD starting tiers: $349 Launch, $749 Growth, $999 Rental, $1,099 Catalog & RFQ, or Custom Apps from $2,499.' },
              { q: 'What is included and excluded?', a: 'Each SOW lists exact page, SKU, unit, and revision caps. Excluded items (live DB lock, payment gateways, ERP sync) require a separate quote.' },
              { q: 'What happens after inquiry?', a: 'I review your WhatsApp brief, check scope fit and materials, and return a written quotation and SOW proposal.' },
              { q: 'When does development begin?', a: 'Strictly after written scope approval, receipt of required content/assets, and verified initial milestone payment.' },
              { q: 'How do revisions work?', a: 'Minor copy/layout edits are bundled into included rounds (2 for Launch, 3 for Growth/Catalog/Rental). Extra scope uses a written Change Request.' },
              { q: 'When do I pay?', a: 'Standard builds use 50% deposit upon kickoff and 50% final balance upon staging approval before launch. Custom apps follow SOW milestones.' },
              { q: 'What happens if something goes wrong?', a: 'A 14-calendar-day post-launch bug-fix window covers defects inside the agreed scope. Out-of-scope edits and third-party outages are excluded.' },
              { q: 'What will I receive at handover?', a: 'Client-owned domain connection, complete source code repository/build assets, and a written Handover Checklist upon full payment.' },
            ].map((item) => (
              <div key={item.q} className="rounded-xl border border-line bg-mist p-4">
                <dt className="text-xs font-bold text-ink sm:text-sm">{item.q}</dt>
                <dd className="mt-1.5 text-xs leading-relaxed text-ink-muted">{item.a}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* PROCESS FAQ */}
      <section className="bg-mist py-14 sm:py-18">
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
              Collaboration &amp; Handover FAQ
            </h2>
            <div className="mt-5 border-t border-line">
              {enTrustFaqs.map((faq) => (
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

          <aside className="lg:col-span-4">
            <div className="rounded-2xl bg-forest p-6 text-white">
              <h2 className="font-display text-xl font-bold">Inspect Real Work First</h2>
              <p className="mt-2 text-xs leading-relaxed text-white/80 sm:text-sm">
                Inspect live commercial client websites, the academic institutional portal, and interactive concept demos before preparing a brief.
              </p>
              <div className="mt-5 flex flex-col gap-2.5">
                <Link
                  to="/en/work"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#e7c37e] px-5 text-xs font-bold text-[#06181e] transition-base hover:bg-[#f0d195]"
                >
                  Explore Portfolio
                  <ArrowRight size={14} weight="bold" aria-hidden="true" />
                </Link>
                {PUBLIC_LEGAL_PAGES_ENABLED && (
                  <p className="text-center text-[11px] text-white/75">
                    Review{' '}
                    <Link to="/en/terms" className="font-semibold text-[#e7c37e] underline hover:text-white">
                      Website Terms of Use
                    </Link>{' '}
                    &amp;{' '}
                    <Link to="/en/privacy" className="font-semibold text-[#e7c37e] underline hover:text-white">
                      Privacy Notice
                    </Link>
                    .
                  </p>
                )}
              </div>
            </div>
          </aside>
        </Container>
      </section>

      <EnContactBand />
    </div>
  );
}
