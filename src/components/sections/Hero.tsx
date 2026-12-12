import { useEffect, useRef, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { waMessages } from '../../config/site';
import { onFirstInteraction } from '../../lib/gsap';
import { Container } from '../ui/Container';
import { WhatsAppLink } from '../ui/WhatsAppLink';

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
    let lastDrawn = -1;
    let alive = true;
    let canvasW = 0;
    let canvasH = 0;
    let pumpTimer: number | null = null;
    let rafId = 0;
    let targetP = 0;
    let smoothP = 0;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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

    const currentFrameIndex = () => Math.round(Math.min(1, smoothP / 0.86) * (frameCount - 1));

    const applyProgress = (p: number) => {
      const idx = Math.round(Math.min(1, p / 0.86) * (frameCount - 1));
      if (idx !== lastDrawn) {
        lastDrawn = idx;
        drawBestFrame(idx);
      }
      if (reducedMotion) return;
      if (scrollMediaRef.current) {
        scrollMediaRef.current.style.transform = `translate3d(0, ${(-12 * p).toFixed(2)}px, 0) scale(${(1 + 0.025 * p).toFixed(4)})`;
      }
      if (scrollRayRef.current) {
        scrollRayRef.current.style.transform = `translate3d(${(4 * p).toFixed(2)}%, ${(3 * p).toFixed(2)}%, 0) scale(${(1 + 0.1 * p).toFixed(4)})`;
      }
      if (scrollParticlesRef.current) {
        scrollParticlesRef.current.style.transform = `translate3d(0, ${(-14 * p).toFixed(2)}%, 0) scale(${(1 + 0.06 * p).toFixed(4)})`;
      }
      if (scrollCopyRef.current) {
        const cp = Math.min(1, Math.max(0, (p - 0.06) / 0.66));
        scrollCopyRef.current.style.transform = `translate3d(0, ${(-42 * cp).toFixed(2)}px, 0)`;
        scrollCopyRef.current.style.opacity = (1 - 0.86 * cp).toFixed(3);
      }
      if (scrollExitRef.current) {
        const ep = Math.min(1, Math.max(0, (p - 0.72) / 0.28));
        scrollExitRef.current.style.opacity = ep.toFixed(3);
      }
    };

    const readTargetProgress = () => {
      const sec = sectionRef.current;
      if (!sec) return 0;
      const rect = sec.getBoundingClientRect();
      const maxScroll = sec.offsetHeight - window.innerHeight;
      if (maxScroll <= 0) return 0;
      return Math.min(1, Math.max(0, -rect.top / maxScroll));
    };

    const tick = () => {
      rafId = 0;
      if (!alive) return;
      const diff = targetP - smoothP;
      if (Math.abs(diff) < 0.0005 || reducedMotion) {
        smoothP = targetP;
        applyProgress(smoothP);
        return;
      }
      smoothP += diff * (isMobile ? 0.32 : 0.16);
      applyProgress(smoothP);
      rafId = window.requestAnimationFrame(tick);
    };

    const onScroll = () => {
      targetP = readTargetProgress();
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    };

    const loadSingle = (idx: number) => {
      if (frames[idx]) return;
      const im = new Image();
      im.decoding = 'async';
      im.src = frameSrc(seqDir, idx);
      im.onload = () => {
        if (!alive) return;
        frames[idx] = im;
        const cur = currentFrameIndex();
        if (lastDrawn === -1 || Math.abs(idx - cur) <= 6) {
          lastDrawn = cur;
          drawBestFrame(cur);
        }
      };
    };

    // Frame 0 memakai gambar preload instan agar canvas siap tanpa request tambahan
    loadSingle(0);
    targetP = readTargetProgress();
    smoothP = targetP;
    applyProgress(smoothP);

    const onResize = () => {
      syncCanvasSize();
      targetP = readTargetProgress();
      smoothP = targetP;
      drawBestFrame(currentFrameIndex());
      applyProgress(smoothP);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    let sequenceStarted = false;
    const startSequenceLoad = (full: boolean) => {
      if (!alive) return;
      const loadOrder: number[] = [];
      const pushUnique = (idx: number) => {
        if (idx > 0 && idx < frameCount && !frames[idx] && !loadOrder.includes(idx)) loadOrder.push(idx);
      };
      // Keyframe merata dulu agar swipe pertama di HP langsung animasi tanpa nunggu semua frame
      const step = Math.max(1, Math.floor(frameCount / 8));
      for (let i = step; i < frameCount; i += step) pushUnique(i);
      pushUnique(frameCount - 1);
      if (full) {
        for (let i = 4; i < frameCount; i += 4) pushUnique(i);
        for (let i = 2; i < frameCount; i += 2) pushUnique(i);
        for (let i = 1; i < frameCount; i++) pushUnique(i);
      }

      if (pumpTimer !== null) clearTimeout(pumpTimer);
      let cursor = 0;
      const pumpQueue = () => {
        if (!alive || cursor >= loadOrder.length) return;
        // Skip heavy background frame queue while user scrolled past hero so showcase/project images load first.
        if (window.scrollY > window.innerHeight * 2.2) {
          pumpTimer = window.setTimeout(pumpQueue, 350);
          return;
        }
        const batch = Math.min(cursor + 3, loadOrder.length);
        for (; cursor < batch; cursor++) {
          loadSingle(loadOrder[cursor]!);
        }
        if (cursor < loadOrder.length) {
          pumpTimer = window.setTimeout(pumpQueue, 40);
        }
      };
      pumpQueue();
    };

    // Pre-warm 8 keyframe ringan setelah load agar swipe pertama di HP langsung gerak
    let warmTimer: number | null = null;
    const scheduleWarm = () => {
      warmTimer = window.setTimeout(() => {
        if (!sequenceStarted) startSequenceLoad(false);
      }, 600);
    };
    if (document.readyState === 'complete') {
      scheduleWarm();
    } else {
      window.addEventListener('load', scheduleWarm, { once: true });
    }

    // Unduh seluruh 64/94 frame segera saat interaksi pertama
    const cancelInteract = onFirstInteraction(() => {
      sequenceStarted = true;
      if (warmTimer !== null) clearTimeout(warmTimer);
      startSequenceLoad(true);
    });

    return () => {
      alive = false;
      cancelInteract();
      window.removeEventListener('load', scheduleWarm);
      if (warmTimer !== null) clearTimeout(warmTimer);
      if (pumpTimer !== null) clearTimeout(pumpTimer);
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-[270svh] bg-[#041217] sm:h-[245vh]"
      aria-labelledby="hero-title"
    >
      <div className="sticky top-0 isolate flex h-[100dvh] min-h-[100svh] w-full flex-col justify-center overflow-hidden pb-10 pt-20 text-white sm:pb-12 sm:pt-24">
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
            <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.18em] text-[#e7c37e]">
              Web by Aga — Digital Studio · Thoughtful Design. Purposeful Development.
            </p>
            <h1
              id="hero-title"
              className="font-grotesk max-w-4xl text-balance text-[2.05rem] font-medium leading-[1.08] tracking-[-0.025em] text-white sm:text-[3.15rem] lg:text-[3.85rem]"
            >
              Website usaha siap online mulai{' '}
              <span className="font-cormorant font-medium italic text-[#e7c37e]">Rp200.000.</span>
            </h1>

            <p className="mt-4 max-w-[56ch] text-sm leading-relaxed text-white/88 sm:mt-5 sm:text-base">
              <strong className="font-semibold text-white">
                Website yang menampilkan kualitas bisnis Anda.
              </strong>{' '}
              Website profil, katalog, dan portofolio yang dirancang untuk bisnis yang ingin tampil lebih profesional
              serta menyampaikan layanan dan hasil pekerjaan dengan lebih jelas.
            </p>

            <div className="mt-7 flex w-full max-w-sm flex-col items-stretch justify-center gap-3 sm:mt-8 sm:w-auto sm:max-w-none sm:flex-row sm:items-center">
              <Link
                to="/#proyek"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-white px-7 text-sm font-semibold text-[#06181e] transition-base hover:bg-[#e7c37e] active:scale-[0.98]"
              >
                Lihat Proyek
              </Link>
              <WhatsAppLink
                message={waMessages.general}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#82c9d6]/40 bg-[#071e26]/80 px-7 text-sm font-semibold text-white transition-base hover:border-[#e7c37e]/70 hover:bg-[#0c2d38] active:scale-[0.98]"
              >
                <img
                  src="/icons/brands/whatsapp-white.svg"
                  alt=""
                  width={16}
                  height={16}
                  aria-hidden="true"
                  className="size-4"
                />
                Diskusikan Proyek
              </WhatsAppLink>
            </div>

            <p className="mt-5 text-xs font-medium text-white/78">
              Web profil perusahaan, website jasa, katalog produk, dan portofolio proyek — ditangani langsung oleh
              Muhammad Aga Putra.
            </p>
          </Container>
        </div>

        {/* LAYER 5: Cinematic Exit Veil into Section 2 (#eef3f4) */}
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
