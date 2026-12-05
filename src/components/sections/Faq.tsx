import { Plus } from 'lucide-react';
import { faqs } from '../../data/content';
import { Container } from '../ui/Container';

export function Faq() {
  const half = Math.ceil(faqs.length / 2);
  const leftFaqs = faqs.slice(0, half);
  const rightFaqs = faqs.slice(half);

  const renderItem = (f: (typeof faqs)[number]) => (
    <details key={f.q} name="faq" className="group border-b border-line">
      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3.5 text-left text-sm font-semibold tracking-tight text-ink sm:text-[15px] [&::-webkit-details-marker]:hidden">
        <span>{f.q}</span>
        <span className="grid size-8 shrink-0 place-items-center rounded-full border border-line transition-base group-open:rotate-45 group-open:border-forest group-open:bg-forest group-open:text-white">
          <Plus className="size-3.5" aria-hidden="true" />
        </span>
      </summary>
      <p className="pb-4 pr-8 text-xs leading-relaxed text-ink-muted sm:text-sm">{f.a}</p>
    </details>
  );

  return (
    <section id="faq" className="section-stage overflow-x-clip py-12 sm:py-16">
      <Container>
        <div className="max-w-2xl">
          <h2 className="font-display text-balance text-2xl font-bold leading-tight tracking-[-0.02em] sm:text-4xl">
            Pertanyaan yang sering ditanyakan.
          </h2>
          <p className="mt-2 text-sm text-ink-muted">
            Klik pertanyaan untuk melihat jawaban langsung mengenai biaya, domain, hosting, revisi, dan garansi.
          </p>
        </div>

        <div className="mt-7 grid gap-x-10 lg:grid-cols-2">
          <div className="border-t border-line">{leftFaqs.map(renderItem)}</div>
          <div className="border-t border-line lg:border-t">{rightFaqs.map(renderItem)}</div>
        </div>
      </Container>
    </section>
  );
}
