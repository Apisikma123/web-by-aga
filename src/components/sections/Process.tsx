import type { Icon as PhosphorIcon } from '@phosphor-icons/react/dist/lib/types';
import { ChatsCircle } from '@phosphor-icons/react/dist/ssr/ChatsCircle';
import { CheckCircle } from '@phosphor-icons/react/dist/ssr/CheckCircle';
import { Handshake } from '@phosphor-icons/react/dist/ssr/Handshake';
import { PaintBrushBroad } from '@phosphor-icons/react/dist/ssr/PaintBrushBroad';
import { RocketLaunch } from '@phosphor-icons/react/dist/ssr/RocketLaunch';
import { CircleCheck } from 'lucide-react';
import { processSteps, terms } from '../../data/content';
import { Container } from '../ui/Container';
import { Icon3DBadge } from '../ui/Icon3DBadge';

const stepIcons: readonly PhosphorIcon[] = [
  ChatsCircle,
  Handshake,
  PaintBrushBroad,
  CheckCircle,
  RocketLaunch,
];

export function Process() {
  return (
    <section id="proses" className="overflow-x-clip bg-forest py-20 text-white sm:py-28">
      <Container>
        <h2 className="font-display max-w-2xl text-balance text-3xl font-bold leading-tight tracking-[-0.02em] sm:text-[2.6rem]">
          Proses pemesanan dan ketentuan resmi yang jelas dari awal.
        </h2>

        <ol className="mt-10 grid gap-px overflow-hidden rounded-3xl bg-white/15 sm:grid-cols-2 lg:grid-cols-5">
          {processSteps.map((s, i) => {
            const StepIcon = stepIcons[i] ?? RocketLaunch;
            return (
              <li key={s.title} className="scroll-process-step flex flex-col bg-forest p-6 lg:min-h-64 lg:p-7">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-display text-3xl font-bold tracking-tight text-lime">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <Icon3DBadge
                    icon={StepIcon}
                    tone={i === processSteps.length - 1 ? 'champagne' : 'petrol'}
                    size="sm"
                  />
                </div>
                <h3 className="mt-6 text-lg font-semibold leading-snug lg:mt-auto">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-white/75">{s.text}</p>
              </li>
            );
          })}
        </ol>

        <div className="mt-6 rounded-3xl border border-white/15 bg-forest-soft/35 p-6 sm:p-8">
          <h3 className="font-display text-base font-bold text-lime">Ketentuan Transaksi, Revisi & Garansi</h3>
          <div className="mt-4 grid gap-x-8 gap-y-4 sm:grid-cols-2">
            {terms.map((t) => (
              <p key={t} className="flex gap-3 text-[15px] leading-relaxed text-white/90">
                <CircleCheck className="mt-0.5 size-5 shrink-0 text-lime" strokeWidth={1.75} aria-hidden="true" />
                {t}
              </p>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
