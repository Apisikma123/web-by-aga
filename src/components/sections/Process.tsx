import type { Icon as PhosphorIcon } from '@phosphor-icons/react/dist/lib/types';
import { ChatsCircle } from '@phosphor-icons/react/dist/ssr/ChatsCircle';
import { CheckCircle } from '@phosphor-icons/react/dist/ssr/CheckCircle';
import { ClipboardText } from '@phosphor-icons/react/dist/ssr/ClipboardText';
import { Handshake } from '@phosphor-icons/react/dist/ssr/Handshake';
import { PaintBrushBroad } from '@phosphor-icons/react/dist/ssr/PaintBrushBroad';
import { RocketLaunch } from '@phosphor-icons/react/dist/ssr/RocketLaunch';
import { CircleCheck } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { processSteps, terms } from '../../data/content';
import { loadGsap } from '../../lib/gsap';
import { Container } from '../ui/Container';
import { Icon3DBadge } from '../ui/Icon3DBadge';

const stepIcons: readonly PhosphorIcon[] = [
  ChatsCircle,
  ClipboardText,
  Handshake,
  PaintBrushBroad,
  CheckCircle,
  RocketLaunch,
];

export function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const railFillRef = useRef<HTMLDivElement>(null);
  const miniBarRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const stepRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const listEl = listRef.current;
    const fillEl = railFillRef.current;
    if (!listEl || !fillEl) return;

    const total = processSteps.length;
    const applyProgress = (progress: number) => {
      const clamped = Math.min(1, Math.max(0, progress));
      fillEl.style.transform = `scaleY(${clamped})`;
      if (miniBarRef.current) {
        miniBarRef.current.style.transform = `scaleX(${Math.max(0.16, clamped)})`;
      }
      const reachedCount = Math.min(total, Math.max(1, Math.round(clamped * (total - 1)) + 1));
      if (counterRef.current) {
        counterRef.current.textContent = `Tahap ${String(reachedCount).padStart(2, '0')} dari ${String(total).padStart(2, '0')}`;
      }
      stepRefs.current.forEach((node, idx) => {
        if (!node) return;
        const threshold = total > 1 ? idx / (total - 1) : 0;
        node.dataset.reached = clamped >= threshold - 0.04 ? 'true' : 'false';
      });
    };

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      applyProgress(1);
      return;
    }

    let alive = true;
    let revert: (() => void) | null = null;

    void loadGsap().then(({ gsap, ScrollTrigger }) => {
      if (!alive || !listRef.current) return;
      const ctx = gsap.context(() => {
        ScrollTrigger.create({
          trigger: listRef.current,
          start: 'top 62%',
          end: 'bottom 58%',
          scrub: 0.35,
          invalidateOnRefresh: true,
          onUpdate: (self) => applyProgress(self.progress),
          onRefresh: (self) => applyProgress(self.progress),
        });
      }, sectionRef);
      revert = () => ctx.revert();
    });

    return () => {
      alive = false;
      revert?.();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="proses"
      className="scroll-mt-16 overflow-x-clip bg-forest py-12 text-white sm:py-16 lg:scroll-mt-[72px]"
    >
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Kolom Kiri Sticky: Tipografi Bersih + Garis Progres + Ketentuan Terbuka */}
          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-lime/90">
              Our Approach · Discovery → Launch
            </p>
            <h2 className="font-display mt-2 text-balance text-2xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-4xl">
              Pendekatan kerja 6 tahap dari riset hingga serah terima.
            </h2>

            <div className="mt-4 flex items-center justify-between text-xs font-semibold text-lime tabular-nums">
              <span ref={counterRef}>Tahap 01 dari 06</span>
              <span className="text-white/60">Gulir untuk mengikuti alur</span>
            </div>
            <div className="mt-2 h-[2px] w-full overflow-hidden bg-white/15" aria-hidden="true">
              <div
                ref={miniBarRef}
                className="h-full w-full origin-left bg-lime will-change-transform"
                style={{ transform: 'scaleX(0.16)' }}
              />
            </div>

            <div className="mt-6 border-t border-white/15 pt-5">
              <h3 className="font-display text-sm font-bold text-lime">Ketentuan Pembayaran, Revisi & Serah Terima</h3>
              <ul className="mt-3 space-y-2.5">
                {terms.map((t) => (
                  <li key={t} className="flex gap-2.5 text-xs leading-relaxed text-white/85">
                    <CircleCheck className="mt-0.5 size-4 shrink-0 text-lime" strokeWidth={1.75} aria-hidden="true" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Kolom Kanan: Timeline Arsitektural 6 Langkah + Garis Progres Emas */}
          <ol ref={listRef} className="relative pl-11 sm:pl-14 lg:col-span-7">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-6 left-[17px] top-6 w-[2px] bg-white/15 sm:left-[21px]"
            />
            <div
              ref={railFillRef}
              data-testid="process-progress-line"
              aria-hidden="true"
              className="pointer-events-none absolute bottom-6 left-[17px] top-6 w-[2px] origin-top bg-lime will-change-transform sm:left-[21px]"
              style={{ transform: 'scaleY(0)' }}
            />

            {processSteps.map((s, i) => {
              const StepIcon = stepIcons[i] ?? RocketLaunch;
              return (
                <li
                  key={s.title}
                  ref={(el) => {
                    stepRefs.current[i] = el;
                  }}
                  data-reached={i === 0 ? 'true' : 'false'}
                  className="scroll-process-step group relative border-b border-white/12 py-5 first:pt-2 last:border-b-0"
                >
                  <span
                    aria-hidden="true"
                    className="font-display absolute -left-11 top-4 grid size-9 place-items-center rounded-full border border-white/25 bg-forest text-xs font-bold text-white/60 transition-base duration-300 group-data-[reached=true]:border-lime group-data-[reached=true]:bg-lime group-data-[reached=true]:text-forest sm:-left-14 sm:size-11 sm:text-sm"
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>

                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-display text-base font-bold leading-snug text-white/75 transition-base group-data-[reached=true]:text-white sm:text-lg">
                        {s.title}
                      </h3>
                      <p className="mt-1 max-w-[54ch] text-xs leading-relaxed text-white/72 sm:text-sm">{s.text}</p>
                    </div>
                    <Icon3DBadge
                      icon={StepIcon}
                      tone={i === processSteps.length - 1 ? 'champagne' : 'petrol'}
                      size="sm"
                    />
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </Container>
    </section>
  );
}
