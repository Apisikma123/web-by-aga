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
        counterRef.current.textContent = `Tahap ${String(reachedCount).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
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
      className="relative scroll-mt-16 overflow-x-clip bg-[#06181e] py-12 text-white sm:py-16 lg:scroll-mt-[72px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(22,96,115,0.42),transparent_52%),radial-gradient(circle_at_85%_80%,rgba(231,195,126,0.14),transparent_48%)]"
      />

      <Container className="relative z-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Kolom Kiri Sticky: Judul Editorial + Indikator Progres + Ketentuan Resmi */}
          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-lime/35 bg-lime/10 px-3.5 py-1.5 backdrop-blur-md">
              <span className="size-2 rounded-full bg-lime" aria-hidden="true" />
              <span ref={counterRef} className="font-grotesk text-xs font-bold tracking-wide text-lime tabular-nums">
                Tahap 01 / 06
              </span>
            </div>

            <h2 className="font-grotesk mt-4 text-balance text-2xl font-medium leading-[1.12] tracking-[-0.03em] text-white sm:text-4xl">
              Alur kerja 6 tahap yang <span className="italic text-lime">terukur.</span>
            </h2>

            <p className="mt-2.5 text-sm leading-relaxed text-white/75">
              Gulir ke bawah untuk mengikuti proses dari konsultasi pertama hingga serah terima cPanel & file website.
            </p>

            {/* Mini bar progres sinkron GSAP ScrollTrigger */}
            <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-white/12" aria-hidden="true">
              <div
                ref={miniBarRef}
                className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#79c2cf] via-lime to-lime will-change-transform"
                style={{ transform: 'scaleX(0.16)' }}
              />
            </div>

            <div className="mt-5 rounded-2xl border border-white/12 bg-white/[0.04] p-4 backdrop-blur-md sm:p-5">
              <h3 className="font-grotesk text-sm font-semibold text-lime">Ketentuan Pembayaran, Revisi & cPanel</h3>
              <div className="mt-3 space-y-2">
                {terms.map((t) => (
                  <p key={t} className="flex gap-2.5 text-xs leading-relaxed text-white/88">
                    <CircleCheck className="mt-0.5 size-4 shrink-0 text-lime" strokeWidth={1.8} aria-hidden="true" />
                    <span>{t}</span>
                  </p>
                ))}
              </div>
            </div>
          </div>

          {/* Kolom Kanan: Timeline 6 Langkah + Garis Progres Emas Animasi Scroll */}
          <ol ref={listRef} className="relative space-y-3.5 pl-11 sm:pl-14 lg:col-span-7">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-8 left-[19px] top-8 w-[3px] rounded-full bg-white/12 sm:left-[23px]"
            />
            <div
              ref={railFillRef}
              data-testid="process-progress-line"
              aria-hidden="true"
              className="pointer-events-none absolute bottom-8 left-[19px] top-8 w-[3px] origin-top rounded-full bg-gradient-to-b from-[#79c2cf] via-lime to-lime shadow-[0_0_16px_rgba(231,195,126,0.6)] will-change-transform sm:left-[23px]"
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
                  className="group relative rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-base duration-300 data-[reached=true]:border-lime/45 data-[reached=true]:bg-white/[0.08] sm:p-5"
                >
                  <span
                    aria-hidden="true"
                    className="font-grotesk absolute -left-11 top-4 grid size-10 place-items-center rounded-full border-2 border-white/20 bg-[#06181e] text-xs font-bold text-white/60 transition-base duration-300 group-data-[reached=true]:border-lime group-data-[reached=true]:bg-lime group-data-[reached=true]:text-[#06181e] group-data-[reached=true]:shadow-[0_0_0_6px_rgba(231,195,126,0.2)] sm:-left-14 sm:size-12 sm:text-sm"
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>

                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-grotesk text-base font-semibold leading-snug text-white sm:text-lg">
                        {s.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-white/78 sm:text-sm">{s.text}</p>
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
