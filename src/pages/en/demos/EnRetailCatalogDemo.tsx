import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  Check,
  Copy,
  Eye,
  MagnifyingGlass,
  Minus,
  Plus,
  ShoppingBag,
  Trash,
  WhatsappLogo,
  X,
} from '@phosphor-icons/react';
import { Link } from 'react-router-dom';
import { DemoProofSection, DemoTopCallStrip } from '../../../components/ui/DemoConversionKit';
import { EnDemoBar } from '../../../components/ui/EnDemoBar';
import { demoConversion } from '../../../data/demoConversion';
import { buildWhatsAppUrl } from '../../../config/site';

type RetailCategory = 'All' | 'Bags & Wearables' | 'Home Objects' | 'Gift Sets';

interface RetailItem {
  readonly sku: string;
  readonly name: string;
  readonly category: Exclude<RetailCategory, 'All'>;
  readonly priceUsd: number;
  readonly material: string;
  readonly variants: readonly string[];
  readonly summary: string;
  readonly image: string;
  readonly imageAlt: string;
}

const categories: readonly RetailCategory[] = ['All', 'Bags & Wearables', 'Home Objects', 'Gift Sets'];

const catalogItems: readonly RetailItem[] = [
  {
    sku: 'SRA-101',
    name: 'Round Woven Rattan Crossbody',
    category: 'Bags & Wearables',
    priceUsd: 48,
    material: 'Hand-braided rattan & vegetable-tanned strap',
    variants: ['Natural Honey', 'Warm Chestnut'],
    summary: 'Compact everyday crossbody with cotton inner lining and solid brass clasp.',
    image: '/images/demos/catalog/bag.webp',
    imageAlt: 'Round hand-woven rattan crossbody bag with tan leather strap',
  },
  {
    sku: 'SRA-102',
    name: 'Structured Seagrass Mini Tote',
    category: 'Bags & Wearables',
    priceUsd: 54,
    material: 'Woven seagrass & leather toggle closure',
    variants: ['Natural Sand', 'Dark Espresso'],
    summary: 'Lightweight handheld basket bag shaped for resort wear and weekend errands.',
    image: '/images/demos/catalog/basket.webp',
    imageAlt: 'Compact hand-woven seagrass basket tote with button closure',
  },
  {
    sku: 'SRA-201',
    name: 'Hand-Loomed Bamboo Pendant Shade',
    category: 'Home Objects',
    priceUsd: 72,
    material: 'Natural split bamboo lattice',
    variants: ['35 cm Diameter', '45 cm Diameter'],
    summary: 'Airy dome shade casting soft ambient light over dining tables and reading corners.',
    image: '/images/demos/catalog/lamp.webp',
    imageAlt: 'Woven natural bamboo pendant light shade hanging against warm plaster wall',
  },
  {
    sku: 'SRA-202',
    name: 'Rectangular Woven Serving Tray',
    category: 'Home Objects',
    priceUsd: 38,
    material: 'Tight-weave rattan with integrated handles',
    variants: ['Medium (38×26 cm)', 'Large (46×32 cm)'],
    summary: 'Tabletop tray built for morning coffee service, bath linen styling, or bedside essentials.',
    image: '/images/demos/catalog/tray.webp',
    imageAlt: 'Woven rectangular rattan tray holding a ceramic mug and folded linen napkin',
  },
  {
    sku: 'SRA-301',
    name: 'Wrapped Dried Botanical Bouquet',
    category: 'Gift Sets',
    priceUsd: 32,
    material: 'Seasonal stems wrapped in raw unbleached linen',
    variants: ['Ivory & Peach', 'Neutral Cream'],
    summary: 'Hand-tied gift arrangement prepared for boutique openings, birthdays, and home styling.',
    image: '/images/demos/mini/florist-hero.webp',
    imageAlt: 'Ivory roses and eucalyptus bouquet wrapped in rustic linen cloth on dark table',
  },
  {
    sku: 'SRA-302',
    name: 'Living Room Accent Bundle',
    category: 'Gift Sets',
    priceUsd: 110,
    material: 'Crossbody bag + woven tray + matching storage basket',
    variants: ['Warm Natural Set'],
    summary: 'Curated three-piece craft gift set packaged ready for local pickup or courier delivery.',
    image: '/images/demos/catalog/hero.webp',
    imageAlt: 'Curated woven rattan bag, mini basket, and serving tray styled on a sunlit wood table',
  },
];

export default function EnRetailCatalogDemo() {
  const [activeCategory, setActiveCategory] = useState<RetailCategory>('All');
  const [search, setSearch] = useState('');
  const [quickViewSku, setQuickViewSku] = useState<string | null>(null);
  const [selectedVariant, setSelectedVariant] = useState<Record<string, string>>({});
  const [bagQty, setBagQty] = useState<Record<string, number>>({});
  const [customerName, setCustomerName] = useState('');
  const [deliveryCity, setDeliveryCity] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [brief, setBrief] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setQuickViewSku(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return catalogItems.filter((item) => {
      const catOk = activeCategory === 'All' || item.category === activeCategory;
      const qOk =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.sku.toLowerCase().includes(q) ||
        item.material.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [activeCategory, search]);

  const quickViewItem = useMemo(
    () => catalogItems.find((i) => i.sku === quickViewSku) ?? null,
    [quickViewSku]
  );

  const bagItems = useMemo(
    () =>
      Object.entries(bagQty)
        .map(([sku, qty]) => {
          const item = catalogItems.find((p) => p.sku === sku);
          if (!item) return null;
          return {
            ...item,
            qty,
            variant: selectedVariant[sku] ?? item.variants[0] ?? 'Standard',
          };
        })
        .filter((x): x is NonNullable<typeof x> => Boolean(x)),
    [bagQty, selectedVariant]
  );

  const totalCount = bagItems.reduce((sum, x) => sum + x.qty, 0);
  const totalAmount = bagItems.reduce((sum, x) => sum + x.qty * x.priceUsd, 0);

  const adjustQty = (sku: string, delta: number) => {
    setBagQty((prev) => {
      const next = (prev[sku] ?? 0) + delta;
      if (next <= 0) {
        const copy = { ...prev };
        delete copy[sku];
        return copy;
      }
      return { ...prev, [sku]: Math.min(50, next) };
    });
  };

  const loadSampleBag = () => {
    setBagQty({ 'SRA-101': 1, 'SRA-202': 2 });
    setSelectedVariant({ 'SRA-101': 'Warm Chestnut', 'SRA-202': 'Large (46×32 cm)' });
    setError('');
  };

  const buildBrief = () => {
    const lines = [
      'RETAIL ORDER INQUIRY (CONCEPT DEMO) - SORAIA ARTISAN GOODS',
      '----------------------------------------',
      `Customer Name: ${customerName.trim()}`,
    ];
    if (deliveryCity.trim()) lines.push(`City / Country: ${deliveryCity.trim()}`);
    lines.push('', 'Shortlisted Items (Sample):');
    for (const item of bagItems) {
      lines.push(`- ${item.name} [${item.sku}] · ${item.variant} x${item.qty} ($${item.priceUsd * item.qty})`);
    }
    lines.push(`Estimated Sample Subtotal: $${totalAmount}`);
    if (notes.trim()) lines.push('', `Questions / Shipping Note: ${notes.trim()}`);
    lines.push('', 'Note: Concept demo brief. Stock and final shipping are confirmed manually via WhatsApp.');
    return lines.join('\n');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setCopied(false);
    if (bagItems.length === 0) {
      setError('Add at least one item to your inquiry bag (or click Load Sample Items).');
      setBrief(null);
      return;
    }
    if (customerName.trim().length < 2) {
      setError('Please enter your name (at least 2 characters).');
      setBrief(null);
      return;
    }
    setError('');
    const formatted = buildBrief();
    setBrief(formatted);
    const waUrl = buildWhatsAppUrl(formatted);
    if (waUrl && typeof window !== 'undefined') {
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    }
  };

  const handleCopy = async () => {
    if (!brief) return;
    try {
      await navigator.clipboard.writeText(brief);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="min-h-[100dvh] bg-[#FBFBF9] text-[#161614]">
      <EnDemoBar
        title="Soraia Artisan Goods"
        servicePath="/en/services/industrial-product-catalogs"
        serviceSlug="industrial-product-catalogs"
        tone="soraia"
      />
      <DemoTopCallStrip config={demoConversion['en-retail-catalog']} />

      {/* BOUTIQUE LOOKBOOK HEADER */}
      <header className="sticky top-0 z-30 border-b border-[#E5E0D6] bg-[#FBFBF9]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[82rem] items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <a href="#top" className="min-h-11 inline-flex items-center">
            <span className="font-display text-lg font-bold tracking-[0.14em] uppercase text-[#161614] sm:text-xl">
              Soraia
            </span>
          </a>

          <nav aria-label="Storefront navigation" className="hidden items-center gap-6 text-xs font-semibold uppercase tracking-[0.12em] text-[#57544D] md:flex">
            <a href="#collection" className="inline-flex min-h-11 items-center hover:text-[#161614]">Collection</a>
            <a href="#inquiry-bag" className="inline-flex min-h-11 items-center hover:text-[#161614]">Order Inquiry</a>
          </nav>

          <a
            href="#inquiry-bag"
            className="inline-flex min-h-11 items-center gap-2 border border-[#161614] bg-[#161614] px-4 text-xs font-bold uppercase tracking-wider text-[#FBFBF9] transition-base hover:bg-[#4B594B] hover:border-[#4B594B]"
          >
            <ShoppingBag size={15} weight="bold" aria-hidden="true" />
            <span>Bag</span>
            <span data-testid="soraia-bag-count" className="font-mono text-[11px] tabular-nums">({totalCount})</span>
          </a>
        </div>
      </header>

      <main id="top">
        {/* HERO */}
        <section className="border-b border-[#E5E0D6]">
          <div className="mx-auto grid max-w-[82rem] gap-8 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-12 lg:items-center lg:px-8">
            <div className="lg:col-span-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#4B594B]">
                Retail &amp; Fashion Catalog · Concept Demo
              </p>
              <h1 className="font-display mt-3 text-balance text-3xl font-bold leading-[1.08] tracking-[-0.025em] sm:text-5xl">
                Looking for handcrafted home pieces ready to ship today? Order direct.
              </h1>
              <p className="mt-4 max-w-[46ch] text-sm leading-relaxed text-[#57544D] sm:text-base">
                A clean storefront catalog built for fashion brands, craft makers, and retail shops that want fast mobile browsing and direct WhatsApp orders without heavy retail checkout overhead.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#collection"
                  className="inline-flex min-h-12 items-center justify-center bg-[#161614] px-6 text-sm font-bold uppercase tracking-wider text-[#FBFBF9] hover:bg-[#4B594B]"
                >
                  Shop Collection
                </a>
                <a
                  href="#inquiry-bag"
                  className="inline-flex min-h-12 items-center justify-center border border-[#C9C2B5] px-6 text-sm font-bold uppercase tracking-wider text-[#161614] hover:border-[#161614]"
                >
                  Inquiry Bag ({totalCount})
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="overflow-hidden border border-[#E5E0D6] bg-[#EAE5DC]">
                <img
                  src="/images/generated/retail-showroom.webp"
                  alt="Folded organic linen apparel, structured canvas tote, and handcrafted leather goods styled on a travertine table"
                  width={1200}
                  height={900}
                  decoding="sync"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* FILTERABLE COLLECTION */}
        <section id="collection" className="border-b border-[#E5E0D6] py-14 sm:py-18">
          <div className="mx-auto max-w-[82rem] px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div role="tablist" aria-label="Filter product collection" className="flex flex-wrap gap-2">
                {categories.map((cat) => {
                  const active = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveCategory(cat)}
                      className={`min-h-11 px-4 text-xs font-bold uppercase tracking-wider transition-base ${
                        active
                          ? 'bg-[#161614] text-[#FBFBF9]'
                          : 'border border-[#D8D1C4] bg-white text-[#57544D] hover:border-[#161614]'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              <div className="relative w-full md:w-72">
                <MagnifyingGlass size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6B675E]" aria-hidden="true" />
                <input
                  type="search"
                  aria-label="Search retail catalog"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search product or material..."
                  className="min-h-11 w-full border border-[#D8D1C4] bg-white pl-10 pr-3.5 text-sm text-[#161614] placeholder:text-[#7B766C]"
                />
              </div>
            </div>

            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((item) => {
                const currentVar = selectedVariant[item.sku] ?? item.variants[0] ?? 'Standard';
                const qty = bagQty[item.sku] ?? 0;
                return (
                  <article key={item.sku} className="flex flex-col justify-between border border-[#E5E0D6] bg-white">
                    <div>
                      <div className="aspect-square overflow-hidden bg-[#F2EEE7]">
                        <img
                          src={item.image}
                          alt={item.imageAlt}
                          width={800}
                          height={800}
                          decoding="sync"
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="p-5">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className="text-[10px] font-bold uppercase tracking-widest text-[#4B594B]">{item.category}</p>
                            <h2 className="font-display mt-1 text-lg font-bold text-[#161614]">{item.name}</h2>
                          </div>
                          <span className="shrink-0 font-mono text-sm font-bold tabular-nums">${item.priceUsd}</span>
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-[#57544D]">{item.summary}</p>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {item.variants.map((v) => (
                            <button
                              key={v}
                              type="button"
                              onClick={() => setSelectedVariant((prev) => ({ ...prev, [item.sku]: v }))}
                              className={`min-h-8 border px-2.5 text-[11px] font-semibold ${
                                currentVar === v
                                  ? 'border-[#161614] bg-[#161614] text-white'
                                  : 'border-[#D8D1C4] bg-[#FBFBF9] text-[#57544D] hover:border-[#161614]'
                              }`}
                            >
                              {v}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 px-5 pb-5">
                      <button
                        type="button"
                        onClick={() => adjustQty(item.sku, 1)}
                        className="inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 bg-[#161614] px-4 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#4B594B]"
                      >
                        <Plus size={14} weight="bold" aria-hidden="true" />
                        {qty > 0 ? `Add Another (${qty})` : 'Add to Bag'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setQuickViewSku(item.sku)}
                        aria-label={`Quick view ${item.name}`}
                        className="grid size-11 place-items-center border border-[#D8D1C4] text-[#161614] hover:border-[#161614]"
                      >
                        <Eye size={16} aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* INQUIRY BAG */}
        <section id="inquiry-bag" className="bg-[#F2EEE7] py-14 sm:py-18">
          <div className="mx-auto grid max-w-[82rem] gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-7">
              <div className="border border-[#DDD6C9] bg-white p-6">
                <div className="flex items-center justify-between border-b border-[#E5E0D6] pb-3.5">
                  <h2 className="font-display text-xl font-bold">Inquiry Bag</h2>
                  <span className="font-mono text-xs font-bold text-[#4B594B]">{totalCount} items · ${totalAmount}</span>
                </div>

                {bagItems.length === 0 ? (
                  <div className="py-10 text-center">
                    <ShoppingBag size={28} className="mx-auto text-[#8D877A]" aria-hidden="true" />
                    <p className="mt-2 text-sm font-bold">Your inquiry bag is empty.</p>
                    <p className="mt-1 text-xs text-[#57544D]">
                      Select products from the collection above, or load sample items to preview the WhatsApp message.
                    </p>
                    <div className="mt-4 flex flex-wrap justify-center gap-2.5">
                      <a href="#collection" className="inline-flex min-h-11 items-center bg-[#161614] px-5 text-xs font-bold uppercase tracking-wider text-white">
                        Browse Collection
                      </a>
                      <button
                        type="button"
                        onClick={loadSampleBag}
                        data-testid="soraia-load-sample"
                        className="inline-flex min-h-11 items-center border border-[#C9C2B5] bg-[#FBFBF9] px-4 text-xs font-bold uppercase tracking-wider text-[#161614] hover:border-[#161614]"
                      >
                        Load Sample Items
                      </button>
                    </div>
                  </div>
                ) : (
                  <ul className="divide-y divide-[#E5E0D6]">
                    {bagItems.map((item) => (
                      <li key={item.sku} className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center">
                        <div>
                          <p className="text-sm font-bold">{item.name}</p>
                          <p className="text-xs text-[#57544D]">{item.sku} · {item.variant} · ${item.priceUsd} each</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button type="button" onClick={() => adjustQty(item.sku, -1)} aria-label={`Decrease ${item.name}`} className="grid size-9 place-items-center border border-[#D8D1C4]">
                            <Minus size={12} weight="bold" aria-hidden="true" />
                          </button>
                          <span className="w-6 text-center font-mono text-xs font-bold">{item.qty}</span>
                          <button type="button" onClick={() => adjustQty(item.sku, 1)} aria-label={`Increase ${item.name}`} className="grid size-9 place-items-center border border-[#D8D1C4]">
                            <Plus size={12} weight="bold" aria-hidden="true" />
                          </button>
                          <button type="button" onClick={() => adjustQty(item.sku, -item.qty)} aria-label={`Remove ${item.name}`} className="grid size-9 place-items-center text-[#6B675E] hover:text-[#991B1B]">
                            <Trash size={14} aria-hidden="true" />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            <div className="lg:col-span-5">
              <form onSubmit={handleSubmit} noValidate className="border border-[#DDD6C9] bg-white p-6">
                <h2 className="font-display text-xl font-bold">Send Order Inquiry</h2>
                <p className="mt-1 text-xs text-[#57544D]">
                  No online card checkout. Sends your chosen variants to WhatsApp for manual stock &amp; shipping confirmation.
                </p>

                {error && (
                  <p role="alert" className="mt-4 border border-[#FECACA] bg-[#FEF2F2] px-3.5 py-2.5 text-xs font-semibold text-[#991B1B]">
                    {error}
                  </p>
                )}

                <div className="mt-4 space-y-4">
                  <div>
                    <label htmlFor="soraia-name" className="block text-xs font-bold">Your Name *</label>
                    <input id="soraia-name" type="text" value={customerName} onChange={(e) => setCustomerName(e.target.value)} placeholder="e.g., Nadia Kusuma" className="mt-1.5 min-h-11 w-full border border-[#D8D1C4] bg-[#FBFBF9] px-3.5 text-sm" />
                  </div>
                  <div>
                    <label htmlFor="soraia-city" className="block text-xs font-bold">City / Country (Optional)</label>
                    <input id="soraia-city" type="text" value={deliveryCity} onChange={(e) => setDeliveryCity(e.target.value)} placeholder="e.g., Melbourne, Australia" className="mt-1.5 min-h-11 w-full border border-[#D8D1C4] bg-[#FBFBF9] px-3.5 text-sm" />
                  </div>
                  <div>
                    <label htmlFor="soraia-notes" className="block text-xs font-bold">Notes (Optional)</label>
                    <textarea id="soraia-notes" rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Gift wrapping, courier question, or bulk order request..." className="mt-1.5 w-full border border-[#D8D1C4] bg-[#FBFBF9] p-3 text-sm" />
                  </div>
                </div>

                <div className="mt-5 flex flex-col gap-2.5">
                  <button type="submit" className="inline-flex min-h-12 w-full items-center justify-center gap-2 bg-[#161614] px-5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#4B594B]">
                    <WhatsappLogo size={18} weight="bold" aria-hidden="true" />
                    Continue to WhatsApp
                  </button>
                  {brief && (
                    <button type="button" onClick={handleCopy} className="inline-flex min-h-11 w-full items-center justify-center gap-1.5 border border-[#C9C2B5] text-xs font-bold uppercase tracking-wider hover:bg-[#F2EEE7]">
                      {copied ? <Check size={15} weight="bold" aria-hidden="true" /> : <Copy size={15} weight="bold" aria-hidden="true" />}
                      {copied ? 'Copied Brief' : 'Copy Order Brief'}
                    </button>
                  )}
                </div>

                {brief && (
                  <pre className="mt-4 max-h-48 overflow-y-auto whitespace-pre-wrap border border-[#E5E0D6] bg-[#FBFBF9] p-3.5 font-sans text-xs leading-relaxed">
                    {brief}
                  </pre>
                )}
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* QUICK VIEW MODAL */}
      {quickViewItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Product details for ${quickViewItem.name}`}
          onClick={() => setQuickViewSku(null)}
          className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4"
        >
          <div onClick={(e) => e.stopPropagation()} className="relative grid w-full max-w-2xl overflow-hidden border border-[#DDD6C9] bg-white sm:grid-cols-2">
            <button
              type="button"
              aria-label="Close quick view"
              onClick={() => setQuickViewSku(null)}
              className="absolute right-3 top-3 z-10 grid size-9 place-items-center rounded-full bg-white/90 text-[#161614] hover:bg-[#161614] hover:text-white"
            >
              <X size={16} weight="bold" aria-hidden="true" />
            </button>
            <img src={quickViewItem.image} alt={quickViewItem.imageAlt} width={600} height={600} className="aspect-square h-full w-full object-cover" />
            <div className="flex flex-col justify-between p-6">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-[#4B594B]">{quickViewItem.sku} · {quickViewItem.category}</p>
                <h2 className="font-display mt-1.5 text-2xl font-bold">{quickViewItem.name}</h2>
                <p className="mt-1 font-mono text-base font-bold text-[#161614]">${quickViewItem.priceUsd}</p>
                <p className="mt-3 text-xs leading-relaxed text-[#57544D]">{quickViewItem.summary}</p>
                <p className="mt-3 border-t border-[#E5E0D6] pt-3 text-xs text-[#161614]">
                  <strong>Material:</strong> {quickViewItem.material}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  adjustQty(quickViewItem.sku, 1);
                  setQuickViewSku(null);
                }}
                className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-1.5 bg-[#161614] text-xs font-bold uppercase tracking-wider text-white hover:bg-[#4B594B]"
              >
                <Plus size={14} weight="bold" aria-hidden="true" />
                Add to Inquiry Bag
              </button>
            </div>
          </div>
        </div>
      )}

      <DemoProofSection config={demoConversion['en-retail-catalog']} />

      <footer className="border-t border-[#E5E0D6] bg-[#161614] py-8 text-[#D6D0C4]">
        <div className="mx-auto flex max-w-[82rem] flex-col gap-3 px-4 text-xs sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>
            <strong className="text-white">Soraia Artisan Goods</strong> · Concept Website with Illustrative Sample Data (Not a Commercial Client Project).
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/en/inquiry?service=industrial-product-catalogs" className="font-semibold text-[#D6E0D6] underline">
              Request Similar Catalog
            </Link>
            <Link to="/en/work" className="hover:text-white">Back to Portfolio</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
