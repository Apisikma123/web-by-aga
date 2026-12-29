import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, FileText, Info, LockKey, ShieldCheck } from '@phosphor-icons/react';
import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Container } from '../components/ui/Container';
import { Icon3DBadge } from '../components/ui/Icon3DBadge';
import { btn } from '../components/ui/button';
import { legalDocuments, type LegalDocKey } from '../data/legalDocuments';
import { getRouteSeo } from '../data/seo';
import {
  getAnalyticsConsentState,
  setAnalyticsConsent,
  type AnalyticsConsentState,
} from '../lib/analytics';

export default function LegalDocumentPage({ docKey }: { readonly docKey: LegalDocKey }) {
  const doc = legalDocuments[docKey];
  const meta = getRouteSeo(doc.path);
  const isEn = doc.lang === 'en';
  const [consentState, setConsentState] = useState<AnalyticsConsentState>('unset');

  useEffect(() => {
    setConsentState(getAnalyticsConsentState());
    const sync = () => setConsentState(getAnalyticsConsentState());
    window.addEventListener('wba:consent-change', sync);
    return () => window.removeEventListener('wba:consent-change', sync);
  }, []);

  return (
    <div className="overflow-x-clip bg-paper text-ink">
      <section
        className={`border-b border-white/10 bg-[#06181e] pb-12 text-white sm:pb-16 ${
          isEn ? 'pt-24 sm:pt-28' : 'pt-24 sm:pt-32'
        }`}
      >
        <Container>
          <Breadcrumbs items={meta.breadcrumbs} dark />
          <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#e7c37e]">
            {docKey.includes('privacy') ? (
              <LockKey className="size-3.5" weight="duotone" aria-hidden="true" />
            ) : (
              <FileText className="size-3.5" weight="duotone" aria-hidden="true" />
            )}
            <span>{doc.eyebrow}</span>
          </p>
          <h1 className="font-display mt-3 max-w-4xl text-balance text-3xl font-bold leading-[1.08] tracking-[-0.025em] text-white sm:text-5xl">
            {doc.title}
          </h1>
          <p className="mt-4 max-w-[64ch] break-words [overflow-wrap:anywhere] text-sm leading-relaxed text-white/85 sm:text-base">{doc.lead}</p>

          <div
            role="note"
            aria-label={isEn ? 'Public website scope notice' : 'Pemberitahuan ruang lingkup situs'}
            className="mt-6 flex max-w-3xl items-start gap-3 rounded-2xl border border-white/15 bg-white/6 p-4 text-xs leading-relaxed text-white/90"
          >
            <Info className="mt-0.5 size-4 shrink-0 text-[#e7c37e]" aria-hidden="true" />
            <div>
              <p className="font-bold uppercase tracking-wider text-[#e7c37e]">{doc.scopeBadge}</p>
              <p className="mt-1 text-white/90">{doc.scopeNotice}</p>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-12 sm:py-16">
        <Container className="grid gap-10 lg:grid-cols-12">
          <article className="min-w-0 space-y-6 lg:col-span-8">
            <div className="min-w-0 rounded-2xl border border-line bg-mist p-5 text-xs leading-relaxed text-ink [overflow-wrap:anywhere]">
              <div className="flex flex-wrap items-start gap-3">
                <Icon3DBadge
                  icon={docKey.includes('privacy') ? LockKey : ShieldCheck}
                  tone="ivory"
                  size="sm"
                />
                <div className="grid flex-1 gap-3 sm:grid-cols-2">
                  <div>
                    <span className="block font-bold text-forest">
                      {isEn ? 'Document Version' : 'Versi Dokumen'}
                    </span>
                    <span>
                      {doc.meta.version} · {isEn ? 'Last technical review' : 'Tinjauan teknis'}: {doc.meta.lastReviewed}
                    </span>
                  </div>
                  <div>
                    <span className="block font-bold text-forest">
                      {isEn ? 'Developer & Studio' : 'Pengembang & Studio'}
                    </span>
                    <span>{doc.meta.operator}</span>
                  </div>
                </div>
              </div>
              <p className="mt-3 border-t border-line pt-3">
                <strong className="text-forest">
                  {isEn ? 'Requests / Contact Channel:' : 'Kanal Permintaan / Kontak:'}
                </strong>{' '}
                {doc.meta.contactChannelLabel}
              </p>
            </div>

            {doc.sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-24 rounded-2xl border border-ink/12 bg-white p-6 shadow-soft"
              >
                <h2 className="font-display text-xl font-bold tracking-[-0.015em] text-ink sm:text-2xl">
                  {section.heading}
                </h2>
                <div className="mt-3 min-w-0 space-y-3 text-sm leading-relaxed text-ink-muted [overflow-wrap:anywhere]">
                  {section.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
                {section.bullets && section.bullets.length > 0 && (
                  <ul className="mt-4 min-w-0 space-y-2 border-t border-line pt-4 text-xs leading-relaxed text-ink [overflow-wrap:anywhere] sm:text-sm">
                    {section.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <ShieldCheck className="mt-0.5 size-4 shrink-0 text-forest" aria-hidden="true" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            {docKey.includes('privacy') && (
              <section
                id={isEn ? 'analytics-privacy-choices' : 'pilihan-privasi-analytics'}
                className="scroll-mt-24 rounded-2xl border border-forest/20 bg-mist p-6 shadow-soft"
              >
                <h2 className="font-display text-xl font-bold tracking-[-0.015em] text-ink">
                  {isEn ? 'Optional Analytics Privacy Choice' : 'Pilihan Privasi Analytics Opsional'}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-ink-muted sm:text-sm">
                  {isEn
                    ? 'By default, optional analytics collection is off until you choose Accept Analytics. You can update or change your choice in this browser at any time.'
                    : 'Secara default, pengumpulan analytics opsional tidak aktif sebelum Anda memilih Terima Analytics. Pilihan ini tersimpan di browser dan dapat diubah kapan saja.'}
                </p>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-white p-4">
                  <div className="text-xs">
                    <span className="font-bold text-ink">
                      {isEn ? 'Current status: ' : 'Status saat ini: '}
                    </span>
                    <span
                      className={
                        consentState === 'accepted'
                          ? 'font-bold text-forest'
                          : 'font-bold text-accent'
                      }
                    >
                      {consentState === 'accepted'
                        ? isEn
                          ? 'Accepted (Analytics enabled)'
                          : 'Terima Analytics (Analytics diizinkan)'
                        : consentState === 'rejected'
                          ? isEn
                            ? 'Rejected (Analytics disabled)'
                            : 'Ditolak (Analytics nonaktif)'
                          : isEn
                            ? 'Not chosen yet (Default: Analytics disabled)'
                            : 'Belum memilih (Default: Analytics nonaktif)'}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setAnalyticsConsent('rejected')}
                      className={`inline-flex min-h-10 items-center justify-center rounded-full border px-4 text-xs font-bold transition-base ${
                        consentState === 'rejected'
                          ? 'border-accent bg-accent text-white'
                          : 'border-ink/20 bg-paper text-ink hover:border-accent'
                      }`}
                    >
                      {isEn ? 'Reject Analytics' : 'Tolak Analytics'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setAnalyticsConsent('accepted')}
                      className={`inline-flex min-h-10 items-center justify-center rounded-full border px-4 text-xs font-bold transition-base ${
                        consentState === 'accepted'
                          ? 'border-forest bg-forest text-white'
                          : 'border-forest/30 bg-paper text-forest hover:bg-forest hover:text-white'
                      }`}
                    >
                      {isEn ? 'Accept Analytics' : 'Terima Analytics'}
                    </button>
                  </div>
                </div>
              </section>
            )}
          </article>

          <aside className="min-w-0 space-y-5 lg:col-span-4">
            <div className="rounded-2xl border border-line bg-white p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-accent">
                {isEn ? 'Quick Navigation' : 'Daftar Isi Bagian'}
              </p>
              <ul className="mt-3 space-y-1.5 text-xs">
                {doc.sections.map((s) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="inline-flex min-h-10 items-center text-ink-muted hover:text-forest hover:underline"
                    >
                      {s.heading}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-line bg-mist p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-forest">
                {isEn ? 'Related Policies & Pages' : 'Kebijakan & Halaman Terkait'}
              </p>
              <ul className="mt-3 divide-y divide-line text-xs font-semibold">
                {doc.relatedLinks.map((lnk) => (
                  <li key={lnk.to}>
                    <Link
                      to={lnk.to}
                      className="flex min-h-10 items-center justify-between gap-2 text-forest hover:text-accent"
                    >
                      <span>{lnk.label}</span>
                      <ArrowUpRight className="size-3.5 shrink-0" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>

              <Link
                to={doc.inquiryCta.to}
                className={btn(isEn ? 'forest' : 'lime', 'mt-5 min-h-11 w-full text-xs font-bold')}
              >
                {doc.inquiryCta.label}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </aside>
        </Container>
      </section>
    </div>
  );
}
