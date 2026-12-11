import { useEffect, useRef } from 'react';
import { AddOns } from '../components/sections/AddOns';
import { BrandStory } from '../components/sections/BrandStory';
import { Faq } from '../components/sections/Faq';
import { FinalCta } from '../components/sections/FinalCta';
import { Hero } from '../components/sections/Hero';
import { OverviewBento } from '../components/sections/OverviewBento';
import { BusinessSolutions } from '../components/sections/BusinessSolutions';
import { Portfolio } from '../components/sections/Portfolio';
import { Pricing } from '../components/sections/Pricing';
import { Process } from '../components/sections/Process';
import { RealProjects } from '../components/sections/RealProjects';
import { loadGsap, onFirstInteraction } from '../lib/gsap';

export function Home() {
  const homeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.title = 'Jasa Pembuatan Website Perusahaan, Kontraktor, Supplier & UMKM | Web by Aga';
    let alive = true;
    let revert: (() => void) | null = null;

    const cancelInteract = onFirstInteraction(() => {
      void loadGsap().then(({ gsap, ScrollTrigger }) => {
        if (!alive || !homeRef.current) return;
        ScrollTrigger.config({ ignoreMobileResize: true });
        const dx = window.innerWidth < 768 ? 14 : 32;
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
              from: { x: -dx * 0.6, y: 22 },
              to: { x: 0, y: 0 },
              end: 'top 56%',
            }));

            scrub('.scroll-bento-right', () => ({
              from: { y: 42, scale: 0.96 },
              to: { y: -12, scale: 1 },
              start: 'top bottom',
              end: 'bottom top',
            }));

            scrub('.scroll-stagger-row', (_, i) => ({
              from: { x: -dx * 0.65 },
              to: { x: 0 },
              start: `top ${94 - i * 4}%`,
              end: 'top 62%',
            }));

            scrub('.scroll-device-browser', () => ({
              from: { y: 18 },
              to: { y: -12 },
              start: 'top bottom',
              end: 'bottom top',
            }));

            scrub('.scroll-device-phone', () => ({
              from: { y: 40, rotate: 3 },
              to: { y: -22, rotate: -1.8 },
              start: 'top bottom',
              end: 'bottom top',
            }));

            scrub('.scroll-proj-media', () => ({
              from: { scale: 1.07, yPercent: -3 },
              to: { scale: 1, yPercent: 3 },
              start: 'top bottom',
              end: 'bottom top',
            }));

            scrub('.scroll-step-rise', () => ({
              from: { y: 36, scale: 0.97 },
              to: { y: 0, scale: 1 },
              start: 'top 95%',
              end: 'top 62%',
            }));

            scrub('.scroll-focal-pop', () => ({
              from: { scale: 0.93, y: 28 },
              to: { scale: 1, y: 0 },
              start: 'top 95%',
              end: 'top 58%',
            }));

            scrub('.scroll-process-step', (_, i) => ({
              from: { y: 28, opacity: 0.65 },
              to: { y: 0, opacity: 1 },
              start: `top ${95 - i * 2}%`,
              end: 'top 64%',
            }));

            scrub('.scroll-faq-item', (_, i) => ({
              from: { x: (i % 2 === 0 ? -1 : 1) * dx * 0.55 },
              to: { x: 0 },
              start: 'top 95%',
              end: 'top 64%',
            }));

            scrub('.scroll-expand-frame', () => ({
              from: { scale: 0.92, y: 36 },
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
      <RealProjects />
      <BrandStory />
      <BusinessSolutions />
      <Portfolio />
      <OverviewBento />
      <Process />
      <Pricing />
      <AddOns />
      <Faq />
      <FinalCta />
    </div>
  );
}
