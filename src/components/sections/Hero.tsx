import { useEffect, useRef, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { portfolioItems } from '../../data/portfolio';
import { formatRupiah, paymentTerms, pricingPackages } from '../../data/pricing';
import { loadGsap, onFirstInteraction } from '../../lib/gsap';
import { Container } from '../ui/Container';

const startPrice = formatRupiah(Math.min(...pricingPackages.map((p) => p.price)));

interface ParticleSpec {
  left: string;
  top: string;
  size: number;
  warm: boolean;
  dx: number;
  dy: number;
  duration: number;
  delay: number;
}

const particles: readonly ParticleSpec[] = [
  { left: '14%', top: '26%', size: 3, warm: false, dx: 9, dy: -26, duration: 7.4, delay: -1.1 },
  { left: '21%', top: '42%', size: 2, warm: true, dx: -7, dy: -22, duration: 8.6, delay: -3.2 },
  { left: '28%', top: '20%', size: 3, warm: false, dx: 11, dy: -30, duration: 9.4, delay: -0.5 },
  { left: '35%', top: '54%', size: 2, warm: false, dx: -8, dy: -24, duration: 6.9, delay: -4.1 },
  { left: '42%', top: '34%', size: 3, warm: true, dx: 7, dy: -20, duration: 10.2, delay: -2.0 },
  { left: '48%', top: '66%', size: 3, warm: true, dx: 10, dy: -28, duration: 7.8, delay: -5.4 },
  { left: '54%', top: '48%', size: 2, warm: false, dx: -6, dy: -24, duration: 9.1, delay: -1.8 },
  { left: '61%', top: '62%', size: 3, warm: true, dx: 8, dy: -30, duration: 6.6, delay: -2.7 },
  { left: '68%', top: '31%', size: 2, warm: false, dx: -10, dy: -26, duration: 8.5, delay: -0.9 },
  { left: '74%', top: '57%', size: 3, warm: true, dx: 9, dy: -22, duration: 11.1, delay: -4.6 },
  { left: '81%', top: '40%', size: 2, warm: false, dx: -7, dy: -25, duration: 7.5, delay: -3.3 },
  { left: '87%', top: '69%', size: 3, warm: true, dx: 10, dy: -28, duration: 9.8, delay: -6.0 },
  { left: '19%', top: '76%', size: 2, warm: false, dx: 8, dy: -23, duration: 8.8, delay: -3.8 },
  { left: '51%', top: '80%', size: 2, warm: true, dx: -8, dy: -22, duration: 9.4, delay: -1.7 },
];

const frameSrc = (dir: 'seq-hd' | 'seq-mob', idx: number) =>
  `/images/hero/${dir}/f${String(idx).padStart(2, '0')}.webp?v=5`;

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const scrollMediaRef = useRef<HTMLDivElement>(null);
  const scrollRayRef = useRef<HTMLDivElement>(null);
  const scrollParticlesRef = useRef<HTMLDivElement>(null);
  const scrollCopyRef = useRef<HTMLDivElement>(null);
  const scrollExitRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx2d = canvas?.getContext('2d', { alpha: false });
    const isMobile = window.innerWidth < 768;
    const seqDir: 'seq-hd' | 'seq-mob' = isMobile ? 'seq-mob' : 'seq-hd';
    const frameCount = isMobile ? 64 : 94;

    const frames: (HTMLImageElement | null)[] = new Array(frameCount).fill(null);
    const playhead = { frame: 0 };
    let lastDrawn = -1;
    let alive = true;
    let canvasW = 0;
    let canvasH = 0;
    let pumpTimer: number | null = null;
    let revertGsap: (() => void) | null = null;

    const syncCanvasSize = () => {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const cw = canvas.clientWidth;
      const ch = canvas.clientHeight;
      if (cw === 0 || ch === 0) return;
      const maxW = isMobile ? 720 : 1920;
      const maxH = isMobile ? 1280 : 1080;
      const rw = Math.min(Math.round(cw * dpr), maxW);
      const rh = Math.min(Math.round(ch * dpr), maxH);
      if (canvas.width !== rw || canvas.height !== rh) {
        canvas.width = rw;
        canvas.height = rh;
      }
      canvasW = rw;
      canvasH = rh;
    };

    const drawBestFrame = (targetIdx: number) => {
      if (!ctx2d || !alive) return;
      if (canvasW === 0 || canvasH === 0) syncCanvasSize();
      if (canvasW === 0 || canvasH === 0) return;

      const clamped = Math.max(0, Math.min(frameCount - 1, targetIdx));
      let img = frames[clamped];
      if (!img) {
        for (let offset = 1; offset < frameCount; offset++) {
          if (clamped - offset >= 0 && frames[clamped - offset]) {
            img = frames[clamped - offset];
            break;
          }
          if (clamped + offset < frameCount && frames[clamped + offset]) {
            img = frames[clamped + offset];
            break;
          }
        }
      }
      if (!img || !img.complete || img.naturalWidth === 0) return;

      const viewRatio = canvasW / canvasH;
      const imgRatio = img.naturalWidth / img.naturalHeight;
      let drawW = canvasW;
      let drawH = canvasW / imgRatio;
      if (drawH < canvasH) {
        drawH = canvasH;
        drawW = canvasH * imgRatio;
      }
      const dx = (canvasW - drawW) * 0.5;
      const dy = (canvasH - drawH) * (viewRatio >= 1 ? 0.52 : 0.5);
      ctx2d.drawImage(img, dx, dy, drawW, drawH);
    };

    const syncCanvas = () => {
      const idx = Math.round(playhead.frame);
      if (idx !== lastDrawn) {
        lastDrawn = idx;
        drawBestFrame(idx);
      }
    };

    const loadSingle = (idx: number) => {
      if (frames[idx]) return;
      const im = new Image();
      im.decoding = 'async';
      im.src = frameSrc(seqDir, idx);
      im.onload = () => {
        if (!alive) return;
        frames[idx] = im;
        const cur = Math.round(playhead.frame);
        if (idx === cur || lastDrawn === -1) {
          lastDrawn = cur;
          drawBestFrame(cur);
        }
      };
    };

    // Frame 0 memakai gambar preload instan agar canvas siap tanpa request tambahan
    loadSingle(0);

    const onResize = () => {
      syncCanvasSize();
      drawBestFrame(Math.round(playhead.frame));
    };
    window.addEventListener('resize', onResize, { passive: true });

    // Tunda unduhan 63/93 frame & inisialisasi GSAP ScrollTrigger sampai interaksi pertama agar LCP/TBT mobile 95-100
    const cancelInteract = onFirstInteraction(() => {
      if (!alive) return;

      const loadOrder: number[] = [frameCount - 1];
      const pushUnique = (idx: number) => {
        if (idx > 0 && idx < frameCount && !loadOrder.includes(idx)) loadOrder.push(idx);
      };
      for (let i = 6; i < frameCount; i += 6) pushUnique(i);
      for (let i = 3; i < frameCount; i += 3) pushUnique(i);
      for (let i = 1; i < frameCount - 1; i++) pushUnique(i);

      let cursor = 0;
      const pumpQueue = () => {
        if (!alive || cursor >= loadOrder.length) return;
        const batch = Math.min(cursor + 4, loadOrder.length);
        for (; cursor < batch; cursor++) {
          loadSingle(loadOrder[cursor]!);
        }
        if (cursor < loadOrder.length) {
          pumpTimer = window.setTimeout(pumpQueue, 32);
        }
      };
      pumpQueue();

      void loadGsap().then(({ gsap }) => {
        if (!alive || !sectionRef.current) return;
        const mm = gsap.matchMedia();
        mm.add('(prefers-reduced-motion: no-preference)', () => {
          const ctx = gsap.context(() => {
            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top top',
                end: 'bottom bottom',
                scrub: 0.75,
                invalidateOnRefresh: true,
              },
            });

            tl.to(
              playhead,
              {
                frame: frameCount - 1,
                ease: 'none',
                duration: 0.86,
                onUpdate: syncCanvas,
              },
              0
            )
              .to(scrollMediaRef.current, { y: -12, scale: 1.025, ease: 'none', duration: 1, force3D: true }, 0)
              .to(scrollRayRef.current, { xPercent: 4, yPercent: 3, scale: 1.1, opacity: 1, ease: 'none', duration: 1, force3D: true }, 0)
              .to(scrollParticlesRef.current, { yPercent: -14, scale: 1.06, ease: 'none', duration: 1, force3D: true }, 0)
              .to(scrollCopyRef.current, { y: -42, opacity: 0.14, ease: 'none', duration: 0.68, force3D: true }, 0.08)
              .fromTo(scrollExitRef.current, { opacity: 0 }, { opacity: 1, ease: 'none', duration: 0.28 }, 0.72);
          }, sectionRef);
          return () => ctx.revert();
        });
        revertGsap = () => mm.revert();
      });
    });

    return () => {
      alive = false;
      cancelInteract();
      if (pumpTimer !== null) clearTimeout(pumpTimer);
      window.removeEventListener('resize', onResize);
      revertGsap?.();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-[220svh] bg-[#041217] sm:h-[245vh]"
      aria-labelledby="hero-title"
    >
      <div className="sticky top-0 isolate flex h-[100svh] w-full flex-col justify-between overflow-hidden pb-6 pt-22 text-white sm:pb-8 sm:pt-26">
        {/* LAYER 1: HD Scroll-Controlled Canvas (outer GSAP Scroll wrapper + inner CSS GPU Idle wrapper) */}
        <div
          ref={scrollMediaRef}
          data-hero-scroll="media"
          className="pointer-events-none absolute inset-0 -z-30 will-change-transform"
          aria-hidden="true"
        >
          <div data-hero-idle="media" className="hero-idle-breathe relative h-full w-full will-change-transform">
            <picture>
              <source media="(max-width: 767px)" srcSet="/images/hero/seq-mob/f00.webp?v=5" />
              <img
                src="/images/hero/seq-hd/f00.webp?v=5"
                alt=""
                width={1920}
                height={1080}
                fetchPriority="high"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover object-center"
              />
            </picture>
            <canvas ref={canvasRef} data-hero-canvas className="absolute inset-0 h-full w-full" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-[#041217]/72 via-transparent to-[#041217]/74" />
        </div>

        {/* LAYER 2: Volumetric Light Sheen (outer Scroll + inner CSS GPU Idle) */}
        <div
          ref={scrollRayRef}
          data-hero-scroll="ray"
          className="pointer-events-none absolute inset-0 -z-20 overflow-hidden will-change-transform"
          aria-hidden="true"
        >
          <div
            data-hero-idle="ray"
            className="hero-ray-pulse absolute inset-[-12%] will-change-transform"
            style={{
              background:
                'linear-gradient(126deg, transparent 22%, rgba(96, 198, 218, 0.20) 41%, rgba(231, 195, 126, 0.15) 53%, transparent 71%)',
            }}
          />
        </div>

        {/* LAYER 3: Floating Particles (outer Scroll + inner CSS GPU Idle) */}
        <div
          ref={scrollParticlesRef}
          data-hero-scroll="particles"
          className="pointer-events-none absolute inset-0 -z-10 will-change-transform"
          aria-hidden="true"
        >
          {particles.map((p, i) => (
            <span
              key={i}
              data-hero-particle
              className="hero-particle-float absolute rounded-full will-change-transform"
              style={
                {
                  left: p.left,
                  top: p.top,
                  width: `${p.size}px`,
                  height: `${p.size}px`,
                  backgroundColor: p.warm ? 'rgba(231, 195, 126, 0.92)' : 'rgba(148, 224, 238, 0.88)',
                  '--p-dx': `${p.dx}px`,
                  '--p-dy': `${p.dy}px`,
                  '--p-dur': `${p.duration}s`,
                  '--p-delay': `${p.delay}s`,
                } as CSSProperties
              }
            />
          ))}
        </div>

        {/* LAYER 4: Hero Copy & CTAs */}
        <div ref={scrollCopyRef} className="relative z-10 w-full will-change-transform">
          <Container className="flex flex-col items-center text-center">
            <h1
              id="hero-title"
              className="font-grotesk max-w-4xl text-balance text-[2.3rem] font-medium leading-[1.06] tracking-[-0.03em] text-white sm:text-[3.5rem] lg:text-[4.35rem]"
            >
              Website Profesional
              <br />
              untuk Bisnis UMKM
            </h1>

            <p className="mt-4 max-w-[46ch] text-sm leading-relaxed text-white/84 sm:mt-5 sm:text-base">
              Web by Aga membantu UMKM dan bisnis Indonesia tampil lebih meyakinkan lewat website rapi, ringan di HP,
              dan langsung terhubung ke WhatsApp.
            </p>

            <div className="mt-7 flex w-full max-w-sm flex-col items-stretch justify-center gap-3 sm:mt-8 sm:w-auto sm:max-w-none sm:flex-row sm:items-center">
              <Link
                to="/#contoh"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-white px-7 text-sm font-semibold text-[#06181e] shadow-[0_10px_28px_-8px_rgba(231,195,126,0.45)] transition-base hover:bg-[#e7c37e] active:scale-[0.98]"
              >
                Lihat Contoh Website
              </Link>
              <Link
                to="/#harga"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#82c9d6]/30 bg-[#071e26]/70 px-7 text-sm font-semibold text-white transition-base hover:border-[#e7c37e]/60 hover:bg-[#0c2d38] active:scale-[0.98]"
              >
                Lihat Harga Paket
              </Link>
            </div>
          </Container>
        </div>

        {/* LAYER 5: Bottom Factual Summary Strip */}
        <div className="relative z-10 w-full">
          <Container className="flex justify-center">
            <p className="text-center text-xs font-medium tracking-wide text-white/75 sm:text-[13px]">
              Mulai {startPrice} &bull; {pricingPackages.length} Paket Resmi &bull; {portfolioItems.length} Contoh Demo
              Interaktif &bull; DP {paymentTerms.downPaymentPercent}% &bull; Garansi Bug{' '}
              {paymentTerms.initialWarrantyDays} Hari
            </p>
          </Container>
        </div>

        {/* LAYER 6: Cinematic Exit Veil into Section 2 (#eef3f4) */}
        <div
          ref={scrollExitRef}
          className="pointer-events-none absolute inset-0 z-20 opacity-0"
          style={{
            background: 'linear-gradient(to bottom, rgba(4, 18, 23, 0) 0%, #eef3f4 88%)',
          }}
          aria-hidden="true"
        />
      </div>
    </section>
  );
}
