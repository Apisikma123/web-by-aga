import { Plus } from 'lucide-react';
import { faqs } from '../../data/content';
import { Container } from '../ui/Container';

export function Faq() {
  return (
    <Container as="section" id="faq" className="grid gap-10 overflow-x-clip py-20 sm:py-28 lg:grid-cols-12">
      <h2 className="font-display text-balance text-3xl font-bold leading-tight tracking-[-0.02em] sm:text-[2.6rem] lg:col-span-4">
        Pertanyaan yang sering ditanyakan.
      </h2>

      <div className="divide-y divide-line border-y border-line lg:col-span-8">
        {faqs.map((f) => (
          <details key={f.q} name="faq" className="scroll-faq-item group">
            <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-5 text-left text-lg font-semibold tracking-tight [&::-webkit-details-marker]:hidden">
              {f.q}
              <span className="grid size-9 shrink-0 place-items-center rounded-full border border-line transition-base group-open:rotate-45 group-open:border-forest group-open:bg-forest group-open:text-white">
                <Plus className="size-4" aria-hidden="true" />
              </span>
            </summary>
            <p className="max-w-[62ch] pb-6 pr-12 text-base leading-relaxed text-ink-muted">{f.a}</p>
          </details>
        ))}
      </div>
    </Container>
  );
}
