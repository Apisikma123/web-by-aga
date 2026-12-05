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
  const listRef = useRef<HTMLOListElement>(null);
  const railFillRef = useRef<HTMLDivElement>(null);
  const miniBarRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const stepRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const listEl = listRef.current;
    const fillEl = railFillRef.current;
    if (!listEl || !fillEl) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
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
        const reached = clamped >= threshold - 0.04;
        node.dataset.reached = reached ? 'true' : 'false';
      });
    };

    if (reducedMotion) {
      applyProgress(1);
      return;
    }

    let raf = 0;
    const measure = () => {
      raf = 0;
      const rect = listEl.getBoundingClientRect();
      const anchor = window.innerHeight * 0.56;
      const travel = Math.max(1, rect.height - 80);
      const raw = (anchor - rect.top) / travel;
      applyProgress(raw);
    };

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section id="proses" className="scroll-mt-16 bg-forest py-14 text-white sm:py-20 lg:scroll-mt-[72px]">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Kolom Kiri Sticky: Judul + Indikator Progres + Ketentuan Resmi */}
          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <div className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/8 px-3.5 py-1.5">
              <span className="size-2 rounded-full bg-lime" aria-hidden="true" />
              <span ref={counterRef} className="text-xs font-bold tracking-wide text-lime tabular-nums">
                Tahap 01 / 06
              </span>
            </div>

            <h2 className="font-display mt-4 text-balance text-2xl font-bold leading-tight tracking-[-0.02em] sm:text-4xl">
              Alur pengerjaan 6 tahap yang jelas dari awal.
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-white/80">
              Gulir ke bawah untuk mengikuti alur pengerjaan dari konsultasi pertama hingga serah terima website aktif.
            </p>

            {/* Mini bar progres sinkron scroll */}
            <div className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-white/15" aria-hidden="true">
              <div
                ref={miniBarRef}
                className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#79c2cf] via-lime to-lime will-change-transform"
                style={{ transform: 'scaleX(0.16)' }}
              />
            </div>

            <div className="mt-6 rounded-2xl border border-white/15 bg-forest-soft/45 p-5">
              <h3 className="font-display text-sm font-bold text-lime">Ketentuan Pembayaran, Revisi & Garansi</h3>
              <div className="mt-3.5 space-y-2.5">
                {terms.map((t) => (
                  <p key={t} className="flex gap-2.5 text-xs leading-relaxed text-white/90 sm:text-[13px]">
                    <CircleCheck className="mt-0.5 size-4 shrink-0 text-lime" strokeWidth={1.8} aria-hidden="true" />
                    <span>{t}</span>
                  </p>
                ))}
              </div>
            </div>
          </div>

          {/* Kolom Kanan: Timeline 6 Langkah + Garis Progres Animasi Scroll */}
          <ol ref={listRef} className="relative space-y-4 pl-11 sm:pl-14 lg:col-span-7">
            {/* Track garis latar */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-8 left-[19px] top-8 w-[3px] rounded-full bg-white/15 sm:left-[23px]"
            />
            {/* Garis progres aktif animasi scroll */}
            <div
              ref={railFillRef}
              data-testid="process-progress-line"
              aria-hidden="true"
              className="pointer-events-none absolute bottom-8 left-[19px] top-8 w-[3px] origin-top rounded-full bg-gradient-to-b from-[#79c2cf] via-lime to-lime shadow-[0_0_14px_rgba(231,195,126,0.55)] will-change-transform sm:left-[23px]"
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
                  className="group relative rounded-2xl border border-white/12 bg-white/[0.04] p-5 transition-base data-[reached=true]:border-lime/45 data-[reached=true]:bg-white/[0.08]"
                >
                  {/* Titik simpul angka di garis progres */}
                  <span
                    aria-hidden="true"
                    className="font-display absolute -left-11 top-5 grid size-10 place-items-center rounded-full border-2 border-white/25 bg-forest text-xs font-bold text-white/65 transition-base group-data-[reached=true]:border-lime group-data-[reached=true]:bg-lime group-data-[reached=true]:text-forest group-data-[reached=true]:shadow-[0_0_0_6px_rgba(231,195,126,0.2)] sm:-left-14 sm:size-12 sm:text-sm"
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>

                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-base font-bold leading-snug text-white sm:text-lg">{s.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-white/80">{s.text}</p>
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
