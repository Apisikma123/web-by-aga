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
  { id: 'start', label: 'Mini, Profil & Portofolio' },
  { id: 'sell', label: 'Menu QR, Katalog & Booking' },
  { id: 'complete', label: 'Paket Lengkap' },
  { id: 'custom', label: 'Custom App' },
];

function DemoCard({ item, idx }: { item: PortfolioItem; idx: number }) {
  const pkg = packageById.get(item.packageId);

  return (
    <article
      data-demo-idx={idx}
      className={`group relative flex w-[88%] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-3xl sm:w-[72%] lg:w-[calc(50%-8px)] ${item.tone}`}
    >
      <div className="flex flex-col gap-2.5 p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2">
          {pkg && (
            <span className="inline-flex items-center rounded-full bg-white/92 px-3 py-1 text-[11px] font-bold tracking-tight text-navy shadow-xs">
              {pkg.name} · {priceLabel(pkg)}
            </span>
          )}
          <span className="text-xs font-medium opacity-80">{item.category}</span>
        </div>
        <h3 className="text-xl font-bold tracking-tight sm:text-2xl">{item.brand}</h3>
        <p className="line-clamp-2 max-w-md text-sm leading-relaxed opacity-90">{item.summary}</p>
        <Link
          to={item.demoPath}
          className="mt-1 inline-flex min-h-10 w-fit items-center gap-2 rounded-full bg-white px-4 text-xs font-semibold text-navy transition-base after:absolute after:inset-0 group-hover:gap-2.5 sm:text-sm"
        >
          Lihat Demo
          <ArrowUpRight className="size-4" aria-hidden="true" />
          <span className="sr-only">{item.brand}</span>
        </Link>
      </div>

      <div className="relative mt-auto px-5 sm:px-6">
        <div className="relative pb-5 transition-base group-hover:-translate-y-1">
          <div className="w-[84%]">
            <BrowserFrame src={item.desktopImage} alt={`Tampilan desktop demo ${item.brand}`} />
          </div>
          <div className="absolute bottom-2.5 right-0 w-[23%] sm:bottom-3">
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
    <section id="contoh" className="section-stage overflow-x-clip border-b border-line py-12 sm:py-16">
      <Container>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="inline-flex rounded-full border border-line bg-white px-3 py-1 text-xs font-bold text-forest">
              Demo Konsep Interaktif
            </p>
            <h2 className="font-display mt-2.5 text-balance text-2xl font-bold leading-tight tracking-[-0.02em] sm:text-4xl">
              Contoh Konsep Website untuk Setiap Paket.
            </h2>
            <p className="mt-2.5 max-w-[60ch] text-sm leading-relaxed text-ink-muted sm:text-base">
              Seluruh contoh di bagian ini adalah <strong>Demo Konsep</strong> buatan Web by Aga untuk melihat tampilan
              desktop, mobile, dan alur fitur tiap paket sebelum memesan.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter contoh berdasarkan kelompok paket">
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
                  className={`inline-flex min-h-9 items-center gap-1.5 rounded-full px-3.5 text-xs font-semibold transition-base ${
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
          className="mt-6"
        >
          {visibleItems.map((item, i) => (
            <DemoCard key={item.slug} item={item} idx={i} />
          ))}
        </SnapCarousel>
      </Container>
    </section>
  );
}
