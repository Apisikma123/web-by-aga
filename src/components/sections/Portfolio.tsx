import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { getStandardBundle, standardBundlePriceLabel } from '../../lib/calculator';
import { portfolioItems, type PortfolioItem } from '../../data/portfolio';
import { pricingPackages, type PackageGroup } from '../../data/pricing';
import { Container } from '../ui/Container';
import { BrowserFrame, PhoneFrame } from '../ui/DeviceFrames';
import { SnapCarousel } from '../ui/SnapCarousel';

type DemoFilter = 'all' | PackageGroup;

const packageById = new Map(pricingPackages.map((p) => [p.id, p]));

const filters: readonly { id: DemoFilter; label: string }[] = [
  { id: 'all', label: 'Semua' },
  { id: 'start', label: 'Mini & Profil' },
  { id: 'sell', label: 'Jualan & Booking' },
  { id: 'complete', label: 'Lengkap' },
  { id: 'custom', label: 'Custom App' },
];

function DemoCard({ item, idx }: { item: PortfolioItem; idx: number }) {
  const pkg = packageById.get(item.packageId);
  const bundle = pkg ? getStandardBundle(pkg.id) : null;
  const eager = idx < 3;

  return (
    <article
      data-demo-idx={idx}
      className={`group relative flex w-[88%] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-[14px] transition-base sm:w-[70%] lg:w-[calc(50%-8px)] ${item.tone}`}
    >
      <div className="flex flex-col gap-2 p-5">
        <div className="flex items-baseline justify-between gap-3">
          <div className="min-w-0">
            <h3 className="font-display text-xl font-bold tracking-[-0.02em] sm:text-[1.4rem]">{item.brand}</h3>
            {pkg && bundle && (
              <p className="mt-0.5 text-xs font-medium opacity-80">
                {pkg.name} ·{' '}
                <span className="tabular-nums font-semibold">{standardBundlePriceLabel(bundle)}</span> ·{' '}
                {item.category}
              </p>
            )}
          </div>
          <Link
            to={item.demoPath}
            className="inline-flex min-h-9 shrink-0 items-center gap-1 rounded-full bg-white px-3.5 text-xs font-semibold text-navy transition-base after:absolute after:inset-0 group-hover:bg-[#e7c37e]"
          >
            Buka Demo
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
            <span className="sr-only">{item.brand}</span>
          </Link>
        </div>
        <p className="line-clamp-2 max-w-lg text-xs leading-relaxed opacity-88 sm:text-[13px]">{item.summary}</p>
      </div>

      <div className="relative mt-auto px-5">
        <div className="relative mx-auto max-w-[400px] pb-4 transition-base duration-500 group-hover:-translate-y-1">
          <div className="scroll-device-browser w-[82%]">
            <BrowserFrame src={item.desktopImage} alt={`Tampilan desktop demo ${item.brand}`} eager={eager} />
          </div>
          <div className="scroll-device-phone absolute bottom-2.5 right-0 w-[22%]">
            <PhoneFrame src={item.mobileImage} alt={`Tampilan mobile demo ${item.brand}`} eager={eager} />
          </div>
        </div>
      </div>
    </article>
  );
}

export function Portfolio() {
  const [filter, setFilter] = useState<DemoFilter>('all');

  const visibleItems =
    filter === 'all'
      ? portfolioItems
      : portfolioItems.filter((item) => packageById.get(item.packageId)?.group === filter);

  return (
    <section
      id="contoh"
      className="section-stage overflow-x-clip border-b border-white/10 bg-[#071920] py-6 text-white sm:py-8"
    >
      <Container>
        <div className="flex flex-col gap-4 border-b border-white/12 pb-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <h2 className="font-display text-balance text-2xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-4xl">
              Demo konsep interaktif tiap paket.
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-white/72 sm:text-sm">
              Buka contoh tampilan desktop dan HP langsung untuk melihat alur tiap paket sebelum memesan.
            </p>
          </div>

          <div
            className="no-scrollbar flex gap-5 overflow-x-auto pb-1 lg:overflow-visible"
            role="tablist"
            aria-label="Filter contoh berdasarkan kelompok paket"
          >
            {filters.map((f) => {
              const active = filter === f.id;
              const count =
                f.id === 'all'
                  ? portfolioItems.length
                  : portfolioItems.filter((item) => packageById.get(item.packageId)?.group === f.id).length;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(f.id)}
                  className={`relative shrink-0 whitespace-nowrap pb-1.5 text-xs font-semibold transition-base ${
                    active ? 'text-[#e7c37e]' : 'text-white/65 hover:text-white'
                  }`}
                >
                  {f.label} <span className="tabular-nums opacity-70">({count})</span>
                  {active && <span className="absolute inset-x-0 bottom-0 h-[2px] bg-[#e7c37e]" aria-hidden="true" />}
                </button>
              );
            })}
          </div>
        </div>

        <SnapCarousel
          label="Demo konsep website"
          count={visibleItems.length}
          resetKey={filter}
          dark
          className="mt-5"
        >
          {visibleItems.map((item, i) => (
            <DemoCard key={item.slug} item={item} idx={i} />
          ))}
        </SnapCarousel>

        <p
          data-testid="demo-scope-disclaimer"
          className="mt-3 border-t border-white/10 pt-2.5 text-[11px] leading-relaxed text-white/70"
        >
          Demo merupakan contoh konsep dan kemampuan pengembangan Web by Aga. Fitur yang tersedia pada setiap pesanan
          mengikuti cakupan paket yang dipilih. Fitur tambahan pada demo dapat memerlukan penyesuaian biaya dan
          kesepakatan tersendiri.
        </p>
      </Container>
    </section>
  );
}
