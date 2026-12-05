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
    <section id="proyek" className="section-stage overflow-x-clip border-b border-line bg-mist py-6 sm:py-8">
      <Container>
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <span className="inline-flex rounded-full border border-line bg-white px-2.5 py-0.5 text-[11px] font-bold text-forest">
              Proyek Nyata
            </span>
            <h2 className="font-display mt-1.5 text-balance text-xl font-bold leading-tight tracking-[-0.02em] sm:text-3xl">
              Proyek Nyata yang Pernah Dikerjakan.
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-ink-muted sm:text-sm">
              Website bisnis, portal kampus, dan aplikasi nyata karya Muhammad Aga Putra (terpisah dari Demo Konsep).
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
                      : 'border border-line bg-white text-ink hover:border-forest'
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
              className="group flex w-[86%] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-soft transition-base hover:-translate-y-0.5 sm:w-[48%] lg:w-[calc(33.333%-11px)]"
            >
              <div
                className={`aspect-[16/9] w-full overflow-hidden border-b border-line bg-paper ${
                  item.isMobile ? 'flex items-center justify-center p-2.5' : ''
                }`}
              >
                {item.isMobile ? (
                  <img
                    src={item.image}
                    alt={`Tampilan proyek ${item.title}`}
                    width={320}
                    height={640}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-auto rounded-xl bg-navy object-contain shadow-soft ring-4 ring-navy"
                  />
                ) : (
                  <img
                    src={item.image}
                    alt={`Tampilan proyek ${item.title}`}
                    width={1200}
                    height={750}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top transition-base group-hover:scale-[1.02]"
                  />
                )}
              </div>

              <div className="flex flex-1 flex-col p-4">
                <p className="text-[11px] font-semibold text-forest">{item.category}</p>
                <h3 className="mt-0.5 text-base font-bold tracking-tight text-ink">{item.title}</h3>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-ink-muted">{item.summary}</p>

                <div className="mt-auto pt-3">
                  {item.liveUrl ? (
                    <a
                      href={item.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-8 items-center gap-1.5 text-xs font-semibold text-forest transition-base hover:text-accent"
                    >
                      Kunjungi Website
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="text-xs font-medium text-ink-muted">{item.status}</span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </SnapCarousel>
      </Container>
    </section>
  );
}
