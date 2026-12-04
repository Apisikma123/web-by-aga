import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { portfolioItems, type PortfolioItem } from '../../data/portfolio';
import { priceLabel, pricingPackages, type PackageGroup } from '../../data/pricing';
import { Container } from '../ui/Container';
import { BrowserFrame, PhoneFrame } from '../ui/DeviceFrames';

type DemoFilter = 'all' | PackageGroup;

const packageById = new Map(pricingPackages.map((p) => [p.id, p]));

const filters: readonly { id: DemoFilter; label: string }[] = [
  { id: 'all', label: 'Semua Paket' },
  { id: 'start', label: 'Mini, Profil & Portofolio' },
  { id: 'sell', label: 'Menu QR, Katalog & Booking' },
  { id: 'complete', label: 'Paket Digital Lengkap' },
  { id: 'custom', label: 'Custom Web App' },
];

function spanFor(index: number, total: number): string {
  if (total === 1) return 'lg:col-span-12';
  if (total % 2 === 1 && index === total - 1) return 'lg:col-span-12';
  const pattern = ['lg:col-span-7', 'lg:col-span-5', 'lg:col-span-5', 'lg:col-span-7'];
  return pattern[index % pattern.length] ?? 'lg:col-span-6';
}

function DemoCard({ item, idx, wide, span }: { item: PortfolioItem; idx: number; wide: boolean; span: string }) {
  const pkg = packageById.get(item.packageId);

  return (
    <article
      data-demo-idx={idx}
      className={`scroll-demo-card group relative flex flex-col overflow-hidden rounded-3xl ${item.tone} ${span} ${
        wide ? 'lg:grid lg:grid-cols-[0.82fr_1.18fr] lg:items-center' : ''
      }`}
    >
      <div className="flex flex-col gap-3 p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          {pkg && (
            <span className="inline-flex items-center rounded-full bg-white/92 px-3 py-1 text-[11px] font-bold tracking-tight text-navy shadow-xs">
              {pkg.name} · {priceLabel(pkg)}
            </span>
          )}
          <span className="text-xs font-medium opacity-80">{item.category}</span>
        </div>
        <h3 className="text-2xl font-bold tracking-tight sm:text-[1.7rem]">{item.brand}</h3>
        <p className="max-w-md text-[15px] leading-relaxed opacity-90">{item.summary}</p>
        <Link
          to={item.demoPath}
          className="mt-2 inline-flex min-h-11 w-fit items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-navy transition-base after:absolute after:inset-0 group-hover:gap-3"
        >
          Lihat Demo
          <ArrowUpRight className="size-4" aria-hidden="true" />
          <span className="sr-only">{item.brand}</span>
        </Link>
      </div>

      <div className={`relative mt-auto px-6 sm:px-8 ${wide ? 'lg:py-10 lg:pl-0' : ''}`}>
        <div className="relative pb-6 transition-base group-hover:-translate-y-1 sm:pb-8">
          <div className="scroll-device-browser w-[84%]">
            <BrowserFrame src={item.desktopImage} alt={`Tampilan desktop demo ${item.brand}`} />
          </div>
          <div className="scroll-device-phone absolute bottom-3 right-0 w-[24%] sm:bottom-4">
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
    <section id="contoh" className="overflow-x-clip py-20 sm:py-28">
      <Container>
        <div className="max-w-3xl">
          <h2 className="font-display text-balance text-3xl font-bold leading-tight tracking-[-0.02em] sm:text-[2.6rem]">
            Contoh Website untuk Setiap Paket di Price List.
          </h2>
          <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-ink-muted sm:text-lg">
            Semua 9 paket dari Website Mini sampai Paket Digital Lengkap (PT. Gulali Marpaung) dan Custom Web App
            punya contoh interaktif sendiri agar Anda langsung melihat gambarannya.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter contoh berdasarkan kelompok paket">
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
                className={`inline-flex min-h-10 items-center gap-2 rounded-full px-4 text-xs font-semibold transition-base sm:text-sm ${
                  active
                    ? 'bg-forest text-white shadow-soft'
                    : 'border border-line bg-white text-ink-muted hover:border-forest hover:text-ink'
                }`}
              >
                <span>{f.label}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[11px] font-bold tabular-nums ${
                    active ? 'bg-white/18 text-lime' : 'bg-mist text-forest'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid gap-4 sm:gap-5 lg:grid-cols-12">
          {visibleItems.map((item, i) => {
            const span = spanFor(i, visibleItems.length);
            return <DemoCard key={item.slug} item={item} idx={i} wide={span === 'lg:col-span-12'} span={span} />;
          })}
        </div>
      </Container>
    </section>
  );
}
