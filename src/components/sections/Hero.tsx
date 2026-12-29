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
  readonly primaryAction?: ReactNode;
  readonly secondaryCta?: ReactNode;
  readonly marketNotice?: ReactNode;
  readonly highlights?: readonly string[];
}

const frameSrc = (dir: 'seq-hd' | 'seq-mob', idx: number) =>
  `/images/hero/${dir}/f${String(idx).padStart(3, '0')}.webp?v=11`;

const HD_FRAMES = 96;
const MOB_FRAMES = 72;

type FrameSource = ImageBitmap | HTMLImageElement;

function closeFrame(frame: FrameSource) {
  if ('close' in frame && typeof frame.close === 'function') {
    frame.close();
  }
}

export function Hero({
  eyebrow = 'Web by Aga · Solusi Website Usaha Indonesia',
  titleLead = 'Informasi Usaha Lebih Jelas.',
  titleAccent = 'Pelanggan Lebih Mudah Memahami Layanan Anda.',
  subtitle = 'Profil usaha, jasa panggilan, katalog produk, rental & portofolio, hingga aplikasi web custom. Paket siap online mulai Rp199.999.',
  primaryCta = { label: 'Lihat Harga Paket', to: '/id#harga' },
  primaryAction,
  secondaryCta,
  marketNotice,
  highlights,
}: HeroProps = {}) {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const posterRef = useRef<HTMLPictureElement>(null);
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
    const ctx2d = canvas?.getContext('2d', { alpha: false, desynchronized: true });
    const seqDir: 'seq-hd' | 'seq-mob' = isMobile ? 'seq-mob' : 'seq-hd';
    const frameCount = isMobile ? MOB_FRAMES : HD_FRAMES;
    const maxCache = isMobile ? 40 : 48;
    const maxConcurrent = 6;

    if (posterRef.current) posterRef.current.style.opacity = '1';
    if (canvas) canvas.style.opacity = '0';

    // Bounded LRU cache using off-thread ImageBitmap (frame 0 pinned separately)
    const cache = new Map<number, FrameSource>();
    const pending = new Set<number>();
    const inFlight = new Map<number, AbortController>();
    let posterFrame: FrameSource | null = null;
    let lastDrawnIdx = -1;
    let hasPaintedCanvas = false;
    let alive = true;
    let canvasW = 0;
    let canvasH = 0;
    let secTop = 0;
    let maxScroll = 1;
    let pumpTimer: number | null = null;
    let warmTimer: number | null = null;
    let rafId = 0;
    let targetP = 0;
    let smoothP = 0;
    let lastRafTs = 0;

    const syncMetrics = () => {
      const sec = sectionRef.current;
      if (sec) {
        const rect = sec.getBoundingClientRect();
        secTop = rect.top + window.scrollY;
        maxScroll = Math.max(1, sec.offsetHeight - window.innerHeight);
      }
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

    const frameSize = (f: FrameSource): [number, number] =>
      'naturalWidth' in f ? [f.naturalWidth, f.naturalHeight] : [f.width, f.height];

    const drawCover = (frame: FrameSource) => {
      if (!ctx2d || canvasW === 0 || canvasH === 0) return;
      const [fw, fh] = frameSize(frame);
      if (fw === 0 || fh === 0) return;
      const viewRatio = canvasW / canvasH;
      const imgRatio = fw / fh;
      let drawW = canvasW;
      let drawH = canvasW / imgRatio;
      if (drawH < canvasH) {
        drawH = canvasH;
        drawW = canvasH * imgRatio;
      }
      const dx = (canvasW - drawW) * 0.5;
      const dy = (canvasH - drawH) * (viewRatio >= 1 ? 0.5 : 0.5);
      ctx2d.drawImage(frame, dx, dy, drawW, drawH);
      if (!hasPaintedCanvas) {
        hasPaintedCanvas = true;
        if (canvas) canvas.style.opacity = '1';
        if (posterRef.current) posterRef.current.style.opacity = '0';
      }
    };

    const getCached = (idx: number): FrameSource | null => {
      if (idx === 0) return posterFrame;
      const hit = cache.get(idx);
      if (hit) {
        cache.delete(idx);
        cache.set(idx, hit);
        return hit;
      }
      return null;
    };

    const evictIfNeeded = (keepIdx: number) => {
      if (cache.size <= maxCache) return;
      // Evict furthest frame from current scroll position first
      while (cache.size > maxCache) {
        let evictKey = -1;
        let maxDist = -1;
        for (const key of cache.keys()) {
          if (Math.abs(key - keepIdx) <= 4) continue;
          const d = Math.abs(key - keepIdx);
          if (d > maxDist) {
            maxDist = d;
            evictKey = key;
          }
        }
        if (evictKey === -1) break;
        const val = cache.get(evictKey);
        cache.delete(evictKey);
        if (val) closeFrame(val);
      }
    };

    const getNearest = (idx: number): FrameSource | null => {
      const clamped = Math.max(0, Math.min(frameCount - 1, idx));
      const exact = getCached(clamped);
      if (exact) return exact;
      for (let offset = 1; offset < frameCount; offset++) {
        const left = clamped - offset >= 0 ? getCached(clamped - offset) : null;
        if (left) return left;
        const right = clamped + offset < frameCount ? getCached(clamped + offset) : null;
        if (right) return right;
      }
      return posterFrame;
    };

    const currentTargetIdx = () =>
      Math.round(Math.min(1, smoothP / 0.96) * (frameCount - 1));

    const drainQueue = () => {
      if (!alive) return;
      while (inFlight.size < maxConcurrent && pending.size > 0) {
        const cur = currentTargetIdx();
        let bestIdx = -1;
        let bestDist = Infinity;
        for (const candidate of pending) {
          const d = candidate === 0 ? -1 : Math.abs(candidate - cur);
          if (d < bestDist) {
            bestDist = d;
            bestIdx = candidate;
          }
        }
        if (bestIdx === -1) break;
        pending.delete(bestIdx);
        if (bestIdx === 0 ? posterFrame : cache.has(bestIdx)) continue;
        if (inFlight.has(bestIdx)) continue;

        const ac = new AbortController();
        inFlight.set(bestIdx, ac);
        const url = frameSrc(seqDir, bestIdx);
        const targetIdx = bestIdx;

        if (typeof createImageBitmap === 'function') {
          fetch(url, { signal: ac.signal })
            .then((res) => (res.ok ? res.blob() : Promise.reject(new Error('HTTP'))))
            .then((blob) => createImageBitmap(blob))
            .then((bitmap) => {
              inFlight.delete(targetIdx);
              commitLoaded(targetIdx, bitmap);
              drainQueue();
            })
            .catch(() => {
              inFlight.delete(targetIdx);
              drainQueue();
            });
        } else {
          const im = new Image();
          im.decoding = 'async';
          im.src = url;
          im.onerror = () => {
            inFlight.delete(targetIdx);
            drainQueue();
          };
          im.onload = () => {
            inFlight.delete(targetIdx);
            commitLoaded(targetIdx, im);
            drainQueue();
          };
        }
      }
    };

    const commitLoaded = (idx: number, frame: FrameSource) => {
      if (!alive) {
        closeFrame(frame);
        return;
      }
      if (idx === 0) {
        posterFrame = frame;
      } else {
        cache.set(idx, frame);
        evictIfNeeded(currentTargetIdx());
      }
      const cur = currentTargetIdx();
      if (lastDrawnIdx === -1 || idx === cur || Math.abs(idx - cur) <= 2) {
        if (canvasW === 0 || canvasH === 0) syncMetrics();
        const best = getNearest(cur);
        if (best) {
          drawCover(best);
          lastDrawnIdx = cur;
        }
      }
    };

    const enqueue = (idx: number) => {
      if (!alive || idx < 0 || idx >= frameCount) return;
      if (idx === 0 ? posterFrame : cache.has(idx)) return;
      if (inFlight.has(idx) || pending.has(idx)) return;
      pending.add(idx);
    };

    const ensureWindow = (center: number) => {
      enqueue(center);
      for (let d = 1; d <= 10; d++) {
        if (center + d < frameCount) enqueue(center + d);
        if (center - d >= 0) enqueue(center - d);
      }
      // Drop queued frames too far from active window so queue stays tight
      for (const q of pending) {
        if (Math.abs(q - center) > 22 && q % 8 !== 0) {
          pending.delete(q);
        }
      }
      drainQueue();
    };

    const drawFrameAtProgress = (p: number, force = false) => {
      if (!alive) return;
      if (canvasW === 0 || canvasH === 0) syncMetrics();
      const idx = Math.max(0, Math.min(frameCount - 1, Math.round(Math.min(1, p / 0.96) * (frameCount - 1))));
      ensureWindow(idx);
      if (force || idx !== lastDrawnIdx) {
        const frame = getNearest(idx);
        if (frame) {
          drawCover(frame);
          lastDrawnIdx = idx;
        }
      }
      if (scrollCopyRef.current) {
        const cp = Math.min(1, Math.max(0, (p - 0.35) / 0.55));
        scrollCopyRef.current.style.transform = `translate3d(0, ${(-28 * cp).toFixed(2)}px, 0)`;
        scrollCopyRef.current.style.opacity = (1 - 0.72 * cp).toFixed(3);
      }
      if (scrollExitRef.current) {
        const ep = Math.min(1, Math.max(0, (p - 0.88) / 0.12));
        scrollExitRef.current.style.opacity = ep.toFixed(3);
      }
    };

    const readTargetProgress = () =>
      Math.min(1, Math.max(0, (window.scrollY - secTop) / maxScroll));

    const tick = (now: number) => {
      rafId = 0;
      if (!alive) return;
      const dt = lastRafTs > 0 ? Math.min(0.05, Math.max(0.001, (now - lastRafTs) / 1000)) : 1 / 120;
      lastRafTs = now;

      const diff = targetP - smoothP;
      if (Math.abs(diff) < 0.0003) {
        smoothP = targetP;
        lastRafTs = 0;
        drawFrameAtProgress(smoothP);
        return;
      }

      const speed = isMobile ? 22 : 20;
      smoothP += diff * (1 - Math.exp(-speed * dt));
      drawFrameAtProgress(smoothP);
      rafId = window.requestAnimationFrame(tick);
    };

    const onScroll = () => {
      targetP = readTargetProgress();
      if (!rafId) {
        lastRafTs = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onResize = () => {
      syncMetrics();
      targetP = readTargetProgress();
      smoothP = targetP;
      drawFrameAtProgress(smoothP, true);
    };

    syncMetrics();
    enqueue(0);
    drainQueue();
    targetP = readTargetProgress();
    smoothP = targetP;
    drawFrameAtProgress(smoothP, true);

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    let sequenceStarted = false;
    const startSequenceLoad = () => {
      if (!alive) return;
      const loadOrder: number[] = [];
      const pushUnique = (idx: number) => {
        if (idx > 0 && idx < frameCount && !cache.has(idx) && !loadOrder.includes(idx)) loadOrder.push(idx);
      };
      // Warm initial window + evenly spaced anchor keyframes first, then denser coverage up to cache cap
      for (let i = 1; i < Math.min(frameCount, 20); i++) pushUnique(i);
      for (let i = 8; i < frameCount; i += 8) pushUnique(i);
      for (let i = 4; i < frameCount; i += 4) pushUnique(i);

      if (pumpTimer !== null) clearTimeout(pumpTimer);
      let cursor = 0;
      const pumpQueue = () => {
        if (!alive || cursor >= loadOrder.length) return;
        if (window.scrollY > window.innerHeight * 2.2) {
          pumpTimer = window.setTimeout(pumpQueue, 350);
          return;
        }
        const batch = Math.min(cursor + 4, loadOrder.length);
        for (; cursor < batch; cursor++) {
          enqueue(loadOrder[cursor]!);
        }
        drainQueue();
        if (cursor < loadOrder.length) {
          pumpTimer = window.setTimeout(pumpQueue, 45);
        }
      };
      pumpQueue();
    };

    const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    const lowBandwidth = Boolean(conn?.saveData || conn?.effectiveType === '2g' || conn?.effectiveType === 'slow-2g');

    const scheduleWarm = () => {
      if (lowBandwidth) return;
      warmTimer = window.setTimeout(() => {
        if (!sequenceStarted) {
          sequenceStarted = true;
          startSequenceLoad();
        }
      }, 150);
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
      pending.clear();
      for (const ac of inFlight.values()) ac.abort();
      inFlight.clear();
      for (const val of cache.values()) closeFrame(val);
      cache.clear();
      if (posterFrame) {
        closeFrame(posterFrame);
        posterFrame = null;
      }
    };
  }, [isMobile, reducedMotion]);

  return (
    <section
      ref={sectionRef}
      data-hero-root
      className={`relative overflow-x-clip bg-[#041217] ${
        reducedMotion ? 'min-h-[92dvh]' : 'min-h-[900px] h-[240svh] sm:h-[260dvh]'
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
          data-hero-scroll="media"
          className="pointer-events-none absolute inset-0 -z-30"
          aria-hidden="true"
        >
          <picture ref={posterRef} className="absolute inset-0 block h-full w-full transition-opacity duration-150">
            <source media="(max-width: 767px)" srcSet="/images/hero/seq-mob/f000.webp?v=11" />
            <img
              src="/images/hero/seq-hd/f000.webp?v=11"
              alt="Web by Aga studio background visual"
              width={isMobile ? 1080 : 1920}
              height={isMobile ? 1920 : 836}
              fetchPriority="high"
              decoding="async"
              className="h-full w-full object-cover object-center"
            />
          </picture>
          {!reducedMotion && (
            <canvas ref={canvasRef} data-hero-canvas className="absolute inset-0 h-full w-full" />
          )}
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 70% 60% at 50% 50%, rgba(4,18,23,0.34) 0%, rgba(4,18,23,0.04) 68%, rgba(4,18,23,0.22) 100%)',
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
              {primaryAction ?? (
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
              )}
              {secondaryCta ?? (
                <WhatsAppLink
                  message={waMessages.general}
                  trackLabel="Hero Konsultasi via WhatsApp"
                  trackLocation="hero"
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
