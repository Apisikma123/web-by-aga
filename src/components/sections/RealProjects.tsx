import { ArrowUpRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { realProjects, type ProjectCategory } from '../../data/portfolio';
import { loadGsap, onFirstInteraction } from '../../lib/gsap';
import { Container } from '../ui/Container';

type FilterTab = 'Semua' | ProjectCategory;

const tabs: readonly FilterTab[] = ['Semua', 'Website Bisnis', 'Sistem & Portal', 'Aplikasi & Simulasi'];

export function RealProjects() {
  const [active, setActive] = useState<FilterTab>('Semua');
  const sectionRef = useRef<HTMLElement>(null);

  const items = active === 'Semua' ? realProjects : realProjects.filter((p) => p.category === active);

  useEffect(() => {
    let alive = true;
    let revert: (() => void) | null = null;

    const cancelInteract = onFirstInteraction(() => {
      void loadGsap().then(({ gsap, ScrollTrigger }) => {
        if (!alive || !sectionRef.current) return;
        const dx = window.innerWidth < 768 ? 16 : 38;
        const mm = gsap.matchMedia();

        mm.add('(prefers-reduced-motion: no-preference)', () => {
          const ctx = gsap.context(() => {
            const variants: readonly gsap.TweenVars[] = [
              { x: -dx, y: 30, rotate: -2.2, scale: 0.95 },
              { y: 48, scale: 0.91 },
              { x: dx, y: 30, rotate: 2.2, scale: 0.95 },
              { x: -dx * 0.7, y: 38, rotate: -1.4, scale: 0.94 },
              { y: 54, scale: 0.89 },
              { x: dx * 0.7, y: 38, rotate: 1.4, scale: 0.94 },
            ];

            gsap.utils.toArray<HTMLElement>('[data-proj-card]').forEach((card) => {
              const variant = Number(card.dataset.projCard || 0) % 6;
              const fromVars = variants[variant]!;
              gsap.fromTo(card, fromVars, {
                x: 0,
                y: 0,
                rotate: 0,
                scale: 1,
                ease: 'none',
                force3D: true,
                scrollTrigger: {
                  trigger: card,
                  start: 'top 95%',
                  end: 'top 55%',
                  scrub: 0.7,
                  invalidateOnRefresh: true,
                },
              });
            });

            gsap.utils.toArray<HTMLElement>('[data-proj-media]').forEach((media) => {
              gsap.fromTo(
                media,
                { scale: 1.07, yPercent: -4 },
                {
                  scale: 1,
                  yPercent: 4,
                  ease: 'none',
                  force3D: true,
                  scrollTrigger: {
                    trigger: media,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: 0.7,
                  },
                }
              );
            });
          }, sectionRef);

          ScrollTrigger.refresh();
          return () => ctx.revert();
        });

        revert = () => mm.revert();
      });
    });

    return () => {
      alive = false;
      cancelInteract();
      revert?.();
    };
  }, [active]);

  return (
    <section ref={sectionRef} id="proyek" className="overflow-x-clip border-y border-line bg-mist py-20 sm:py-28">
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-display text-balance text-3xl font-bold leading-tight tracking-[-0.02em] sm:text-[2.6rem]">
              Proyek Nyata yang Pernah Dikerjakan.
            </h2>
            <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-ink-muted sm:text-lg">
              Website bisnis, sistem portal kampus, hingga aplikasi mobile buatan Muhammad Aga Putra.
            </p>
          </div>

          <div role="tablist" aria-label="Filter kategori proyek" className="flex flex-wrap gap-2">
            {tabs.map((tab) => {
              const selected = active === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActive(tab)}
                  className={`min-h-10 rounded-full px-4 text-sm font-medium transition-base ${
                    selected
                      ? 'bg-forest text-white'
                      : 'border border-line bg-white text-ink hover:bg-paper'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, idx) => {
            const lead = active === 'Semua' && idx === 0;
            return (
              <article
                key={item.id}
                data-proj-card={idx % 6}
                className={`group flex flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-soft transition-base hover:-translate-y-0.5 ${
                  lead ? 'sm:col-span-2 lg:col-span-2 lg:grid lg:grid-cols-[1.15fr_0.85fr]' : ''
                }`}
              >
                <div
                  className={`w-full overflow-hidden bg-paper ${
                    lead ? 'aspect-[16/10] border-b border-line lg:aspect-auto lg:h-full lg:border-b-0 lg:border-r' : 'aspect-[16/10] border-b border-line'
                  } ${item.isMobile ? 'flex items-center justify-center p-3' : ''}`}
                >
                <div data-proj-media className={item.isMobile ? 'h-full' : 'h-full w-full'}>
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
              </div>

              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-semibold text-forest">{item.category}</p>
                <h3 className="mt-1.5 text-lg font-bold tracking-tight text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.summary}</p>

                <div className="mt-auto pt-5">
                  {item.liveUrl ? (
                    <a
                      href={item.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-forest transition-base hover:text-accent"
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
            );
          })}
        </div>
      </Container>
    </section>
  );
}
