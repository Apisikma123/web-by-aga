import { CircleCheck } from 'lucide-react';
import { processSteps, terms } from '../../data/content';
import { Container } from '../ui/Container';

export function Process() {
  return (
    <section id="proses" className="overflow-x-clip bg-forest py-20 text-white sm:py-28">
      <Container>
        <h2 className="font-display max-w-2xl text-balance text-3xl font-bold leading-tight tracking-[-0.02em] sm:text-[2.6rem]">
          Proses pemesanan dan ketentuan resmi yang jelas dari awal.
        </h2>

        <div className="mt-10 h-1 w-full overflow-hidden rounded-full bg-white/15" aria-hidden="true">
          <div className="scroll-progress-line h-full w-full bg-lime" />
        </div>

        <ol className="mt-6 grid gap-px overflow-hidden rounded-3xl bg-white/15 sm:grid-cols-2 lg:grid-cols-5">
          {processSteps.map((s, i) => (
            <li key={s.title} className="scroll-process-step flex flex-col bg-forest p-6 lg:min-h-64 lg:p-7">
              <span className="font-display text-4xl font-bold tracking-tight text-lime">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-6 text-lg font-semibold leading-snug lg:mt-auto">{s.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-white/75">{s.text}</p>
            </li>
          ))}
        </ol>

        <div className="mt-6 rounded-3xl border border-white/15 bg-forest-soft/35 p-6 sm:p-8">
          <h3 className="text-sm font-bold uppercase tracking-[0.08em] text-lime">Ketentuan Transaksi, Revisi & Garansi</h3>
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
