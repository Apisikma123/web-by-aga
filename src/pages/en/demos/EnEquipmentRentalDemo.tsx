import { useState, type FormEvent } from 'react';
import { CalendarBlank, Check, Copy, MapPin, Truck } from '@phosphor-icons/react';
import { EnDemoBar } from '../../../components/ui/EnDemoBar';
import { Container } from '../../../components/ui/Container';

type FleetCategory = 'All' | 'Excavators' | 'Forklifts' | 'Cranes' | 'Loaders';

interface FleetUnit {
  readonly id: string;
  readonly category: Exclude<FleetCategory, 'All'>;
  readonly model: string;
  readonly capacitySpec: string;
  readonly minTerm: string;
  readonly useCase: string;
}

const fleetCategories: readonly FleetCategory[] = ['All', 'Excavators', 'Forklifts', 'Cranes', 'Loaders'];

const sampleFleet: readonly FleetUnit[] = [
  {
    id: 'EX-08',
    category: 'Excavators',
    model: 'Compact Excavator (Sample 7 to 10 Ton Class)',
    capacitySpec: 'Sample bucket 0.28 m3, dig depth ~4.1 m, operator option',
    minTerm: 'Sample minimum: 3 shifts',
    useCase: 'Urban trenching, utility lines, and confined site preparation.',
  },
  {
    id: 'EX-20',
    category: 'Excavators',
    model: 'Standard Excavator (Sample 20 Ton Class)',
    capacitySpec: 'Sample bucket 0.9 m3, heavy-duty undercarriage, lowbed transport',
    minTerm: 'Sample minimum: 50 hours or monthly',
    useCase: 'Site grading, cut-and-fill earthworks, and industrial foundation excavation.',
  },
  {
    id: 'FL-05',
    category: 'Forklifts',
    model: 'Diesel Counterbalance Forklift (Sample 3 to 5 Ton)',
    capacitySpec: 'Sample lift height 3.0 m to 4.5 m, standard industrial forks',
    minTerm: 'Sample minimum: Daily or weekly',
    useCase: 'Warehouse pallet handling, container unloading, and yard logistics.',
  },
  {
    id: 'CR-25',
    category: 'Cranes',
    model: 'Mobile Rough-Terrain Crane (Sample 25 Ton Class)',
    capacitySpec: 'Sample main boom ~30 m, certified rigging operator option',
    minTerm: 'Sample minimum: 1 shift + mobilization',
    useCase: 'Steel erection, rooftop HVAC placement, and heavy machinery lifting.',
  },
  {
    id: 'WL-15',
    category: 'Loaders',
    model: 'Articulated Wheel Loader (Sample 1.8 m3 Bucket)',
    capacitySpec: 'Sample operating weight ~10.5 t, dump height ~2.9 m',
    minTerm: 'Sample minimum: Weekly or monthly',
    useCase: 'Aggregate yard loading, batching plant feed, and material stock handling.',
  },
];

export default function EnEquipmentRentalDemo() {
  const [category, setCategory] = useState<FleetCategory>('All');
  const [selectedUnit, setSelectedUnit] = useState<string>(sampleFleet[0]?.model ?? '');
  const [duration, setDuration] = useState('1 Week (Sample)');
  const [siteLocation, setSiteLocation] = useState('');
  const [operatorNeeded, setOperatorNeeded] = useState('With certified operator');
  const [brief, setBrief] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const visibleUnits =
    category === 'All' ? sampleFleet : sampleFleet.filter((u) => u.category === category);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const lines = [
      'SAMPLE AVAILABILITY BRIEF (Concept Demonstration)',
      `Equipment: ${selectedUnit}`,
      `Estimated Duration: ${duration}`,
      `Operator Option: ${operatorNeeded}`,
      `Project Location: ${siteLocation.trim() || '[Sample Industrial Zone]'}`,
    ];
    setBrief(lines.join('\n'));
    setCopied(false);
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
    <div className="min-h-[100dvh] bg-[#faf9f6] text-[#0b1e24]">
      <EnDemoBar
        title="Apex Heavy Fleet Rental"
        servicePath="/en/services/equipment-rental-websites"
        serviceSlug="equipment-rental-websites"
      />

      <section className="border-b border-[#d6e0e2] bg-[#06181e] py-12 text-white">
        <Container className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-widest text-[#e7c37e]">
              Concept Demonstration · Sample Data · Not a Commercial Client Project
            </p>
            <h1 className="font-display mt-2.5 text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
              Heavy Equipment Fleet Directory &amp; Dispatch Brief
            </h1>
            <p className="mt-3 max-w-[56ch] text-sm leading-relaxed text-white/85 sm:text-base">
              Reference structure for machinery and fleet rental operators showing unit capacities, rental terms, and structured availability requests (manual dispatch inquiry rather than automated calendar slot locking).
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#0a252e]">
              <img
                src="/images/demos/alat-berat/hero.webp"
                alt="Excavator, forklift, and crane heavy equipment yard reference image"
                width={1200}
                height={750}
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </div>
        </Container>
      </section>

      <section className="py-10 sm:py-14">
        <Container className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div role="tablist" aria-label="Sample fleet categories" className="flex flex-wrap gap-2">
              {fleetCategories.map((cat) => {
                const selected = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setCategory(cat)}
                    className={`min-h-10 rounded-full px-4 text-xs font-semibold transition-base ${
                      selected
                        ? 'bg-[#0a343f] text-white'
                        : 'border border-[#d6e0e2] bg-white text-[#0b1e24] hover:border-[#0a343f]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 space-y-4">
              {visibleUnits.map((unit) => {
                const isSelected = selectedUnit === unit.model;
                return (
                  <article
                    key={unit.id}
                    className={`rounded-2xl border bg-white p-5 transition-base ${
                      isSelected ? 'border-[#0a343f] shadow-soft' : 'border-[#d6e0e2]'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-mono font-bold text-[#8d5818]">
                        {unit.id} · {unit.category}
                      </span>
                      <span className="rounded-full bg-[#eef3f4] px-2.5 py-0.5 font-semibold text-[#0a343f]">
                        {unit.minTerm}
                      </span>
                    </div>
                    <h2 className="font-display mt-2 text-lg font-bold text-[#0b1e24]">{unit.model}</h2>
                    <p className="mt-1.5 text-xs font-semibold text-[#0a343f]">{unit.capacitySpec}</p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#465b62]">{unit.useCase}</p>
                    <div className="mt-4">
                      <button
                        type="button"
                        onClick={() => setSelectedUnit(unit.model)}
                        className={`inline-flex min-h-10 items-center gap-2 rounded-full px-4 text-xs font-bold transition-base ${
                          isSelected
                            ? 'bg-[#0a343f] text-white'
                            : 'border border-[#0a343f] text-[#0a343f] hover:bg-[#eef3f4]'
                        }`}
                      >
                        <Truck size={14} weight="bold" aria-hidden="true" />
                        {isSelected ? 'Selected in Request Form' : 'Select for Availability Check'}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <aside className="lg:col-span-5">
            <form
              onSubmit={handleSubmit}
              className="sticky top-20 rounded-2xl border border-[#0a343f]/20 bg-white p-6 shadow-soft"
            >
              <h2 className="font-display flex items-center gap-2 text-xl font-bold text-[#0b1e24]">
                <CalendarBlank size={20} weight="bold" className="text-[#0a343f]" aria-hidden="true" />
                Sample Availability Check
              </h2>
              <p className="mt-1 text-xs text-[#465b62]">
                Generates a sample dispatch brief locally. Does not lock live fleet calendars.
              </p>

              <div className="mt-5 space-y-4">
                <div>
                  <label htmlFor="fleet-unit" className="block text-xs font-bold text-[#0b1e24]">
                    Equipment Unit
                  </label>
                  <select
                    id="fleet-unit"
                    value={selectedUnit}
                    onChange={(e) => setSelectedUnit(e.target.value)}
                    className="mt-1.5 min-h-11 w-full rounded-xl border border-[#d6e0e2] bg-[#faf9f6] px-3 text-sm text-[#0b1e24]"
                  >
                    {sampleFleet.map((u) => (
                      <option key={u.id} value={u.model}>
                        {u.model}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="fleet-duration" className="block text-xs font-bold text-[#0b1e24]">
                    Estimated Duration
                  </label>
                  <select
                    id="fleet-duration"
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    className="mt-1.5 min-h-11 w-full rounded-xl border border-[#d6e0e2] bg-[#faf9f6] px-3 text-sm text-[#0b1e24]"
                  >
                    <option value="3 Shifts (Sample)">3 Shifts (Sample)</option>
                    <option value="1 Week (Sample)">1 Week (Sample)</option>
                    <option value="1 Month Contract (Sample)">1 Month Contract (Sample)</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="fleet-operator" className="block text-xs font-bold text-[#0b1e24]">
                    Operator Requirement
                  </label>
                  <select
                    id="fleet-operator"
                    value={operatorNeeded}
                    onChange={(e) => setOperatorNeeded(e.target.value)}
                    className="mt-1.5 min-h-11 w-full rounded-xl border border-[#d6e0e2] bg-[#faf9f6] px-3 text-sm text-[#0b1e24]"
                  >
                    <option value="With certified operator">With certified operator</option>
                    <option value="Bare unit (client operator)">Bare unit (client operator)</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="fleet-location" className="block text-xs font-bold text-[#0b1e24]">
                    Project Site / Mobilization Area
                  </label>
                  <div className="relative mt-1.5">
                    <MapPin
                      size={16}
                      className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#465b62]"
                      aria-hidden="true"
                    />
                    <input
                      id="fleet-location"
                      type="text"
                      value={siteLocation}
                      onChange={(e) => setSiteLocation(e.target.value)}
                      placeholder="e.g., Industrial Park Sector B"
                      className="min-h-11 w-full rounded-xl border border-[#d6e0e2] bg-[#faf9f6] pl-9 pr-3 text-sm text-[#0b1e24]"
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="mt-5 inline-flex min-h-11 w-full items-center justify-center rounded-full bg-[#0a343f] px-5 text-xs font-bold text-white transition-base hover:bg-[#134a59]"
              >
                Generate Sample Availability Brief
              </button>

              {brief && (
                <div className="mt-4 rounded-xl border border-[#d6e0e2] bg-[#eef3f4] p-4">
                  <pre className="whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#0b1e24]">
                    {brief}
                  </pre>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="mt-3 inline-flex min-h-10 items-center gap-1.5 rounded-full bg-white px-4 text-xs font-bold text-[#0a343f]"
                  >
                    {copied ? <Check size={14} weight="bold" aria-hidden="true" /> : <Copy size={14} weight="bold" aria-hidden="true" />}
                    {copied ? 'Copied Brief' : 'Copy Brief'}
                  </button>
                </div>
              )}
            </form>
          </aside>
        </Container>
      </section>
    </div>
  );
}
