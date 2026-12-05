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
      className={`group relative flex w-[88%] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-[1.5rem] ring-1 ring-white/12 transition-base hover:ring-[#e7c37e]/45 sm:w-[70%] lg:w-[calc(50%-8px)] ${item.tone}`}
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
            className="inline-flex min-h-8 shrink-0 items-center gap-1.5 rounded-full bg-white px-3.5 text-xs font-semibold text-navy shadow-soft transition-base after:absolute after:inset-0 group-hover:bg-[#e7c37e] group-hover:gap-2"
          >
            Lihat Demo
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
            <span className="sr-only">{item.brand}</span>
          </Link>
        </div>
        <h3 className="font-grotesk text-lg font-semibold tracking-[-0.02em] sm:text-xl">{item.brand}</h3>
        <p className="line-clamp-2 max-w-lg text-xs leading-relaxed opacity-88 sm:text-[13px]">{item.summary}</p>
      </div>

      <div className="relative mt-auto px-4 sm:px-5">
        <div className="relative mx-auto max-w-[390px] pb-3.5 transition-base duration-500 group-hover:-translate-y-1.5">
          <div className="w-[82%] transition-base duration-500 group-hover:scale-[1.015]">
            <BrowserFrame src={item.desktopImage} alt={`Tampilan desktop demo ${item.brand}`} />
          </div>
          <div className="absolute bottom-2 right-0 w-[22%] transition-base duration-500 group-hover:-translate-y-1 group-hover:rotate-[1.5deg]">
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
    <section
      id="contoh"
      className="section-stage relative overflow-x-clip border-b border-white/10 bg-[#06181e] py-6 text-white sm:py-8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(22,96,115,0.34),transparent_48%),radial-gradient(circle_at_84%_82%,rgba(231,195,126,0.12),transparent_44%)]"
      />

      <Container className="relative z-10">
        <div className="flex flex-col gap-3 border-b border-white/12 pb-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e7c37e]/35 bg-[#e7c37e]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#e7c37e]">
              <span className="size-1.5 rounded-full bg-[#e7c37e]" aria-hidden="true" />
              Demo Konsep Interaktif
            </span>
            <h2 className="font-grotesk mt-2 text-balance text-xl font-medium leading-[1.12] tracking-[-0.03em] text-white sm:text-3xl">
              Eksplorasi <em className="not-italic text-[#e7c37e]">konsep live</em> untuk setiap paket.
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-white/70 sm:text-sm">
              Buka simulasi desktop & mobile langsung di browser untuk merasakan alur paket sebelum memesan.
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
                      ? 'bg-[#e7c37e] text-[#06181e] shadow-soft'
                      : 'border border-white/15 bg-white/[0.05] text-white/80 hover:border-[#e7c37e]/50 hover:text-white'
                  }`}
                >
                  <span>{f.label}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold tabular-nums ${
                      active ? 'bg-[#06181e]/15 text-[#06181e]' : 'bg-white/10 text-[#e7c37e]'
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
          dark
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
