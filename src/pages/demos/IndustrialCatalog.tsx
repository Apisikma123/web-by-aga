import { ArrowRight, Boxes, Check, HardHat, Menu, Minus, Plus, Search, ShieldCheck, ShoppingCart, Trash2, Wrench, X, Zap } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { DemoBar } from '../../components/ui/DemoBar';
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

const indCategories: readonly { id: IndCategory; Icon: typeof Boxes }[] = [
  { id: 'Semua', Icon: Boxes },
  { id: 'Industrial Tools', Icon: Wrench },
  { id: 'Electrical Equipment', Icon: Zap },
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
    specSample: 'Contoh spek: Brushless 1/2" Square Drive | Torsi ilustrasi hingga ±650 Nm',
    priceSample: 2150000,
  },
  {
    sku: 'PT-TL-208 (Sampel)',
    name: 'Set Kunci Ring Pas Chrome Vanadium 24 Pcs (Sampel)',
    category: 'Industrial Tools',
    unit: 'Set',
    moqSample: 'Min. order sampel: 2 set B2B',
    specSample: 'Contoh spek: Ukuran metrik 6 - 32 mm | Kotak penyimpanan baja',
    priceSample: 890000,
  },
  {
    sku: 'PT-EL-301 (Sampel)',
    name: 'Panel Box Indoor Plat Mild Steel + Busbar (Sampel)',
    category: 'Electrical Equipment',
    unit: 'Unit Box',
    moqSample: 'Min. order sampel: 1 unit (tersedia ukuran kustom)',
    specSample: 'Contoh spek: Ketebalan plat ±1.2 - 1.5 mm | Cat powder coating RAL 7032',
    priceSample: 1450000,
  },
  {
    sku: 'PT-EL-315 (Sampel)',
    name: 'MCCB 3 Pole Industri 100A - 250A (Sampel)',
    category: 'Electrical Equipment',
    unit: 'Pcs',
    moqSample: 'Min. order sampel: 2 pcs',
    specSample: 'Contoh spek: Kapasitas pemutusan ilustrasi 25 kA - 36 kA | Untuk panel distribusi',
    priceSample: 1280000,
  },
  {
    sku: 'PT-SF-412 (Sampel)',
    name: 'Sepatu Safety Steel Toe Cap Kulit Industri (Sampel)',
    category: 'Safety Equipment',
    unit: 'Pasang',
    moqSample: 'Min. order sampel: 5 pasang pengadaan',
    specSample: 'Contoh spek: Outsole tahan oli & anti-slip | Pelindung jari baja | Ukuran 39-44',
    priceSample: 385000,
  },
  {
    sku: 'PT-SF-420 (Sampel)',
    name: 'Full Body Harness Double Lanyard Absorber (Sampel)',
    category: 'Safety Equipment',
    unit: 'Set',
    moqSample: 'Min. order sampel: 3 set proyek',
    specSample: 'Contoh spek: Tali webbing poliester | Pengait double hook untuk pekerjaan ketinggian',
    priceSample: 540000,
  },
  {
    sku: 'PT-MC-502 (Sampel)',
    name: 'Pillow Block Bearing & Coupling Industri (Sampel)',
    category: 'Mechanical Components',
    unit: 'Pcs',
    moqSample: 'Min. order sampel: 4 pcs',
    specSample: 'Contoh spek: Diameter as sampel 25 - 50 mm | Housing besi cor untuk conveyor/mesin',
    priceSample: 275000,
  },
  {
    sku: 'PT-MC-519 (Sampel)',
    name: 'Selang Hidrolik Tekanan Tinggi + Fitting Press (Sampel)',
    category: 'Mechanical Components',
    unit: 'Meter / Assembly',
    moqSample: 'Min. order sampel: 10 meter / sesuai ukuran',
    specSample: 'Contoh spek: Double wire braid | Tersedia kustom fitting JIC/BSP sesuai permintaan',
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
    <div className="min-h-screen overflow-x-clip bg-[#f5f7f8] font-sans text-[#0d1f26]">
      <DemoBar title="Prima Teknik Industrial Supply" />

      {!isShot && (
        <div className="border-b border-[#cfe0e6] bg-[#e9f2f5] px-4 py-2 text-center text-xs font-medium text-[#17404e]">
          <span className="font-bold uppercase tracking-wider">Demo Konsep</span> — Contoh katalog B2B supplier teknik &amp; safety. SKU, spesifikasi, dan harga merupakan data produk sampel.
        </div>
      )}

      <header className="border-b border-[#dbe4e8] bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <a href="#top" className="font-display flex items-center gap-2 text-lg font-bold tracking-tight text-[#0a343f]">
            <Wrench className="size-5 text-[#0a343f]" aria-hidden="true" />
            <span>Prima Teknik Industrial Supply</span>
          </a>

          <nav aria-label="Navigasi katalog B2B" className="hidden items-center gap-6 text-sm font-medium text-[#3f555f] md:flex">
            <a href="#katalog" className="hover:text-[#0a343f]">Katalog Produk</a>
            <a href="#spesifikasi" className="hover:text-[#0a343f]">Detail Spesifikasi</a>
            <a href="#rfq" className="inline-flex items-center gap-1.5 rounded-full bg-[#0a343f] px-4 py-2 text-xs font-semibold text-white hover:bg-[#114a59]">
              <ShoppingCart className="size-3.5" aria-hidden="true" />
              Daftar Penawaran ({rfqEntries.length})
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            className="grid size-10 place-items-center rounded-lg border border-[#d4dfe4] md:hidden"
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>

        {menuOpen && (
          <nav className="border-t border-[#e5edf1] bg-white px-4 py-3 md:hidden">
            <div className="flex flex-col gap-2.5 text-sm font-medium text-[#1b353f]">
              <a href="#katalog" onClick={() => setMenuOpen(false)}>Katalog Alat Teknik &amp; Safety</a>
              <a href="#spesifikasi" onClick={() => setMenuOpen(false)}>Panel Detail Spesifikasi</a>
              <a href="#rfq" onClick={() => setMenuOpen(false)} className="font-bold text-[#0a343f]">
                Daftar Permintaan Penawaran ({rfqEntries.length})
              </a>
            </div>
          </nav>
        )}
      </header>

      <main id="top">
        <section className="border-b border-[#dbe4e8] bg-white">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:items-center lg:py-14">
            <div className="lg:col-span-6">
              <p className="inline-flex items-center gap-2 rounded-full bg-[#eef4f6] px-3 py-1 text-xs font-bold text-[#0a343f]">
                Tools · Electrical · Safety K3 · Mechanical
              </p>
              <h1 className="font-display mt-3 text-3xl font-bold leading-[1.12] tracking-tight text-[#0a343f] sm:text-4xl lg:text-[2.75rem]">
                Katalog Digital untuk Distributor Alat Teknik &amp; Perlengkapan Industri.
              </h1>
              <p className="mt-3.5 max-w-xl text-sm leading-relaxed text-[#4b6069] sm:text-base">
                Memudahkan bagian purchasing pabrik maupun kontraktor mencari SKU, membandingkan spesifikasi, dan mengirimkan daftar permintaan penawaran (RFQ) melalui WhatsApp.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#katalog"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#0a343f] px-6 text-sm font-bold text-white hover:bg-[#114a59]"
                >
                  Jelajahi Katalog Produk
                  <ArrowRight className="size-4" aria-hidden="true" />
                </a>
                <a
                  href="#rfq"
                  className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#c6d6dc] px-6 text-sm font-semibold text-[#0a343f] hover:bg-[#f1f6f8]"
                >
                  Kirim Daftar RFQ
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-[#dbe4e8] bg-[#eef3f5] shadow-sm">
                <img
                  src="/images/demos/industrial-catalog/hero.webp"
                  alt="Rak gudang peralatan teknik, panel listrik, komponen mekanikal, dan helm safety"
                  width={1280}
                  height={720}
                  className="aspect-video w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <section id="katalog" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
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
                    className={`inline-flex min-h-9 items-center gap-1.5 rounded-full px-3.5 text-xs font-semibold transition ${
                      active ? 'bg-[#0a343f] text-white' : 'border border-[#cedbe0] bg-white text-[#3f555f] hover:border-[#0a343f]'
                    }`}
                  >
                    <Icon className="size-3.5" aria-hidden="true" />
                    {id}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#6b7f88]" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari SKU atau nama produk..."
                aria-label="Cari produk industri"
                className="w-full rounded-full border border-[#cedbe0] bg-white py-2 pl-9 pr-4 text-xs outline-none focus:border-[#0a343f] sm:text-sm"
              />
            </div>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-12">
            <div className="grid min-w-0 gap-4 sm:grid-cols-2 lg:col-span-8">
              {filtered.map((p) => {
                const inCart = Boolean(rfqCart[p.sku]);
                return (
                  <article key={p.sku} className="flex flex-col justify-between rounded-2xl border border-[#dbe4e8] bg-white p-5">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
                        <span className="text-[#0a343f]">{p.category}</span>
                        <span className="text-[#788b93] tabular-nums">{p.sku}</span>
                      </div>
                      <h2 className="font-display mt-2 text-base font-bold text-[#0d1f26]">{p.name}</h2>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#4b6069]">{p.specSample}</p>
                      <p className="mt-1.5 text-[11px] font-medium text-[#8d5818]">{p.moqSample}</p>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#ebf0f2] pt-3">
                      <span className="text-sm font-bold text-[#0a343f] tabular-nums">
                        {formatRupiah(p.priceSample)}
                        <span className="text-[11px] font-normal text-[#6b7f88]"> / {p.unit}</span>
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setDetailSku(p)}
                          className="rounded-full border border-[#c6d6dc] px-3 py-1.5 text-xs font-semibold text-[#0a343f] hover:bg-[#f1f6f8]"
                        >
                          Spek
                        </button>
                        <button
                          type="button"
                          onClick={() => addRfq(p.sku)}
                          className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold text-white transition ${
                            inCart ? 'bg-[#15803d]' : 'bg-[#0a343f] hover:bg-[#114a59]'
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
                <p className="col-span-full rounded-2xl border border-dashed border-[#c6d6dc] bg-white p-8 text-center text-sm text-[#4b6069]">
                  Tidak ada item sampel yang cocok dengan kata kunci &ldquo;{query}&rdquo;.
                </p>
              )}
            </div>

            <aside className="min-w-0 space-y-5 lg:col-span-4">
              {detailSku && (
                <div id="spesifikasi" className="rounded-2xl border border-[#dbe4e8] bg-white p-5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#8d5818]">Detail Spesifikasi Sampel</p>
                  <h3 className="font-display mt-1 text-base font-bold text-[#0a343f]">{detailSku.name}</h3>
                  <dl className="mt-3 space-y-2 text-xs text-[#3f555f]">
                    <div className="flex justify-between gap-2 border-b border-[#edf2f4] pb-1.5">
                      <dt className="font-semibold">Kode SKU</dt>
                      <dd>{detailSku.sku}</dd>
                    </div>
                    <div className="flex justify-between gap-2 border-b border-[#edf2f4] pb-1.5">
                      <dt className="font-semibold">Kategori</dt>
                      <dd>{detailSku.category}</dd>
                    </div>
                    <div className="border-b border-[#edf2f4] pb-1.5">
                      <dt className="font-semibold">Keterangan Teknis (Sampel)</dt>
                      <dd className="mt-0.5 leading-relaxed">{detailSku.specSample}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold">Ketentuan Order</dt>
                      <dd className="mt-0.5">{detailSku.moqSample}</dd>
                    </div>
                  </dl>
                </div>
              )}

              <div id="rfq" className="rounded-2xl border border-[#0a343f]/25 bg-white p-5 shadow-sm">
                <h3 className="font-display flex items-center gap-2 text-base font-bold text-[#0a343f]">
                  <ShoppingCart className="size-4" aria-hidden="true" />
                  Daftar Permintaan Penawaran (RFQ)
                </h3>
                <div className="mt-3 space-y-2.5">
                  {rfqEntries.map(({ item, qty }) => (
                    <div key={item.sku} className="flex items-center justify-between gap-2 rounded-xl bg-[#f5f7f8] px-3 py-2 text-xs">
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-[#0d1f26]">{item.name}</p>
                        <p className="text-[11px] text-[#6b7f88]">{qty} {item.unit}</p>
                      </div>
                      <div className="flex items-center gap-1">
                        <button type="button" onClick={() => updateQty(item.sku, -1)} aria-label="Kurangi jumlah" className="grid size-6 place-items-center rounded-md border border-[#cfdbe0] bg-white">
                          <Minus className="size-3" />
                        </button>
                        <button type="button" onClick={() => updateQty(item.sku, 1)} aria-label="Tambah jumlah" className="grid size-6 place-items-center rounded-md border border-[#cfdbe0] bg-white">
                          <Plus className="size-3" />
                        </button>
                        <button type="button" onClick={() => updateQty(item.sku, -qty)} aria-label="Hapus item" className="grid size-6 place-items-center rounded-md text-[#b91c1c] hover:bg-red-50">
                          <Trash2 className="size-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                  {rfqEntries.length === 0 && (
                    <p className="text-xs text-[#6b7f88]">Klik &ldquo;Tambah RFQ&rdquo; pada produk untuk menyusun daftar penawaran.</p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={handleRequestQuote}
                  className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-[#0a343f] px-4 text-xs font-bold text-white hover:bg-[#114a59]"
                >
                  Minta Penawaran via WhatsApp
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </button>
              </div>
            </aside>
          </div>
        </section>
      </main>
    </div>
  );
}
