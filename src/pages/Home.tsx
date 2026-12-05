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
    document.title = 'Jasa Pembuatan Website UMKM Mulai Rp99.000 | Web by Aga';
    let alive = true;
    let revert: (() => void) | null = null;

    const cancelInteract = onFirstInteraction(() => {
      void loadGsap().then(({ gsap }) => {
        if (!alive || !homeRef.current) return;
        const dx = window.innerWidth < 768 ? 14 : 28;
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
                const { from, to, start = 'top 94%', end = 'top 62%' } = spec(el, idx);
                gsap.fromTo(el, from, {
                  ...to,
                  ease: 'none',
                  force3D: true,
                  scrollTrigger: { trigger: el, start, end, scrub: 0.6, invalidateOnRefresh: true },
                });
              });
            };

            scrub('section:not(:first-child) h2', () => ({
              from: { y: 20, scale: 0.985 },
              to: { y: 0, scale: 1 },
              end: 'top 68%',
            }));

            scrub('.scroll-bento-left', () => ({
              from: { x: -dx * 0.5, y: 18 },
              to: { x: 0, y: 0 },
              end: 'top 58%',
            }));

            scrub('.scroll-stagger-row', (_, i) => ({
              from: { x: -dx * 0.5 },
              to: { x: 0 },
              start: `top ${94 - i * 4}%`,
              end: 'top 64%',
            }));

            scrub('.scroll-expand-frame', () => ({
              from: { scale: 0.94, y: 28 },
              to: { scale: 1, y: 0 },
              start: 'top 95%',
              end: 'top 58%',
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
