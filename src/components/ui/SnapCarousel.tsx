import { CaretLeft, CaretRight } from '@phosphor-icons/react';
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';

interface SnapCarouselProps {
  readonly label: string;
  readonly count: number;
  readonly children: ReactNode;
  readonly resetKey?: string | number;
  readonly dark?: boolean;
  readonly className?: string;
}

export function SnapCarousel({
  label,
  count,
  children,
  resetKey,
  dark = false,
  className = '',
}: SnapCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(count > 1);
  const [overflows, setOverflows] = useState(count > 1);
  const [activeIndex, setActiveIndex] = useState(0);

  const syncScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    const hasOverflow = maxScroll > 8;
    setOverflows(hasOverflow);
    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft < maxScroll - 8);
    const firstItem = el.firstElementChild as HTMLElement | null;
    if (firstItem && firstItem.offsetWidth > 0) {
      const gap = parseFloat(window.getComputedStyle(el).columnGap || '16') || 16;
      const step = firstItem.offsetWidth + gap;
      setActiveIndex(Math.min(count - 1, Math.max(0, Math.round(el.scrollLeft / step))));
    }
  }, [count]);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollTo({ left: 0, behavior: 'auto' });
    const raf = window.requestAnimationFrame(syncScrollState);
    return () => window.cancelAnimationFrame(raf);
  }, [resetKey, count, syncScrollState]);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    syncScrollState();
    let raf = 0;
    const onScroll = () => {
      if (!raf) {
        raf = window.requestAnimationFrame(() => {
          raf = 0;
          syncScrollState();
        });
      }
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', syncScrollState, { passive: true });
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      el.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', syncScrollState);
    };
  }, [syncScrollState]);

  const slideBy = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const firstItem = el.firstElementChild as HTMLElement | null;
    const gap = parseFloat(window.getComputedStyle(el).columnGap || '16') || 16;
    const step = firstItem ? firstItem.offsetWidth + gap : el.clientWidth * 0.85;
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  const btnBase = dark
    ? 'border-white/20 bg-white/10 text-white hover:bg-white/20 disabled:opacity-35'
    : 'border-line bg-white text-forest hover:border-forest hover:bg-mist disabled:opacity-35';

  return (
    <div className={className} role="region" aria-roledescription="carousel" aria-label={label}>
      <div
        ref={trackRef}
        tabIndex={0}
        className="no-scrollbar flex snap-x snap-mandatory gap-3.5 overflow-x-auto scroll-smooth pb-1 focus-visible:outline-2 sm:gap-4"
      >
        {children}
      </div>

      {overflows && count > 1 && (
        <div className="mt-3 flex items-center justify-between gap-4">
          <p className={`text-xs font-semibold tabular-nums ${dark ? 'text-white/75' : 'text-ink-muted'}`}>
            Geser · {Math.min(activeIndex + 1, count)} / {count}
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => slideBy(-1)}
              disabled={!canPrev}
              aria-label={`Sebelumnya di ${label}`}
              className={`grid size-9 place-items-center rounded-full border transition-base active:scale-[0.96] disabled:cursor-not-allowed ${btnBase}`}
            >
              <CaretLeft className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => slideBy(1)}
              disabled={!canNext}
              aria-label={`Berikutnya di ${label}`}
              className={`grid size-9 place-items-center rounded-full border transition-base active:scale-[0.96] disabled:cursor-not-allowed ${btnBase}`}
            >
              <CaretRight className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
