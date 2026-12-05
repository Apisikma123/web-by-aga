import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { realProjects, type ProjectCategory } from '../../data/portfolio';
import { Container } from '../ui/Container';
import { SnapCarousel } from '../ui/SnapCarousel';

type FilterTab = 'Semua' | ProjectCategory;

const tabs: readonly FilterTab[] = ['Semua', 'Website Bisnis', 'Sistem & Portal', 'Aplikasi & Simulasi'];

export function RealProjects() {
  const [active, setActive] = useState<FilterTab>('Semua');

  const items = active === 'Semua' ? realProjects : realProjects.filter((p) => p.category === active);

  return (
    <section id="proyek" className="section-stage overflow-x-clip border-b border-line bg-paper py-6 sm:py-8">
      <Container>
        <div className="flex flex-col gap-3 border-b border-forest/12 pb-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <h2 className="font-grotesk text-balance text-xl font-medium leading-[1.12] tracking-[-0.03em] text-ink sm:text-3xl">
              Karya nyata yang sudah <span className="italic text-forest">dikerjakan.</span>
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-ink-muted sm:text-sm">
              Website bisnis, portal kampus, dan aplikasi nyata oleh Muhammad Aga Putra (terpisah dari Demo Konsep).
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter kategori proyek"
            className="no-scrollbar flex gap-1.5 overflow-x-auto pb-0.5 lg:flex-wrap lg:overflow-visible"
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
                  className={`min-h-8 shrink-0 whitespace-nowrap rounded-full px-3 text-xs font-semibold transition-base ${
                    selected
                      ? 'bg-forest text-white shadow-soft'
                      : 'border border-line bg-white text-ink-muted hover:border-forest hover:text-ink'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        <SnapCarousel label="Proyek nyata Web by Aga" count={items.length} resetKey={active} className="mt-4">
          {items.map((item) => (
            <article
              key={item.id}
              className="card-gallery group flex w-[86%] shrink-0 snap-start flex-col overflow-hidden rounded-[1.35rem] border border-forest/10 bg-white transition-base duration-300 hover:-translate-y-1 hover:border-forest/30 sm:w-[48%] lg:w-[calc(33.333%-11px)]"
            >
              <div
                className={`relative aspect-[16/9] w-full overflow-hidden border-b border-forest/8 bg-mist ${
                  item.isMobile ? 'flex items-center justify-center p-2.5' : ''
                }`}
              >
                <span className="absolute left-3 top-3 z-10 rounded-full bg-[#06181e]/82 px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-[#e7c37e] backdrop-blur-md">
                  {item.category}
                </span>
                {item.isMobile ? (
                  <img
                    src={item.image}
                    alt={`Tampilan proyek ${item.title}`}
                    width={320}
                    height={640}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-auto rounded-xl bg-navy object-contain shadow-soft ring-4 ring-navy transition-base duration-500 group-hover:scale-[1.03]"
                  />
                ) : (
                  <img
                    src={item.image}
                    alt={`Tampilan proyek ${item.title}`}
                    width={1200}
                    height={750}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top transition-base duration-500 group-hover:scale-[1.04]"
                  />
                )}
              </div>

              <div className="flex flex-1 flex-col p-4">
                <h3 className="font-grotesk text-base font-semibold tracking-[-0.02em] text-ink">{item.title}</h3>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-ink-muted">{item.summary}</p>

                <div className="mt-auto flex items-center justify-between border-t border-line/80 pt-3">
                  {item.liveUrl ? (
                    <a
                      href={item.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-8 items-center gap-1.5 text-xs font-semibold text-forest transition-base hover:text-accent"
                    >
                      Kunjungi Website
                      <ArrowUpRight className="size-3.5 transition-base group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="text-xs font-medium text-ink-muted">{item.status}</span>
                  )}
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-forest/55">Proyek Nyata</span>
                </div>
              </div>
            </article>
          ))}
        </SnapCarousel>
      </Container>
    </section>
  );
}
