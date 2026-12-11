import { ArrowUpRight, Check } from 'lucide-react';
import { useState } from 'react';
import { realProjects, type ProjectCategory } from '../../data/portfolio';
import { Container } from '../ui/Container';
import { SnapCarousel } from '../ui/SnapCarousel';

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
    <section id="proyek" className="section-stage overflow-x-clip border-b border-ink/12 bg-paper py-6 sm:py-8">
      <Container>
        <div className="flex flex-col gap-3 border-b border-ink/12 pb-3.5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <h2 className="font-display text-balance text-2xl font-bold leading-[1.08] tracking-[-0.03em] text-ink sm:text-4xl">
              Proyek klien terverifikasi yang sudah aktif.
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-ink-muted sm:text-sm">
              Hanya menampilkan proyek klien nyata dengan domain aktif yang telah dikonfirmasi oleh Muhammad Aga Putra.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter kategori proyek"
            className="no-scrollbar flex gap-2 overflow-x-auto pb-1 lg:overflow-visible"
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
                  className={`min-h-8 shrink-0 whitespace-nowrap rounded-full px-3.5 text-xs font-semibold transition-base ${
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

        <SnapCarousel label="Proyek nyata Web by Aga" count={items.length} resetKey={active} className="mt-5">
          {items.map((item, idx) => (
            <article
              key={item.id}
              className="group flex w-[86%] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-forest/14 bg-white shadow-soft transition-base duration-300 hover:-translate-y-0.5 hover:border-forest/35 sm:w-[48%] lg:w-[calc(33.333%-11px)]"
            >
              <div
                className={`aspect-[16/10] w-full overflow-hidden border-b border-ink/10 bg-mist ${
                  item.isMobile ? 'flex items-center justify-center p-3' : ''
                }`}
              >
                <div className={`scroll-proj-media ${item.isMobile ? 'h-full' : 'h-full w-full'}`}>
                  {item.isMobile ? (
                    <img
                      src={item.image}
                      alt={`Tampilan proyek ${item.title}`}
                      width={320}
                      height={640}
                      loading={idx < 3 ? 'eager' : 'lazy'}
                      decoding="async"
                      className="h-full w-auto rounded-xl bg-navy object-contain ring-4 ring-navy transition-base duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <img
                      src={item.image}
                      alt={`Tampilan proyek ${item.title}`}
                      width={1200}
                      height={750}
                      loading={idx < 3 ? 'eager' : 'lazy'}
                      decoding="async"
                      className="h-full w-full object-cover object-top transition-base duration-500 group-hover:scale-[1.03]"
                    />
                  )}
                </div>
              </div>

              <div className="flex flex-1 flex-col p-4">
                <div className="flex items-baseline justify-between gap-2 text-[11px] font-semibold text-forest">
                  <span>{item.category}</span>
                  <span className="rounded-full bg-mist px-2 py-0.5 text-[10px] font-bold text-forest">{item.status}</span>
                </div>
                <h3 className="font-display mt-1.5 text-base font-bold tracking-[-0.02em] text-ink">{item.title}</h3>
                {item.businessContext && (
                  <p className="mt-1 text-[11px] font-medium leading-snug text-ink">{item.businessContext}</p>
                )}
                {item.initialNeed && (
                  <p className="mt-0.5 text-[11px] leading-snug text-ink-muted">
                    <strong className="font-semibold text-ink">Kebutuhan awal:</strong> {item.initialNeed}
                  </p>
                )}
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-ink-muted">{item.summary}</p>
                <ul className="mt-2.5 space-y-1 text-[11px] text-ink-muted">
                  {item.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-1.5">
                      <Check className="size-3 shrink-0 text-forest" aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                {item.liveUrl && (
                  <div className="mt-auto pt-3">
                    <a
                      href={item.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-forest underline decoration-forest/35 transition-base hover:text-accent hover:decoration-accent"
                    >
                      Kunjungi Website
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </div>
            </article>
          ))}
        </SnapCarousel>
      </Container>
    </section>
  );
}
