import { useMemo, useState, type FormEvent } from 'react';
import {
  Check,
  Clock,
  Copy,
  MapPin,
  Minus,
  Plus,
  ShoppingBag,
  Trash,
  WhatsappLogo,
} from '@phosphor-icons/react';
import { Link } from 'react-router-dom';
import { DemoProofSection, DemoTopCallStrip } from '../../../components/ui/DemoConversionKit';
import { EnDemoBar } from '../../../components/ui/EnDemoBar';
import { demoConversion } from '../../../data/demoConversion';
import { buildWhatsAppUrl } from '../../../config/site';

type BistroCategory = 'All' | 'Morning Bakery' | 'Small Plates & Mains' | 'Coffee & Drinks';
type ServiceType = 'Dine-In Table Inquiry' | 'Takeaway Pickup Order';

interface MenuItem {
  readonly id: string;
  readonly name: string;
  readonly category: Exclude<BistroCategory, 'All'>;
  readonly priceUsd: number;
  readonly summary: string;
  readonly tags: readonly string[];
  readonly image: string;
  readonly imageAlt: string;
}

const bistroCategories: readonly BistroCategory[] = [
  'All',
  'Morning Bakery',
  'Small Plates & Mains',
  'Coffee & Drinks',
];

const menuItems: readonly MenuItem[] = [
  {
    id: 'SHB-01',
    name: 'Butter Croissant & Iced Matcha Pair',
    category: 'Morning Bakery',
    priceUsd: 9,
    summary: 'Flaky laminated butter croissant served warm alongside single-whisk iced ceremonial matcha.',
    tags: ['Vegetarian', 'Signature'],
    image: '/images/demos/menu-qr/croissant-matcha.webp',
    imageAlt: 'Two golden butter croissants beside a glass of iced matcha latte',
  },
  {
    id: 'SHB-02',
    name: 'Cardamom & Palm Sugar Morning Roll',
    category: 'Morning Bakery',
    priceUsd: 6,
    summary: 'Slow-fermented brioche glazed with unrefined coconut palm sugar and toasted spice.',
    tags: ['Vegetarian'],
    image: '/images/demos/lengkap/aren-hero.webp',
    imageAlt: 'Unrefined palm sugar granules and dark syrup bottles on rustic wooden counter',
  },
  {
    id: 'SHB-03',
    name: 'Espresso Cortado & Roasted Blend',
    category: 'Coffee & Drinks',
    priceUsd: 5,
    summary: 'Double ristretto pulled from medium-roast house beans with silky steamed milk.',
    tags: ['House Roast'],
    image: '/images/umkm/umkm-cafe.webp',
    imageAlt: 'Freshly poured latte art coffee in a warm red ceramic cup on dark counter',
  },
  {
    id: 'SHB-04',
    name: 'Palm Sugar Cold Brew Tonic',
    category: 'Coffee & Drinks',
    priceUsd: 6,
    summary: '16-hour cold-steeped coffee brightened with citrus peel and palm sugar reduction.',
    tags: ['Dairy-Free', 'Vegan'],
    image: '/images/demos/lengkap/aren-hero.webp',
    imageAlt: 'Dark palm sugar syrup bottles and scoop used for cold brew sweetening',
  },
  {
    id: 'SHB-05',
    name: 'Cafe Tasting Board for Two',
    category: 'Small Plates & Mains',
    priceUsd: 18,
    summary: 'Warm sourdough pastries, whipped herb butter, seasonal fruit, and two specialty coffees.',
    tags: ['Vegetarian', 'Shareable'],
    image: '/images/demos/menu-qr/croissant-matcha.webp',
    imageAlt: 'Cafe pastry platter paired with fresh brewed iced matcha',
  },
  {
    id: 'SHB-06',
    name: 'Artisan Roast Tasting Flight',
    category: 'Small Plates & Mains',
    priceUsd: 14,
    summary: 'Three side-by-side tasting pours paired with light sweet bites and brewing notes.',
    tags: ['House Roast'],
    image: '/images/umkm/umkm-cafe.webp',
    imageAlt: 'Specialty coffee service setup prepared at the espresso bar',
  },
];

export default function EnRestaurantBistroDemo() {
  const [category, setCategory] = useState<BistroCategory>('All');
  const [vegOnly, setVegOnly] = useState(false);
  const [bagQty, setBagQty] = useState<Record<string, number>>({});
  const [serviceType, setServiceType] = useState<ServiceType>('Dine-In Table Inquiry');
  const [guestName, setGuestName] = useState('');
  const [partySize, setPartySize] = useState('2');
  const [preferredTime, setPreferredTime] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [brief, setBrief] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const visibleMenu = useMemo(
    () =>
      menuItems.filter((item) => {
        const catOk = category === 'All' || item.category === category;
        const dietOk = !vegOnly || item.tags.includes('Vegetarian') || item.tags.includes('Vegan');
        return catOk && dietOk;
      }),
    [category, vegOnly]
  );

  const bagItems = useMemo(
    () =>
      Object.entries(bagQty)
        .map(([id, qty]) => {
          const item = menuItems.find((m) => m.id === id);
          return item ? { ...item, qty } : null;
        })
        .filter((x): x is NonNullable<typeof x> => Boolean(x)),
    [bagQty]
  );

  const subtotal = bagItems.reduce((sum, x) => sum + x.priceUsd * x.qty, 0);
  const totalCount = bagItems.reduce((sum, x) => sum + x.qty, 0);

  const adjustItem = (id: string, delta: number) => {
    setBagQty((prev) => {
      const next = (prev[id] ?? 0) + delta;
      if (next <= 0) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: Math.min(20, next) };
    });
  };

  const loadSampleOrder = () => {
    setBagQty({ 'SHB-01': 2, 'SHB-03': 1 });
    setError('');
  };

  const buildBrief = () => {
    const lines = [
      'RESTAURANT INQUIRY (CONCEPT DEMO) - SAFFRON & HEARTH BISTRO',
      '----------------------------------------',
      `Type: ${serviceType}`,
      `Guest Name: ${guestName.trim()}`,
    ];
    if (serviceType === 'Dine-In Table Inquiry') {
      lines.push(`Party Size: ${partySize} guests`);
    }
    if (preferredTime.trim()) lines.push(`Preferred Time: ${preferredTime.trim()}`);
    if (bagItems.length > 0) {
      lines.push('', 'Selected Menu Items (Sample):');
      for (const item of bagItems) {
        lines.push(`- ${item.name} x${item.qty} ($${item.priceUsd * item.qty})`);
      }
      lines.push(`Estimated Sample Total: $${subtotal}`);
    }
    if (notes.trim()) lines.push('', `Dietary / Special Notes: ${notes.trim()}`);
    lines.push('', 'Note: Concept demo brief. Availability & orders are confirmed manually by staff.');
    return lines.join('\n');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setCopied(false);
    if (guestName.trim().length < 2) {
      setError('Please enter your name (at least 2 characters) to prepare your WhatsApp message.');
      setBrief(null);
      return;
    }
    if (serviceType === 'Takeaway Pickup Order' && bagItems.length === 0) {
      setError('Add at least one menu item (or click Load Sample Order) for a takeaway inquiry.');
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
    <div className="min-h-[100dvh] bg-[#FAF5EE] text-[#261813]">
      <EnDemoBar
        title="Saffron & Hearth Bistro"
        servicePath="/en/services/business-websites"
        serviceSlug="business-websites"
        tone="bistro"
      />
      <DemoTopCallStrip config={demoConversion['en-restaurant-bistro']} />

      {/* CULINARY EDITORIAL HEADER */}
      <header className="sticky top-0 z-30 border-b border-[#E3D7C7] bg-[#FAF5EE]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[78rem] items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <a href="#top" className="min-h-11 inline-flex flex-col justify-center leading-tight">
            <span className="font-display text-lg font-bold tracking-tight text-[#261813] sm:text-xl">
              Saffron &amp; Hearth
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#7A5446]">
              Bakery · Bistro · Coffee
            </span>
          </a>

          <nav aria-label="Bistro navigation" className="hidden items-center gap-6 text-xs font-semibold uppercase tracking-wider text-[#5A3E33] md:flex">
            <a href="#menu" className="inline-flex min-h-11 items-center hover:text-[#A14228]">Menu</a>
            <a href="#visit" className="inline-flex min-h-11 items-center hover:text-[#A14228]">Hours &amp; Location</a>
            <a href="#order-inquiry" className="inline-flex min-h-11 items-center hover:text-[#A14228]">Table &amp; Orders</a>
          </nav>

          <a
            href="#order-inquiry"
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#A14228] px-4 text-xs font-bold text-[#FAF5EE] transition-base hover:bg-[#8A3720]"
          >
            <ShoppingBag size={16} weight="bold" aria-hidden="true" />
            <span>Inquiry Bag</span>
            <span data-testid="bistro-bag-count" className="rounded-full bg-white/20 px-1.5 py-0.5 font-mono text-[11px] tabular-nums">
              {totalCount}
            </span>
          </a>
        </div>
      </header>

      <main id="top">
        {/* HERO */}
        <section className="border-b border-[#E3D7C7] bg-[#261813] text-[#FAF5EE]">
          <div className="mx-auto grid max-w-[78rem] gap-8 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:items-center lg:px-8">
            <div className="lg:col-span-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#E28A6D]">
                Neighborhood Cafe &amp; Kitchen · Concept Demo
              </p>
              <h1 className="font-display mt-3 text-balance text-3xl font-bold leading-[1.08] tracking-[-0.02em] sm:text-5xl">
                Tired of slow queues and pinched PDF menus? Order fresh plates in seconds.
              </h1>
              <p className="mt-4 max-w-[52ch] text-sm leading-relaxed text-[#E7D8C9] sm:text-base">
                Browse seasonal plates and espresso drinks without pinched PDFs, shortlist takeaway items, or send a manual table inquiry straight to staff on WhatsApp.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#menu"
                  className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#E28A6D] px-6 text-sm font-bold text-[#261813] transition-base hover:bg-[#F0A085]"
                >
                  Explore Today&apos;s Menu
                </a>
                <a
                  href="#order-inquiry"
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#FAF5EE]/30 px-6 text-sm font-semibold text-[#FAF5EE] transition-base hover:border-[#E28A6D]"
                >
                  Request a Table
                </a>
              </div>
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/15 pt-4 text-xs text-[#D8C5B3]">
                <span className="inline-flex items-center gap-1.5">
                  <Clock size={14} weight="bold" aria-hidden="true" /> Daily 07:30 to 21:00 (Sample)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={14} weight="bold" aria-hidden="true" /> Sample Address · Market Quarter
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-white/12">
                <img
                  src="/images/generated/fnb-bistro.webp"
                  alt="Fresh espresso pour and artisanal pastries arranged on a sunlit oak café counter"
                  width={1280}
                  height={720}
                  decoding="sync"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* INTERACTIVE MENU */}
        <section id="menu" className="border-b border-[#E3D7C7] py-14 sm:py-18">
          <div className="mx-auto max-w-[78rem] px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#A14228]">
                  Digital Menu · Illustrative Prices
                </p>
                <h2 className="font-display mt-1.5 text-2xl font-bold tracking-[-0.02em] sm:text-3xl">
                  Freshly baked daily &amp; served to order
                </h2>
              </div>

              <label className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-[#D4C3AE] bg-white px-4 text-xs font-semibold text-[#261813]">
                <input
                  type="checkbox"
                  checked={vegOnly}
                  onChange={(e) => setVegOnly(e.target.checked)}
                  className="size-4 accent-[#A14228]"
                />
                Vegetarian / Vegan Only
              </label>
            </div>

            <div role="tablist" aria-label="Filter menu categories" className="mt-6 flex flex-wrap gap-2">
              {bistroCategories.map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCategory(cat)}
                    className={`min-h-11 rounded-full px-4 text-xs font-bold transition-base ${
                      active
                        ? 'bg-[#261813] text-[#FAF5EE]'
                        : 'border border-[#D4C3AE] bg-white text-[#5A3E33] hover:border-[#A14228]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {visibleMenu.map((item) => {
                const qty = bagQty[item.id] ?? 0;
                return (
                  <article
                    key={item.id}
                    className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E3D7C7] bg-white"
                  >
                    <div>
                      <div className="aspect-[4/3] overflow-hidden bg-[#EFE6DA]">
                        <img
                          src={item.image}
                          alt={item.imageAlt}
                          width={800}
                          height={600}
                          decoding="sync"
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="p-5">
                        <div className="flex items-start justify-between gap-3">
                          <h3 className="font-display text-lg font-bold leading-snug text-[#261813]">
                            {item.name}
                          </h3>
                          <span className="shrink-0 font-mono text-sm font-bold tabular-nums text-[#A14228]">
                            ${item.priceUsd}
                          </span>
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-[#5A3E33]">{item.summary}</p>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {item.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full bg-[#F3E8DA] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#6D4738]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="px-5 pb-5">
                      {qty === 0 ? (
                        <button
                          type="button"
                          onClick={() => adjustItem(item.id, 1)}
                          className="inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-full bg-[#261813] px-4 text-xs font-bold text-[#FAF5EE] transition-base hover:bg-[#A14228]"
                        >
                          <Plus size={14} weight="bold" aria-hidden="true" />
                          Add to Inquiry
                        </button>
                      ) : (
                        <div className="flex items-center justify-between gap-2 rounded-full border border-[#D4C3AE] bg-[#FAF5EE] p-1">
                          <button
                            type="button"
                            onClick={() => adjustItem(item.id, -1)}
                            aria-label={`Remove one ${item.name}`}
                            className="grid size-9 place-items-center rounded-full bg-white text-[#261813] hover:bg-[#E9DFD2]"
                          >
                            <Minus size={14} weight="bold" aria-hidden="true" />
                          </button>
                          <span className="font-mono text-xs font-bold tabular-nums">{qty} selected</span>
                          <button
                            type="button"
                            onClick={() => adjustItem(item.id, 1)}
                            aria-label={`Add one more ${item.name}`}
                            className="grid size-9 place-items-center rounded-full bg-[#261813] text-white hover:bg-[#A14228]"
                          >
                            <Plus size={14} weight="bold" aria-hidden="true" />
                          </button>
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* HOURS & LOCATION */}
        <section id="visit" className="border-b border-[#E3D7C7] bg-[#F2E9DD] py-12">
          <div className="mx-auto grid max-w-[78rem] gap-6 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
            <div className="rounded-2xl border border-[#DFD2C0] bg-white p-5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#A14228]">Opening Hours</p>
              <p className="mt-1.5 text-sm font-bold">Monday to Sunday</p>
              <p className="mt-1 text-xs text-[#5A3E33]">07:30 AM to 09:00 PM (Kitchen closes 08:30 PM)</p>
            </div>
            <div className="rounded-2xl border border-[#DFD2C0] bg-white p-5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#A14228]">Table Policy</p>
              <p className="mt-1.5 text-sm font-bold">Manual Confirmation Only</p>
              <p className="mt-1 text-xs text-[#5A3E33]">WhatsApp requests are confirmed manually by staff. No live slot locking or deposit checkout.</p>
            </div>
            <div className="rounded-2xl border border-[#DFD2C0] bg-white p-5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#A14228]">Built By Web by Aga</p>
              <p className="mt-1.5 text-sm font-bold">Adaptable F&amp;B Template</p>
              <p className="mt-1 text-xs text-[#5A3E33]">Fits cafes, bakeries, restaurants &amp; catering brands starting from $349 (One-Page Business Website).</p>
            </div>
          </div>
        </section>

        {/* MANUAL WHATSAPP TABLE / TAKEAWAY INQUIRY */}
        <section id="order-inquiry" className="py-14 sm:py-18">
          <div className="mx-auto grid max-w-[78rem] gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-[#E3D7C7] bg-white p-6">
                <div className="flex items-center justify-between gap-2 border-b border-[#E3D7C7] pb-3.5">
                  <h2 className="font-display text-xl font-bold">Your Selected Items</h2>
                  <span className="font-mono text-xs font-bold text-[#A14228]">
                    {totalCount} items · ${subtotal}
                  </span>
                </div>

                {bagItems.length === 0 ? (
                  <div className="py-8 text-center">
                    <ShoppingBag size={28} className="mx-auto text-[#A78B7D]" aria-hidden="true" />
                    <p className="mt-2 text-sm font-bold">Your inquiry bag is empty.</p>
                    <p className="mt-1 text-xs text-[#5A3E33]">
                      Add dishes from the menu above or load a quick sample order to test WhatsApp formatting.
                    </p>
                    <div className="mt-4 flex flex-wrap justify-center gap-2.5">
                      <a
                        href="#menu"
                        className="inline-flex min-h-11 items-center rounded-full bg-[#261813] px-5 text-xs font-bold text-[#FAF5EE]"
                      >
                        Browse Menu
                      </a>
                      <button
                        type="button"
                        onClick={loadSampleOrder}
                        data-testid="bistro-load-sample"
                        className="inline-flex min-h-11 items-center rounded-full border border-[#D4C3AE] bg-[#FAF5EE] px-4 text-xs font-bold text-[#261813] hover:border-[#A14228]"
                      >
                        Load Sample Order
                      </button>
                    </div>
                  </div>
                ) : (
                  <ul className="divide-y divide-[#EFE6DA]">
                    {bagItems.map((item) => (
                      <li key={item.id} className="flex items-center justify-between gap-3 py-3.5">
                        <div>
                          <p className="text-sm font-bold">{item.name}</p>
                          <p className="text-xs text-[#5A3E33]">
                            ${item.priceUsd} each · Subtotal ${item.priceUsd * item.qty}
                          </p>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => adjustItem(item.id, -1)}
                            aria-label={`Decrease ${item.name}`}
                            className="grid size-9 place-items-center rounded-full border border-[#D4C3AE] hover:bg-[#FAF5EE]"
                          >
                            <Minus size={12} weight="bold" aria-hidden="true" />
                          </button>
                          <span className="w-6 text-center font-mono text-xs font-bold">{item.qty}</span>
                          <button
                            type="button"
                            onClick={() => adjustItem(item.id, 1)}
                            aria-label={`Increase ${item.name}`}
                            className="grid size-9 place-items-center rounded-full border border-[#D4C3AE] hover:bg-[#FAF5EE]"
                          >
                            <Plus size={12} weight="bold" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => adjustItem(item.id, -item.qty)}
                            aria-label={`Remove ${item.name}`}
                            className="grid size-9 place-items-center rounded-full text-[#7A5446] hover:bg-[#FEE2E2] hover:text-[#991B1B]"
                          >
                            <Trash size={14} aria-hidden="true" />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            <div className="lg:col-span-6">
              <form onSubmit={handleSubmit} noValidate className="rounded-2xl border border-[#E3D7C7] bg-white p-6">
                <h2 className="font-display text-xl font-bold">Prepare WhatsApp Request</h2>
                <p className="mt-1 text-xs text-[#5A3E33]">
                  Opens WhatsApp with your message ready for review. No online payment or instant booking happens here.
                </p>

                {error && (
                  <p role="alert" className="mt-4 rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-3.5 py-2.5 text-xs font-semibold text-[#991B1B]">
                    {error}
                  </p>
                )}

                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="bistro-type" className="block text-xs font-bold">Request Type</label>
                    <select
                      id="bistro-type"
                      value={serviceType}
                      onChange={(e) => setServiceType(e.target.value as ServiceType)}
                      className="mt-1.5 min-h-11 w-full rounded-xl border border-[#D4C3AE] bg-[#FAF5EE] px-3 text-sm"
                    >
                      <option value="Dine-In Table Inquiry">Dine-In Table Inquiry</option>
                      <option value="Takeaway Pickup Order">Takeaway Pickup Order</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="bistro-name" className="block text-xs font-bold">
                      Your Name <span className="text-[#A14228]">*</span>
                    </label>
                    <input
                      id="bistro-name"
                      type="text"
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder="e.g., Maya Patel"
                      className="mt-1.5 min-h-11 w-full rounded-xl border border-[#D4C3AE] bg-[#FAF5EE] px-3.5 text-sm"
                    />
                  </div>
                  {serviceType === 'Dine-In Table Inquiry' && (
                    <div>
                      <label htmlFor="bistro-guests" className="block text-xs font-bold">Party Size</label>
                      <input
                        id="bistro-guests"
                        type="number"
                        min={1}
                        max={30}
                        value={partySize}
                        onChange={(e) => setPartySize(e.target.value)}
                        className="mt-1.5 min-h-11 w-full rounded-xl border border-[#D4C3AE] bg-[#FAF5EE] px-3.5 text-sm"
                      />
                    </div>
                  )}
                  <div>
                    <label htmlFor="bistro-time" className="block text-xs font-bold">Preferred Day / Time (Optional)</label>
                    <input
                      id="bistro-time"
                      type="text"
                      value={preferredTime}
                      onChange={(e) => setPreferredTime(e.target.value)}
                      placeholder="e.g., Saturday 10:30 AM"
                      className="mt-1.5 min-h-11 w-full rounded-xl border border-[#D4C3AE] bg-[#FAF5EE] px-3.5 text-sm"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label htmlFor="bistro-notes" className="block text-xs font-bold">Dietary or Pickup Notes (Optional)</label>
                  <textarea
                    id="bistro-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g., Oat milk substitute, nut allergy, quiet corner table..."
                    className="mt-1.5 w-full rounded-xl border border-[#D4C3AE] bg-[#FAF5EE] p-3 text-sm"
                  />
                </div>

                <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                  <button
                    type="submit"
                    className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[#A14228] px-5 text-xs font-bold text-[#FAF5EE] hover:bg-[#8A3720] sm:text-sm"
                  >
                    <WhatsappLogo size={18} weight="bold" aria-hidden="true" />
                    Continue to WhatsApp
                  </button>
                  {brief && (
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex min-h-12 items-center justify-center gap-1.5 rounded-full border border-[#D4C3AE] px-5 text-xs font-bold text-[#261813] hover:bg-[#FAF5EE]"
                    >
                      {copied ? <Check size={16} weight="bold" aria-hidden="true" /> : <Copy size={16} weight="bold" aria-hidden="true" />}
                      {copied ? 'Copied' : 'Copy Brief'}
                    </button>
                  )}
                </div>

                {brief && (
                  <pre className="mt-4 max-h-48 overflow-y-auto whitespace-pre-wrap rounded-xl border border-[#E3D7C7] bg-[#FAF5EE] p-3.5 font-sans text-xs leading-relaxed">
                    {brief}
                  </pre>
                )}
              </form>
            </div>
          </div>
        </section>
      </main>

      <DemoProofSection config={demoConversion['en-restaurant-bistro']} />

      <footer className="border-t border-[#E3D7C7] bg-[#261813] py-8 text-[#D8C5B3]">
        <div className="mx-auto flex max-w-[78rem] flex-col gap-3 px-4 text-xs sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>
            <strong className="text-[#FAF5EE]">Saffron &amp; Hearth Bistro</strong> · Concept Website with Illustrative Sample Data (Not a Commercial Client Project).
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/en/inquiry?service=business-websites" className="font-semibold text-[#E28A6D] underline">
              Request Similar Site
            </Link>
            <Link to="/en/work" className="hover:text-white">Back to Portfolio</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
