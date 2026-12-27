import { useEffect, useRef, useState, type ReactNode } from 'react';
import { WhatsappLogo } from '@phosphor-icons/react';
import { Link } from 'react-router-dom';
import { waMessages } from '../../config/site';
import { trackEvent } from '../../lib/analytics';
import { onFirstInteraction } from '../../lib/interaction';
import { Container } from '../ui/Container';
import { WhatsAppLink } from '../ui/WhatsAppLink';

export interface HeroProps {
  readonly eyebrow?: string;
  readonly titleLead?: string;
  readonly titleAccent?: string;
  readonly subtitle?: string;
  readonly primaryCta?: { readonly label: string; readonly to: string };
  readonly secondaryCta?: ReactNode;
  readonly marketNotice?: ReactNode;
  readonly highlights?: readonly string[];
}

const frameSrc = (dir: 'seq-hd' | 'seq-mob', idx: number) =>
  `/images/hero/${dir}/f${String(idx).padStart(3, '0')}.webp?v=8`;

const HD_FRAMES = 144;
const MOB_FRAMES = 120;

export function Hero({
  eyebrow = 'Web by Aga · Solusi Website Usaha Indonesia',
  titleLead = 'Informasi Usaha Lebih Jelas.',
  titleAccent = 'Pelanggan Lebih Mudah Memahami Layanan Anda.',
  subtitle = 'Profil usaha, jasa panggilan, katalog produk, rental & portofolio, hingga aplikasi web custom. Paket siap online mulai Rp200.000.',
  primaryCta = { label: 'Lihat Harga Paket', to: '/id#harga' },
  secondaryCta,
  marketNotice,
  highlights,
}: HeroProps = {}) {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const scrollMediaRef = useRef<HTMLDivElement>(null);
  const scrollRayRef = useRef<HTMLDivElement>(null);
  const scrollCopyRef = useRef<HTMLDivElement>(null);
  const scrollExitRef = useRef<HTMLDivElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches
  );

  useEffect(() => {
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mqMobile = window.matchMedia('(max-width: 767px)');
    setReducedMotion(mqMotion.matches);
    setIsMobile(mqMobile.matches);
    const onMotion = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    const onMobile = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mqMotion.addEventListener('change', onMotion);
    mqMobile.addEventListener('change', onMobile);
    return () => {
      mqMotion.removeEventListener('change', onMotion);
      mqMobile.removeEventListener('change', onMobile);
    };
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    const canvas = canvasRef.current;
    const ctx2d = canvas?.getContext('2d', { alpha: false });
    const seqDir: 'seq-hd' | 'seq-mob' = isMobile ? 'seq-mob' : 'seq-hd';
    const frameCount = isMobile ? MOB_FRAMES : HD_FRAMES;
    const maxCache = isMobile ? 28 : 40;

    // Bounded LRU cache (frame 0 pinned separately for instant top-of-page return)
    const cache = new Map<number, HTMLImageElement>();
    const loading = new Set<number>();
    const activeImages = new Set<HTMLImageElement>();
    let posterImg: HTMLImageElement | null = null;
    let lastDrawn = -1;
    let alive = true;
    let canvasW = 0;
    let canvasH = 0;
    let pumpTimer: number | null = null;
    let rafId = 0;
    let targetP = 0;
    let smoothP = 0;
    let lastRafTs = 0;

    const syncCanvasSize = () => {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cw = canvas.clientWidth;
      const ch = canvas.clientHeight;
      if (cw === 0 || ch === 0) return;
      const maxW = isMobile ? 1080 : 1920;
      const maxH = isMobile ? 1920 : 1080;
      const rw = Math.min(Math.round(cw * dpr), maxW);
      const rh = Math.min(Math.round(ch * dpr), maxH);
      if (canvas.width !== rw || canvas.height !== rh) {
        canvas.width = rw;
        canvas.height = rh;
      }
      if (ctx2d) {
        ctx2d.imageSmoothingEnabled = true;
        ctx2d.imageSmoothingQuality = 'high';
      }
      canvasW = rw;
      canvasH = rh;
    };

    const drawCover = (img: HTMLImageElement, alpha = 1) => {
      if (!ctx2d || !img.complete || img.naturalWidth === 0) return;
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
      ctx2d.globalAlpha = alpha;
      ctx2d.drawImage(img, dx, dy, drawW, drawH);
      ctx2d.globalAlpha = 1;
    };

    const getCachedFrame = (idx: number): HTMLImageElement | null => {
      if (idx === 0) return posterImg;
      const hit = cache.get(idx);
      if (hit) {
        cache.delete(idx);
        cache.set(idx, hit);
        return hit;
      }
      return null;
    };

    const evictIfNeeded = (keepA: number, keepB: number) => {
      if (cache.size <= maxCache) return;
      for (const key of cache.keys()) {
        if (cache.size <= maxCache) break;
        if (key === keepA || key === keepB) continue;
        cache.delete(key);
      }
    };

    const getNearestFrame = (idx: number): HTMLImageElement | null => {
      const clamped = Math.max(0, Math.min(frameCount - 1, idx));
      const exact = getCachedFrame(clamped);
      if (exact) return exact;
      for (let offset = 1; offset < frameCount; offset++) {
        const left = clamped - offset >= 0 ? getCachedFrame(clamped - offset) : null;
        if (left) return left;
        const right = clamped + offset < frameCount ? getCachedFrame(clamped + offset) : null;
        if (right) return right;
      }
      return posterImg;
    };

    const loadSingle = (idx: number) => {
      if (!alive || idx < 0 || idx >= frameCount) return;
      if (idx === 0 ? posterImg : cache.has(idx)) return;
      if (loading.has(idx)) return;
      loading.add(idx);
      const im = new Image();
      im.decoding = 'async';
      activeImages.add(im);
      im.src = frameSrc(seqDir, idx);
      const cleanupImg = () => {
        loading.delete(idx);
        activeImages.delete(im);
      };
      im.onerror = cleanupImg;
      im.onload = () => {
        if (!alive) {
          cleanupImg();
          return;
        }
        const commitFrame = () => {
          cleanupImg();
          if (!alive) return;
          if (idx === 0) {
            posterImg = im;
          } else {
            cache.set(idx, im);
            const cur = currentExactFrame();
            evictIfNeeded(Math.floor(cur), Math.min(frameCount - 1, Math.ceil(cur)));
          }
          const cur = currentExactFrame();
          if (lastDrawn === -1 || Math.abs(idx - cur) <= 4) {
            lastDrawn = cur;
            drawInterpolatedFrame(cur);
          }
        };
        if (typeof im.decode === 'function') {
          im.decode().then(commitFrame, commitFrame);
        } else {
          commitFrame();
        }
      };
    };

    const ensureWindow = (exactIdx: number) => {
      const center = Math.round(exactIdx);
      for (let offset = -5; offset <= 7; offset++) {
        const target = center + offset;
        if (target >= 0 && target < frameCount) loadSingle(target);
      }
    };

    /** Renders exact or linearly blended adjacent keyframes for 120Hz silky scrub fluidity. */
    const drawInterpolatedFrame = (exactIdx: number) => {
      if (!ctx2d || !alive) return;
      if (canvasW === 0 || canvasH === 0) syncCanvasSize();
      if (canvasW === 0 || canvasH === 0) return;

      const clampedExact = Math.max(0, Math.min(frameCount - 1, exactIdx));
      const baseIdx = Math.floor(clampedExact);
      const nextIdx = Math.min(frameCount - 1, baseIdx + 1);
      const frac = clampedExact - baseIdx;

      ensureWindow(clampedExact);

      const baseImg = getNearestFrame(baseIdx);
      if (!baseImg) return;

      drawCover(baseImg, 1);
      const nextImg = nextIdx !== baseIdx ? getCachedFrame(nextIdx) : null;
      if (frac > 0.02 && nextImg) {
        drawCover(nextImg, frac);
      }
    };

    const currentExactFrame = () => Math.min(1, smoothP / 0.92) * (frameCount - 1);

    const applyProgress = (p: number) => {
      const exactIdx = Math.min(1, p / 0.92) * (frameCount - 1);
      if (Math.abs(exactIdx - lastDrawn) > 0.008 || lastDrawn === -1) {
        lastDrawn = exactIdx;
        drawInterpolatedFrame(exactIdx);
      }
      if (scrollMediaRef.current) {
        scrollMediaRef.current.style.transform = `translate3d(0, ${(-14 * p).toFixed(2)}px, 0) scale(${(1 + 0.03 * p).toFixed(4)})`;
      }
      if (scrollRayRef.current) {
        scrollRayRef.current.style.transform = `translate3d(${(3 * p).toFixed(2)}%, ${(2.5 * p).toFixed(2)}%, 0) scale(${(1 + 0.08 * p).toFixed(4)})`;
      }
      if (scrollCopyRef.current) {
        const cp = Math.min(1, Math.max(0, (p - 0.16) / 0.72));
        scrollCopyRef.current.style.transform = `translate3d(0, ${(-32 * cp).toFixed(2)}px, 0)`;
        scrollCopyRef.current.style.opacity = (1 - 0.72 * cp).toFixed(3);
      }
      if (scrollExitRef.current) {
        const ep = Math.min(1, Math.max(0, (p - 0.82) / 0.18));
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

    const tick = (now: number) => {
      rafId = 0;
      if (!alive) return;
      const dt = lastRafTs > 0 ? Math.min(0.05, Math.max(0.001, (now - lastRafTs) / 1000)) : 1 / 120;
      lastRafTs = now;

      const diff = targetP - smoothP;
      if (Math.abs(diff) < 0.00025) {
        smoothP = targetP;
        lastRafTs = 0;
        applyProgress(smoothP);
        return;
      }

      // Frame-rate independent exponential smoothing (silky across 60Hz, 120Hz, 144Hz+)
      const speed = isMobile ? 16 : 14;
      smoothP += diff * (1 - Math.exp(-speed * dt));
      applyProgress(smoothP);
      rafId = window.requestAnimationFrame(tick);
    };

    const onScroll = () => {
      targetP = readTargetProgress();
      if (!rafId) {
        lastRafTs = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    loadSingle(0);
    targetP = readTargetProgress();
    smoothP = targetP;
    applyProgress(smoothP);

    const onResize = () => {
      syncCanvasSize();
      targetP = readTargetProgress();
      smoothP = targetP;
      drawInterpolatedFrame(currentExactFrame());
      applyProgress(smoothP);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    let sequenceStarted = false;
    const startSequenceLoad = () => {
      if (!alive) return;
      const loadOrder: number[] = [];
      const pushUnique = (idx: number) => {
        if (idx > 0 && idx < frameCount && !cache.has(idx) && !loadOrder.includes(idx)) loadOrder.push(idx);
      };
      // Warm initial 10 frames + coarse anchor keyframes (bounded, never all frames at once)
      const initialEnd = Math.min(frameCount, 12);
      for (let i = 1; i < initialEnd; i++) pushUnique(i);
      const step = Math.max(1, Math.floor(frameCount / 8));
      for (let i = step; i < frameCount; i += step) pushUnique(i);
      pushUnique(frameCount - 1);

      if (pumpTimer !== null) clearTimeout(pumpTimer);
      let cursor = 0;
      const pumpQueue = () => {
        if (!alive || cursor >= loadOrder.length) return;
        if (window.scrollY > window.innerHeight * 1.6) {
          pumpTimer = window.setTimeout(pumpQueue, 350);
          return;
        }
        const batch = Math.min(cursor + 3, loadOrder.length);
        for (; cursor < batch; cursor++) {
          loadSingle(loadOrder[cursor]!);
        }
        if (cursor < loadOrder.length) {
          pumpTimer = window.setTimeout(pumpQueue, 32);
        }
      };
      pumpQueue();
    };

    const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    const lowBandwidth = Boolean(conn?.saveData || conn?.effectiveType === '2g' || conn?.effectiveType === 'slow-2g');

    let warmTimer: number | null = null;
    const scheduleWarm = () => {
      if (lowBandwidth) return;
      warmTimer = window.setTimeout(() => {
        if (!sequenceStarted) {
          sequenceStarted = true;
          startSequenceLoad();
        }
      }, 250);
    };
    if (document.readyState === 'complete') {
      scheduleWarm();
    } else {
      window.addEventListener('load', scheduleWarm, { once: true });
    }

    const cancelInteract = onFirstInteraction(() => {
      sequenceStarted = true;
      if (warmTimer !== null) clearTimeout(warmTimer);
      if (!lowBandwidth) startSequenceLoad();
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
      for (const im of activeImages) {
        im.onload = null;
        im.onerror = null;
        im.src = '';
      }
      activeImages.clear();
      loading.clear();
      cache.clear();
      posterImg = null;
    };
  }, [isMobile, reducedMotion]);

  return (
    <section
      ref={sectionRef}
      data-hero-root
      className={`relative overflow-x-clip bg-[#041217] ${
        reducedMotion ? 'min-h-[92dvh]' : 'min-h-[900px] h-[175svh] sm:h-[185dvh]'
      }`}
      aria-labelledby="hero-title"
    >
      <div
        className={`${
          reducedMotion ? 'relative min-h-[100svh]' : 'sticky top-0 h-[100dvh] min-h-[100svh]'
        } isolate flex w-full flex-col justify-center overflow-hidden pb-10 pt-24 text-white sm:pb-12 sm:pt-24`}
      >
        {/* LAYER 1: HD Scroll-Controlled Canvas + Static Reduced-Motion Backdrop */}
        <div
          ref={scrollMediaRef}
          data-hero-scroll="media"
          className="pointer-events-none absolute inset-0 -z-30 will-change-transform"
          aria-hidden="true"
        >
          <div
            data-hero-idle="media"
            className={`${reducedMotion ? '' : 'hero-idle-breathe '}relative h-full w-full will-change-transform`}
          >
            <picture>
              <source media="(max-width: 767px)" srcSet="/images/hero/seq-mob/f000.webp?v=8" />
              <img
                src="/images/hero/seq-hd/f000.webp?v=8"
                alt="Web by Aga studio background visual"
                width={isMobile ? 1080 : 1920}
                height={isMobile ? 1844 : 836}
                fetchPriority="high"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover object-center"
              />
            </picture>
            {!reducedMotion && (
              <canvas ref={canvasRef} data-hero-canvas className="absolute inset-0 h-full w-full" />
            )}
          </div>
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 75% 65% at 50% 50%, rgba(4,18,23,0.42) 0%, rgba(4,18,23,0.06) 72%, rgba(4,18,23,0.26) 100%)',
            }}
          />
        </div>

        {/* LAYER 2: Restrained Atmospheric Sheen */}
        <div
          ref={scrollRayRef}
          data-hero-scroll="ray"
          className="pointer-events-none absolute inset-0 -z-20 overflow-hidden will-change-transform"
          aria-hidden="true"
        >
          <div
            data-hero-idle="ray"
            className={`${reducedMotion ? '' : 'hero-ray-pulse '}absolute inset-[-12%] will-change-transform`}
            style={{
              background:
                'linear-gradient(126deg, transparent 26%, rgba(96, 198, 218, 0.06) 44%, rgba(231, 195, 126, 0.05) 55%, transparent 72%)',
            }}
          />
        </div>

        {/* LAYER 3: First-Viewport Value Proposition & CTAs */}
        <div ref={scrollCopyRef} className="relative z-10 w-full will-change-transform">
          <Container className="flex flex-col items-center text-center">
            <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.12em] text-[#e7c37e]">
              {eyebrow}
            </p>
            <h1
              id="hero-title"
              className="font-grotesk max-w-4xl text-balance text-[1.9rem] font-semibold leading-[1.1] tracking-[-0.025em] text-white sm:text-[2.85rem] lg:text-[3.4rem]"
            >
              {titleLead}{' '}
              <span className="inline-block pb-0.5 italic leading-[1.12] text-[#e7c37e]">{titleAccent}</span>
            </h1>

            <p className="mt-4 max-w-[54ch] text-sm leading-relaxed text-white/90 sm:mt-5 sm:text-base">
              {subtitle}
            </p>

            <div className="mt-7 flex w-full max-w-sm flex-col items-stretch justify-center gap-3 sm:mt-8 sm:w-auto sm:max-w-none sm:flex-row sm:items-center">
              <Link
                to={primaryCta.to}
                onClick={() =>
                  trackEvent('primary_cta_click', {
                    label: primaryCta.label,
                    location: 'hero',
                  })
                }
                className="inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-full bg-white px-7 text-sm font-semibold text-[#06181e] transition-base hover:bg-[#e7c37e] active:scale-[0.98]"
              >
                {primaryCta.label}
              </Link>
              {secondaryCta ?? (
                <WhatsAppLink
                  message={waMessages.general}
                  trackLabel="Hero Konsultasi via WhatsApp"
                  className="inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#82c9d6]/45 bg-[#071e26]/85 px-7 text-sm font-semibold text-white transition-base hover:border-[#e7c37e]/75 hover:bg-[#0c2d38] active:scale-[0.98]"
                >
                  <WhatsappLogo size={16} weight="fill" aria-hidden="true" className="shrink-0" />
                  Konsultasi via WhatsApp
                </WhatsAppLink>
              )}
            </div>

            {marketNotice && (
              <div className="mt-4 text-xs text-white/80">
                {marketNotice}
              </div>
            )}

            {highlights && highlights.length > 0 && (
              <ul className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-white/14 pt-4 text-xs font-medium text-white/80">
                {highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </Container>
        </div>

        {/* LAYER 5: Smooth Transition Veil */}
        <div
          ref={scrollExitRef}
          className="pointer-events-none absolute inset-0 z-20 opacity-0"
          style={{
            background: 'linear-gradient(to bottom, rgba(4, 18, 23, 0) 0%, #eef3f4 90%)',
          }}
          aria-hidden="true"
        />
      </div>
    </section>
  );
}
