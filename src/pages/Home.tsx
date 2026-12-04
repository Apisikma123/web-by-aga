import { useEffect, useRef } from 'react';
import { AddOns } from '../components/sections/AddOns';
import { Faq } from '../components/sections/Faq';
import { FinalCta } from '../components/sections/FinalCta';
import { Hero } from '../components/sections/Hero';
import { OverviewBento } from '../components/sections/OverviewBento';
import { Portfolio } from '../components/sections/Portfolio';
import { Pricing } from '../components/sections/Pricing';
import { Process } from '../components/sections/Process';
import { RealProjects } from '../components/sections/RealProjects';
import { Services } from '../components/sections/Services';
import { loadGsap, onFirstInteraction } from '../lib/gsap';

export function Home() {
  const homeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.title = 'Jasa Pembuatan Website UMKM Mulai Rp149.000 | Web by Aga';
    let alive = true;
    let revert: (() => void) | null = null;

    const cancelInteract = onFirstInteraction(() => {
      void loadGsap().then(({ gsap }) => {
        if (!alive || !homeRef.current) return;
        const dx = window.innerWidth < 768 ? 16 : 38;
        const mm = gsap.matchMedia();

        mm.add('(prefers-reduced-motion: no-preference)', () => {
          const ctx = gsap.context(() => {
            const scrub = (
              selector: string,
              spec: (el: HTMLElement, idx: number) => {
                from: gsap.TweenVars;
                to: gsap.TweenVars;
                start?: string;
                end?: string;
              }
            ) => {
              gsap.utils.toArray<HTMLElement>(selector).forEach((el, idx) => {
                const { from, to, start = 'top 94%', end = 'top 58%' } = spec(el, idx);
                gsap.fromTo(el, from, {
                  ...to,
                  ease: 'none',
                  force3D: true,
                  scrollTrigger: { trigger: el, start, end, scrub: 0.7, invalidateOnRefresh: true },
                });
              });
            };

            scrub('section:not(:first-child) h2', () => ({
              from: { y: 26, scale: 0.98 },
              to: { y: 0, scale: 1 },
              end: 'top 66%',
            }));

            scrub('.scroll-bento-left', () => ({
              from: { x: -dx * 0.6, y: 24 },
              to: { x: 0, y: 0 },
              end: 'top 56%',
            }));

            scrub('.scroll-stagger-row', (_, i) => ({
              from: { x: -dx * 0.7 },
              to: { x: 0 },
              start: `top ${94 - i * 4}%`,
              end: 'top 62%',
            }));

            scrub('.scroll-photo-a', () => ({
              from: { y: 44, rotate: -2.4 },
              to: { y: -22, rotate: 0.8 },
              start: 'top bottom',
              end: 'bottom top',
            }));

            scrub('.scroll-photo-b', () => ({
              from: { y: 74, rotate: 2.4 },
              to: { y: -32, rotate: -1.2 },
              start: 'top bottom',
              end: 'bottom top',
            }));

            const demoVariants: readonly { from: gsap.TweenVars; to: gsap.TweenVars }[] = [
              { from: { x: -dx * 1.15, y: 28, rotate: -1.8, scale: 0.94 }, to: { x: 0, y: 0, rotate: 0, scale: 1 } },
              { from: { y: 56, scale: 0.91, rotate: 1.5 }, to: { y: 0, scale: 1, rotate: 0 } },
              { from: { x: -dx * 0.9, y: 46, rotate: -2.2, scale: 0.93 }, to: { x: 0, y: 0, rotate: 0, scale: 1 } },
              { from: { x: dx * 1.15, y: 28, rotate: 1.8, scale: 0.94 }, to: { x: 0, y: 0, rotate: 0, scale: 1 } },
              { from: { y: 48, scale: 0.92 }, to: { y: 0, scale: 1 } },
            ];

            scrub('#contoh [data-demo-idx]', (el) => {
              const v = demoVariants[Number(el.dataset.demoIdx || 0) % demoVariants.length]!;
              return { from: v.from, to: v.to, start: 'top 95%', end: 'top 56%' };
            });

            scrub('.scroll-device-browser', () => ({
              from: { y: 22 },
              to: { y: -14 },
              start: 'top bottom',
              end: 'bottom top',
            }));

            scrub('.scroll-device-phone', () => ({
              from: { y: 52, rotate: 3 },
              to: { y: -26, rotate: -1.8 },
              start: 'top bottom',
              end: 'bottom top',
            }));

            scrub('.scroll-slide-right', () => ({
              from: { x: dx, y: 18 },
              to: { x: 0, y: 0 },
            }));

            scrub('.scroll-step-rise', () => ({
              from: { y: 44, scale: 0.95 },
              to: { y: 0, scale: 1 },
            }));

            scrub('.scroll-focal-pop', () => ({
              from: { scale: 0.9, rotate: -1.2, y: 34 },
              to: { scale: 1, rotate: 0, y: 0 },
              end: 'top 56%',
            }));

            scrub('.scroll-addon-card', (_, i) => ({
              from: { x: (i % 2 === 0 ? -1 : 1) * dx * 0.7, y: 26, rotate: i % 2 === 0 ? -1.6 : 1.6 },
              to: { x: 0, y: 0, rotate: 0 },
              start: 'top 95%',
            }));

            scrub('.scroll-progress-line', () => ({
              from: { scaleX: 0 },
              to: { scaleX: 1, transformOrigin: 'left center' },
              start: 'top 90%',
              end: 'top 42%',
            }));

            scrub('.scroll-process-step', (_, i) => ({
              from: { y: 48, scale: 0.93 },
              to: { y: 0, scale: 1 },
              start: `top ${95 - i * 3}%`,
              end: 'top 56%',
            }));

            scrub('.scroll-faq-item', (_, i) => ({
              from: { x: (i % 2 === 0 ? -1 : 1) * dx * 0.75 },
              to: { x: 0 },
              start: 'top 95%',
              end: 'top 62%',
            }));

            scrub('.scroll-expand-frame', () => ({
              from: { scale: 0.91, y: 40 },
              to: { scale: 1, y: 0 },
              start: 'top 95%',
              end: 'top 54%',
            }));
          }, homeRef);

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
  }, []);

  return (
    <div ref={homeRef}>
      <Hero />
      <OverviewBento />
      <Portfolio />
      <RealProjects />
      <Services />
      <Pricing />
      <AddOns />
      <Process />
      <Faq />
      <FinalCta />
    </div>
  );
}
