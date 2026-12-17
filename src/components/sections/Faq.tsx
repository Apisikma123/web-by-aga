import { Plus } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { faqs } from '../../data/content';
import { Container } from '../ui/Container';

export function Faq() {
  const [mobileGroup, setMobileGroup] = useState<'biaya' | 'proses'>('biaya');
  const half = Math.ceil(faqs.length / 2);
  const leftFaqs = faqs.slice(0, half);
  const rightFaqs = faqs.slice(half);

  const renderItem = (f: (typeof faqs)[number]) => (
    <details key={f.q} name="faq" className="scroll-faq-item group border-b border-ink/12">
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 py-3 text-left text-[13px] font-semibold tracking-tight text-ink transition-base hover:text-forest sm:text-sm [&::-webkit-details-marker]:hidden">
        <span>{f.q}</span>
        <span className="grid size-7 shrink-0 place-items-center rounded-full text-forest transition-base group-open:rotate-45 group-open:bg-forest group-open:text-lime">
          <Plus className="size-4" aria-hidden="true" />
        </span>
      </summary>
      <p className="pb-3.5 pr-8 text-xs leading-relaxed text-ink-muted sm:text-[13px]">{f.a}</p>
    </details>
  );

  return (
    <section id="faq" className="section-stage overflow-x-clip bg-paper py-6 sm:py-8">
      <Container>
        <div className="flex flex-col gap-3 border-b border-ink/12 pb-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <h2 className="font-display text-balance text-2xl font-bold leading-[1.08] tracking-[-0.03em] text-ink sm:text-4xl">
              Pertanyaan yang sering ditanyakan.
            </h2>
            <p className="mt-1.5 text-xs text-ink-muted sm:text-sm">
              Jawaban langsung soal biaya, DP jasa vs total siap online, domain, kebijakan logo, revisi minor gratis
              (2x standar, 4x Digital Lengkap), dan serah terima source code.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap gap-x-5 gap-y-1.5 lg:hidden" role="tablist" aria-label="Kategori FAQ mobile">
            <button
              type="button"
              role="tab"
              aria-selected={mobileGroup === 'biaya'}
              onClick={() => setMobileGroup('biaya')}
              className={`relative pb-1.5 text-xs font-semibold transition-base ${
                mobileGroup === 'biaya' ? 'text-forest' : 'text-ink-muted'
              }`}
            >
              Biaya & Domain ({leftFaqs.length})
              {mobileGroup === 'biaya' && <span className="absolute inset-x-0 bottom-0 h-[2px] bg-forest" />}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mobileGroup === 'proses'}
              onClick={() => setMobileGroup('proses')}
              className={`relative pb-1.5 text-xs font-semibold transition-base ${
                mobileGroup === 'proses' ? 'text-forest' : 'text-ink-muted'
              }`}
            >
              Pengerjaan & Revisi ({rightFaqs.length})
              {mobileGroup === 'proses' && <span className="absolute inset-x-0 bottom-0 h-[2px] bg-forest" />}
            </button>
          </div>
        </div>

        <div className="mt-4 grid gap-x-10 lg:grid-cols-2">
          <div className={`${mobileGroup === 'biaya' ? 'block' : 'hidden lg:block'}`}>
            {leftFaqs.map(renderItem)}
          </div>
          <div className={`${mobileGroup === 'proses' ? 'block' : 'hidden lg:block'}`}>
            {rightFaqs.map(renderItem)}
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-4 text-xs font-semibold text-forest">
          <Link to="/harga-pembuatan-website" className="underline decoration-forest/35 hover:text-accent">
            Lihat Rincian Harga Lengkap
          </Link>
          <Link to="/panduan" className="underline decoration-forest/35 hover:text-accent">
            Baca Panduan Website UMKM
          </Link>
        </div>
      </Container>
    </section>
  );
}
