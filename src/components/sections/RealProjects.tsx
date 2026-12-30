import { ArrowUpRight, Buildings, Check, GraduationCap } from '@phosphor-icons/react';
import { useState } from 'react';
import { trackEvent } from '../../lib/analytics';
import { Link } from 'react-router-dom';
import { siteConfig } from '../../config/site';
import { realProjects } from '../../data/portfolio';
import { GoogleReviewRequestCard } from '../ui/BusinessQrCard';
import { Container } from '../ui/Container';
import { PhoneFrame } from '../ui/DeviceFrames';

type FilterTab = 'semua' | 'komersial' | 'institusi';

const verifiedPublicProjects = realProjects.filter(
  (p) => p.projectType === 'CLIENT_PROJECT' && p.publicationStatus === 'PUBLIC' && Boolean(p.liveUrl)
);

const commercialProjects = verifiedPublicProjects.filter((p) => p.id !== 'wilmarbuku');
const institutionalProjects = verifiedPublicProjects.filter((p) => p.id === 'wilmarbuku');

const tabs: readonly { id: FilterTab; label: string }[] = [
  { id: 'semua', label: `Semua (${verifiedPublicProjects.length})` },
  { id: 'komersial', label: `Proyek Komersial (${commercialProjects.length})` },
  { id: 'institusi', label: `Proyek Institusi (${institutionalProjects.length})` },
];

export function RealProjects() {
  const [active, setActive] = useState<FilterTab>('semua');

  const showCommercial = active === 'semua' || active === 'komersial';
  const showInstitutional = active === 'semua' || active === 'institusi';

  const renderCard = (item: (typeof verifiedPublicProjects)[number], isLead: boolean, isInstitutional: boolean) => (
    <article
      key={item.id}
      className={`group flex flex-col overflow-hidden rounded-2xl border bg-white transition-base hover:border-forest/45 ${
        isInstitutional ? 'border-forest/25' : 'border-ink/14'
      } ${isLead ? 'md:col-span-2 lg:grid lg:grid-cols-12 lg:items-stretch' : ''}`}
    >
      <div
        className={`border-b border-ink/10 bg-mist p-3 sm:p-4 ${
          isLead ? 'lg:col-span-6 lg:border-b-0 lg:border-r' : ''
        }`}
      >
        <div className="overflow-hidden rounded-lg border border-ink/12 bg-white shadow-soft">
          <div className="flex items-center justify-between gap-2 border-b border-ink/10 bg-paper px-3 py-1.5 text-[10px] font-medium text-ink-muted">
            <span className="truncate font-mono text-[10px]">
              {item.liveUrl?.replace(/^https?:\/\//, '').replace(/\/$/, '')}
            </span>
            <span className="shrink-0 font-bold uppercase tracking-wider text-forest">
              {isInstitutional ? 'Proyek Institusi' : 'Proyek Komersial'}
            </span>
          </div>
          <div className="relative overflow-hidden bg-mist pb-3">
            <div className="aspect-[16/10] w-[88%] overflow-hidden bg-mist">
              <img
                src={item.image}
                alt={`Screenshot desktop proyek nyata ${item.title}`}
                width={1200}
                height={750}
                decoding="async"
                className="h-full w-full object-cover object-top transition-base duration-500 group-hover:scale-[1.02]"
              />
            </div>
            <div className="absolute bottom-1.5 right-2 w-[23%] max-w-[116px]">
              <PhoneFrame
                src={item.image.replace('.webp', '-mobile.webp')}
                alt={`Screenshot mobile proyek nyata ${item.title}`}
              />
            </div>
          </div>
        </div>
      </div>

      <div className={`flex flex-1 flex-col justify-between p-5 sm:p-6 ${isLead ? 'lg:col-span-6' : ''}`}>
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/10 pb-2.5">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-accent">
              {isInstitutional ? (
                <GraduationCap className="size-3.5 text-forest" aria-hidden="true" />
              ) : (
                <Buildings className="size-3.5 text-forest" aria-hidden="true" />
              )}
              {item.category}
              {item.location ? ` · ${item.location}` : ''}
            </span>
            <div className="flex flex-wrap items-center gap-1.5">
              {item.buildOrigin && (
                <span className="rounded-full border border-ink/14 bg-paper px-2.5 py-0.5 text-[10px] font-semibold text-ink">
                  {item.buildOrigin}
                </span>
              )}
              <span className="rounded-full bg-mist px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-forest">
                {item.status}
              </span>
            </div>
          </div>

          <h3 className="font-display mt-3 text-xl font-bold tracking-[-0.02em] text-ink sm:text-2xl">
            {item.title}
          </h3>
          {item.businessContext && (
            <p className="mt-1 text-xs font-semibold leading-snug text-forest sm:text-[13px]">
              Konteks bisnis: {item.businessContext}
            </p>
          )}

          <dl className="mt-3 space-y-2 text-xs leading-relaxed text-ink-muted">
            {(item.challenge || item.initialNeed) && (
              <div>
                <dt className="inline font-bold text-ink">Masalah awal: </dt>
                <dd className="inline">{item.challenge ?? item.initialNeed}</dd>
              </div>
            )}
            {item.solution && (
              <div>
                <dt className="inline font-bold text-ink">Pekerjaan yang dilakukan: </dt>
                <dd className="inline">{item.solution}</dd>
              </div>
            )}
            {item.outcome && (
              <div>
                <dt className="inline font-bold text-ink">Hasil terverifikasi: </dt>
                <dd className="inline">{item.outcome}</dd>
              </div>
            )}
          </dl>

          {item.techStack && item.techStack.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {item.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-line bg-mist px-2.5 py-0.5 text-[10px] font-semibold text-forest"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}

          <ul className="mt-3.5 space-y-1.5 border-t border-ink/10 pt-3 text-xs text-ink">
            {item.features.map((feat) => (
              <li key={feat} className="flex items-center gap-2">
                <Check className="size-3.5 shrink-0 text-forest" aria-hidden="true" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        {item.liveUrl && (
          <div className="mt-5 flex flex-wrap items-center justify-between gap-2.5 border-t border-ink/10 pt-3.5">
            <a
              href={item.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent('portfolio_case_click', {
                  label: item.title,
                  location: 'id-real-projects',
                })
              }
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-forest px-4 text-xs font-bold text-white transition-base hover:bg-forest-soft"
            >
              Kunjungi Website Live
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
            <Link
              to="/tentang"
              className="inline-flex min-h-11 items-center px-2 text-xs font-semibold text-ink-muted hover:text-forest"
            >
              Detail Studi Kasus →
            </Link>
          </div>
        )}
      </div>
    </article>
  );

  return (
    <section id="proyek" className="section-stage overflow-x-clip border-b border-ink/12 bg-paper py-10 sm:py-14">
      <Container>
        <div className="flex flex-col gap-4 border-b border-ink/12 pb-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-accent">
              Bukti Pekerjaan Nyata · Terpisah dari Demo Konsep
            </p>
            <h2 className="font-display mt-2 text-balance text-2xl font-bold leading-[1.08] tracking-[-0.03em] text-ink sm:text-4xl">
              Proyek klien komersial &amp; institusi yang sudah live.
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-ink-muted sm:text-sm">
              Menampilkan <strong>{commercialProjects.length} proyek komersial nyata</strong> dan{' '}
              <strong>{institutionalProjects.length} proyek institusi (.ac.id)</strong> dalam kategori terpisah dengan
              tautan aktif yang dapat langsung Anda periksa.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter proyek komersial dan institusi"
            className="no-scrollbar flex gap-2 overflow-x-auto pb-1 lg:flex-wrap lg:justify-end lg:overflow-visible"
          >
            {tabs.map((tab) => {
              const selected = active === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActive(tab.id)}
                  className={`min-h-11 shrink-0 whitespace-nowrap rounded-full px-4 text-xs font-semibold transition-base ${
                    selected
                      ? 'bg-forest text-white shadow-soft'
                      : 'border border-ink/14 bg-white text-ink-muted hover:border-forest hover:text-ink'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {showCommercial && (
          <div className="mt-7">
            <div className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-forest">
              <Buildings className="size-4" aria-hidden="true" />
              <span>Proyek Komersial Nyata ({commercialProjects.length})</span>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:gap-7">
              {commercialProjects.map((item, idx) =>
                renderCard(item, commercialProjects.length % 2 === 1 && idx === 0, false)
              )}
            </div>
          </div>
        )}

        {showInstitutional && institutionalProjects.length > 0 && (
          <div className="mt-9 border-t border-ink/12 pt-7">
            <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-accent">
                <GraduationCap className="size-4 text-forest" aria-hidden="true" />
                <span>Proyek Institusi / Akademik Terpisah ({institutionalProjects.length})</span>
              </div>
              <span className="text-[11px] text-ink-muted">
                Non-komersial (.ac.id) — referensi sistem berdatabase &amp; autentikasi
              </span>
            </div>
            <div className="grid gap-6">
              {institutionalProjects.map((item) => renderCard(item, true, true))}
            </div>
          </div>
        )}

        <div className="mt-8 border-t border-ink/12 pt-6">
          <GoogleReviewRequestCard
            businessName={siteConfig.name}
            reviewUrl={siteConfig.googleReviewUrl}
            profileUrl={siteConfig.googleBusinessUrl}
            serviceArea="Melayani Seluruh Indonesia & Global (Remote · UTC+7)"
            lang="id"
            tone="light"
            location="id-portfolio-review"
          />
        </div>
      </Container>
    </section>
  );
}
