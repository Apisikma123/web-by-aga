import { ArrowRight, CheckCircle, FileText, Globe, Plus, Prohibit, ShieldCheck } from '@phosphor-icons/react';
import { Link } from 'react-router-dom';
import { EnContactBand } from '../../components/sections/EnContactBand';
import { Breadcrumbs } from '../../components/ui/Breadcrumbs';
import { Container } from '../../components/ui/Container';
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
            How We Work &amp; Project Governance
          </p>
          <h1 className="font-display mt-3 max-w-4xl text-balance text-3xl font-bold leading-[1.08] tracking-[-0.025em] text-white sm:text-5xl">
            Clear workflow, direct engineering, and honest scope boundaries.
          </h1>
          <p className="mt-4 max-w-[62ch] text-sm leading-relaxed text-white/85 sm:text-base">
            Led remotely from Indonesia by {enSite.founder}. Development projects are contracted via written quotation and manual milestone settlement (no instant online booking or automated card checkout).
          </p>
        </Container>
      </section>

      {/* 6-STEP HONEST ORDERING & DELIVERY WORKFLOW */}
      <section className="border-b border-line bg-paper py-14 sm:py-18">
        <Container>
          <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
            Six-Step Ordering &amp; Delivery Process
          </h2>
          <p className="mt-2 max-w-[62ch] text-sm text-ink-muted">
            Every stage requires clear written alignment and verified payment milestones before execution and handover.
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {enProcessWorkflow.map((item) => (
              <article
                key={item.step}
                className="rounded-2xl border border-ink/14 bg-white p-6 shadow-soft"
              >
                <span className="font-mono text-xs font-bold text-accent">Step {item.step}</span>
                <h3 className="font-display mt-2 text-lg font-bold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm font-semibold text-forest">{item.summary}</p>
                <p className="mt-2 text-xs leading-relaxed text-ink-muted sm:text-sm">{item.detail}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* REMOTE COLLABORATION, REVISIONS & OWNERSHIP */}
      <section className="border-b border-line bg-mist py-14 sm:py-18">
        <Container className="grid gap-6 lg:grid-cols-3">
          <article className="rounded-2xl border border-line bg-white p-6">
            <Globe size={22} weight="duotone" className="text-forest" aria-hidden="true" />
            <h2 className="font-display mt-4 text-lg font-bold text-ink">
              Remote Collaboration &amp; Feedback
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-ink-muted sm:text-sm">
              Operating remotely from Indonesia (UTC+7), communication prioritizes structured written briefs and staging preview URLs so international teams can review at their convenience without mandatory daily calls.
            </p>
          </article>

          <article className="rounded-2xl border border-line bg-white p-6">
            <FileText size={22} weight="duotone" className="text-forest" aria-hidden="true" />
            <h2 className="font-display mt-4 text-lg font-bold text-ink">
              Revisions &amp; Scope Changes
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-ink-muted sm:text-sm">
              Each fixed-scope build includes consolidated minor revision rounds during staging review. Features, pages, or integrations outside the written SOW are estimated transparently as a separate Change Request before execution.
            </p>
          </article>

          <article className="rounded-2xl border border-line bg-white p-6">
            <ShieldCheck size={22} weight="duotone" className="text-forest" aria-hidden="true" />
            <h2 className="font-display mt-4 text-lg font-bold text-ink">
              Ownership &amp; Handover
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-ink-muted sm:text-sm">
              Your domain stays registered under your business account. Upon final milestone settlement, the complete source code repository, build files, and handover checklist are transferred to you with zero vendor lock-in.
            </p>
          </article>
        </Container>
      </section>

      {/* CLIENT AGREEMENT PROCESS & 14-DAY WARRANTY BOUNDARIES */}
      <section className="border-b border-line bg-paper py-14 sm:py-18">
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-ink">
              Client Agreement Process
            </h2>
            <p className="mt-2 text-sm text-ink-muted">
              No online payment gateway or instant click-through contract booking is active on this website. Written project documents are reviewed and agreed per project:
            </p>
            <ol className="mt-6 space-y-4">
              {enAgreementWalkthrough.map((doc, idx) => (
                <li key={doc.stage} className="rounded-2xl border border-line bg-white p-4">
                  <p className="font-mono text-xs font-bold text-accent">
                    0{idx + 1} · {doc.stage}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-ink sm:text-sm">{doc.note}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-forest/20 bg-white p-6 shadow-soft">
              <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-ink">
                {enWarrantyPolicy.window}
              </h2>
              <p className="mt-2 text-sm text-ink-muted">
                Every completed project includes a 14-day post-launch bug-fix window starting at final handover, strictly bounded as follows:
              </p>

              <div className="mt-5">
                <p className="text-xs font-bold uppercase tracking-wider text-forest">Covered</p>
                <ul className="mt-2.5 space-y-2 text-xs text-ink sm:text-sm">
                  {enWarrantyPolicy.covered.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle size={16} weight="fill" className="mt-0.5 shrink-0 text-forest" aria-hidden="true" />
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
              { q: 'Which businesses can be served?', a: 'Solo owners, startups, SMEs, F&B, retail, beauty, consultants, contractors, suppliers, rentals, ecommerce, and enterprises worldwide.' },
              { q: 'What website can I get?', a: 'Static business sites, menus, retail/B2B catalogs, rental directories, portfolios, or custom database web apps scoped in writing.' },
              { q: 'What does it cost?', a: 'Introductory USD starting tiers: $350 Launch, $750 Growth, $1,000 Rental, $1,100 Catalog & RFQ, or Custom Apps from $2,500.' },
              { q: 'What is included and excluded?', a: 'Each SOW lists exact page, SKU, unit, and revision caps. Excluded items (live DB lock, payment gateways, ERP sync) require a separate quote.' },
              { q: 'What happens after inquiry?', a: 'We review your WhatsApp brief, check scope fit and materials, and return a written quotation and SOW proposal.' },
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
                Review live commercial client deliveries, our institutional portal, and interactive concept demos before starting a brief.
              </p>
              <div className="mt-5 flex flex-col gap-2.5">
                <Link
                  to="/en/work"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#e7c37e] px-5 text-xs font-bold text-[#06181e] transition-base hover:bg-[#f0d195]"
                >
                  Explore Portfolio
                  <ArrowRight size={14} weight="bold" aria-hidden="true" />
                </Link>
                <p className="text-center text-[11px] text-white/75">
                  Review{' '}
                  <Link to="/en/terms" className="font-semibold text-[#e7c37e] underline hover:text-white">
                    Terms of Service (Draft)
                  </Link>{' '}
                  &amp;{' '}
                  <Link to="/en/privacy" className="font-semibold text-[#e7c37e] underline hover:text-white">
                    Privacy Notice (Draft)
                  </Link>
                  .
                </p>
              </div>
            </div>
          </aside>
        </Container>
      </section>

      <EnContactBand />
    </div>
  );
}
