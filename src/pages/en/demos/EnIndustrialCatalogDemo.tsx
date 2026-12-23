import { useState } from 'react';
import { Check, Copy, HardHat, MagnifyingGlass, Minus, Package, Plus, ShoppingCart, Trash, Wrench } from '@phosphor-icons/react';
import { EnDemoBar } from '../../../components/ui/EnDemoBar';
import { Container } from '../../../components/ui/Container';

type CatalogCategory = 'All' | 'Industrial Tools' | 'Electrical' | 'Safety PPE' | 'Mechanical';

interface SampleSku {
  readonly sku: string;
  readonly name: string;
  readonly category: Exclude<CatalogCategory, 'All'>;
  readonly unit: string;
  readonly moq: string;
  readonly spec: string;
}

const categories: readonly { id: CatalogCategory; label: string }[] = [
  { id: 'All', label: 'All Categories' },
  { id: 'Industrial Tools', label: 'Industrial Tools' },
  { id: 'Electrical', label: 'Electrical' },
  { id: 'Safety PPE', label: 'Safety PPE' },
  { id: 'Mechanical', label: 'Mechanical' },
];

const sampleSkus: readonly SampleSku[] = [
  {
    sku: 'SAMPLE-TL-104',
    name: 'Cordless Impact Wrench 1/2" Drive',
    category: 'Industrial Tools',
    unit: 'Unit',
    moq: 'Sample MOQ: 2 units',
    spec: 'Brushless motor, 1/2" square drive, steel anvil housing (sample spec)',
  },
  {
    sku: 'SAMPLE-TL-208',
    name: 'Chrome Vanadium Combination Wrench Set (24 pcs)',
    category: 'Industrial Tools',
    unit: 'Set',
    moq: 'Sample MOQ: 3 sets',
    spec: 'Metric 6 mm to 32 mm, drop-forged steel case (sample spec)',
  },
  {
    sku: 'SAMPLE-EL-301',
    name: '3-Phase Industrial Distribution Panel Enclosure',
    category: 'Electrical',
    unit: 'Unit',
    moq: 'Sample MOQ: 1 unit',
    spec: 'IP65 powder-coated steel enclosure, DIN rail mounting (sample spec)',
  },
  {
    sku: 'SAMPLE-EL-319',
    name: 'Heavy-Duty Armoured Power Cable (100 m Drum)',
    category: 'Electrical',
    unit: 'Drum',
    moq: 'Sample MOQ: 2 drums',
    spec: 'Copper conductor, PVC outer sheath, 600/1000V class (sample spec)',
  },
  {
    sku: 'SAMPLE-SF-402',
    name: 'Industrial Safety Helmet with Ratchet Suspension',
    category: 'Safety PPE',
    unit: 'Box (20 pcs)',
    moq: 'Sample MOQ: 1 box',
    spec: 'HDPE shell, 6-point suspension, replaceable sweatband (sample spec)',
  },
  {
    sku: 'SAMPLE-SF-415',
    name: 'Cut-Resistant Nitrile Work Gloves',
    category: 'Safety PPE',
    unit: 'Dozen',
    moq: 'Sample MOQ: 5 dozen',
    spec: 'Micro-foam nitrile palm grip, breathable knit liner (sample spec)',
  },
  {
    sku: 'SAMPLE-MC-504',
    name: '304 Stainless Steel Flanged Gate Valve (DN50)',
    category: 'Mechanical',
    unit: 'Unit',
    moq: 'Sample MOQ: 2 units',
    spec: 'PN16 flange connection, handwheel actuator (sample spec)',
  },
  {
    sku: 'SAMPLE-MC-512',
    name: 'Deep Groove Sealed Ball Bearing Pack',
    category: 'Mechanical',
    unit: 'Pack (10 pcs)',
    moq: 'Sample MOQ: 2 packs',
    spec: 'Double-sealed chromium steel, pre-lubricated (sample spec)',
  },
];

export default function EnIndustrialCatalogDemo() {
  const [category, setCategory] = useState<CatalogCategory>('All');
  const [query, setQuery] = useState('');
  const [rfqQty, setRfqQty] = useState<Record<string, number>>({ 'SAMPLE-TL-104': 2 });
  const [companyName, setCompanyName] = useState('');
  const [copied, setCopied] = useState(false);

  const filtered = sampleSkus.filter((item) => {
    const matchCat = category === 'All' || item.category === category;
    const q = query.trim().toLowerCase();
    const matchQ =
      !q ||
      item.sku.toLowerCase().includes(q) ||
      item.name.toLowerCase().includes(q) ||
      item.spec.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  const adjustQty = (sku: string, delta: number) => {
    setRfqQty((prev) => {
      const next = (prev[sku] ?? 0) + delta;
      if (next <= 0) {
        const copy = { ...prev };
        delete copy[sku];
        return copy;
      }
      return { ...prev, [sku]: next };
    });
  };

  const selectedItems = Object.entries(rfqQty)
    .map(([sku, qty]) => {
      const found = sampleSkus.find((s) => s.sku === sku);
      return found ? { ...found, qty } : null;
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const rfqText = [
    'SAMPLE RFQ BRIEF (Concept Demonstration)',
    `Company: ${companyName.trim() || '[Sample Company Name]'}`,
    '',
    ...selectedItems.map((it) => `- ${it.sku} | ${it.name} | Qty: ${it.qty} (${it.unit})`),
  ].join('\n');

  const handleCopyRfq = async () => {
    try {
      await navigator.clipboard.writeText(rfqText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="min-h-[100dvh] bg-[#faf9f6] text-[#0b1e24]">
      <EnDemoBar
        title="Prima Industrial Supply Catalog"
        servicePath="/en/services/industrial-product-catalogs"
        serviceSlug="industrial-product-catalogs"
      />

      {/* Demo Header */}
      <section className="border-b border-[#d6e0e2] bg-[#0a343f] py-12 text-white">
        <Container className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-widest text-[#e7c37e]">
              Concept Demonstration · Sample Data · Not a Commercial Client Project
            </p>
            <h1 className="font-display mt-2.5 text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
              Searchable B2B Industrial Catalog &amp; RFQ Builder
            </h1>
            <p className="mt-3 max-w-[56ch] text-sm leading-relaxed text-white/85 sm:text-base">
              Illustrative layout showing how distributors organize industrial SKU codes, filter categories, and collect structured quote requests without heavy PDFs.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#06181e]">
              <img
                src="/images/demos/industrial-catalog/hero.webp"
                alt="Industrial parts warehouse shelf reference image"
                width={1200}
                height={750}
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Catalog Workspace */}
      <section className="py-10 sm:py-14">
        <Container className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="flex flex-col gap-4 rounded-2xl border border-[#d6e0e2] bg-white p-4 sm:p-5">
              <div className="relative">
                <MagnifyingGlass
                  size={18}
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#465b62]"
                  aria-hidden="true"
                />
                <label htmlFor="demo-sku-search" className="sr-only">
                  Search sample SKU or product name
                </label>
                <input
                  id="demo-sku-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search sample SKU code, tool, cable, or valve..."
                  className="min-h-11 w-full rounded-xl border border-[#d6e0e2] bg-[#faf9f6] pl-10 pr-4 text-sm text-[#0b1e24] placeholder:text-[#465b62]"
                />
              </div>

              <div role="tablist" aria-label="Sample product categories" className="flex flex-wrap gap-2">
                {categories.map((cat) => {
                  const selected = category === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setCategory(cat.id)}
                      className={`min-h-10 rounded-full px-4 text-xs font-semibold transition-base ${
                        selected
                          ? 'bg-[#0a343f] text-white'
                          : 'border border-[#d6e0e2] bg-[#eef3f4] text-[#0b1e24] hover:border-[#0a343f]'
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {filtered.length === 0 ? (
              <div className="mt-6 rounded-2xl border border-[#d6e0e2] bg-white p-8 text-center">
                <p className="font-display text-lg font-bold text-[#0b1e24]">No matching sample SKUs</p>
                <p className="mt-1 text-sm text-[#465b62]">
                  Clear the search filter or select All Categories to view the sample catalog.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setCategory('All');
                    setQuery('');
                  }}
                  className="mt-4 inline-flex min-h-11 items-center rounded-full bg-[#0a343f] px-5 text-xs font-bold text-white"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {filtered.map((item) => {
                  const qty = rfqQty[item.sku] ?? 0;
                  return (
                    <article
                      key={item.sku}
                      className="flex flex-col justify-between rounded-2xl border border-[#d6e0e2] bg-white p-5 shadow-soft"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="font-mono font-bold text-[#8d5818]">{item.sku}</span>
                          <span className="rounded-full bg-[#eef3f4] px-2.5 py-0.5 font-semibold text-[#0a343f]">
                            {item.category}
                          </span>
                        </div>
                        <h2 className="font-display mt-2.5 text-lg font-bold text-[#0b1e24]">
                          {item.name}
                        </h2>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#465b62]">{item.spec}</p>
                        <p className="mt-2 text-[11px] font-semibold text-[#0a343f]">
                          Unit: {item.unit} · {item.moq}
                        </p>
                      </div>

                      <div className="mt-4 flex items-center justify-between border-t border-[#d6e0e2] pt-3.5">
                        <span className="text-xs font-semibold text-[#465b62]">Quote-based</span>
                        {qty === 0 ? (
                          <button
                            type="button"
                            onClick={() => adjustQty(item.sku, 1)}
                            className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[#0a343f] px-4 text-xs font-bold text-white transition-base hover:bg-[#134a59]"
                          >
                            <Plus size={14} weight="bold" aria-hidden="true" />
                            Add to RFQ
                          </button>
                        ) : (
                          <div className="inline-flex items-center gap-2 rounded-full border border-[#0a343f]/25 bg-[#eef3f4] p-1">
                            <button
                              type="button"
                              onClick={() => adjustQty(item.sku, -1)}
                              aria-label={`Decrease quantity of ${item.name}`}
                              className="grid size-8 place-items-center rounded-full bg-white text-[#0b1e24]"
                            >
                              <Minus size={13} weight="bold" aria-hidden="true" />
                            </button>
                            <span className="min-w-6 text-center text-xs font-bold tabular-nums">{qty}</span>
                            <button
                              type="button"
                              onClick={() => adjustQty(item.sku, 1)}
                              aria-label={`Increase quantity of ${item.name}`}
                              className="grid size-8 place-items-center rounded-full bg-[#0a343f] text-white"
                            >
                              <Plus size={13} weight="bold" aria-hidden="true" />
                            </button>
                          </div>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>

          {/* RFQ Brief Sidebar */}
          <aside className="lg:col-span-4">
            <div className="sticky top-20 rounded-2xl border border-[#0a343f]/20 bg-white p-5 shadow-soft">
              <div className="flex items-center justify-between gap-2 border-b border-[#d6e0e2] pb-3">
                <h2 className="font-display flex items-center gap-2 text-lg font-bold text-[#0b1e24]">
                  <ShoppingCart size={18} weight="bold" className="text-[#0a343f]" aria-hidden="true" />
                  Sample RFQ List
                </h2>
                <span className="rounded-full bg-[#eef3f4] px-2.5 py-0.5 text-xs font-bold text-[#0a343f]">
                  {selectedItems.length} SKUs
                </span>
              </div>

              <div className="mt-4">
                <label htmlFor="rfq-demo-company" className="block text-xs font-bold text-[#0b1e24]">
                  Sample Buyer / Company Name
                </label>
                <input
                  id="rfq-demo-company"
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="e.g., Pacific Civil Works"
                  className="mt-1.5 min-h-11 w-full rounded-xl border border-[#d6e0e2] bg-[#faf9f6] px-3 text-sm text-[#0b1e24]"
                />
              </div>

              {selectedItems.length === 0 ? (
                <p className="mt-4 rounded-xl border border-dashed border-[#d6e0e2] bg-[#faf9f6] p-4 text-xs text-[#465b62]">
                  Select one or more sample SKUs to preview how a structured RFQ summary is generated.
                </p>
              ) : (
                <ul className="mt-4 divide-y divide-[#d6e0e2]">
                  {selectedItems.map((it) => (
                    <li key={it.sku} className="flex items-start justify-between gap-2 py-2.5 text-xs">
                      <div>
                        <p className="font-mono font-bold text-[#8d5818]">{it.sku}</p>
                        <p className="font-semibold text-[#0b1e24]">{it.name}</p>
                        <p className="text-[#465b62]">
                          Qty: {it.qty} ({it.unit})
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => adjustQty(it.sku, -it.qty)}
                        aria-label={`Remove ${it.name}`}
                        className="grid size-8 shrink-0 place-items-center rounded-full text-[#465b62] hover:bg-[#eef3f4] hover:text-[#0b1e24]"
                      >
                        <Trash size={14} aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}

              <button
                type="button"
                disabled={selectedItems.length === 0}
                onClick={handleCopyRfq}
                className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-[#0a343f] px-5 text-xs font-bold text-white transition-base hover:bg-[#134a59] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {copied ? <Check size={15} weight="bold" aria-hidden="true" /> : <Copy size={15} weight="bold" aria-hidden="true" />}
                {copied ? 'Copied Sample RFQ Brief' : 'Copy Sample RFQ Brief'}
              </button>

              <div className="mt-4 flex items-center gap-2 border-t border-[#d6e0e2] pt-3 text-[11px] text-[#465b62]">
                <Package size={14} aria-hidden="true" />
                <span>Concept Demonstration · Sample Data only. No live order is transmitted.</span>
              </div>
              <div className="mt-2 flex items-center gap-4 text-[11px] font-semibold text-[#0a343f]">
                <span className="inline-flex items-center gap-1"><Wrench size={12} aria-hidden="true" /> Tools</span>
                <span className="inline-flex items-center gap-1"><HardHat size={12} aria-hidden="true" /> Safety PPE</span>
              </div>
            </div>
          </aside>
        </Container>
      </section>
    </div>
  );
}
