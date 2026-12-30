import { ArrowRight, Package, Check, HardHat, List, Minus, Plus, MagnifyingGlass, ShieldCheck, ShoppingCart, Trash, Wrench, X, Lightning } from '@phosphor-icons/react';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { DemoBar } from '../../components/ui/DemoBar';
import { DemoProofSection, DemoTopCallStrip } from '../../components/ui/DemoConversionKit';
import { demoConversion } from '../../data/demoConversion';
import { buildWhatsAppUrl } from '../../config/site';
import { formatRupiah } from '../../data/pricing';

type IndCategory = 'Semua' | 'Industrial Tools' | 'Electrical Equipment' | 'Safety Equipment' | 'Mechanical Components';

interface SampleProduct {
  readonly sku: string;
  readonly name: string;
  readonly category: Exclude<IndCategory, 'Semua'>;
  readonly unit: string;
  readonly moqSample: string;
  readonly specSample: string;
  readonly priceSample: number;
}

const indCategories: readonly { id: IndCategory; Icon: typeof Package }[] = [
  { id: 'Semua', Icon: Package },
  { id: 'Industrial Tools', Icon: Wrench },
  { id: 'Electrical Equipment', Icon: Lightning },
  { id: 'Safety Equipment', Icon: HardHat },
  { id: 'Mechanical Components', Icon: ShieldCheck },
];

const sampleProducts: readonly SampleProduct[] = [
  {
    sku: 'PT-TL-104 (Sampel)',
    name: 'Impact Wrench Cordless Heavy Duty (Sampel)',
    category: 'Industrial Tools',
    unit: 'Unit / Set',
    moqSample: 'Min. order sampel: 1 unit / paket bengkel',
    specSample: 'Brushless 1/2" Square Drive · Torsi ilustrasi hingga ±650 Nm',
    priceSample: 2150000,
  },
  {
    sku: 'PT-TL-208 (Sampel)',
    name: 'Set Kunci Ring Pas Chrome Vanadium 24 Pcs (Sampel)',
    category: 'Industrial Tools',
    unit: 'Set',
    moqSample: 'Min. order sampel: 2 set B2B',
    specSample: 'Ukuran metrik 6 - 32 mm · Kotak penyimpanan baja',
    priceSample: 890000,
  },
  {
    sku: 'PT-EL-301 (Sampel)',
    name: 'Panel Box Indoor Plat Mild Steel + Busbar (Sampel)',
    category: 'Electrical Equipment',
    unit: 'Unit Box',
    moqSample: 'Min. order sampel: 1 unit (ukuran kustom)',
    specSample: 'Ketebalan plat ±1.2 - 1.5 mm · Powder coating RAL 7032',
    priceSample: 1450000,
  },
  {
    sku: 'PT-EL-315 (Sampel)',
    name: 'MCCB 3 Pole Industri 100A - 250A (Sampel)',
    category: 'Electrical Equipment',
    unit: 'Pcs',
    moqSample: 'Min. order sampel: 2 pcs',
    specSample: 'Kapasitas pemutusan ilustrasi 25 - 36 kA · Panel distribusi',
    priceSample: 1280000,
  },
  {
    sku: 'PT-SF-412 (Sampel)',
    name: 'Sepatu Safety Steel Toe Cap Kulit Industri (Sampel)',
    category: 'Safety Equipment',
    unit: 'Pasang',
    moqSample: 'Min. order sampel: 5 pasang pengadaan',
    specSample: 'Outsole tahan oli & anti-slip · Pelindung baja · Ukuran 39-44',
    priceSample: 385000,
  },
  {
    sku: 'PT-SF-420 (Sampel)',
    name: 'Full Body Harness Double Lanyard Absorber (Sampel)',
    category: 'Safety Equipment',
    unit: 'Set',
    moqSample: 'Min. order sampel: 3 set proyek',
    specSample: 'Webbing poliester · Pengait double hook untuk ketinggian',
    priceSample: 525000,
  },
  {
    sku: 'PT-MC-502 (Sampel)',
    name: 'Pillow Block Bearing & Coupling Industri (Sampel)',
    category: 'Mechanical Components',
    unit: 'Pcs',
    moqSample: 'Min. order sampel: 4 pcs',
    specSample: 'Diameter as 25 - 50 mm · Housing besi cor untuk conveyor',
    priceSample: 275000,
  },
  {
    sku: 'PT-MC-519 (Sampel)',
    name: 'Selang Hidrolik Tekanan Tinggi + Fitting Press (Sampel)',
    category: 'Mechanical Components',
    unit: 'Meter / Assembly',
    moqSample: 'Min. order sampel: 10 meter / sesuai ukuran',
    specSample: 'Double wire braid · Kustom fitting JIC/BSP sesuai permintaan',
    priceSample: 195000,
  },
];

export default function IndustrialCatalog() {
  const [searchParams] = useSearchParams();
  const isShot = searchParams.get('shot') === '1';
  const [menuOpen, setMenuOpen] = useState(false);
  const [cat, setCat] = useState<IndCategory>('Semua');
  const [query, setQuery] = useState('');
  const [detailSku, setDetailSku] = useState<SampleProduct | null>(sampleProducts[0]!);
  const [rfqCart, setRfqCart] = useState<Record<string, number>>({
    'PT-SF-412 (Sampel)': 5,
  });

  useEffect(() => {
    document.title = 'Prima Teknik Industrial Supply | Demo Katalog Alat Teknik & Safety B2B | Web by Aga';
  }, []);

  const filtered = sampleProducts.filter((p) => {
    const matchCat = cat === 'Semua' || p.category === cat;
    const q = query.trim().toLowerCase();
    const matchQ = !q || p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q) || p.specSample.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  const addRfq = (sku: string) => {
    setRfqCart((prev) => ({ ...prev, [sku]: (prev[sku] ?? 0) + 1 }));
  };

  const updateQty = (sku: string, delta: number) => {
    setRfqCart((prev) => {
      const next = (prev[sku] ?? 0) + delta;
      if (next <= 0) {
        const copy = { ...prev };
        delete copy[sku];
        return copy;
      }
      return { ...prev, [sku]: next };
    });
  };

  const rfqEntries = Object.entries(rfqCart)
    .map(([sku, qty]) => ({ item: sampleProducts.find((p) => p.sku === sku), qty }))
    .filter((x): x is { item: SampleProduct; qty: number } => Boolean(x.item));

  const handleRequestQuote = () => {
    const lines = [
      'Halo Prima Teknik Industrial Supply (Simulasi Demo Website Katalog B2B), kami ingin meminta surat penawaran harga untuk daftar item berikut:',
      ...rfqEntries.map((e) => `- ${e.item.sku} | ${e.item.name} (${e.qty} ${e.item.unit})`),
      rfqEntries.length === 0 ? '- Konsultasi pengadaan alat teknik / safety' : '',
    ].filter(Boolean);
    const url = buildWhatsAppUrl(lines.join('\n'));
    if (url) window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-[100dvh] overflow-x-clip bg-[#F5F7FA] font-sans text-[#0F172A]">
      <DemoBar title="Prima Teknik Industrial Supply" />
      <DemoTopCallStrip config={demoConversion['industrial-catalog']} />

      <header className="border-b border-[#DCE3EC] bg-white">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:px-8">
          <a href="#top" className="font-display flex items-center gap-2.5 text-base font-bold tracking-tight text-[#0F172A] sm:text-lg">
            <Wrench className="size-5 text-[#1D4ED8]" aria-hidden="true" />
            <span>Prima Teknik Supply</span>
          </a>

          <nav aria-label="Navigasi katalog B2B" className="hidden items-center gap-7 text-sm font-medium text-[#475569] md:flex">
            <a href="#katalog" className="whitespace-nowrap transition-base hover:text-[#1D4ED8]">Katalog Produk</a>
            <a href="#spesifikasi" className="whitespace-nowrap transition-base hover:text-[#1D4ED8]">Spesifikasi SKU</a>
            <a
              href="#rfq"
              className="inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-md bg-[#1D4ED8] px-4 text-xs font-bold text-white transition-base hover:bg-[#1E40AF]"
            >
              <ShoppingCart className="size-3.5" aria-hidden="true" />
              Daftar RFQ ({rfqEntries.length})
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            className="grid size-10 place-items-center rounded-md border border-[#CBD5E1] text-[#0F172A] md:hidden"
          >
            {menuOpen ? <X className="size-5" /> : <List className="size-5" />}
          </button>
        </div>

        {menuOpen && (
          <nav className="border-t border-[#E2E8F0] bg-white px-4 py-4 md:hidden">
            <div className="flex flex-col gap-3 text-sm font-medium text-[#1E293B]">
              <a href="#katalog" onClick={() => setMenuOpen(false)}>Katalog Alat Teknik &amp; Safety</a>
              <a href="#spesifikasi" onClick={() => setMenuOpen(false)}>Panel Detail Spesifikasi</a>
              <a href="#rfq" onClick={() => setMenuOpen(false)} className="font-bold text-[#1D4ED8]">
                Daftar Permintaan Penawaran ({rfqEntries.length})
              </a>
            </div>
          </nav>
        )}
      </header>

      <main id="top">
        {/* Swiss Technical Poster Hero + Full-Bleed Panoramic Warehouse Band */}
        <section
          className={`flex w-full flex-col justify-between border-b border-[#DCE3EC] bg-white ${
            isShot ? 'min-h-[calc(100dvh-4rem)]' : 'min-h-[calc(100dvh-7rem)]'
          }`}
        >
          <div className="mx-auto w-full max-w-[1440px] px-4 pb-8 pt-10 sm:px-8 lg:pb-10 lg:pt-14">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#1D4ED8]">
              Demo Konsep: Katalog Alat Teknik &amp; Safety K3
            </p>
            <div className="mt-4 grid gap-6 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <h1 className="font-display text-balance text-4xl font-bold leading-[1.06] tracking-[-0.025em] text-[#0F172A] sm:text-5xl lg:text-[3.5rem]">
                  Stok alat teknik &amp; APD proyek menipis? Cek SKU &amp; kirim RFQ hari ini.
                </h1>
              </div>
              <div className="lg:col-span-4">
                <p className="text-sm leading-relaxed text-[#475569]">
                  Cari SKU, tinjau spesifikasi teknis, dan kirim daftar permintaan penawaran (RFQ) langsung ke tim sales via WhatsApp.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href="#katalog"
                    className="inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#1D4ED8] px-6 text-[15px] font-bold text-white transition-base hover:bg-[#1E40AF]"
                  >
                    Jelajahi Katalog
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </a>
                  <a
                    href="#rfq"
                    className="inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-md border border-[#CBD5E1] px-5 text-[15px] font-semibold text-[#0F172A] transition-base hover:bg-[#F1F5F9]"
                  >
                    Daftar RFQ ({rfqEntries.length})
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Full-bleed panoramic strip touching both edges on PC */}
          <div className="relative min-h-[260px] w-full flex-1 overflow-hidden border-t border-[#DCE3EC] bg-[#E2E8F0]">
            <img
              src="/images/demos/industrial-catalog/hero.webp"
              alt="Rak gudang peralatan teknik, panel listrik, komponen mekanikal, dan helm safety"
              width={1280}
              height={720}
              fetchPriority="high"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
          </div>
        </section>

        {/* Interactive B2B Catalog + Spec Panel + RFQ Cart */}
        <section id="katalog" className="mx-auto max-w-[1440px] px-4 py-14 sm:px-8 sm:py-20">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Kategori peralatan industri">
              {indCategories.map(({ id, Icon }) => {
                const active = cat === id;
                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCat(id)}
                    className={`inline-flex min-h-10 items-center gap-1.5 rounded-md px-3.5 text-xs font-semibold transition-base ${
                      active
                        ? 'bg-[#1D4ED8] text-white'
                        : 'border border-[#CBD5E1] bg-white text-[#334155] hover:border-[#1D4ED8]'
                    }`}
                  >
                    <Icon className="size-3.5" aria-hidden="true" />
                    {id}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-80">
              <MagnifyingGlass className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[#64748B]" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari kode SKU atau nama produk..."
                aria-label="Cari produk industri"
                className="w-full rounded-md border border-[#CBD5E1] bg-white py-2.5 pl-10 pr-4 text-sm text-[#0F172A] placeholder:text-[#64748B] focus-visible:border-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]/35"
              />
            </div>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            <div className="grid min-w-0 gap-4 sm:grid-cols-2 lg:col-span-8">
              {filtered.map((p) => {
                const inCart = Boolean(rfqCart[p.sku]);
                return (
                  <article key={p.sku} className="flex flex-col justify-between rounded-md border border-[#DCE3EC] bg-white p-5">
                    <div>
                      <div className="flex items-center justify-between gap-2 font-mono text-[11px] font-semibold">
                        <span className="text-[#1D4ED8]">{p.category}</span>
                        <span className="text-[#64748B] tabular-nums">{p.sku}</span>
                      </div>
                      <h2 className="font-display mt-2 text-base font-bold text-[#0F172A]">{p.name}</h2>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">{p.specSample}</p>
                      <p className="mt-2 text-[11px] font-medium text-[#334155]">{p.moqSample}</p>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#EDF1F7] pt-3.5">
                      <span className="font-mono text-sm font-bold text-[#0F172A] tabular-nums">
                        {formatRupiah(p.priceSample)}
                        <span className="font-sans text-[11px] font-normal text-[#64748B]"> / {p.unit}</span>
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setDetailSku(p)}
                          className="rounded-md border border-[#CBD5E1] px-3 py-1.5 text-xs font-semibold text-[#0F172A] transition-base hover:bg-[#F1F5F9]"
                        >
                          Spek
                        </button>
                        <button
                          type="button"
                          onClick={() => addRfq(p.sku)}
                          className={`inline-flex items-center gap-1 rounded-md px-3 py-1.5 text-xs font-semibold text-white transition-base ${
                            inCart ? 'bg-[#15803D]' : 'bg-[#1D4ED8] hover:bg-[#1E40AF]'
                          }`}
                        >
                          {inCart ? <Check className="size-3.5" aria-hidden="true" /> : <Plus className="size-3.5" aria-hidden="true" />}
                          {inCart ? 'Di RFQ' : 'Tambah RFQ'}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
              {filtered.length === 0 && (
                <p className="col-span-full rounded-md border border-dashed border-[#CBD5E1] bg-white p-8 text-center text-sm text-[#475569]">
                  Tidak ada item sampel yang cocok dengan kata kunci &ldquo;{query}&rdquo;.
                </p>
              )}
            </div>

            <aside className="min-w-0 space-y-5 lg:col-span-4">
              {detailSku && (
                <div id="spesifikasi" className="rounded-md border border-[#DCE3EC] bg-white p-6">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#1D4ED8]">Detail Spesifikasi Sampel</p>
                  <h3 className="font-display mt-1.5 text-base font-bold text-[#0F172A]">{detailSku.name}</h3>
                  <dl className="mt-4 space-y-2.5 text-xs text-[#334155]">
                    <div className="flex justify-between gap-2 border-b border-[#EDF1F7] pb-2">
                      <dt className="font-semibold">Kode SKU</dt>
                      <dd className="font-mono">{detailSku.sku}</dd>
                    </div>
                    <div className="flex justify-between gap-2 border-b border-[#EDF1F7] pb-2">
                      <dt className="font-semibold">Kategori</dt>
                      <dd>{detailSku.category}</dd>
                    </div>
                    <div className="border-b border-[#EDF1F7] pb-2">
                      <dt className="font-semibold">Keterangan Teknis</dt>
                      <dd className="mt-1 leading-relaxed">{detailSku.specSample}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold">Ketentuan Order</dt>
                      <dd className="mt-1">{detailSku.moqSample}</dd>
                    </div>
                  </dl>
                </div>
              )}

              <div id="rfq" className="rounded-md border border-[#1D4ED8]/30 bg-white p-6">
                <h3 className="font-display flex items-center gap-2 text-base font-bold text-[#0F172A]">
                  <ShoppingCart className="size-4 text-[#1D4ED8]" aria-hidden="true" />
                  Daftar Permintaan Penawaran (RFQ)
                </h3>
                <div className="mt-4 space-y-2.5">
                  {rfqEntries.map(({ item, qty }) => (
                    <div key={item.sku} className="flex items-center justify-between gap-2 rounded-md bg-[#F5F7FA] px-3 py-2.5 text-xs">
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-[#0F172A]">{item.name}</p>
                        <p className="font-mono text-[11px] text-[#64748B]">{qty} {item.unit}</p>
                      </div>
                      <div className="flex items-center gap-1">
                        <button type="button" onClick={() => updateQty(item.sku, -1)} aria-label="Kurangi jumlah" className="grid size-6 place-items-center rounded border border-[#CBD5E1] bg-white">
                          <Minus className="size-3" />
                        </button>
                        <button type="button" onClick={() => updateQty(item.sku, 1)} aria-label="Tambah jumlah" className="grid size-6 place-items-center rounded border border-[#CBD5E1] bg-white">
                          <Plus className="size-3" />
                        </button>
                        <button type="button" onClick={() => updateQty(item.sku, -qty)} aria-label="Hapus item" className="grid size-6 place-items-center rounded text-[#B91C1C] hover:bg-red-50">
                          <Trash className="size-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                  {rfqEntries.length === 0 && (
                    <p className="text-xs text-[#64748B]">Klik &ldquo;Tambah RFQ&rdquo; pada produk untuk menyusun daftar penawaran.</p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={handleRequestQuote}
                  className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-md bg-[#1D4ED8] px-4 text-xs font-bold text-white transition-base hover:bg-[#1E40AF]"
                >
                  Minta Penawaran via WhatsApp
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </button>
              </div>
            </aside>
          </div>
        </section>
      </main>

      <DemoProofSection config={demoConversion['industrial-catalog']} />

      <footer className="border-t border-[#DCE3EC] bg-white py-8 text-xs text-[#64748B]">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-2 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p className="font-semibold text-[#0F172A]">Prima Teknik Industrial Supply · Demo Konsep Katalog B2B by Web by Aga</p>
          <p>Seluruh SKU, spesifikasi, dan harga pada halaman ini merupakan data sampel fiktif.</p>
        </div>
      </footer>
    </div>
  );
}
