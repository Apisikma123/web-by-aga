import { ArrowUpRight, Check } from '@phosphor-icons/react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { realProjects, type ProjectCategory } from '../../data/portfolio';
import { Container } from '../ui/Container';
import { PhoneFrame } from '../ui/DeviceFrames';

type FilterTab = 'Semua' | ProjectCategory;

const tabs: readonly FilterTab[] = ['Semua', 'Website Bisnis', 'Sistem & Portal'];

const verifiedPublicProjects = realProjects.filter(
  (p) => p.projectType === 'CLIENT_PROJECT' && p.publicationStatus === 'PUBLIC' && Boolean(p.liveUrl)
);

export function RealProjects() {
  const [active, setActive] = useState<FilterTab>('Semua');

  const items =
    active === 'Semua'
      ? verifiedPublicProjects
      : verifiedPublicProjects.filter((p) => p.category === active);

  return (
    <section id="proyek" className="section-stage overflow-x-clip border-b border-ink/12 bg-paper py-10 sm:py-14">
      <Container>
        <div className="flex flex-col gap-4 border-b border-ink/12 pb-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-accent">
              Proyek Klien Aktif
            </p>
            <h2 className="font-display mt-2 text-balance text-2xl font-bold leading-[1.08] tracking-[-0.03em] text-ink sm:text-4xl">
              Karya klien terverifikasi dengan domain aktif.
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-ink-muted sm:text-sm">
              Ditampilkan terpisah dari demo konsep: 3 proyek klien komersial aktif serta 1 proyek institusi pendidikan (.ac.id) dengan izin publikasi.{' '}
              <Link to="/tentang" className="font-semibold text-forest underline decoration-forest/35 hover:text-accent">
                Lihat studi kasus &amp; profil studio
              </Link>
              .
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter kategori proyek klien"
            className="no-scrollbar flex gap-2 overflow-x-auto pb-1 lg:flex-wrap lg:justify-end lg:overflow-visible"
          >
            {tabs.map((tab) => {
              const selected = active === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActive(tab)}
                  className={`min-h-11 shrink-0 whitespace-nowrap rounded-full px-4 text-xs font-semibold transition-base ${
                    selected
                      ? 'bg-forest text-white shadow-soft'
                      : 'border border-ink/14 bg-white text-ink-muted hover:border-forest hover:text-ink'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-7 grid gap-6 md:grid-cols-2 lg:gap-8">
          {items.map((item, idx) => {
            const leadFeature = idx === 0 && active === 'Semua' && items.length > 2;
            return (
              <article
                key={item.id}
                className={`group flex flex-col overflow-hidden rounded-xl border border-ink/14 bg-white transition-base hover:border-forest/40 ${
                  leadFeature ? 'md:col-span-2 lg:grid lg:grid-cols-12 lg:items-stretch' : ''
                }`}
              >
                <div
                  className={`border-b border-ink/10 bg-mist p-3 sm:p-4 ${
                    leadFeature ? 'lg:col-span-7 lg:border-b-0 lg:border-r' : ''
                  }`}
                >
                  <div className="overflow-hidden rounded-lg border border-ink/12 bg-white shadow-soft">
                    <div className="flex items-center justify-between border-b border-ink/10 bg-paper px-3 py-1.5 text-[10px] font-medium text-ink-muted">
                      <span className="truncate font-mono text-[10px]">
                        {item.liveUrl?.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                      </span>
                      <span className="font-semibold uppercase tracking-wider text-forest">{item.status}</span>
                    </div>
                    <div className="relative overflow-hidden bg-mist pb-3">
                      <div className="aspect-[16/10] w-[88%] overflow-hidden bg-mist">
                        <img
                          src={item.image}
                          alt={`Tampilan desktop proyek klien ${item.title}`}
                          width={1200}
                          height={750}
                          decoding="async"
                          className="h-full w-full object-cover object-top transition-base duration-500 group-hover:scale-[1.02]"
                        />
                      </div>
                      <div className="absolute bottom-1.5 right-2 w-[23%] max-w-[116px]">
                        <PhoneFrame
                          src={item.image.replace('.webp', '-mobile.webp')}
                          alt={`Tampilan mobile proyek klien ${item.title}`}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className={`flex flex-1 flex-col justify-between p-5 sm:p-6 ${leadFeature ? 'lg:col-span-5' : ''}`}>
                  <div>
                    <div className="flex items-baseline justify-between gap-2 border-b border-ink/10 pb-2.5">
                      <span className="font-mono text-xs font-semibold text-accent">
                        {item.category}
                      </span>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-forest">
                        {item.status}
                      </span>
                    </div>

                    <h3 className="font-display mt-3 text-xl font-bold tracking-[-0.02em] text-ink sm:text-2xl">
                      {item.title}
                    </h3>
                    {item.businessContext && (
                      <p className="mt-1.5 text-xs font-semibold leading-snug text-ink sm:text-[13px]">
                        {item.businessContext}
                      </p>
                    )}
                    {item.initialNeed && (
                      <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                        <span className="font-semibold text-ink">Kebutuhan proyek:</span> {item.initialNeed}
                      </p>
                    )}

                    <ul className="mt-3.5 space-y-1.5 border-t border-ink/10 pt-3 text-xs text-ink-muted">
                      {item.features.map((feat) => (
                        <li key={feat} className="flex items-center gap-2">
                          <Check className="size-3.5 shrink-0 text-forest" aria-hidden="true" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {item.liveUrl && (
                    <div className="mt-5 border-t border-ink/10 pt-3.5">
                      <a
                        href={item.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-forest underline decoration-forest/35 transition-base hover:text-accent hover:decoration-accent"
                      >
                        Buka Website Klien
                        <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
