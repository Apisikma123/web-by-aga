import { ArrowUpRight, Check, MagnifyingGlass } from '@phosphor-icons/react';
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
import { WhatsAppLink } from '../ui/WhatsAppLink';

type SectorFilter = 'all' | BusinessSectorId;

const packageById = new Map(pricingPackages.map((p) => [p.id, p]));
const featuredDemoSlugs = new Set(['catering', 'servis', 'contractor', 'industrial-catalog', 'alat-berat', 'mini']);

function DemoCard({ item, idx }: { item: PortfolioItem; idx: number }) {
  const pkg = packageById.get(item.packageId);
  const bundle = pkg ? getStandardBundle(pkg.id) : null;
  const eager = idx < 3;

  return (
    <article
      data-demo-idx={idx}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/14 transition-transform duration-300 hover:-translate-y-0.5 ${item.tone}`}
    >
      <div className="flex flex-col gap-2.5 p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-md border border-current/25 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider opacity-90">
                {item.status}
              </span>
              <span className="text-[11px] font-medium opacity-80">{item.category}</span>
            </div>
            <h3 className="font-display mt-2 text-lg font-bold tracking-[-0.02em] sm:text-xl">{item.name}</h3>
            {pkg && bundle && (
              <p className="mt-0.5 text-xs font-medium opacity-85">
                {pkg.name} · <span className="font-semibold tabular-nums">{standardBundlePriceLabel(bundle)}</span>
              </p>
            )}
          </div>
          <Link
            to={item.previewUrl}
            className="inline-flex min-h-10 shrink-0 items-center gap-1 whitespace-nowrap rounded-lg bg-white px-3.5 text-xs font-semibold text-[#06181e] transition-colors after:absolute after:inset-0 hover:bg-[#e7c37e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e7c37e]"
          >
            Buka Demo
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
            <span className="sr-only">{item.name}</span>
          </Link>
        </div>

        <p className="text-[11px] font-semibold leading-snug opacity-85">Cocok: {item.fitsBusinesses}</p>
        <p className="line-clamp-2 text-xs leading-relaxed opacity-90">{item.summary}</p>
        <ul className="mt-0.5 flex flex-wrap gap-x-3 gap-y-1 text-[11px] opacity-85">
          {item.features.slice(0, 3).map((feat) => (
            <li key={feat} className="inline-flex items-center gap-1">
              <Check className="size-3 shrink-0 opacity-85" aria-hidden="true" />
              <span>{feat}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="relative mt-auto px-5 pt-1">
        <div className="relative mx-auto max-w-[380px] pb-4 transition-transform duration-300 group-hover:-translate-y-1">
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
  const [query, setQuery] = useState('');
  const [showAllDemos, setShowAllDemos] = useState(false);

  const normalizedQuery = query.trim().toLowerCase();
  const filteredItems = portfolioItems.filter((item) => {
    const matchSector = sector === 'all' || item.sectors.includes(sector);
    if (!matchSector) return false;
    if (!normalizedQuery) return true;
    return (
      item.name.toLowerCase().includes(normalizedQuery) ||
      item.category.toLowerCase().includes(normalizedQuery) ||
      item.fitsBusinesses.toLowerCase().includes(normalizedQuery) ||
      item.summary.toLowerCase().includes(normalizedQuery) ||
      item.tags.some((tag) => tag.toLowerCase().includes(normalizedQuery))
    );
  });

  const isCollapsedDefault = sector === 'all' && !normalizedQuery && !showAllDemos;
  const visibleItems = isCollapsedDefault
    ? filteredItems.filter((item) => featuredDemoSlugs.has(item.slug))
    : filteredItems;

  const activeSector = businessSectors.find((s) => s.id === sector);

  return (
    <section
      id="contoh"
      className="section-stage overflow-x-clip border-b border-white/10 bg-[#071920] py-8 text-white sm:py-12"
    >
      <Container>
        <div className="border-b border-white/12 pb-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#e7c37e]">
                Katalog {portfolioItems.length} Demo Konsep
              </p>
              <h2 className="font-display mt-1.5 text-balance text-2xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-4xl">
                Semua demo konsep website untuk berbagai bidang usaha.
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-white/78 sm:text-sm">
                Tersedia <strong>{portfolioItems.length} Demo Konsep</strong> lintas bidang usaha (6 unggulan ditampilkan lebih dulu agar nyaman di ponsel, klik <strong>Lihat Semua {portfolioItems.length} Demo</strong> atau gunakan filter &amp; pencarian). Proyek klien nyata ditampilkan terpisah di bagian <strong>Proyek Klien Aktif</strong>.
              </p>
            </div>

            <div className="relative w-full lg:w-80">
              <label htmlFor="portfolio-demo-search" className="sr-only">
                Cari demo bidang usaha
              </label>
              <MagnifyingGlass
                size={16}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-white/60"
                aria-hidden="true"
              />
              <input
                id="portfolio-demo-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari katering, laundry, bengkel, kontraktor..."
                className="min-h-11 w-full rounded-xl border border-white/20 bg-white/8 pl-10 pr-3 text-xs text-white placeholder:text-white/55 focus-visible:border-[#e7c37e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e7c37e]/40 sm:text-sm"
              />
            </div>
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
              className={`min-h-10 shrink-0 whitespace-nowrap rounded-lg px-3.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e7c37e] ${
                sector === 'all'
                  ? 'bg-[#e7c37e] text-[#06181e]'
                  : 'border border-white/18 bg-white/5 text-white/80 hover:border-[#e7c37e]/60 hover:text-white'
              }`}
            >
              Semua <span className="tabular-nums opacity-80">({portfolioItems.length})</span>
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
                  className={`min-h-10 shrink-0 whitespace-nowrap rounded-lg px-3.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e7c37e] ${
                    active
                      ? 'bg-[#e7c37e] text-[#06181e]'
                      : 'border border-white/18 bg-white/5 text-white/80 hover:border-[#e7c37e]/60 hover:text-white'
                  }`}
                >
                  {sec.label} <span className="tabular-nums opacity-80">({count})</span>
                </button>
              );
            })}
          </div>

          <div className="mt-3 flex flex-col gap-2 text-xs text-white/78 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-3xl leading-relaxed">
              <span data-testid="portfolio-visible-count" className="font-semibold text-white">
                Menampilkan {visibleItems.length} dari {filteredItems.length} demo{filteredItems.length !== portfolioItems.length ? ` (total ${portfolioItems.length} demo)` : ''}.
              </span>{' '}
              {activeSector ? (
                <>
                  <span className="font-semibold text-[#e7c37e]">{activeSector.label}:</span> {activeSector.examples}.{' '}
                  <span className="opacity-75">(Sebagian demo relevan di lebih dari satu kategori.)</span>
                </>
              ) : (
                'Mencakup katering, kuliner, laundry, bengkel, teknisi, kontraktor, rental alat berat, katalog supplier B2B, hingga aplikasi custom.'
              )}
            </p>
            <WhatsAppLink
              previewOnEmpty
              message={waMessages.general}
              className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap font-semibold text-[#e7c37e] underline decoration-[#e7c37e]/45 transition-colors hover:text-white"
            >
              Bidang usaha lain? Tanya konsep
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </WhatsAppLink>
          </div>
        </div>

        {visibleItems.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-dashed border-white/25 bg-white/[0.04] p-8 text-center">
            <p className="font-display text-lg font-bold text-white">
              Tidak ada demo yang cocok dengan &ldquo;{query}&rdquo;
            </p>
            <p className="mt-1.5 text-xs text-white/75 sm:text-sm">
              Coba kata kunci lain seperti katering, kontraktor, klinik, laundry, atau tampilkan semua {portfolioItems.length} demo konsep.
            </p>
            <button
              type="button"
              onClick={() => {
                setSector('all');
                setQuery('');
              }}
              className="mt-4 inline-flex min-h-11 items-center rounded-lg bg-[#e7c37e] px-4 text-xs font-semibold text-[#06181e] transition-colors hover:bg-[#f0d195] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-sm"
            >
              Tampilkan Semua {portfolioItems.length} Demo
            </button>
          </div>
        ) : (
          <>
            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
              {visibleItems.map((item, i) => (
                <DemoCard key={item.slug} item={item} idx={i} />
              ))}
            </div>

            {sector === 'all' && !normalizedQuery && (
              <div className="mt-6 flex flex-col items-center gap-3">
                <button
                  type="button"
                  onClick={() => setShowAllDemos((prev) => !prev)}
                  className="inline-flex min-h-11 items-center justify-center rounded-xl border border-[#e7c37e] bg-[#e7c37e] px-5 text-xs font-bold text-[#06181e] transition-colors hover:bg-[#f0d195] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-sm"
                >
                  {showAllDemos ? 'Tampilkan 6 Demo Unggulan' : `Lihat Semua ${portfolioItems.length} Demo`}
                </button>
              </div>
            )}

            {isCollapsedDefault && (
              <nav aria-label="Indeks tautan langsung 21 demo konsep" className="mt-5 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-[11px] text-white/75">
                <span className="font-semibold text-[#e7c37e]">Akses cepat semua {portfolioItems.length} demo: </span>
                {portfolioItems.map((item, i) => (
                  <span key={item.slug}>
                    <Link to={item.previewUrl} className="underline decoration-white/25 hover:text-[#e7c37e]">
                      {item.name}
                    </Link>
                    {i < portfolioItems.length - 1 ? ' · ' : ''}
                  </span>
                ))}
              </nav>
            )}
          </>
        )}

        <div className="mt-7 flex flex-col gap-3 rounded-2xl border border-white/12 bg-white/[0.04] p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#e7c37e]">
              Demo Konsep Versi Bahasa Inggris (5 Sektor)
            </p>
            <p className="mt-1 text-xs leading-relaxed text-white/80">
              Untuk referensi versi bahasa Inggris (Restoran Bistro, Retail Fashion, Katalog Industri, Rental Alat Berat, dan Kontraktor), buka halaman portofolio internasional.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              to="/en/demos/restaurant-bistro"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-white/25 px-3.5 text-xs font-semibold text-white transition-colors hover:border-[#e7c37e] hover:text-[#e7c37e]"
            >
              Demo Restoran (EN)
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </Link>
            <Link
              to="/en/demos/retail-catalog"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-white/25 px-3.5 text-xs font-semibold text-white transition-colors hover:border-[#e7c37e] hover:text-[#e7c37e]"
            >
              Demo Retail (EN)
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </Link>
            <Link
              to="/en/work"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-white/10 px-3.5 text-xs font-semibold text-[#e7c37e] transition-colors hover:bg-white/15"
            >
              Semua Demo EN
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <p
          data-testid="demo-scope-disclaimer"
          className="mt-4 border-t border-white/10 pt-3 text-[11px] leading-relaxed text-white/70"
        >
          Seluruh {portfolioItems.length} demo merupakan contoh konsep dan kemampuan pengembangan Web by Aga. Struktur, warna, teks, dan fitur disesuaikan dengan bidang usaha Anda sesuai cakupan paket tertulis.
        </p>
      </Container>
    </section>
  );
}
