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
    <section id="proyek" className="section-stage overflow-x-clip border-b border-line bg-mist py-12 sm:py-16">
      <Container>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="inline-flex rounded-full border border-line bg-white px-3 py-1 text-xs font-bold text-forest">
              Proyek Nyata
            </p>
            <h2 className="font-display mt-2.5 text-balance text-2xl font-bold leading-tight tracking-[-0.02em] sm:text-4xl">
              Proyek Nyata yang Pernah Dikerjakan.
            </h2>
            <p className="mt-2.5 max-w-[58ch] text-sm leading-relaxed text-ink-muted sm:text-base">
              Website bisnis, sistem portal kampus, dan aplikasi yang benar-benar pernah dikerjakan Muhammad Aga Putra
              (terpisah dari Demo Konsep).
            </p>
          </div>

          <div role="tablist" aria-label="Filter kategori proyek" className="flex flex-wrap gap-1.5">
            {tabs.map((tab) => {
              const selected = active === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActive(tab)}
                  className={`min-h-9 rounded-full px-3.5 text-xs font-semibold transition-base ${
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

        <SnapCarousel label="Proyek nyata Web by Aga" count={items.length} resetKey={active} className="mt-6">
          {items.map((item) => (
            <article
              key={item.id}
              className="group flex w-[86%] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-soft transition-base hover:-translate-y-0.5 sm:w-[48%] lg:w-[calc(33.333%-11px)]"
            >
              <div
                className={`aspect-[16/10] w-full overflow-hidden border-b border-line bg-paper ${
                  item.isMobile ? 'flex items-center justify-center p-3' : ''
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

              <div className="flex flex-1 flex-col p-5">
                <p className="text-xs font-semibold text-forest">{item.category}</p>
                <h3 className="mt-1 text-base font-bold tracking-tight text-ink">{item.title}</h3>
                <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-ink-muted sm:text-sm">
                  {item.summary}
                </p>

                <div className="mt-auto pt-4">
                  {item.liveUrl ? (
                    <a
                      href={item.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-9 items-center gap-1.5 text-xs font-semibold text-forest transition-base hover:text-accent sm:text-sm"
                    >
                      Kunjungi Website
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="text-xs font-medium text-ink-muted">{item.status}</span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </SnapCarousel>

        <div className="mt-5 flex flex-col gap-2 rounded-2xl border border-dashed border-forest/30 bg-white px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-display text-sm font-bold text-ink">Ulasan Klien Terverifikasi</h3>
            <p className="mt-0.5 text-xs leading-relaxed text-ink-muted">
              Ruang ini khusus menampilkan ulasan asli dari klien yang telah selesai pengerjaan (kami tidak memasang
              testimoni atau rating buatan).
            </p>
          </div>
          <span className="shrink-0 rounded-full bg-mist px-3 py-1 text-[11px] font-semibold text-forest">
            Terverifikasi manual
          </span>
        </div>
      </Container>
    </section>
  );
}
