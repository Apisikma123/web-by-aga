import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { portfolioItems, type PortfolioItem } from '../../data/portfolio';
import { priceLabel, pricingPackages, type PackageGroup } from '../../data/pricing';
import { Container } from '../ui/Container';
import { BrowserFrame, PhoneFrame } from '../ui/DeviceFrames';
import { SnapCarousel } from '../ui/SnapCarousel';

type DemoFilter = 'all' | PackageGroup;

const packageById = new Map(pricingPackages.map((p) => [p.id, p]));

const filters: readonly { id: DemoFilter; label: string }[] = [
  { id: 'all', label: 'Semua' },
  { id: 'start', label: 'Mini & Profil' },
  { id: 'sell', label: 'Menu, Katalog & Booking' },
  { id: 'complete', label: 'Lengkap' },
  { id: 'custom', label: 'Custom App' },
];

function DemoCard({ item, idx }: { item: PortfolioItem; idx: number }) {
  const pkg = packageById.get(item.packageId);

  return (
    <article
      data-demo-idx={idx}
      className={`group relative flex w-[88%] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-2xl sm:w-[70%] lg:w-[calc(50%-8px)] ${item.tone}`}
    >
      <div className="flex flex-col gap-1.5 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {pkg && (
              <span className="inline-flex items-center rounded-full bg-white/92 px-2.5 py-0.5 text-[11px] font-bold tracking-tight text-navy shadow-xs">
                {pkg.name} · {priceLabel(pkg)}
              </span>
            )}
            <span className="text-[11px] font-medium opacity-80">{item.category}</span>
          </div>
          <Link
            to={item.demoPath}
            className="inline-flex min-h-8 shrink-0 items-center gap-1.5 rounded-full bg-white px-3.5 text-xs font-semibold text-navy transition-base after:absolute after:inset-0 group-hover:gap-2"
          >
            Lihat Demo
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
            <span className="sr-only">{item.brand}</span>
          </Link>
        </div>
        <h3 className="text-lg font-bold tracking-tight sm:text-xl">{item.brand}</h3>
        <p className="line-clamp-2 max-w-lg text-xs leading-relaxed opacity-90 sm:text-[13px]">{item.summary}</p>
      </div>

      <div className="relative mt-auto px-4 sm:px-5">
        <div className="relative mx-auto max-w-[390px] pb-3 transition-base group-hover:-translate-y-1">
          <div className="w-[82%]">
            <BrowserFrame src={item.desktopImage} alt={`Tampilan desktop demo ${item.brand}`} />
          </div>
          <div className="absolute bottom-2 right-0 w-[22%]">
            <PhoneFrame src={item.mobileImage} alt={`Tampilan mobile demo ${item.brand}`} />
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
    <section id="contoh" className="section-stage overflow-x-clip border-b border-line py-6 sm:py-8">
      <Container>
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <div className="flex items-center gap-2">
              <span className="inline-flex rounded-full border border-line bg-white px-2.5 py-0.5 text-[11px] font-bold text-forest">
                Demo Konsep Interaktif
              </span>
            </div>
            <h2 className="font-display mt-1.5 text-balance text-xl font-bold leading-tight tracking-[-0.02em] sm:text-3xl">
              Contoh Konsep Website untuk Setiap Paket.
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-ink-muted sm:text-sm">
              Simulasi tampilan desktop & mobile tiap paket buatan Web by Aga sebelum memesan.
            </p>
          </div>

          <div
            className="no-scrollbar flex gap-1.5 overflow-x-auto pb-0.5 lg:flex-wrap lg:overflow-visible"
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
                  className={`inline-flex min-h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3 text-xs font-semibold transition-base ${
                    active
                      ? 'bg-forest text-white shadow-soft'
                      : 'border border-line bg-white text-ink-muted hover:border-forest hover:text-ink'
                  }`}
                >
                  <span>{f.label}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold tabular-nums ${
                      active ? 'bg-white/18 text-lime' : 'bg-mist text-forest'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <SnapCarousel
          label="Demo konsep website"
          count={visibleItems.length}
          resetKey={filter}
          className="mt-4"
        >
          {visibleItems.map((item, i) => (
            <DemoCard key={item.slug} item={item} idx={i} />
          ))}
        </SnapCarousel>
      </Container>
    </section>
  );
}
