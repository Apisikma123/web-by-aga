import {
  ArrowUpRight,
  BookOpen,
  Check,
  ClipboardText,
  Clock,
  Lightbulb,
  WhatsappLogo,
} from '@phosphor-icons/react';
import { Link, useParams } from 'react-router-dom';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Container } from '../components/ui/Container';
import { BrowserFrame } from '../components/ui/DeviceFrames';
import { Icon3DBadge } from '../components/ui/Icon3DBadge';
import { WhatsAppLink } from '../components/ui/WhatsAppLink';
import { btn } from '../components/ui/button';
import { siteConfig } from '../config/site';
import { getGuideBySlug, guideArticles } from '../data/guides';
import { portfolioItems } from '../data/portfolio';
import { getRouteSeo } from '../data/seo';
import NotFound from './NotFound';

export default function GuideDetailPage() {
  const { slug = '' } = useParams();
  const guide = getGuideBySlug(slug);

  if (!guide) {
    return <NotFound />;
  }

  const meta = getRouteSeo(`/panduan/${guide.slug}`);
  const demos = guide.relatedDemoSlugs
    .map((s) => portfolioItems.find((d) => d.slug === s))
    .filter((d): d is NonNullable<typeof d> => Boolean(d));
  const currentIndex = guideArticles.findIndex((g) => g.slug === guide.slug);
  const peers = guideArticles.filter((g) => g.slug !== guide.slug);
  const rotatedIndices =
    peers.length > 0
      ? Array.from(new Set([0, 2, 4].map((offset) => (Math.max(currentIndex, 0) + offset) % peers.length)))
      : [];
  const otherGuides = rotatedIndices
    .map((idx) => peers[idx])
    .filter((item): item is (typeof peers)[number] => Boolean(item));

  return (
    <article className="bg-paper text-ink">
      <header className="border-b border-white/10 bg-[#06181e] pb-10 pt-24 text-white sm:pb-14 sm:pt-32">
        <Container>
          <Breadcrumbs items={meta.breadcrumbs} dark />
          <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-wider text-[#e7c37e]">
            <span className="inline-flex items-center gap-1.5">
              <BookOpen className="size-3.5" weight="duotone" aria-hidden="true" />
              {guide.category}
            </span>
            <span className="text-white/50">·</span>
            <span className="inline-flex items-center gap-1 text-white/75">
              <Clock className="size-3.5" weight="bold" aria-hidden="true" />
              {guide.readingMinutes} menit baca
            </span>
            <span className="text-white/50">·</span>
            <span className="text-white/75">Diperbarui {guide.updatedAt}</span>
          </div>
          <h1 className="font-display mt-3 max-w-4xl text-balance text-2xl font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-4xl lg:text-5xl">
            {guide.title}
          </h1>
          <p className="mt-3 text-xs text-white/75 sm:text-sm">
            Ditulis oleh{' '}
            <a
              href={siteConfig.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#e7c37e] underline decoration-[#e7c37e]/45 hover:text-white"
            >
              {siteConfig.owner}
            </a>{' '}
            ({siteConfig.name})
          </p>

          <div className="mt-6 max-w-3xl rounded-2xl border border-[#e7c37e]/35 bg-white/[0.05] p-5">
            <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-[#e7c37e]">
              <Lightbulb className="size-3.5" weight="duotone" aria-hidden="true" />
              Jawaban Singkat
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-white/90">{guide.directAnswer}</p>
          </div>
        </Container>
      </header>

      <section className="border-b border-line bg-paper py-10 sm:py-14">
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="min-w-0 space-y-8 lg:col-span-8">
            <div className="rounded-2xl border border-line bg-mist p-5">
              <div className="flex items-center gap-3">
                <Icon3DBadge icon={ClipboardText} tone="petrol" size="sm" />
                <h2 className="font-display text-base font-bold text-ink sm:text-lg">Poin Penting</h2>
              </div>
              <ul className="mt-3 space-y-2">
                {guide.keyTakeaways.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-xs leading-relaxed text-ink sm:text-sm">
                    <Check className="mt-0.5 size-4 shrink-0 text-forest" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {guide.sections.map((sec) => (
              <section key={sec.heading} className="space-y-3">
                <h2 className="font-display text-xl font-bold tracking-[-0.015em] text-ink sm:text-2xl">
                  {sec.heading}
                </h2>
                {sec.paragraphs.map((p) => (
                  <p key={p} className="text-sm leading-relaxed text-ink-muted sm:text-[15px]">
                    {p}
                  </p>
                ))}
                {sec.bullets && (
                  <ul className="space-y-1.5 pl-4 text-sm text-ink-muted">
                    {sec.bullets.map((b) => (
                      <li key={b} className="list-disc">
                        {b}
                      </li>
                    ))}
                  </ul>
                )}
                {sec.table && (
                  <div className="mt-4 overflow-x-auto rounded-2xl border border-line bg-white">
                    <table className="w-full border-collapse text-left text-xs sm:text-sm">
                      <thead>
                        <tr className="border-b border-line bg-mist text-forest">
                          {sec.table.headers.map((h) => (
                            <th key={h} className="px-4 py-2.5 font-bold">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-line">
                        {sec.table.rows.map((row) => (
                          <tr key={row[0]}>
                            {row.map((cell, idx) => (
                              <td
                                key={`${row[0]}-${idx}`}
                                className={`px-4 py-2.5 ${idx === 0 ? 'font-semibold text-ink' : 'text-ink-muted'}`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            ))}

            {demos.length > 0 && (
              <div className="border-t border-line pt-6">
                <h2 className="font-display text-xl font-bold text-ink">Contoh Demo Konsep Terkait</h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-3">
                  {demos.map((d) => (
                    <Link
                      key={d.slug}
                      to={d.demoPath}
                      className="group rounded-xl border border-line bg-white p-3 transition-base hover:border-forest/40"
                    >
                      <BrowserFrame src={d.desktopImage} alt={`Demo ${d.brand}`} />
                      <p className="font-display mt-2.5 text-sm font-bold text-ink group-hover:text-forest">{d.brand}</p>
                      <p className="text-[11px] text-ink-muted">{d.category}</p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <aside className="min-w-0 space-y-5 lg:col-span-4">
            <div className="rounded-2xl bg-forest p-6 text-white">
              <Icon3DBadge icon={WhatsappLogo} tone="champagne" size="sm" className="mb-3" />
              <h2 className="font-display text-lg font-bold text-white">Konsultasikan Website Bisnis Anda</h2>
              <p className="mt-2 text-xs leading-relaxed text-white/80 sm:text-sm">
                Paket siap online mulai Rp200.000 dengan jasa sekali bayar dan tombol WhatsApp langsung.
              </p>
              <WhatsAppLink
                message={guide.waMessage}
                trackLabel={`Guide Sidebar: ${guide.slug}`}
                className={btn('lime', 'mt-4 min-h-11 w-full text-xs font-bold')}
              >
                <WhatsappLogo className="size-4 shrink-0" weight="fill" aria-hidden="true" />
                Diskusikan Proyek
              </WhatsAppLink>
              <Link
                to={guide.relatedServicePath}
                className="mt-3 inline-flex min-h-10 w-full items-center justify-center gap-1 rounded-full border border-white/25 px-4 text-xs font-semibold text-white hover:border-[#e7c37e]"
              >
                {guide.relatedServiceLabel}
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </Link>
              {guide.secondaryServicePath && guide.secondaryServiceLabel && (
                <Link
                  to={guide.secondaryServicePath}
                  className="mt-2 inline-flex min-h-10 w-full items-center justify-center gap-1 rounded-full border border-white/15 px-4 text-xs font-semibold text-white/90 hover:border-[#e7c37e]"
                >
                  {guide.secondaryServiceLabel}
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </Link>
              )}
            </div>

            <div className="rounded-2xl border border-line bg-mist p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-accent">Panduan Lainnya</p>
              <ul className="mt-3 space-y-3">
                {otherGuides.map((other) => (
                  <li key={other.slug} className="border-b border-line pb-2.5 last:border-b-0 last:pb-0">
                    <Link
                      to={`/panduan/${other.slug}`}
                      className="text-xs font-semibold leading-snug text-ink hover:text-forest sm:text-sm"
                    >
                      {other.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </Container>
      </section>
    </article>
  );
}
