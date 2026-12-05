import { Plus } from 'lucide-react';
import { useState } from 'react';
import { faqs } from '../../data/content';
import { Container } from '../ui/Container';

export function Faq() {
  const [mobileGroup, setMobileGroup] = useState<'biaya' | 'proses'>('biaya');
  const half = Math.ceil(faqs.length / 2);
  const leftFaqs = faqs.slice(0, half);
  const rightFaqs = faqs.slice(half);

  const renderItem = (f: (typeof faqs)[number]) => (
    <details key={f.q} name="faq" className="group border-b border-line">
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 py-2.5 text-left text-[13px] font-semibold tracking-tight text-ink sm:text-sm [&::-webkit-details-marker]:hidden">
        <span>{f.q}</span>
        <span className="grid size-7 shrink-0 place-items-center rounded-full border border-line transition-base group-open:rotate-45 group-open:border-forest group-open:bg-forest group-open:text-white">
          <Plus className="size-3.5" aria-hidden="true" />
        </span>
      </summary>
      <p className="pb-3 pr-7 text-xs leading-relaxed text-ink-muted sm:text-[13px]">{f.a}</p>
    </details>
  );

  return (
    <section id="faq" className="section-stage overflow-x-clip py-6 sm:py-8">
      <Container>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <h2 className="font-display text-balance text-xl font-bold leading-tight tracking-[-0.02em] sm:text-3xl">
              Pertanyaan yang sering ditanyakan.
            </h2>
            <p className="mt-1 text-xs text-ink-muted sm:text-sm">
              Jawaban singkat mengenai biaya, domain, hosting, revisi, dan akses cPanel.
            </p>
          </div>

          <div className="flex gap-1.5 lg:hidden" role="tablist" aria-label="Kategori FAQ mobile">
            <button
              type="button"
              role="tab"
              aria-selected={mobileGroup === 'biaya'}
              onClick={() => setMobileGroup('biaya')}
              className={`min-h-8 rounded-full px-3 text-xs font-semibold transition-base ${
                mobileGroup === 'biaya'
                  ? 'bg-forest text-white'
                  : 'border border-line bg-white text-ink-muted'
              }`}
            >
              Biaya & Domain ({leftFaqs.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mobileGroup === 'proses'}
              onClick={() => setMobileGroup('proses')}
              className={`min-h-8 rounded-full px-3 text-xs font-semibold transition-base ${
                mobileGroup === 'proses'
                  ? 'bg-forest text-white'
                  : 'border border-line bg-white text-ink-muted'
              }`}
            >
              Pengerjaan & Revisi ({rightFaqs.length})
            </button>
          </div>
        </div>

        <div className="mt-5 grid gap-x-8 lg:grid-cols-2">
          <div className={`border-t border-line ${mobileGroup === 'biaya' ? 'block' : 'hidden lg:block'}`}>
            {leftFaqs.map(renderItem)}
          </div>
          <div className={`border-t border-line ${mobileGroup === 'proses' ? 'block' : 'hidden lg:block'}`}>
            {rightFaqs.map(renderItem)}
          </div>
        </div>
      </Container>
    </section>
  );
}
