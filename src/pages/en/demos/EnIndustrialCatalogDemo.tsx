import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ClipboardText,
  Copy,
  DownloadSimple,
  Eye,
  List,
  MagnifyingGlass,
  Minus,
  Package,
  Plus,
  SquaresFour,
  Trash,
  Truck,
  WhatsappLogo,
  X,
} from '@phosphor-icons/react';
import { Link } from 'react-router-dom';
import { DemoProofSection, DemoTopCallStrip } from '../../../components/ui/DemoConversionKit';
import { EnDemoBar } from '../../../components/ui/EnDemoBar';
import { demoConversion } from '../../../data/demoConversion';
import { buildWhatsAppUrl } from '../../../config/site';

type PrimaCategory = 'All' | 'Mechanical' | 'Electrical' | 'Industrial Tools' | 'Safety PPE';
type ViewMode = 'grid' | 'list';

interface PrimaProduct {
  readonly sku: string;
  readonly name: string;
  readonly category: Exclude<PrimaCategory, 'All'>;
  readonly image: string;
  readonly imageAlt: string;
  readonly unit: string;
  readonly moq: string;
  readonly unitWeight: string;
  readonly materialGrade: string;
  readonly specSummary: string;
  readonly featured?: boolean;
  readonly specs: readonly { readonly label: string; readonly value: string }[];
}

const categories: readonly {
  readonly id: PrimaCategory;
  readonly label: string;
  readonly image?: string;
  readonly desc?: string;
}[] = [
  { id: 'All', label: 'All Product Lines' },
  {
    id: 'Mechanical',
    label: 'Mechanical & Valves',
    image: '/images/demos/en-prima/cat-mechanical.webp',
    desc: 'Flanged gate valves, brass pipe fittings, fasteners, and industrial bearings.',
  },
  {
    id: 'Electrical',
    label: 'Electrical & Enclosures',
    image: '/images/demos/en-prima/cat-electrical.webp',
    desc: 'IP65 distribution panels, DIN rail switchgear, rotary isolators, and cables.',
  },
  {
    id: 'Industrial Tools',
    label: 'Industrial Tools',
    image: '/images/demos/en-prima/cat-wrenches.webp',
    desc: 'Torque tools, brushless impact drivers, combination wrench sets, and cutters.',
  },
  {
    id: 'Safety PPE',
    label: 'Safety PPE',
    image: '/images/demos/en-prima/cat-ppe.webp',
    desc: 'Safety helmets, fall-arrest harnesses, hi-vis workwear, and grip gloves.',
  },
];

const products: readonly PrimaProduct[] = [
  {
    sku: 'PRM-MC-504',
    name: '304 Stainless Steel Flanged Gate Valve (DN50)',
    category: 'Mechanical',
    image: '/images/demos/en-prima/cat-mechanical.webp',
    imageAlt: 'Industrial brass and steel fittings organized in B2B warehouse bins',
    unit: 'Unit',
    moq: 'MOQ 2 units',
    unitWeight: '11.4 kg/unit',
    materialGrade: 'AISI 304 Stainless Steel',
    specSummary: 'PN16 flanged connection, rising stem, handwheel actuator for process lines.',
    featured: true,
    specs: [
      { label: 'Nominal Diameter', value: 'DN50 (2 in)' },
      { label: 'Pressure Rating', value: 'PN16' },
      { label: 'Body Material', value: 'AISI 304 Stainless Steel' },
      { label: 'Connection Type', value: 'Raised Face Flange (RF)' },
      { label: 'Operating Temp', value: '-20 C to 180 C (Illustrative)' },
      { label: 'Standard Pack', value: 'Individual timber crate' },
    ],
  },
  {
    sku: 'PRM-MC-512',
    name: 'Deep Groove Sealed Ball Bearing Pack (6205-2RS)',
    category: 'Mechanical',
    image: '/images/demos/en-prima/cat-mechanical.webp',
    imageAlt: 'Mechanical precision spare parts and fasteners in storage bins',
    unit: 'Pack (10 pcs)',
    moq: 'MOQ 2 packs',
    unitWeight: '1.28 kg/pack',
    materialGrade: 'GCr15 Chrome Steel',
    specSummary: 'Double rubber lip seal, pre-lubricated radial bearing for conveyor motors.',
    specs: [
      { label: 'Bore x OD x Width', value: '25 mm x 52 mm x 15 mm' },
      { label: 'Sealing', value: '2RS Dual Contact Rubber Seal' },
      { label: 'Bearing Steel', value: 'High-Carbon Chrome Steel' },
      { label: 'Clearance', value: 'CN Standard Internal' },
      { label: 'Pack Quantity', value: '10 pieces per sealed sleeve' },
    ],
  },
  {
    sku: 'PRM-EL-301',
    name: 'IP65 Wall-Mount Distribution Enclosure (600x400x200)',
    category: 'Electrical',
    image: '/images/demos/en-prima/cat-electrical.webp',
    imageAlt: 'Industrial electrical distribution enclosures and rotary switches mounted on rack',
    unit: 'Unit',
    moq: 'MOQ 1 unit',
    unitWeight: '14.2 kg/unit',
    materialGrade: '1.5 mm Cold-Rolled Steel',
    specSummary: 'Powder-coated light gray enclosure with galvanized mounting plate and gasketed door.',
    featured: true,
    specs: [
      { label: 'External Dimensions', value: '600 mm H x 400 mm W x 200 mm D' },
      { label: 'Ingress Protection', value: 'IP65 Gasketed Door (Illustrative)' },
      { label: 'Sheet Thickness', value: '1.5 mm body / 2.0 mm backplate' },
      { label: 'Finish', value: 'RAL 7035 Epoxy Polyester Powder Coat' },
      { label: 'Included Hardware', value: 'DIN mounting plate, gland plate, key lock' },
    ],
  },
  {
    sku: 'PRM-EL-319',
    name: '3-Phase Rotary Isolator & MCB Rail Assembly (63A)',
    category: 'Electrical',
    image: '/images/demos/en-prima/cat-electrical.webp',
    imageAlt: 'Industrial electrical breaker switches and control isolators',
    unit: 'Set',
    moq: 'MOQ 2 sets',
    unitWeight: '2.1 kg/set',
    materialGrade: 'Polycarbonate / Copper Bus',
    specSummary: 'Lockable red-yellow emergency isolator paired with 3-pole DIN rail breaker modules.',
    specs: [
      { label: 'Rated Current', value: '63 A / 400 V AC' },
      { label: 'Mounting', value: '35 mm Standard DIN Rail' },
      { label: 'Padlock Feature', value: '3-padlock OFF-position lockout handle' },
      { label: 'Terminal Capacity', value: 'Up to 16 mm2 copper cable' },
      { label: 'Standard Pack', value: 'Pre-boxed assembly set' },
    ],
  },
  {
    sku: 'PRM-TL-104',
    name: 'Industrial Brushless Rotary Hammer & Impact Kit',
    category: 'Industrial Tools',
    image: '/images/demos/en-prima/cat-tools.webp',
    imageAlt: 'Heavy-duty rotary hammer drills and electric grinders on tool wall',
    unit: 'Kit',
    moq: 'MOQ 2 kits',
    unitWeight: '4.6 kg/kit',
    materialGrade: 'Die-Cast Gear Housing',
    specSummary: 'Heavy-duty MRO drilling and fastening kit with auxiliary handle and steel depth gauge.',
    featured: true,
    specs: [
      { label: 'Chuck Interface', value: 'SDS-Plus / 1/2 in Square Adapter' },
      { label: 'Input Voltage', value: '220-240 V AC / 50-60 Hz' },
      { label: 'Impact Mode', value: 'Rotary, Hammer-Drill, Chisel Lock' },
      { label: 'Cable Length', value: '3.0 m Heavy Rubber Cord' },
      { label: 'Case', value: 'Stackable molded blow case' },
    ],
  },
  {
    sku: 'PRM-TL-208',
    name: 'Chrome Vanadium Combination Wrench Set (24-Piece Metric)',
    category: 'Industrial Tools',
    image: '/images/demos/en-prima/cat-wrenches.webp',
    imageAlt: 'Organized wall of chrome vanadium metric combination wrenches and ratchets',
    unit: 'Set',
    moq: 'MOQ 3 sets',
    unitWeight: '5.3 kg/set',
    materialGrade: 'Cr-V Drop-Forged Steel',
    specSummary: 'Satin-finished 6 mm to 32 mm metric open and 12-point ring spanners for plant maintenance.',
    specs: [
      { label: 'Size Range', value: '6 mm to 32 mm (24 metric sizes)' },
      { label: 'Ring Offset', value: '15-degree angled box end' },
      { label: 'Alloy', value: 'Chrome Vanadium (Cr-V) Satin Chrome' },
      { label: 'Storage', value: 'Canvas roll or wall-rack rail' },
      { label: 'Application', value: 'Mechanical maintenance & fabrication' },
    ],
  },
  {
    sku: 'PRM-SF-402',
    name: 'Industrial HDPE Safety Helmet (6-Point Ratchet)',
    category: 'Safety PPE',
    image: '/images/demos/en-prima/cat-ppe.webp',
    imageAlt: 'Rows of yellow and white industrial hard hats and safety vests on shelves',
    unit: 'Box (20 pcs)',
    moq: 'MOQ 1 box',
    unitWeight: '7.8 kg/box',
    materialGrade: 'High-Density Polyethylene',
    specSummary: 'Vented industrial shell with wheel-ratchet suspension and replaceable brow sweatband.',
    featured: true,
    specs: [
      { label: 'Shell Material', value: 'UV-Stabilized HDPE' },
      { label: 'Suspension', value: '6-Point Textile Harness with Ratchet' },
      { label: 'Color Options', value: 'Yellow, White, Blue (Sample)' },
      { label: 'Accessory Slots', value: '30 mm universal earmuff / visor slot' },
      { label: 'Pack Quantity', value: '20 helmets per master carton' },
    ],
  },
  {
    sku: 'PRM-SF-415',
    name: 'Full-Body Fall Arrest Harness & High-Visibility Vest Pack',
    category: 'Safety PPE',
    image: '/images/demos/en-prima/cat-ppe.webp',
    imageAlt: 'Industrial safety harnesses, reflective vests, and work boots on supply racks',
    unit: 'Pack (5 sets)',
    moq: 'MOQ 1 pack',
    unitWeight: '8.5 kg/pack',
    materialGrade: '45 mm Polyester Webbing',
    specSummary: 'Dorsal D-ring work-at-height harness paired with reflective mesh contractor vests.',
    specs: [
      { label: 'Webbing Width', value: '45 mm High-Tenacity Polyester' },
      { label: 'Attachment Points', value: '1 Dorsal D-Ring + 2 Chest Loops' },
      { label: 'Vest Fabric', value: 'Breathable fluorescent mesh + 50 mm reflective tape' },
      { label: 'Sizing', value: 'Universal adjustable chest and leg buckles' },
      { label: 'Pack Quantity', value: '5 harness + vest sets per carton' },
    ],
  },
];

const featuredProducts = products.filter((p) => p.featured);

export default function EnIndustrialCatalogDemo() {
  const [activeCategory, setActiveCategory] = useState<PrimaCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [quickViewSku, setQuickViewSku] = useState<string | null>(null);

  const [rfqQty, setRfqQty] = useState<Record<string, number>>({});

  const loadSampleRfq = () => {
    setRfqQty({
      'PRM-MC-504': 4,
      'PRM-EL-301': 2,
    });
    setFormError('');
  };

  const [buyerName, setBuyerName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [inquiryNote, setInquiryNote] = useState('');
  const [formError, setFormError] = useState('');
  const [preparedBrief, setPreparedBrief] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const quickViewProduct = useMemo(
    () => products.find((p) => p.sku === quickViewSku) ?? null,
    [quickViewSku]
  );

  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setQuickViewSku(null);
        setSearchFocused(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((item) => {
      const catMatch = activeCategory === 'All' || item.category === activeCategory;
      const qMatch =
        !q ||
        item.sku.toLowerCase().includes(q) ||
        item.name.toLowerCase().includes(q) ||
        item.materialGrade.toLowerCase().includes(q) ||
        item.specSummary.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return catMatch && qMatch;
    });
  }, [activeCategory, searchQuery]);

  const instantMatches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return products
      .filter(
        (p) =>
          p.sku.toLowerCase().includes(q) ||
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      )
      .slice(0, 4);
  }, [searchQuery]);

  const selectedItems = useMemo(
    () =>
      Object.entries(rfqQty)
        .map(([sku, qty]) => {
          const product = products.find((p) => p.sku === sku);
          return product ? { ...product, qty } : null;
        })
        .filter((x): x is NonNullable<typeof x> => Boolean(x)),
    [rfqQty]
  );

  const totalLineCount = selectedItems.length;
  const totalUnitCount = selectedItems.reduce((sum, item) => sum + item.qty, 0);

  const adjustQty = (sku: string, delta: number) => {
    setRfqQty((prev) => {
      const next = (prev[sku] ?? 0) + delta;
      if (next <= 0) {
        const clone = { ...prev };
        delete clone[sku];
        return clone;
      }
      return { ...prev, [sku]: next };
    });
    setPreparedBrief(null);
  };

  const setExactQty = (sku: string, rawVal: string) => {
    const n = Number.parseInt(rawVal, 10);
    if (Number.isNaN(n) || n <= 0) {
      adjustQty(sku, -(rfqQty[sku] ?? 1));
      return;
    }
    setRfqQty((prev) => ({ ...prev, [sku]: Math.min(n, 9999) }));
    setPreparedBrief(null);
  };

  const buildRfqMessage = () => {
    const lines = [
      'INDUSTRIAL RFQ INQUIRY: PRIMA INDUSTRIAL SUPPLY (CONCEPT DEMO)',
      '----------------------------------------',
      `Buyer Name: ${buyerName.trim()}`,
    ];
    if (companyName.trim()) {
      lines.push(`Company Name: ${companyName.trim()}`);
    }
    lines.push('', `Requested Items (${selectedItems.length} SKUs):`);
    for (const item of selectedItems) {
      lines.push(`- ${item.name} | SKU: ${item.sku} | Qty: ${item.qty} (${item.unit})`);
    }
    lines.push(
      '',
      'Inquiry Message:',
      inquiryNote.trim() || 'Please advise pricing, lead time, and delivery terms for the listed SKUs.'
    );
    return lines.join('\n');
  };

  const handleRfqSubmit = (e: FormEvent) => {
    e.preventDefault();
    setCopied(false);

    if (selectedItems.length === 0) {
      setFormError('Add at least one SKU from the catalog to build an RFQ list.');
      return;
    }
    if (buyerName.trim().length < 2) {
      setFormError('Please enter your buyer name (at least 2 characters).');
      return;
    }

    setFormError('');
    const brief = buildRfqMessage();
    setPreparedBrief(brief);

    const waUrl = buildWhatsAppUrl(brief);
    if (waUrl && typeof window !== 'undefined') {
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    }
  };

  const handleCopyBrief = async () => {
    if (selectedItems.length === 0) {
      setFormError('Add at least one SKU to copy an RFQ brief.');
      return;
    }
    if (buyerName.trim().length < 2) {
      setFormError('Please enter your buyer name before copying the RFQ brief.');
      return;
    }
    setFormError('');
    const brief = preparedBrief ?? buildRfqMessage();
    setPreparedBrief(brief);
    try {
      await navigator.clipboard.writeText(brief);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const downloadCatalogCsv = () => {
    const header = 'SKU,Product Name,Category,Material Grade,Unit,MOQ,Weight,Specification';
    const rows = products.map((p) =>
      [p.sku, p.name, p.category, p.materialGrade, p.unit, p.moq, p.unitWeight, p.specSummary]
        .map((cell) => `"${cell.replace(/"/g, '""')}"`)
        .join(',')
    );
    const blob = new Blob([[header, ...rows].join('\n')], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'prima-industrial-sample-catalog.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const downloadProductSpec = (product: PrimaProduct) => {
    const content = [
      `PRIMA INDUSTRIAL SUPPLY - SAMPLE SPECIFICATION SHEET`,
      `Product: ${product.name}`,
      `SKU: ${product.sku}`,
      `Category: ${product.category}`,
      `Material: ${product.materialGrade}`,
      `Unit / MOQ: ${product.unit} (${product.moq})`,
      `Unit Weight: ${product.unitWeight}`,
      '',
      'Technical Data:',
      ...product.specs.map((s) => `- ${s.label}: ${s.value}`),
      '',
      'Note: Concept Website - Illustrative Sample Data only.',
    ].join('\n');
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${product.sku.toLowerCase()}-spec-sheet.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const selectCategoryAndScroll = (cat: PrimaCategory) => {
    setActiveCategory(cat);
    document.getElementById('catalog-workspace')?.scrollIntoView({ behavior: 'smooth' });
  };

  const countByCategory = (cat: PrimaCategory) =>
    cat === 'All' ? products.length : products.filter((p) => p.category === cat).length;

  return (
    <div className="min-h-[100dvh] bg-[#F3F5F8] text-[#111827]">
      <EnDemoBar
        title="Prima Industrial Supply"
        servicePath="/en/services/industrial-product-catalogs"
        serviceSlug="industrial-product-catalogs"
        tone="prima"
      />
      <DemoTopCallStrip config={demoConversion['en-industrial-catalog']} />

      {/* INDEPENDENT PRIMA BRAND HEADER */}
      <header className="sticky top-0 z-30 border-b border-[#DCE2EA] bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[82rem] items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <a href="#top" className="inline-flex min-h-11 items-center gap-2.5 text-[#111827]">
            <span className="grid size-8 place-items-center rounded bg-[#111827] font-mono text-xs font-bold tracking-tight text-white">
              PR
            </span>
            <span className="leading-tight">
              <span className="block font-display text-sm font-bold tracking-tight sm:text-base">
                PRIMA INDUSTRIAL
              </span>
              <span className="block font-mono text-[10px] uppercase tracking-wider text-[#4B5563]">
                B2B Component Supply
              </span>
            </span>
          </a>

          <nav aria-label="Prima catalog navigation" className="hidden items-center gap-6 text-xs font-semibold text-[#374151] lg:flex">
            <a href="#featured-lines" className="min-h-11 inline-flex items-center hover:text-[#1D4ED8]">
              Categories
            </a>
            <a href="#catalog-workspace" className="min-h-11 inline-flex items-center hover:text-[#1D4ED8]">
              SKU Catalog
            </a>
            <a href="#technical-data" className="min-h-11 inline-flex items-center hover:text-[#1D4ED8]">
              Spec Data
            </a>
            <a href="#distribution" className="min-h-11 inline-flex items-center hover:text-[#1D4ED8]">
              Distribution
            </a>
          </nav>

          <a
            href="#rfq-builder"
            className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-md bg-[#1D4ED8] px-4 text-xs font-bold text-white transition-base hover:bg-[#1E40AF]"
          >
            <ClipboardText size={16} weight="bold" aria-hidden="true" />
            <span>RFQ List</span>
            <span
              data-testid="prima-rfq-count"
              className="rounded bg-white/20 px-1.5 py-0.5 font-mono text-[11px] tabular-nums"
            >
              {totalLineCount}
            </span>
          </a>
        </div>
      </header>

      <main id="top">
        {/* 1. TECHNICAL PRECISION HERO */}
        <section className="border-b border-[#DCE2EA] bg-white py-10 sm:py-14">
          <div className="mx-auto grid max-w-[82rem] gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
            <div className="lg:col-span-6">
              <h1 className="font-display text-balance text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-[#111827] sm:text-5xl">
                Running low on valves, MRO tools, or PPE? Check SKUs &amp; request a quote today.
              </h1>
              <p className="mt-4 max-w-[54ch] text-sm leading-relaxed text-[#4B5563] sm:text-base">
                Search mechanical valves, electrical enclosures, MRO tools, and safety PPE by SKU or material spec. Shortlist multiple line items and dispatch one clean RFQ brief to sales.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#rfq-builder"
                  className="inline-flex min-h-12 items-center gap-2 whitespace-nowrap rounded-md bg-[#1D4ED8] px-6 text-sm font-bold text-white transition-base hover:bg-[#1E40AF]"
                >
                  Build an RFQ List
                  <ArrowRight size={15} weight="bold" aria-hidden="true" />
                </a>
                <a
                  href="#catalog-workspace"
                  className="inline-flex min-h-12 items-center gap-2 whitespace-nowrap rounded-md border border-[#CBD5E1] bg-white px-6 text-sm font-semibold text-[#111827] transition-base hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
                >
                  Explore Products
                </a>
              </div>

              <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-[#E5E7EB] pt-5">
                <div>
                  <dt className="text-xs font-medium text-[#4B5563]">Catalog Lines</dt>
                  <dd className="mt-0.5 font-mono text-lg font-bold tabular-nums text-[#111827]">4 Divisions</dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-[#4B5563]">Order Workflow</dt>
                  <dd className="mt-0.5 font-mono text-lg font-bold text-[#111827]">Quote / RFQ</dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-[#4B5563]">Data Export</dt>
                  <dd className="mt-0.5 font-mono text-lg font-bold text-[#111827]">CSV &amp; Specs</dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-lg border border-[#DCE2EA] bg-[#F3F5F8]">
                <img
                  src="/images/demos/en-prima/hero-warehouse.webp"
                  alt="Organized industrial distribution racks holding tools, safety equipment, and mechanical bins"
                  width={1280}
                  height={720}
                  fetchPriority="high"
                  decoding="sync"
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#DCE2EA] bg-[#F8FAFC] px-4 py-2.5 text-xs text-[#4B5563]">
                  <span className="font-mono font-semibold text-[#111827]">B2B WAREHOUSE DISTRIBUTION</span>
                  <span>Multi-SKU RFQ consolidation without retail checkout</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. PROMINENT PRODUCT SEARCH BAR (CALUFAC-STYLE INSTANT LOOKUP) */}
        <section className="border-b border-[#DCE2EA] bg-[#111827] py-6 text-white">
          <div className="mx-auto max-w-[82rem] px-4 sm:px-6 lg:px-8">
            <div ref={searchRef} className="relative flex flex-col gap-3 md:flex-row md:items-center">
              <label htmlFor="prima-sku-search" className="shrink-0 font-mono text-xs font-bold uppercase tracking-wider text-[#93C5FD]">
                SKU / Spec Lookup
              </label>
              <div className="relative flex-1">
                <MagnifyingGlass
                  size={18}
                  weight="bold"
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#4B5563]"
                  aria-hidden="true"
                />
                <input
                  id="prima-sku-search"
                  type="search"
                  value={searchQuery}
                  onFocus={() => setSearchFocused(true)}
                  onBlur={() => window.setTimeout(() => setSearchFocused(false), 180)}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by SKU (PRM-MC-504), product name, AISI 304, IP65, HDPE..."
                  className="min-h-12 w-full rounded-md border border-[#374151] bg-white pl-10 pr-24 text-sm text-[#111827] placeholder:text-[#6B7280] focus:border-[#3B82F6] focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2 top-1/2 -translate-y-1/2 rounded px-2.5 py-1.5 text-xs font-semibold text-[#4B5563] hover:bg-[#F3F4F6] hover:text-[#111827]"
                  >
                    Clear
                  </button>
                )}

                {searchFocused && instantMatches.length > 0 && (
                  <div className="absolute left-0 right-0 top-full z-20 mt-1.5 overflow-hidden rounded-md border border-[#DCE2EA] bg-white text-[#111827] shadow-float">
                    <p className="border-b border-[#E5E7EB] bg-[#F8FAFC] px-3.5 py-2 font-mono text-[11px] font-semibold uppercase text-[#4B5563]">
                      Matching Catalog Entries ({instantMatches.length})
                    </p>
                    <ul className="divide-y divide-[#E5E7EB]">
                      {instantMatches.map((m) => (
                        <li key={m.sku}>
                          <button
                            type="button"
                            onMouseDown={(e) => {
                              e.preventDefault();
                              setQuickViewSku(m.sku);
                              setSearchFocused(false);
                            }}
                            className="flex min-h-12 w-full items-center justify-between gap-3 px-3.5 py-2.5 text-left hover:bg-[#F3F5F8]"
                          >
                            <div className="min-w-0">
                              <span className="block font-mono text-xs font-bold text-[#1D4ED8]">{m.sku}</span>
                              <span className="block truncate text-sm font-semibold text-[#111827]">{m.name}</span>
                            </div>
                            <span className="shrink-0 text-xs font-medium text-[#4B5563]">{m.moq}</span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
              <a
                href="#catalog-workspace"
                className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-md bg-[#1D4ED8] px-5 text-xs font-bold text-white transition-base hover:bg-[#2563EB]"
              >
                Show {filteredProducts.length} Results
              </a>
            </div>
          </div>
        </section>

        {/* 3. CATEGORY NAVIGATION & FEATURED INDUSTRIAL PRODUCTS */}
        <section id="featured-lines" className="border-b border-[#DCE2EA] bg-[#F3F5F8] py-12">
          <div className="mx-auto max-w-[82rem] px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="font-display text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl">
                  Supply Divisions &amp; Featured SKUs
                </h2>
                <p className="mt-1.5 text-sm text-[#4B5563]">
                  Select a division to filter the technical catalog or inspect high-demand reference components.
                </p>
              </div>
              <button
                type="button"
                onClick={downloadCatalogCsv}
                className="inline-flex min-h-11 items-center gap-2 rounded-md border border-[#CBD5E1] bg-white px-4 text-xs font-bold text-[#111827] transition-base hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
              >
                <DownloadSimple size={16} weight="bold" aria-hidden="true" />
                Download Sample CSV Index
              </button>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {categories
                .filter((c) => c.id !== 'All')
                .map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => selectCategoryAndScroll(cat.id)}
                    className={`group flex flex-col overflow-hidden rounded-lg border bg-white text-left transition-base ${
                      activeCategory === cat.id
                        ? 'border-[#1D4ED8] ring-1 ring-[#1D4ED8]'
                        : 'border-[#DCE2EA] hover:border-[#94A3B8]'
                    }`}
                  >
                    {cat.image && (
                      <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#E5E7EB] bg-[#F8FAFC]">
                        <img
                          src={cat.image}
                          alt={`${cat.label} industrial product group`}
                          width={800}
                          height={600}
                          decoding="sync"
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      </div>
                    )}
                    <div className="flex flex-1 flex-col justify-between p-4">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="font-display text-base font-bold text-[#111827]">{cat.label}</h3>
                          <span className="font-mono text-xs font-semibold text-[#1D4ED8]">
                            {countByCategory(cat.id)} SKUs
                          </span>
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#4B5563]">{cat.desc}</p>
                      </div>
                    </div>
                  </button>
                ))}
            </div>

            {/* Featured asymmetric highlight strip */}
            <div className="mt-8 rounded-lg border border-[#DCE2EA] bg-white p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E7EB] pb-3">
                <h3 className="font-display text-base font-bold text-[#111827]">
                  Frequently Quoted Reference SKUs
                </h3>
                <span className="font-mono text-xs text-[#4B5563]">Click any row for full spec table</span>
              </div>
              <div className="divide-y divide-[#E5E7EB]">
                {featuredProducts.map((item) => {
                  const qty = rfqQty[item.sku] ?? 0;
                  return (
                    <div
                      key={item.sku}
                      className="flex flex-col justify-between gap-3 py-3.5 sm:flex-row sm:items-center"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="font-mono font-bold text-[#1D4ED8]">{item.sku}</span>
                          <span className="text-[#9CA3AF]">|</span>
                          <span className="font-medium text-[#4B5563]">{item.materialGrade}</span>
                          <span className="text-[#9CA3AF]">|</span>
                          <span className="font-mono text-[#4B5563]">{item.unitWeight}</span>
                        </div>
                        <p className="mt-0.5 text-sm font-bold text-[#111827]">{item.name}</p>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setQuickViewSku(item.sku)}
                          className="inline-flex min-h-11 items-center gap-1.5 rounded-md border border-[#CBD5E1] px-3 text-xs font-semibold text-[#111827] hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
                        >
                          <Eye size={14} weight="bold" aria-hidden="true" />
                          Specs
                        </button>
                        <button
                          type="button"
                          onClick={() => adjustQty(item.sku, 1)}
                          className="inline-flex min-h-11 items-center gap-1.5 rounded-md bg-[#111827] px-3.5 text-xs font-bold text-white hover:bg-[#1D4ED8]"
                        >
                          <Plus size={14} weight="bold" aria-hidden="true" />
                          {qty > 0 ? `In RFQ (${qty})` : 'Add to RFQ'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 4 & 5. SIDEBAR TREE + SEARCHABLE CATALOG WORKSPACE (CALUFAC-INSPIRED) */}
        <section id="catalog-workspace" className="border-b border-[#DCE2EA] bg-white py-12">
          <div className="mx-auto max-w-[82rem] px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-12">
              {/* Left Category Tree */}
              <aside className="lg:col-span-3">
                <div className="rounded-lg border border-[#DCE2EA] bg-[#F8FAFC] p-4">
                  <p className="border-b border-[#E5E7EB] pb-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[#374151]">
                    Category Tree
                  </p>
                  <div role="tablist" aria-label="Filter catalog categories" className="mt-2.5 flex flex-col gap-1">
                    {categories.map((cat) => {
                      const active = activeCategory === cat.id;
                      return (
                        <button
                          key={cat.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setActiveCategory(cat.id)}
                          className={`flex min-h-11 items-center justify-between rounded-md px-3 text-left text-xs font-semibold transition-base ${
                            active
                              ? 'bg-[#1D4ED8] text-white'
                              : 'text-[#374151] hover:bg-white hover:text-[#111827]'
                          }`}
                        >
                          <span>{cat.label}</span>
                          <span
                            className={`font-mono text-[11px] tabular-nums ${
                              active ? 'text-white/90' : 'text-[#6B7280]'
                            }`}
                          >
                            {countByCategory(cat.id)}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-5 border-t border-[#E5E7EB] pt-4 text-xs text-[#4B5563]">
                    <p className="font-bold text-[#111827]">Quote-Only Procurement</p>
                    <p className="mt-1 leading-relaxed">
                      Pricing depends on order volume, material grade, and delivery zone. Add items to build a structured WhatsApp RFQ.
                    </p>
                  </div>
                </div>
              </aside>

              {/* Right Searchable Catalog */}
              <div className="lg:col-span-9">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E7EB] pb-4">
                  <div>
                    <h2 className="font-display text-xl font-bold text-[#111827] sm:text-2xl">
                      {activeCategory === 'All' ? 'Complete Industrial Catalog' : activeCategory}
                    </h2>
                    <p className="mt-0.5 font-mono text-xs text-[#4B5563]">
                      Showing {filteredProducts.length} of {products.length} sample SKUs
                    </p>
                  </div>

                  <div className="inline-flex items-center rounded-md border border-[#DCE2EA] bg-[#F8FAFC] p-1">
                    <button
                      type="button"
                      onClick={() => setViewMode('grid')}
                      aria-pressed={viewMode === 'grid'}
                      className={`inline-flex min-h-11 items-center gap-1.5 rounded px-3 text-xs font-semibold ${
                        viewMode === 'grid' ? 'bg-white text-[#1D4ED8] shadow-xs' : 'text-[#4B5563]'
                      }`}
                    >
                      <SquaresFour size={15} weight="bold" aria-hidden="true" />
                      Grid
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode('list')}
                      aria-pressed={viewMode === 'list'}
                      className={`inline-flex min-h-11 items-center gap-1.5 rounded px-3 text-xs font-semibold ${
                        viewMode === 'list' ? 'bg-white text-[#1D4ED8] shadow-xs' : 'text-[#4B5563]'
                      }`}
                    >
                      <List size={15} weight="bold" aria-hidden="true" />
                      List
                    </button>
                  </div>
                </div>

                {filteredProducts.length === 0 ? (
                  <div className="mt-6 rounded-lg border border-dashed border-[#CBD5E1] bg-[#F8FAFC] p-8 text-center">
                    <p className="text-sm font-bold text-[#111827]">No matching SKUs found.</p>
                    <p className="mt-1 text-xs text-[#4B5563]">
                      Try clearing your search keyword or switching back to All Product Lines.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery('');
                        setActiveCategory('All');
                      }}
                      className="mt-4 inline-flex min-h-11 items-center rounded-md bg-[#111827] px-4 text-xs font-bold text-white hover:bg-[#1D4ED8]"
                    >
                      Reset Filters
                    </button>
                  </div>
                ) : viewMode === 'grid' ? (
                  <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {filteredProducts.map((item) => {
                      const qty = rfqQty[item.sku] ?? 0;
                      return (
                        <article
                          key={item.sku}
                          className="flex flex-col justify-between overflow-hidden rounded-lg border border-[#DCE2EA] bg-white transition-base hover:border-[#94A3B8]"
                        >
                          <div>
                            <div className="flex items-center justify-between border-b border-[#E5E7EB] bg-[#F8FAFC] px-3.5 py-2 font-mono text-[11px] text-[#4B5563]">
                              <span className="font-bold text-[#1D4ED8]">{item.sku}</span>
                              <span>{item.unitWeight}</span>
                            </div>
                            <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#E5E7EB] bg-[#F3F5F8]">
                              <img
                                src={item.image}
                                alt={item.imageAlt}
                                width={800}
                                height={600}
                                decoding="sync"
                                className="h-full w-full object-cover"
                              />
                            </div>
                            <div className="p-4">
                              <p className="text-xs font-medium text-[#4B5563]">{item.category}</p>
                              <h3 className="mt-1 text-sm font-bold leading-snug text-[#111827]">
                                {item.name}
                              </h3>
                              <p className="mt-1.5 text-xs leading-relaxed text-[#4B5563]">
                                {item.specSummary}
                              </p>
                              <div className="mt-3 flex items-center justify-between border-t border-[#F1F5F9] pt-2.5 font-mono text-[11px] text-[#374151]">
                                <span>{item.moq}</span>
                                <span>{item.unit}</span>
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 border-t border-[#E5E7EB] bg-[#F8FAFC] p-3">
                            {qty === 0 ? (
                              <button
                                type="button"
                                onClick={() => adjustQty(item.sku, 1)}
                                className="inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-md bg-[#1D4ED8] px-3 text-xs font-bold text-white transition-base hover:bg-[#1E40AF]"
                              >
                                <Plus size={14} weight="bold" aria-hidden="true" />
                                Add to RFQ
                              </button>
                            ) : (
                              <div className="flex flex-1 items-center justify-between rounded-md border border-[#1D4ED8] bg-white px-1.5">
                                <button
                                  type="button"
                                  onClick={() => adjustQty(item.sku, -1)}
                                  aria-label={`Decrease quantity for ${item.sku}`}
                                  className="grid size-10 place-items-center text-[#111827] hover:text-[#1D4ED8]"
                                >
                                  <Minus size={14} weight="bold" aria-hidden="true" />
                                </button>
                                <span className="font-mono text-xs font-bold tabular-nums text-[#111827]">
                                  {qty}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => adjustQty(item.sku, 1)}
                                  aria-label={`Increase quantity for ${item.sku}`}
                                  className="grid size-10 place-items-center text-[#111827] hover:text-[#1D4ED8]"
                                >
                                  <Plus size={14} weight="bold" aria-hidden="true" />
                                </button>
                              </div>
                            )}

                            <button
                              type="button"
                              onClick={() => setQuickViewSku(item.sku)}
                              aria-label={`View technical specifications for ${item.name}`}
                              className="inline-flex min-h-11 items-center justify-center rounded-md border border-[#CBD5E1] bg-white px-3 text-xs font-semibold text-[#111827] hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
                            >
                              Spec Sheet
                            </button>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                ) : (
                  <div className="mt-6 overflow-x-auto rounded-lg border border-[#DCE2EA]">
                    <table className="w-full border-collapse text-left text-xs">
                      <thead>
                        <tr className="border-b border-[#DCE2EA] bg-[#F8FAFC] font-mono text-[11px] uppercase text-[#4B5563]">
                          <th className="px-4 py-3">SKU</th>
                          <th className="px-4 py-3">Component</th>
                          <th className="px-4 py-3">Material</th>
                          <th className="px-4 py-3">MOQ</th>
                          <th className="px-4 py-3 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E5E7EB] bg-white">
                        {filteredProducts.map((item) => {
                          const qty = rfqQty[item.sku] ?? 0;
                          return (
                            <tr key={item.sku} className="hover:bg-[#F8FAFC]">
                              <td className="whitespace-nowrap px-4 py-3 font-mono font-bold text-[#1D4ED8]">
                                {item.sku}
                              </td>
                              <td className="px-4 py-3">
                                <p className="font-bold text-[#111827]">{item.name}</p>
                                <p className="text-[#4B5563]">{item.unitWeight}</p>
                              </td>
                              <td className="px-4 py-3 text-[#374151]">{item.materialGrade}</td>
                              <td className="whitespace-nowrap px-4 py-3 font-mono text-[#374151]">
                                {item.moq}
                              </td>
                              <td className="whitespace-nowrap px-4 py-3 text-right">
                                <div className="inline-flex items-center gap-2">
                                  <button
                                    type="button"
                                    onClick={() => setQuickViewSku(item.sku)}
                                    className="inline-flex min-h-11 items-center rounded border border-[#CBD5E1] bg-white px-2.5 font-semibold text-[#111827] hover:border-[#1D4ED8]"
                                  >
                                    Specs
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => adjustQty(item.sku, 1)}
                                    className="inline-flex min-h-11 items-center rounded bg-[#1D4ED8] px-3 font-bold text-white hover:bg-[#1E40AF]"
                                  >
                                    {qty > 0 ? `+1 (${qty})` : 'Add RFQ'}
                                  </button>
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* 7. TECHNICAL DATA & DOWNLOADABLE RESOURCES */}
        <section id="technical-data" className="border-b border-[#DCE2EA] bg-[#F3F5F8] py-12">
          <div className="mx-auto max-w-[82rem] px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <h2 className="font-display text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl">
                  Structured Technical Data &amp; Procurement Exports
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563]">
                  Engineering and purchasing teams can export clean tabular data or individual component specification sheets without downloading oversized unindexed PDFs.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
                <div className="rounded-lg border border-[#DCE2EA] bg-white p-5">
                  <p className="font-mono text-xs font-bold text-[#1D4ED8]">CSV DATA EXPORT</p>
                  <h3 className="mt-1.5 text-base font-bold text-[#111827]">Full Sample SKU Spreadsheet</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#4B5563]">
                    Includes SKU codes, material grades, unit weights, MOQ notes, and category taxonomy ready for ERP or spreadsheet review.
                  </p>
                  <button
                    type="button"
                    onClick={downloadCatalogCsv}
                    className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-md border border-[#1D4ED8] px-4 text-xs font-bold text-[#1D4ED8] hover:bg-[#1D4ED8] hover:text-white"
                  >
                    <DownloadSimple size={15} weight="bold" aria-hidden="true" />
                    Export Catalog CSV
                  </button>
                </div>
                <div className="rounded-lg border border-[#DCE2EA] bg-white p-5">
                  <p className="font-mono text-xs font-bold text-[#1D4ED8]">INDIVIDUAL SPEC SHEETS</p>
                  <h3 className="mt-1.5 text-base font-bold text-[#111827]">Component Data Quick-View</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#4B5563]">
                    Open any catalog item to verify nominal dimensions, pressure ratings, IP grades, and export a standalone text specification sheet.
                  </p>
                  <button
                    type="button"
                    onClick={() => setQuickViewSku(products[0]?.sku ?? null)}
                    className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-md border border-[#CBD5E1] px-4 text-xs font-bold text-[#111827] hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
                  >
                    <Eye size={15} weight="bold" aria-hidden="true" />
                    Inspect Sample Spec Sheet
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 8. MULTI-ITEM RFQ BUILDER */}
        <section id="rfq-builder" className="border-b border-[#DCE2EA] bg-white py-14">
          <div className="mx-auto max-w-[82rem] px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl">
                Multi-Item RFQ Builder
              </h2>
              <p className="mt-2 text-sm text-[#4B5563]">
                Review selected SKUs, adjust requested quantities, and generate one structured WhatsApp quotation brief for sales.
              </p>
            </div>

            <div className="mt-8 grid gap-8 lg:grid-cols-12">
              {/* Selected Items Table */}
              <div className="lg:col-span-7">
                <div className="rounded-lg border border-[#DCE2EA] bg-[#F8FAFC]">
                  <div className="flex items-center justify-between border-b border-[#DCE2EA] px-5 py-3.5">
                    <h3 className="font-display text-base font-bold text-[#111827]">
                      Shortlisted Line Items
                    </h3>
                    <span className="font-mono text-xs font-bold text-[#1D4ED8]">
                      {totalLineCount} SKUs / {totalUnitCount} Total Units
                    </span>
                  </div>

                  {selectedItems.length === 0 ? (
                    <div className="p-8 text-center">
                      <Package size={28} className="mx-auto text-[#9CA3AF]" aria-hidden="true" />
                      <p className="mt-2 text-sm font-bold text-[#111827]">Your RFQ list is empty.</p>
                      <p className="mt-1 text-xs text-[#4B5563]">
                        Add one or more components from the catalog above to build a quotation brief.
                      </p>
                      <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
                        <a
                          href="#catalog-workspace"
                          className="inline-flex min-h-11 items-center rounded-md bg-[#1D4ED8] px-4 text-xs font-bold text-white hover:bg-[#1E40AF]"
                        >
                          Explore Products
                        </a>
                        <button
                          type="button"
                          onClick={loadSampleRfq}
                          data-testid="prima-load-sample"
                          className="inline-flex min-h-11 items-center rounded-md border border-[#CBD5E1] bg-white px-4 text-xs font-bold text-[#111827] hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
                        >
                          Load Sample RFQ (2 SKUs)
                        </button>
                      </div>
                    </div>
                  ) : (
                    <ul className="divide-y divide-[#DCE2EA] bg-white">
                      {selectedItems.map((item) => (
                        <li
                          key={item.sku}
                          className="flex flex-col justify-between gap-3 px-5 py-4 sm:flex-row sm:items-center"
                        >
                          <div className="min-w-0">
                            <span className="font-mono text-xs font-bold text-[#1D4ED8]">{item.sku}</span>
                            <p className="text-sm font-bold text-[#111827]">{item.name}</p>
                            <p className="text-xs text-[#4B5563]">
                              {item.moq} · {item.unit}
                            </p>
                          </div>

                          <div className="flex shrink-0 items-center gap-2">
                            <button
                              type="button"
                              onClick={() => adjustQty(item.sku, -1)}
                              aria-label={`Decrease ${item.sku}`}
                              className="grid size-11 place-items-center rounded-md border border-[#CBD5E1] bg-white text-[#111827] hover:border-[#1D4ED8]"
                            >
                              <Minus size={14} weight="bold" aria-hidden="true" />
                            </button>
                            <input
                              type="number"
                              min={1}
                              max={9999}
                              aria-label={`Quantity for ${item.name}`}
                              value={item.qty}
                              onChange={(e) => setExactQty(item.sku, e.target.value)}
                              className="min-h-11 w-16 rounded-md border border-[#CBD5E1] bg-[#F8FAFC] text-center font-mono text-xs font-bold tabular-nums text-[#111827]"
                            />
                            <button
                              type="button"
                              onClick={() => adjustQty(item.sku, 1)}
                              aria-label={`Increase ${item.sku}`}
                              className="grid size-11 place-items-center rounded-md border border-[#CBD5E1] bg-white text-[#111827] hover:border-[#1D4ED8]"
                            >
                              <Plus size={14} weight="bold" aria-hidden="true" />
                            </button>
                            <button
                              type="button"
                              onClick={() => adjustQty(item.sku, -item.qty)}
                              aria-label={`Remove ${item.name}`}
                              className="grid size-11 place-items-center rounded-md text-[#6B7280] hover:bg-[#FEF2F2] hover:text-[#B91C1C]"
                            >
                              <Trash size={16} aria-hidden="true" />
                            </button>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              {/* Buyer Form & WhatsApp Dispatch */}
              <div className="lg:col-span-5">
                <form
                  onSubmit={handleRfqSubmit}
                  noValidate
                  className="rounded-lg border border-[#DCE2EA] bg-[#F8FAFC] p-6"
                >
                  <h3 className="font-display text-lg font-bold text-[#111827]">
                    Buyer &amp; Quotation Details
                  </h3>
                  <p className="mt-1 text-xs text-[#4B5563]">
                    Opens WhatsApp with your structured SKU list so you can review and press Send.
                  </p>

                  {formError && (
                    <p
                      role="alert"
                      className="mt-4 rounded-md border border-[#FECACA] bg-[#FEF2F2] px-3.5 py-2.5 text-xs font-semibold text-[#991B1B]"
                    >
                      {formError}
                    </p>
                  )}

                  <div className="mt-4 space-y-4">
                    <div>
                      <label htmlFor="prima-buyer" className="block text-xs font-bold text-[#111827]">
                        Buyer Name <span className="text-[#1D4ED8]">*</span>
                      </label>
                      <input
                        id="prima-buyer"
                        type="text"
                        required
                        value={buyerName}
                        onChange={(e) => setBuyerName(e.target.value)}
                        placeholder="e.g., Daniel Tan"
                        className="mt-1.5 min-h-11 w-full rounded-md border border-[#CBD5E1] bg-white px-3.5 text-sm text-[#111827]"
                      />
                    </div>

                    <div>
                      <label htmlFor="prima-company" className="block text-xs font-bold text-[#111827]">
                        Company Name <span className="font-normal text-[#4B5563]">(Optional)</span>
                      </label>
                      <input
                        id="prima-company"
                        type="text"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        placeholder="e.g., Pacific Civil Works"
                        className="mt-1.5 min-h-11 w-full rounded-md border border-[#CBD5E1] bg-white px-3.5 text-sm text-[#111827]"
                      />
                    </div>

                    <div>
                      <label htmlFor="prima-note" className="block text-xs font-bold text-[#111827]">
                        Inquiry Message / Delivery Notes
                      </label>
                      <textarea
                        id="prima-note"
                        rows={3}
                        value={inquiryNote}
                        onChange={(e) => setInquiryNote(e.target.value)}
                        placeholder="Target delivery site, voltage/material alternatives, or quote deadline..."
                        className="mt-1.5 w-full rounded-md border border-[#CBD5E1] bg-white p-3 text-sm text-[#111827]"
                      />
                    </div>
                  </div>

                  <p className="mt-4 text-xs leading-relaxed text-[#4B5563]">
                    Your RFQ details will open in WhatsApp. Review the formatted summary and press <strong>Send</strong> yourself. Nothing is paid or submitted automatically.
                  </p>

                  <div className="mt-4 flex flex-col gap-2.5">
                    <button
                      type="submit"
                      className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-[#1D4ED8] px-5 text-sm font-bold text-white transition-base hover:bg-[#1E40AF]"
                    >
                      <WhatsappLogo size={18} weight="bold" aria-hidden="true" />
                      Send RFQ via WhatsApp
                    </button>
                    <button
                      type="button"
                      onClick={handleCopyBrief}
                      className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-md border border-[#CBD5E1] bg-white px-4 text-xs font-bold text-[#111827] hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
                    >
                      {copied ? (
                        <Check size={15} weight="bold" aria-hidden="true" />
                      ) : (
                        <Copy size={15} weight="bold" aria-hidden="true" />
                      )}
                      {copied ? 'RFQ Brief Copied' : 'Copy RFQ Brief'}
                    </button>
                  </div>

                  {preparedBrief && (
                    <div
                      role="region"
                      aria-label="Prepared Prima RFQ Brief"
                      className="mt-4 rounded-md border border-[#BFDBFE] bg-white p-3.5"
                    >
                      <p className="text-xs font-bold text-[#1D4ED8]">
                        RFQ Brief Ready to Review in WhatsApp
                      </p>
                      <pre className="mt-2 max-h-48 overflow-y-auto whitespace-pre-wrap break-words font-mono text-[11px] leading-relaxed text-[#111827]">
                        {preparedBrief}
                      </pre>
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* 9. SUPPLIER CAPABILITY & DISTRIBUTION */}
        <section id="distribution" className="border-b border-[#DCE2EA] bg-[#F3F5F8] py-14">
          <div className="mx-auto grid max-w-[82rem] gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-lg border border-[#DCE2EA] bg-white">
                <img
                  src="/images/demos/en-prima/dispatch-logistics.webp"
                  alt="Palletized industrial cartons loaded at a B2B distribution dock"
                  width={1000}
                  height={625}
                  decoding="sync"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-7">
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl">
                Consolidated B2B Fulfillment &amp; Packing Standards
              </h2>
              <p className="mt-2.5 max-w-[58ch] text-sm leading-relaxed text-[#4B5563]">
                Structured for purchasing officers sourcing multi-category MRO and project materials under a single written quotation.
              </p>

              <dl className="mt-6 grid gap-4 border-t border-[#DCE2EA] pt-5 sm:grid-cols-2">
                <div className="flex items-start gap-3">
                  <Truck size={20} weight="duotone" className="mt-0.5 shrink-0 text-[#1D4ED8]" aria-hidden="true" />
                  <div>
                    <dt className="text-sm font-bold text-[#111827]">Palletized Industrial Dispatch</dt>
                    <dd className="mt-1 text-xs leading-relaxed text-[#4B5563]">
                      Multi-SKU orders packed with itemized SKU labels and packing lists for warehouse receiving teams.
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <ClipboardText size={20} weight="duotone" className="mt-0.5 shrink-0 text-[#1D4ED8]" aria-hidden="true" />
                  <div>
                    <dt className="text-sm font-bold text-[#111827]">Written Quotation &amp; Lead Times</dt>
                    <dd className="mt-1 text-xs leading-relaxed text-[#4B5563]">
                      Stock availability, unit pricing, and dispatch schedules are confirmed manually per formal quote rather than assumed online.
                    </dd>
                  </div>
                </div>
              </dl>
            </div>
          </div>
        </section>

        {/* 10. FINAL QUOTATION CTA */}
        <section className="bg-[#111827] py-14 text-white">
          <div className="mx-auto flex max-w-[82rem] flex-col justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
            <div className="max-w-2xl">
              <h2 className="font-display text-2xl font-bold tracking-tight sm:text-4xl">
                Need a searchable B2B catalog structured like this for your supply business?
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#CBD5E1]">
                Built by Web by Aga with up to 25 SKUs, category filters, technical spec sheets, and WhatsApp RFQ routing starting at $1,099.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href="#rfq-builder"
                className="inline-flex min-h-12 items-center gap-2 rounded-md bg-[#1D4ED8] px-6 text-sm font-bold text-white hover:bg-[#2563EB]"
              >
                Build an RFQ List
              </a>
              <Link
                to="/en/inquiry?service=industrial-product-catalogs"
                className="inline-flex min-h-12 items-center gap-2 rounded-md border border-white/25 px-6 text-sm font-semibold text-white hover:border-white"
              >
                Request Catalog Quote
                <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* INDEPENDENT PRIMA FOOTER */}
      <DemoProofSection config={demoConversion['en-industrial-catalog']} />

      <footer className="border-t border-[#1F2937] bg-[#0B111C] py-8 text-xs text-[#9CA3AF]">
        <div className="mx-auto flex max-w-[82rem] flex-col justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p className="font-semibold text-white">PRIMA INDUSTRIAL SUPPLY</p>
          <p className="max-w-2xl leading-relaxed">
            Concept Website · Illustrative Sample Data. Brand name, SKU codes, technical specifications, and fulfillment workflows are illustrative examples created by Web by Aga.
          </p>
        </div>
      </footer>

      {/* 6. PRODUCT SPECIFICATION QUICK-VIEW MODAL */}
      {quickViewProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="prima-spec-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/70 p-4 backdrop-blur-xs"
          onClick={() => setQuickViewSku(null)}
        >
          <div
            className="max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-lg border border-[#DCE2EA] bg-white p-6 shadow-float"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#E5E7EB] pb-4">
              <div>
                <p className="font-mono text-xs font-bold text-[#1D4ED8]">
                  {quickViewProduct.sku} · {quickViewProduct.category}
                </p>
                <h2 id="prima-spec-title" className="font-display mt-1 text-xl font-bold text-[#111827]">
                  {quickViewProduct.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setQuickViewSku(null)}
                aria-label="Close specification sheet"
                className="grid size-11 shrink-0 place-items-center rounded-md border border-[#DCE2EA] text-[#374151] hover:bg-[#F3F5F8]"
              >
                <X size={18} weight="bold" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5 grid gap-5 sm:grid-cols-12">
              <div className="sm:col-span-5">
                <img
                  src={quickViewProduct.image}
                  alt={quickViewProduct.imageAlt}
                  width={800}
                  height={600}
                  className="aspect-[4/3] w-full rounded-md border border-[#E5E7EB] object-cover"
                />
                <p className="mt-2.5 text-xs leading-relaxed text-[#4B5563]">
                  {quickViewProduct.specSummary}
                </p>
              </div>
              <div className="sm:col-span-7">
                <table className="w-full border-collapse text-xs">
                  <tbody className="divide-y divide-[#E5E7EB]">
                    {quickViewProduct.specs.map((row) => (
                      <tr key={row.label}>
                        <th className="py-2 pr-3 text-left font-semibold text-[#4B5563]">{row.label}</th>
                        <td className="py-2 font-mono font-semibold text-[#111827]">{row.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E7EB] pt-4">
              <button
                type="button"
                onClick={() => downloadProductSpec(quickViewProduct)}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-md border border-[#CBD5E1] px-4 text-xs font-bold text-[#111827] hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
              >
                <DownloadSimple size={15} weight="bold" aria-hidden="true" />
                Download Spec (.txt)
              </button>
              <button
                type="button"
                onClick={() => {
                  adjustQty(quickViewProduct.sku, 1);
                  setQuickViewSku(null);
                }}
                className="inline-flex min-h-11 items-center gap-2 rounded-md bg-[#1D4ED8] px-5 text-xs font-bold text-white hover:bg-[#1E40AF]"
              >
                <Plus size={14} weight="bold" aria-hidden="true" />
                Add to RFQ List
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
