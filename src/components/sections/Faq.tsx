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
    <details
      key={f.q}
      name="faq"
      className="group border-b border-forest/12 transition-base open:border-l-2 open:border-l-forest open:pl-3"
    >
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 py-2.5 text-left text-[13px] font-semibold tracking-tight text-ink transition-base hover:text-forest sm:text-sm [&::-webkit-details-marker]:hidden">
        <span>{f.q}</span>
        <span className="grid size-7 shrink-0 place-items-center rounded-full border border-forest/20 bg-white text-forest transition-base group-open:rotate-45 group-open:border-forest group-open:bg-forest group-open:text-lime">
          <Plus className="size-3.5" aria-hidden="true" />
        </span>
      </summary>
      <p className="pb-3 pr-7 text-xs leading-relaxed text-ink-muted sm:text-[13px]">{f.a}</p>
    </details>
  );

  return (
    <section id="faq" className="section-stage overflow-x-clip bg-paper py-6 sm:py-8">
      <Container>
        <div className="flex flex-col gap-3 border-b border-forest/12 pb-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <h2 className="font-grotesk text-balance text-xl font-medium leading-[1.12] tracking-[-0.03em] text-ink sm:text-3xl">
              Pertanyaan yang <span className="italic text-forest">sering ditanyakan.</span>
            </h2>
            <p className="mt-1 text-xs text-ink-muted sm:text-sm">
              Jawaban langsung soal biaya, domain, hosting, revisi maksimal 2x, dan penyerahan cPanel.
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

        <div className="mt-4 grid gap-x-8 lg:grid-cols-2">
          <div className={`border-t border-forest/12 ${mobileGroup === 'biaya' ? 'block' : 'hidden lg:block'}`}>
            {leftFaqs.map(renderItem)}
          </div>
          <div className={`border-t border-forest/12 ${mobileGroup === 'proses' ? 'block' : 'hidden lg:block'}`}>
            {rightFaqs.map(renderItem)}
          </div>
        </div>
      </Container>
    </section>
  );
}
