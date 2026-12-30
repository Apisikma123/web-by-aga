import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CalendarBlank,
  Check,
  CheckCircle,
  Copy,
  Eye,
  MapPin,
  ShieldCheck,
  Truck,
  WhatsappLogo,
  X,
} from '@phosphor-icons/react';
import { Link } from 'react-router-dom';
import { DemoProofSection, DemoTopCallStrip } from '../../../components/ui/DemoConversionKit';
import { EnDemoBar } from '../../../components/ui/EnDemoBar';
import { demoConversion } from '../../../data/demoConversion';
import { buildWhatsAppUrl } from '../../../config/site';

type FleetCategory = 'All' | 'Excavators' | 'Forklifts' | 'Cranes' | 'Loaders';
type CapacityClass = 'All' | 'Compact (Under 10T)' | 'Medium (10T-20T)' | 'Heavy Lift (20T+)';

interface FleetMachine {
  readonly id: string;
  readonly category: Exclude<FleetCategory, 'All'>;
  readonly capacityClass: Exclude<CapacityClass, 'All'>;
  readonly badgeSpec: string;
  readonly model: string;
  readonly image: string;
  readonly imageAlt: string;
  readonly headlineSpec: string;
  readonly minTerm: string;
  readonly mobilizationNote: string;
  readonly application: string;
  readonly specs: readonly { readonly label: string; readonly value: string }[];
}

const categories: readonly FleetCategory[] = ['All', 'Excavators', 'Forklifts', 'Cranes', 'Loaders'];
const capacityClasses: readonly CapacityClass[] = [
  'All',
  'Compact (Under 10T)',
  'Medium (10T-20T)',
  'Heavy Lift (20T+)',
];

const fleetMachines: readonly FleetMachine[] = [
  {
    id: 'APX-EX20',
    category: 'Excavators',
    capacityClass: 'Medium (10T-20T)',
    badgeSpec: '20 TON CLASS',
    model: 'Crawler Hydraulic Excavator (20-Ton Class)',
    image: '/images/demos/en-apex/unit-excavator.webp',
    imageAlt: 'Yellow 20-ton crawler hydraulic excavator parked on concrete equipment yard',
    headlineSpec: '0.9 m3 general bucket · ~6.6 m dig depth · Steel track undercarriage',
    minTerm: 'Min. 50 hours or monthly',
    mobilizationNote: 'Lowbed trailer transport required',
    application: 'Site cut-and-fill earthworks, industrial foundation trenches, and bulk excavation.',
    specs: [
      { label: 'Operating Weight', value: 'Approx. 20,200 kg (Illustrative)' },
      { label: 'Bucket Capacity', value: '0.85 to 0.95 m3' },
      { label: 'Max Digging Depth', value: 'Approx. 6.6 m' },
      { label: 'Engine Output', value: 'Diesel Tier-compliant hydraulic power' },
      { label: 'Minimum Hire Term', value: '50 operating hours or monthly contract' },
      { label: 'Transport / Mobilization', value: 'Lowbed truck delivery & retrieval' },
    ],
  },
  {
    id: 'APX-EX08',
    category: 'Excavators',
    capacityClass: 'Compact (Under 10T)',
    badgeSpec: '8 TON CLASS',
    model: 'Compact Utility Excavator (8-Ton Class)',
    image: '/images/demos/en-apex/unit-excavator.webp',
    imageAlt: 'Compact hydraulic excavator prepared for utility and urban trenching work',
    headlineSpec: '0.28 m3 bucket · ~4.1 m dig depth · Tight tail-swing profile',
    minTerm: 'Min. 3 shifts (24 hrs)',
    mobilizationNote: 'Standard flatbed or self-loader truck',
    application: 'Drainage corridors, utility cable trenching, and confined industrial sites.',
    specs: [
      { label: 'Operating Weight', value: 'Approx. 7,800 kg (Illustrative)' },
      { label: 'Bucket Capacity', value: '0.28 m3' },
      { label: 'Max Digging Depth', value: 'Approx. 4.1 m' },
      { label: 'Blade Attachment', value: 'Front backfill dozer blade' },
      { label: 'Minimum Hire Term', value: '3 shifts (8 hrs/shift)' },
      { label: 'Transport / Mobilization', value: 'Self-loader truck access' },
    ],
  },
  {
    id: 'APX-FL05',
    category: 'Forklifts',
    capacityClass: 'Compact (Under 10T)',
    badgeSpec: '5 TON LIFT',
    model: 'Diesel Counterbalance Forklift (3 to 5 Ton)',
    image: '/images/demos/en-apex/unit-forklift.webp',
    imageAlt: 'Industrial diesel counterbalance forklift stationed at commercial rental yard',
    headlineSpec: '3.0 to 4.5 m duplex mast · Pneumatic tires · Industrial pallet forks',
    minTerm: 'Daily or weekly hire',
    mobilizationNote: 'Self-loader ramp mobilization',
    application: 'Container stripping, steel bundle unloading, and warehouse staging yards.',
    specs: [
      { label: 'Rated Lift Capacity', value: '3,000 kg to 5,000 kg at 500 mm load center' },
      { label: 'Max Fork Lift Height', value: '3.0 m / 4.5 m mast options' },
      { label: 'Fuel Type', value: 'Industrial Diesel' },
      { label: 'Fork Length', value: '1,220 mm standard (extensions on request)' },
      { label: 'Minimum Hire Term', value: 'Daily (8 hrs) or weekly block' },
      { label: 'Operator Option', value: 'Experienced operator or client-operated' },
    ],
  },
  {
    id: 'APX-CR25',
    category: 'Cranes',
    capacityClass: 'Heavy Lift (20T+)',
    badgeSpec: '25 TON CRANE',
    model: 'Mobile Telescopic Truck Crane (25-Ton Class)',
    image: '/images/demos/en-apex/unit-crane.webp',
    imageAlt: 'Yellow 25-ton mobile telescopic truck crane ready for site lifting operations',
    headlineSpec: '~30 m telescopic main boom · Outrigger stabilization · Rigging crew option',
    minTerm: 'Min. 1 shift + mob/demob',
    mobilizationNote: 'Road-legal self-propelled transit',
    application: 'Steel frame erection, chiller/generator rooftop placement, and heavy rigging.',
    specs: [
      { label: 'Max Lifting Capacity', value: '25 Metric Tons (radius dependent)' },
      { label: 'Main Boom Length', value: 'Approx. 30 m telescopic steel boom' },
      { label: 'Outrigger Span', value: 'Hydraulic H-type stabilizers' },
      { label: 'Safety Devices', value: 'Load moment indicator & anti-two-block check' },
      { label: 'Minimum Hire Term', value: '1 full shift (8 hrs) plus mobilization' },
      { label: 'Operator Requirement', value: 'Supplied with dedicated crane operator' },
    ],
  },
  {
    id: 'APX-WL11',
    category: 'Loaders',
    capacityClass: 'Medium (10T-20T)',
    badgeSpec: '1.8 m3 BUCKET',
    model: 'Articulated Wheel Loader (10.5-Ton Class)',
    image: '/images/demos/en-apex/yard-mobilization.webp',
    imageAlt: 'Heavy earthmoving fleet staged on concrete mobilization yard',
    headlineSpec: '1.8 m3 rock/aggregate bucket · ~2.9 m dump height · Articulated steering',
    minTerm: 'Weekly or monthly hire',
    mobilizationNote: 'Lowbed trailer transport required',
    application: 'Batching plant aggregate feeding, quarry stockpile loading, and yard clearing.',
    specs: [
      { label: 'Operating Weight', value: 'Approx. 10,500 kg (Illustrative)' },
      { label: 'Bucket Volume', value: '1.8 m3 general aggregate bucket' },
      { label: 'Dump Clearance', value: 'Approx. 2.9 m at 45 degrees' },
      { label: 'Drivetrain', value: '4WD articulated frame' },
      { label: 'Minimum Hire Term', value: 'Weekly or monthly project hire' },
      { label: 'Transport / Mobilization', value: 'Lowbed transport to project yard' },
    ],
  },
];

const hireDurations = [
  {
    tier: 'Daily / Shift Hire',
    basis: '1 to 5 Shifts (8 hrs/shift)',
    bestFor: 'Short-term rigging lifts, container unloading, or urgent trenching.',
    pricingNotes: 'Quoted per shift plus round-trip mobilization; operator & fuel options itemized clearly.',
  },
  {
    tier: 'Weekly Project Hire',
    basis: '6 to 24 Operating Days',
    bestFor: 'Mid-length civil prep, warehouse turnarounds, and steel erection phases.',
    pricingNotes: 'Reduced daily machine rate compared to single-shift hire; preventive field servicing scheduled.',
  },
  {
    tier: 'Monthly Contract Hire',
    basis: '200-Hour Monthly Allocation',
    bestFor: 'Continuous earthworks, infrastructure sites, and industrial facility operations.',
    pricingNotes: 'Lowest effective machine rate; written contract sets overtime rates, fuel scope, and site security.',
  },
] as const;

const projectApplications = [
  {
    title: 'Civil Earthworks & Site Grading',
    detail: 'Bulk excavation, cut-and-fill leveling, drainage channels, and foundation trenching for commercial pads.',
  },
  {
    title: 'Warehouse & Port Handling',
    detail: 'Heavy pallet staging, steel coil transfers, and container unloading with 3-ton to 5-ton forklifts.',
  },
  {
    title: 'Steel Erection & Mechanical Lifting',
    detail: 'Controlled crane hoisting for roof trusses, HVAC chillers, backup generators, and prefabricated panels.',
  },
  {
    title: 'Aggregate Yard & Batching Supply',
    detail: 'Continuous loading of sand, gravel, and crushed stone into hoppers and haul dump trucks.',
  },
] as const;

export default function EnEquipmentRentalDemo() {
  const [category, setCategory] = useState<FleetCategory>('All');
  const [capacityClass, setCapacityClass] = useState<CapacityClass>('All');
  const [specMachineId, setSpecMachineId] = useState<string | null>(null);

  const [selectedUnit, setSelectedUnit] = useState<string>(fleetMachines[0]?.model ?? '');
  const [contactName, setContactName] = useState('');
  const [projectLocation, setProjectLocation] = useState('');
  const [duration, setDuration] = useState('Weekly Project Hire (1 Week)');
  const [startDate, setStartDate] = useState('');
  const [operatorOption, setOperatorOption] = useState('With dedicated operator');
  const [mobilizationOption, setMobilizationOption] = useState('Include lowbed mobilization to site');
  const [formError, setFormError] = useState('');
  const [preparedBrief, setPreparedBrief] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const specMachine = useMemo(
    () => fleetMachines.find((m) => m.id === specMachineId) ?? null,
    [specMachineId]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSpecMachineId(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const visibleMachines = useMemo(
    () =>
      fleetMachines.filter((m) => {
        const catOk = category === 'All' || m.category === category;
        const capOk = capacityClass === 'All' || m.capacityClass === capacityClass;
        return catOk && capOk;
      }),
    [category, capacityClass]
  );

  const selectUnitForInquiry = (modelName: string) => {
    setSelectedUnit(modelName);
    setSpecMachineId(null);
    setPreparedBrief(null);
    document.getElementById('availability-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  const buildAvailabilityMessage = () => {
    const lines = [
      'FLEET AVAILABILITY REQUEST: APEX HEAVY FLEET RENTAL (CONCEPT DEMO)',
      '----------------------------------------',
      `Contact Name: ${contactName.trim()}`,
      `Equipment Unit: ${selectedUnit}`,
      `Project Location: ${projectLocation.trim()}`,
      `Rental Duration: ${duration}`,
      `Expected Start Date: ${startDate || 'Flexible / To be confirmed'}`,
      `Operator Requirement: ${operatorOption}`,
      `Mobilization Requirement: ${mobilizationOption}`,
      '',
      'Note: Requesting manual availability confirmation and written hire quotation.',
    ];
    return lines.join('\n');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setCopied(false);

    if (contactName.trim().length < 2) {
      setFormError('Please enter your contact name (at least 2 characters).');
      return;
    }
    if (projectLocation.trim().length < 3) {
      setFormError('Please enter the project site city or industrial zone.');
      return;
    }

    setFormError('');
    const brief = buildAvailabilityMessage();
    setPreparedBrief(brief);

    const waUrl = buildWhatsAppUrl(brief);
    if (waUrl && typeof window !== 'undefined') {
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    }
  };

  const handleCopy = async () => {
    if (contactName.trim().length < 2 || projectLocation.trim().length < 3) {
      setFormError('Enter contact name and project location before copying the availability brief.');
      return;
    }
    setFormError('');
    const brief = preparedBrief ?? buildAvailabilityMessage();
    setPreparedBrief(brief);
    try {
      await navigator.clipboard.writeText(brief);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="min-h-[100dvh] bg-[#F5F5F3] text-[#121417]">
      <EnDemoBar
        title="Apex Heavy Fleet Rental"
        servicePath="/en/services/equipment-rental-websites"
        serviceSlug="equipment-rental-websites"
        tone="apex"
      />
      <DemoTopCallStrip config={demoConversion['en-equipment-rental']} />

      {/* INDEPENDENT APEX HEAVY INDUSTRIAL HEADER */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#121417]/95 text-white backdrop-blur-sm">
        <div className="mx-auto flex max-w-[82rem] items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <a href="#apex-top" className="inline-flex min-h-11 items-center gap-3">
            <span className="grid size-9 place-items-center bg-[#F5B81D] font-archivo text-sm font-black text-[#121417]">
              AX
            </span>
            <span className="leading-tight">
              <span className="block font-archivo text-sm font-extrabold uppercase tracking-wider text-white sm:text-base">
                APEX FLEET
              </span>
              <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F5B81D]">
                Heavy Equipment Rental
              </span>
            </span>
          </a>

          <nav aria-label="Apex Fleet navigation" className="hidden items-center gap-6 text-xs font-bold uppercase tracking-wider text-white/80 lg:flex">
            <a href="#equipment-finder" className="inline-flex min-h-11 items-center hover:text-[#F5B81D]">
              Equipment
            </a>
            <a href="#rental-terms" className="inline-flex min-h-11 items-center hover:text-[#F5B81D]">
              Hire Terms
            </a>
            <a href="#mobilization" className="inline-flex min-h-11 items-center hover:text-[#F5B81D]">
              Mobilization
            </a>
            <a href="#requirements" className="inline-flex min-h-11 items-center hover:text-[#F5B81D]">
              Requirements
            </a>
          </nav>

          <a
            href="#availability-form"
            className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap bg-[#F5B81D] px-4 text-xs font-extrabold uppercase tracking-wide text-[#121417] transition-base hover:bg-[#E0A30B]"
          >
            Check Availability
            <ArrowRight size={14} weight="bold" aria-hidden="true" />
          </a>
        </div>
      </header>

      <main id="apex-top">
        {/* 1. CINEMATIC MACHINERY HERO (ESCALAR-INSPIRED HIGH-CONTRAST INDUSTRIAL) */}
        <section className="relative overflow-hidden bg-[#121417] text-white">
          <div className="absolute inset-0">
            <img
              src="/images/demos/en-apex/hero-fleet.webp"
              alt="Yellow hydraulic excavator, industrial forklift, and 25-ton mobile crane parked on an industrial equipment yard"
              width={1280}
              height={720}
              fetchPriority="high"
              decoding="sync"
              className="h-full w-full object-cover object-center opacity-55"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0E1013] via-[#0E1013]/88 to-[#0E1013]/35" />
          </div>

          <div className="relative mx-auto max-w-[82rem] px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="max-w-2xl">
              <h1 className="font-archivo text-balance text-4xl font-black uppercase leading-[1.02] tracking-[-0.02em] text-white sm:text-6xl">
                Site work stalled waiting on equipment? Ready to mobilize today.
              </h1>
              <p className="mt-5 max-w-[52ch] text-sm leading-relaxed text-white/85 sm:text-base">
                Excavators, mobile cranes, forklifts, and wheel loaders with transparent operating specs, lowbed mobilization options, and direct dispatch availability checks.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#availability-form"
                  className="inline-flex min-h-12 items-center gap-2 whitespace-nowrap bg-[#F5B81D] px-7 text-sm font-extrabold uppercase tracking-wide text-[#121417] transition-base hover:bg-[#E0A30B]"
                >
                  Check Rental Availability
                  <ArrowRight size={16} weight="bold" aria-hidden="true" />
                </a>
                <a
                  href="#equipment-finder"
                  className="inline-flex min-h-12 items-center gap-2 whitespace-nowrap border border-white/35 bg-[#121417]/60 px-6 text-sm font-bold uppercase tracking-wide text-white transition-base hover:border-[#F5B81D] hover:text-[#F5B81D]"
                >
                  Explore Equipment
                </a>
              </div>
            </div>
          </div>

          {/* SIGNATURE SAFETY-YELLOW OPERATIONAL CAPABILITY BAND (ZERO FAKE LOGOS) */}
          <div className="relative border-t border-[#121417]/20 bg-[#F5B81D] text-[#121417]">
            <div className="mx-auto grid max-w-[82rem] grid-cols-2 divide-y divide-[#121417]/15 px-4 sm:px-6 lg:grid-cols-4 lg:divide-x lg:divide-y-0 lg:px-8">
              <div className="py-4 lg:px-5 lg:first:pl-0">
                <p className="font-archivo text-lg font-black uppercase tracking-tight">7T to 25T</p>
                <p className="text-xs font-semibold">Excavator, Crane &amp; Loader Fleet</p>
              </div>
              <div className="py-4 pl-4 lg:px-5">
                <p className="font-archivo text-lg font-black uppercase tracking-tight">Shift to Monthly</p>
                <p className="text-xs font-semibold">Flexible Project Hire Terms</p>
              </div>
              <div className="py-4 lg:px-5">
                <p className="font-archivo text-lg font-black uppercase tracking-tight">Lowbed Transit</p>
                <p className="text-xs font-semibold">Coordinated Site Mobilization</p>
              </div>
              <div className="py-4 pl-4 lg:px-5">
                <p className="font-archivo text-lg font-black uppercase tracking-tight">Manual Dispatch</p>
                <p className="text-xs font-semibold">Verified Unit Allocation &amp; Quote</p>
              </div>
            </div>
          </div>
        </section>

        {/* 2 & 3. INTERACTIVE EQUIPMENT FINDER & FLEET CATEGORIES */}
        <section id="equipment-finder" className="border-b border-[#DCDCD8] bg-[#1C2026] py-8 text-white">
          <div className="mx-auto max-w-[82rem] px-4 sm:px-6 lg:px-8">
            <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#F5B81D]">
                  Filter by Equipment Category
                </p>
                <div role="tablist" aria-label="Filter equipment categories" className="mt-2.5 flex flex-wrap gap-2">
                  {categories.map((cat) => {
                    const active = category === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setCategory(cat)}
                        className={`min-h-11 px-4 text-xs font-bold uppercase tracking-wider transition-base ${
                          active
                            ? 'bg-[#F5B81D] text-[#121417]'
                            : 'border border-white/20 bg-white/5 text-white/85 hover:border-[#F5B81D]'
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-5">
                <label
                  htmlFor="apex-capacity-filter"
                  className="block font-mono text-xs font-bold uppercase tracking-wider text-white/75"
                >
                  Capacity / Duty Class
                </label>
                <select
                  id="apex-capacity-filter"
                  value={capacityClass}
                  onChange={(e) => setCapacityClass(e.target.value as CapacityClass)}
                  className="mt-2.5 min-h-11 w-full border border-white/25 bg-[#121417] px-3.5 text-sm font-semibold text-white"
                >
                  {capacityClasses.map((cls) => (
                    <option key={cls} value={cls}>
                      {cls === 'All' ? 'All Capacity Classes' : cls}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </section>

        {/* 4. FEATURED MACHINES & FLEET SHOWCASE */}
        <section className="border-b border-[#DCDCD8] bg-[#F5F5F3] py-14">
          <div className="mx-auto max-w-[82rem] px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="font-archivo text-3xl font-black uppercase tracking-tight text-[#121417] sm:text-4xl">
                  Fleet Lineup &amp; Operating Capacities
                </h2>
                <p className="mt-1.5 text-sm text-[#4B5058]">
                  Showing {visibleMachines.length} of {fleetMachines.length} illustrative machines. Select any unit to inspect technical specs or check dispatch availability.
                </p>
              </div>
              {(category !== 'All' || capacityClass !== 'All') && (
                <button
                  type="button"
                  onClick={() => {
                    setCategory('All');
                    setCapacityClass('All');
                  }}
                  className="inline-flex min-h-11 items-center border border-[#121417] px-4 text-xs font-bold uppercase tracking-wide text-[#121417] hover:bg-[#121417] hover:text-white"
                >
                  Reset Fleet Filter
                </button>
              )}
            </div>

            {visibleMachines.length === 0 ? (
              <div className="mt-8 border border-dashed border-[#B9BCC2] bg-white p-10 text-center">
                <p className="font-archivo text-lg font-bold uppercase text-[#121417]">
                  No units match this category and capacity combination.
                </p>
                <p className="mt-1 text-sm text-[#4B5058]">
                  Reset filters to view all excavators, forklifts, cranes, and loaders.
                </p>
              </div>
            ) : (
              <div className="mt-8 space-y-6">
                {visibleMachines.map((unit) => {
                  const isSelected = selectedUnit === unit.model;
                  return (
                    <article
                      key={unit.id}
                      className={`grid overflow-hidden border bg-white lg:grid-cols-12 ${
                        isSelected ? 'border-[#121417] ring-2 ring-[#F5B81D]' : 'border-[#D4D6DA]'
                      }`}
                    >
                      <div className="relative bg-[#121417] lg:col-span-5">
                        <img
                          src={unit.image}
                          alt={unit.imageAlt}
                          width={800}
                          height={600}
                          decoding="sync"
                          className="aspect-[4/3] h-full w-full object-cover"
                        />
                      </div>

                      <div className="flex flex-col justify-between p-6 lg:col-span-7">
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E7EB] pb-3">
                            <div className="flex items-center gap-2.5">
                              <span className="bg-[#121417] px-2.5 py-1 font-mono text-xs font-bold text-[#F5B81D]">
                                {unit.badgeSpec}
                              </span>
                              <span className="font-mono text-xs font-semibold text-[#4B5058]">
                                {unit.id} · {unit.category}
                              </span>
                            </div>
                            <span className="text-xs font-bold text-[#121417]">{unit.minTerm}</span>
                          </div>

                          <h3 className="font-archivo mt-4 text-xl font-black uppercase tracking-tight text-[#121417] sm:text-2xl">
                            {unit.model}
                          </h3>
                          <p className="mt-2 font-mono text-xs font-semibold text-[#121417] sm:text-[13px]">
                            {unit.headlineSpec}
                          </p>
                          <p className="mt-2.5 text-sm leading-relaxed text-[#4B5058]">
                            {unit.application}
                          </p>

                          <div className="mt-4 grid gap-3 border-t border-[#E5E7EB] pt-3.5 text-xs sm:grid-cols-2">
                            <div>
                              <span className="block font-mono uppercase text-[#6B7280]">Duty Class</span>
                              <span className="font-bold text-[#121417]">{unit.capacityClass}</span>
                            </div>
                            <div>
                              <span className="block font-mono uppercase text-[#6B7280]">Mobilization</span>
                              <span className="font-bold text-[#121417]">{unit.mobilizationNote}</span>
                            </div>
                          </div>
                        </div>

                        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#E5E7EB] pt-4">
                          <button
                            type="button"
                            onClick={() => selectUnitForInquiry(unit.model)}
                            className="inline-flex min-h-11 items-center gap-2 bg-[#F5B81D] px-5 text-xs font-extrabold uppercase tracking-wide text-[#121417] transition-base hover:bg-[#E0A30B]"
                          >
                            {isSelected ? 'Unit Selected for Inquiry' : 'Select Unit for Inquiry'}
                            <ArrowRight size={14} weight="bold" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setSpecMachineId(unit.id)}
                            className="inline-flex min-h-11 items-center gap-1.5 border border-[#121417] bg-white px-4 text-xs font-bold uppercase tracking-wide text-[#121417] hover:bg-[#121417] hover:text-white"
                          >
                            <Eye size={14} weight="bold" aria-hidden="true" />
                            Full Specifications
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* 6. RENTAL DURATION & PRICING STRUCTURE */}
        <section id="rental-terms" className="border-b border-[#DCDCD8] bg-white py-14">
          <div className="mx-auto max-w-[82rem] px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <h2 className="font-archivo text-3xl font-black uppercase tracking-tight text-[#121417] sm:text-4xl">
                Rental Durations &amp; Quotation Structure
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#4B5058]">
                Heavy machinery hire is quoted in writing based on machine tonnage, total operating hours, operator allocation, fuel responsibility, and distance to site. No online deposit payments are collected on this page.
              </p>
            </div>

            <div className="mt-8 overflow-x-auto border border-[#121417]">
              <table className="w-full border-collapse text-left text-xs sm:text-sm">
                <thead>
                  <tr className="bg-[#121417] font-mono text-xs uppercase tracking-wider text-white">
                    <th className="px-5 py-4">Hire Structure</th>
                    <th className="px-5 py-4">Standard Allocation</th>
                    <th className="px-5 py-4">Typical Use Case</th>
                    <th className="px-5 py-4">Quotation Basis</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D4D6DA] bg-white">
                  {hireDurations.map((row) => (
                    <tr key={row.tier}>
                      <td className="px-5 py-4 font-archivo font-bold uppercase text-[#121417]">
                        {row.tier}
                      </td>
                      <td className="px-5 py-4 font-mono font-semibold text-[#121417]">{row.basis}</td>
                      <td className="px-5 py-4 text-[#4B5058]">{row.bestFor}</td>
                      <td className="px-5 py-4 text-[#4B5058]">{row.pricingNotes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* 7. MOBILIZATION & OPERATING AREA */}
        <section id="mobilization" className="border-b border-white/10 bg-[#121417] py-14 text-white">
          <div className="mx-auto grid max-w-[82rem] gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
            <div className="lg:col-span-6">
              <div className="overflow-hidden border border-white/15 bg-[#1C2026]">
                <img
                  src="/images/demos/en-apex/yard-mobilization.webp"
                  alt="Heavy fleet machines staged on an industrial yard prior to lowbed dispatch"
                  width={1000}
                  height={625}
                  decoding="sync"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-6">
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#F5B81D]">
                Mobilization &amp; Operating Coverage
              </p>
              <h2 className="font-archivo mt-2 text-3xl font-black uppercase tracking-tight sm:text-4xl">
                Coordinated Lowbed Transit to Industrial &amp; Civil Sites
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/80">
                Tracked excavators and wheel loaders mobilize via dedicated lowbed trailers, while forklifts deploy by self-loader ramp trucks and mobile cranes transit directly to accessible work zones.
              </p>

              <ul className="mt-6 space-y-3 border-t border-white/15 pt-5 text-sm text-white/90">
                <li className="flex items-start gap-3">
                  <Truck size={18} weight="bold" className="mt-0.5 shrink-0 text-[#F5B81D]" aria-hidden="true" />
                  <span>Mobilization and demobilization costs are itemized upfront per project site distance.</span>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin size={18} weight="bold" className="mt-0.5 shrink-0 text-[#F5B81D]" aria-hidden="true" />
                  <span>Site access width, overhead clearance, and firm unloading ground are verified before dispatch.</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* 8 & 9. PROJECT APPLICATIONS & RENTAL REQUIREMENTS */}
        <section id="requirements" className="border-b border-[#DCDCD8] bg-[#F5F5F3] py-14">
          <div className="mx-auto max-w-[82rem] px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h2 className="font-archivo text-2xl font-black uppercase tracking-tight text-[#121417] sm:text-3xl">
                  Example Project Applications
                </h2>
                <div className="mt-6 divide-y divide-[#D4D6DA] border-y border-[#D4D6DA]">
                  {projectApplications.map((app) => (
                    <div key={app.title} className="py-4">
                      <h3 className="font-archivo text-base font-bold uppercase text-[#121417]">
                        {app.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#4B5058]">{app.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="border border-[#121417] bg-white p-6">
                  <div className="flex items-center gap-2 text-[#121417]">
                    <ShieldCheck size={22} weight="bold" className="text-[#D97706]" aria-hidden="true" />
                    <h2 className="font-archivo text-xl font-black uppercase">
                      Rental &amp; Site Requirements
                    </h2>
                  </div>
                  <ul className="mt-5 space-y-3 text-xs leading-relaxed text-[#374151] sm:text-sm">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle size={17} weight="fill" className="mt-0.5 shrink-0 text-[#121417]" aria-hidden="true" />
                      <span>Clear unloading access and stable ground support for outriggers or trailers.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle size={17} weight="fill" className="mt-0.5 shrink-0 text-[#121417]" aria-hidden="true" />
                      <span>Written confirmation of shift duration, operator option, and fuel supply scope.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle size={17} weight="fill" className="mt-0.5 shrink-0 text-[#121417]" aria-hidden="true" />
                      <span>Overnight site security for multi-day or monthly on-site machine staging.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle size={17} weight="fill" className="mt-0.5 shrink-0 text-[#121417]" aria-hidden="true" />
                      <span>Manual availability verification by dispatch prior to mobilization scheduling.</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 10. AVAILABILITY REQUEST SECTION */}
        <section id="availability-form" className="border-b border-[#DCDCD8] bg-white py-14">
          <div className="mx-auto max-w-[82rem] px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#B45309]">
                  Manual Dispatch Confirmation
                </p>
                <h2 className="font-archivo mt-2 text-3xl font-black uppercase tracking-tight text-[#121417] sm:text-4xl">
                  Check Rental Availability
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#4B5058]">
                  Select your machine class, site location, duration, and target start date. Your structured dispatch inquiry opens in WhatsApp for manual unit verification and a written hire quote.
                </p>

                <div className="mt-6 border-l-4 border-[#F5B81D] bg-[#F5F5F3] p-4 text-xs leading-relaxed text-[#121417]">
                  <strong>Important Dispatch Notice:</strong> Availability is manually confirmed by our yard coordinator. Submitting this inquiry does not lock real-time calendar inventory, confirm a rental booking, or collect online deposit payments.
                </div>

                {preparedBrief && (
                  <div
                    role="region"
                    aria-label="Prepared Apex Availability Brief"
                    className="mt-6 border border-[#121417] bg-[#F5F5F3] p-5"
                  >
                    <p className="font-mono text-xs font-bold uppercase text-[#121417]">
                      Availability Brief Ready to Review in WhatsApp
                    </p>
                    <p className="mt-1 text-xs text-[#4B5058]">
                      Nothing is sent automatically. Review the message in WhatsApp and press Send yourself.
                    </p>
                    <pre className="mt-3 max-h-56 overflow-y-auto whitespace-pre-wrap break-words border border-[#D4D6DA] bg-white p-3.5 font-mono text-[11px] leading-relaxed text-[#121417]">
                      {preparedBrief}
                    </pre>
                  </div>
                )}
              </div>

              <div className="lg:col-span-7">
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="border border-[#121417] bg-[#F5F5F3] p-6 sm:p-8"
                >
                  {formError && (
                    <p
                      role="alert"
                      className="mb-5 border border-[#DC2626] bg-[#FEF2F2] px-4 py-3 text-xs font-bold text-[#991B1B]"
                    >
                      {formError}
                    </p>
                  )}

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label htmlFor="apex-unit" className="block text-xs font-bold uppercase text-[#121417]">
                        Selected Equipment Unit <span className="text-[#B45309]">*</span>
                      </label>
                      <select
                        id="apex-unit"
                        value={selectedUnit}
                        onChange={(e) => setSelectedUnit(e.target.value)}
                        className="mt-1.5 min-h-11 w-full border border-[#B9BCC2] bg-white px-3.5 text-sm font-semibold text-[#121417]"
                      >
                        {fleetMachines.map((m) => (
                          <option key={m.id} value={m.model}>
                            {m.badgeSpec} - {m.model}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="apex-contact" className="block text-xs font-bold uppercase text-[#121417]">
                        Your Name <span className="text-[#B45309]">*</span>
                      </label>
                      <input
                        id="apex-contact"
                        type="text"
                        required
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="e.g., Hendra Wijaya"
                        className="mt-1.5 min-h-11 w-full border border-[#B9BCC2] bg-white px-3.5 text-sm text-[#121417]"
                      />
                    </div>

                    <div>
                      <label htmlFor="apex-location" className="block text-xs font-bold uppercase text-[#121417]">
                        Project Location <span className="text-[#B45309]">*</span>
                      </label>
                      <input
                        id="apex-location"
                        type="text"
                        required
                        value={projectLocation}
                        onChange={(e) => setProjectLocation(e.target.value)}
                        placeholder="e.g., Cikarang Industrial Park"
                        className="mt-1.5 min-h-11 w-full border border-[#B9BCC2] bg-white px-3.5 text-sm text-[#121417]"
                      />
                    </div>

                    <div>
                      <label htmlFor="apex-duration" className="block text-xs font-bold uppercase text-[#121417]">
                        Rental Duration
                      </label>
                      <select
                        id="apex-duration"
                        value={duration}
                        onChange={(e) => setDuration(e.target.value)}
                        className="mt-1.5 min-h-11 w-full border border-[#B9BCC2] bg-white px-3.5 text-sm text-[#121417]"
                      >
                        <option value="Daily / Short Shift (1 to 3 Shifts)">Daily / Short Shift (1 to 3 Shifts)</option>
                        <option value="Weekly Project Hire (1 Week)">Weekly Project Hire (1 Week)</option>
                        <option value="Bi-Weekly Hire (2 Weeks)">Bi-Weekly Hire (2 Weeks)</option>
                        <option value="Monthly Contract Hire (1 Month+)">Monthly Contract Hire (1 Month+)</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="apex-start-date" className="block text-xs font-bold uppercase text-[#121417]">
                        Expected Start Date
                      </label>
                      <div className="relative mt-1.5">
                        <input
                          id="apex-start-date"
                          type="date"
                          value={startDate}
                          onChange={(e) => setStartDate(e.target.value)}
                          className="min-h-11 w-full border border-[#B9BCC2] bg-white px-3.5 text-sm text-[#121417]"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="apex-operator" className="block text-xs font-bold uppercase text-[#121417]">
                        Operator Requirement
                      </label>
                      <select
                        id="apex-operator"
                        value={operatorOption}
                        onChange={(e) => setOperatorOption(e.target.value)}
                        className="mt-1.5 min-h-11 w-full border border-[#B9BCC2] bg-white px-3.5 text-sm text-[#121417]"
                      >
                        <option value="With dedicated operator">With dedicated operator</option>
                        <option value="Bare machine (client operator)">Bare machine (client operator)</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="apex-mob" className="block text-xs font-bold uppercase text-[#121417]">
                        Mobilization Requirement
                      </label>
                      <select
                        id="apex-mob"
                        value={mobilizationOption}
                        onChange={(e) => setMobilizationOption(e.target.value)}
                        className="mt-1.5 min-h-11 w-full border border-[#B9BCC2] bg-white px-3.5 text-sm text-[#121417]"
                      >
                        <option value="Include lowbed mobilization to site">Include lowbed mobilization to site</option>
                        <option value="Client arranges own transport">Client arranges own transport</option>
                      </select>
                    </div>
                  </div>

                  <p className="mt-5 text-xs leading-relaxed text-[#4B5058]">
                    Your equipment details will open in WhatsApp. Review the message and press <strong>Send</strong> to request manual availability confirmation.
                  </p>

                  <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                    <button
                      type="submit"
                      className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 bg-[#121417] px-6 text-sm font-extrabold uppercase tracking-wide text-[#F5B81D] transition-base hover:bg-[#232830]"
                    >
                      <WhatsappLogo size={18} weight="bold" aria-hidden="true" />
                      Send Availability Request
                    </button>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex min-h-12 items-center justify-center gap-2 border border-[#121417] bg-white px-5 text-xs font-bold uppercase tracking-wide text-[#121417] hover:bg-[#121417] hover:text-white"
                    >
                      {copied ? (
                        <Check size={16} weight="bold" aria-hidden="true" />
                      ) : (
                        <Copy size={16} weight="bold" aria-hidden="true" />
                      )}
                      {copied ? 'Brief Copied' : 'Copy Availability Brief'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* 11. FINAL CONTACT CTA */}
        <section className="bg-[#1C2026] py-14 text-white">
          <div className="mx-auto flex max-w-[82rem] flex-col justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
            <div className="max-w-2xl">
              <h2 className="font-archivo text-2xl font-black uppercase tracking-tight sm:text-4xl">
                Want an equipment rental website like this for your fleet?
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-white/80">
                Built by Web by Aga with up to 20 machinery units, capacity filters, spec sheets, and WhatsApp dispatch inquiries starting at $999.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href="#availability-form"
                className="inline-flex min-h-12 items-center gap-2 bg-[#F5B81D] px-6 text-sm font-extrabold uppercase tracking-wide text-[#121417] hover:bg-[#E0A30B]"
              >
                Check Rental Availability
              </a>
              <Link
                to="/en/inquiry?service=equipment-rental-websites"
                className="inline-flex min-h-12 items-center gap-2 border border-white/30 px-6 text-sm font-bold uppercase tracking-wide text-white hover:border-[#F5B81D] hover:text-[#F5B81D]"
              >
                Request Rental Website Quote
                <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* INDEPENDENT APEX CHARCOAL FOOTER */}
      <DemoProofSection config={demoConversion['en-equipment-rental']} />

      <footer className="border-t border-white/10 bg-[#0B0D10] py-8 text-xs text-white/65">
        <div className="mx-auto flex max-w-[82rem] flex-col justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p className="font-archivo font-black uppercase tracking-wider text-white">APEX HEAVY FLEET RENTAL</p>
          <p className="max-w-2xl leading-relaxed">
            Concept Website · Illustrative Sample Data. Brand identity, machine specifications, and rental terms are illustrative examples created by Web by Aga.
          </p>
        </div>
      </footer>

      {/* 5. EQUIPMENT SPECIFICATION DETAIL MODAL */}
      {specMachine && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="apex-spec-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0D10]/80 p-4 backdrop-blur-xs"
          onClick={() => setSpecMachineId(null)}
        >
          <div
            className="max-h-[90dvh] w-full max-w-2xl overflow-y-auto border-2 border-[#121417] bg-white p-6 shadow-float"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#D4D6DA] pb-4">
              <div>
                <span className="inline-block bg-[#121417] px-2.5 py-0.5 font-mono text-xs font-bold text-[#F5B81D]">
                  {specMachine.badgeSpec} · {specMachine.id}
                </span>
                <h2 id="apex-spec-title" className="font-archivo mt-2 text-2xl font-black uppercase text-[#121417]">
                  {specMachine.model}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSpecMachineId(null)}
                aria-label="Close equipment specifications"
                className="grid size-11 shrink-0 place-items-center border border-[#121417] text-[#121417] hover:bg-[#121417] hover:text-white"
              >
                <X size={18} weight="bold" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5 grid gap-5 sm:grid-cols-12">
              <div className="sm:col-span-5">
                <img
                  src={specMachine.image}
                  alt={specMachine.imageAlt}
                  width={800}
                  height={600}
                  className="aspect-[4/3] w-full border border-[#D4D6DA] object-cover"
                />
                <p className="mt-3 text-xs leading-relaxed text-[#4B5058]">{specMachine.application}</p>
              </div>
              <div className="sm:col-span-7">
                <table className="w-full border-collapse text-xs">
                  <tbody className="divide-y divide-[#E5E7EB]">
                    {specMachine.specs.map((row) => (
                      <tr key={row.label}>
                        <th className="py-2.5 pr-3 text-left font-bold text-[#4B5058]">{row.label}</th>
                        <td className="py-2.5 font-mono font-semibold text-[#121417]">{row.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#D4D6DA] pt-4">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4B5058]">
                <CalendarBlank size={15} aria-hidden="true" />
                Manual dispatch confirmation only
              </span>
              <button
                type="button"
                onClick={() => selectUnitForInquiry(specMachine.model)}
                className="inline-flex min-h-11 items-center gap-2 bg-[#F5B81D] px-5 text-xs font-extrabold uppercase tracking-wide text-[#121417] hover:bg-[#E0A30B]"
              >
                Select Unit &amp; Check Availability
                <ArrowRight size={14} weight="bold" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
