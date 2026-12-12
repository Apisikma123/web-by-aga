import { ArrowUpRight } from '@phosphor-icons/react/dist/ssr/ArrowUpRight';
import { Check } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { waMessages } from '../../config/site';
import {
  businessSectors,
  portfolioItems,
  type BusinessSectorId,
  type PortfolioItem,
} from '../../data/portfolio';
import { pricingPackages } from '../../data/pricing';
import { getStandardBundle, standardBundlePriceLabel } from '../../lib/calculator';
import { Container } from '../ui/Container';
import { BrowserFrame, PhoneFrame } from '../ui/DeviceFrames';
import { SnapCarousel } from '../ui/SnapCarousel';
import { WhatsAppLink } from '../ui/WhatsAppLink';

type SectorFilter = 'all' | BusinessSectorId;

const packageById = new Map(pricingPackages.map((p) => [p.id, p]));

function DemoCard({ item, idx }: { item: PortfolioItem; idx: number }) {
  const pkg = packageById.get(item.packageId);
  const bundle = pkg ? getStandardBundle(pkg.id) : null;
  const eager = idx < 2;

  return (
    <article
      data-demo-idx={idx}
      className={`group relative flex w-[88%] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-[14px] transition-base sm:w-[70%] lg:w-[calc(50%-8px)] ${item.tone}`}
    >
      <div className="flex flex-col gap-2 p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-full border border-current/25 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider opacity-90">
                {item.status}
              </span>
              <span className="text-[11px] font-medium opacity-80">{item.category}</span>
            </div>
            <h3 className="font-display mt-1.5 text-xl font-bold tracking-[-0.02em] sm:text-[1.35rem]">{item.name}</h3>
            {pkg && bundle && (
              <p className="mt-0.5 text-xs font-medium opacity-85">
                {pkg.name} · <span className="tabular-nums font-semibold">{standardBundlePriceLabel(bundle)}</span>
              </p>
            )}
          </div>
          <Link
            to={item.previewUrl}
            className="inline-flex min-h-9 shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-white px-3.5 text-xs font-semibold text-navy transition-base after:absolute after:inset-0 group-hover:bg-[#e7c37e]"
          >
            Buka Demo
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
            <span className="sr-only">{item.name}</span>
          </Link>
        </div>
        <p className="text-[11px] font-semibold leading-snug opacity-80">Cocok: {item.fitsBusinesses}</p>
        <p className="line-clamp-2 max-w-lg text-xs leading-relaxed opacity-90 sm:text-[13px]">{item.summary}</p>
        <ul className="mt-0.5 flex flex-wrap gap-x-3 gap-y-1 text-[11px] opacity-85">
          {item.features.slice(0, 3).map((feat) => (
            <li key={feat} className="inline-flex items-center gap-1">
              <Check className="size-3 shrink-0 opacity-80" aria-hidden="true" />
              <span>{feat}</span>
            </li>
          ))}
        </ul>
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
  const [sector, setSector] = useState<SectorFilter>('all');

  const visibleItems =
    sector === 'all'
      ? portfolioItems
      : portfolioItems.filter((item) => item.sectors.includes(sector));

  const activeSector = businessSectors.find((s) => s.id === sector);

  return (
    <section
      id="contoh"
      className="section-stage overflow-x-clip border-b border-white/10 bg-[#071920] py-6 text-white sm:py-8"
    >
      <Container>
        <div className="border-b border-white/12 pb-4">
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#e7c37e]">
              Concept Studies · Demo Konsep
            </p>
            <h2 className="font-display mt-1.5 text-balance text-2xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-4xl">
              Demo konsep website untuk berbagai bidang usaha.
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-white/75 sm:text-sm">
              Setiap kartu di bawah adalah <strong>Demo Konsep</strong> yang menunjukkan struktur halaman yang dapat dibangun. Proyek klien nyata ditampilkan terpisah di bagian <strong>Selected Work</strong> di atas.
            </p>
          </div>

          <div
            className="no-scrollbar mt-4 flex gap-2 overflow-x-auto pb-1 lg:flex-wrap lg:overflow-visible"
            role="tablist"
            aria-label="Filter contoh berdasarkan bidang usaha"
          >
            <button
              type="button"
              role="tab"
              aria-selected={sector === 'all'}
              onClick={() => setSector('all')}
              className={`min-h-8 shrink-0 whitespace-nowrap rounded-full px-3.5 text-xs font-semibold transition-base ${
                sector === 'all'
                  ? 'bg-[#e7c37e] text-[#06181e]'
                  : 'border border-white/18 bg-white/5 text-white/80 hover:border-[#e7c37e]/60 hover:text-white'
              }`}
            >
              Semua <span className="tabular-nums opacity-75">({portfolioItems.length})</span>
            </button>
            {businessSectors.map((sec) => {
              const active = sector === sec.id;
              const count = portfolioItems.filter((item) => item.sectors.includes(sec.id)).length;
              return (
                <button
                  key={sec.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSector(sec.id)}
                  className={`min-h-8 shrink-0 whitespace-nowrap rounded-full px-3.5 text-xs font-semibold transition-base ${
                    active
                      ? 'bg-[#e7c37e] text-[#06181e]'
                      : 'border border-white/18 bg-white/5 text-white/80 hover:border-[#e7c37e]/60 hover:text-white'
                  }`}
                >
                  {sec.label} <span className="tabular-nums opacity-75">({count})</span>
                </button>
              );
            })}
          </div>

          <div className="mt-3 flex flex-col gap-2 text-xs text-white/78 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-3xl leading-relaxed">
              {activeSector ? (
                <>
                  <span className="font-semibold text-[#e7c37e]">{activeSector.label}:</span> {activeSector.examples}.
                </>
              ) : (
                'Mencakup demo teknisi & tukang panggilan, cleaning komersial, kontraktor & bengkel las, rental alat berat & scaffolding, katalog supplier teknik, hingga UMKM.'
              )}
            </p>
            <WhatsAppLink
              previewOnEmpty
              message={waMessages.general}
              className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap font-semibold text-[#e7c37e] underline decoration-[#e7c37e]/45 transition-base hover:text-white"
            >
              Bidang usaha lain? Tanya konsep
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </WhatsAppLink>
          </div>
        </div>

        <SnapCarousel
          label="Demo konsep website"
          count={visibleItems.length}
          resetKey={sector}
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
          Demo merupakan contoh konsep dan kemampuan pengembangan Web by Aga. Struktur, warna, teks, dan fitur selalu disesuaikan untuk bidang usaha Anda sesuai cakupan paket yang dipilih.
        </p>
      </Container>
    </section>
  );
}
