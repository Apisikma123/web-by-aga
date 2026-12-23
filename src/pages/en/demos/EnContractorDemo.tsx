import { useState, type FormEvent } from 'react';
import { Buildings, Check, Copy, HardHat, Ruler, Wrench } from '@phosphor-icons/react';
import { EnDemoBar } from '../../../components/ui/EnDemoBar';
import { Container } from '../../../components/ui/Container';

type WorkScope = 'All' | 'Structural' | 'MEP' | 'Commercial Fit-Out';

const filters: readonly WorkScope[] = ['All', 'Structural', 'MEP', 'Commercial Fit-Out'];

const sampleProjects = [
  {
    id: 'CON-01',
    scope: 'Structural' as const,
    title: 'Warehouse Steel Frame Extension (Sample)',
    spec: 'Sample scope: Structural slab, steel columns, insulated roof decking',
    image: '/images/demos/contractor/hero.webp',
  },
  {
    id: 'CON-02',
    scope: 'Commercial Fit-Out' as const,
    title: 'Office & Showroom Remodeling (Sample)',
    spec: 'Sample scope: Partition walls, acoustic ceilings, commercial flooring',
    image: '/images/demos/contractor/renovation.webp',
  },
  {
    id: 'CON-03',
    scope: 'MEP' as const,
    title: 'Facility Piping & Electrical Upgrade (Sample)',
    spec: 'Sample scope: 3-phase distribution, HVAC ducting, safety inspections',
    image: '/images/demos/contractor/team.webp',
  },
] as const;

export default function EnContractorDemo() {
  const [filter, setFilter] = useState<WorkScope>('All');
  const [workType, setWorkType] = useState('Structural & Civil Works');
  const [timeline, setTimeline] = useState('Within 30 days');
  const [location, setLocation] = useState('');
  const [brief, setBrief] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const visible =
    filter === 'All' ? sampleProjects : sampleProjects.filter((p) => p.scope === filter);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setBrief(
      [
        'SAMPLE SITE SURVEY BRIEF (Concept Demonstration)',
        `Scope Category: ${workType}`,
        `Target Start: ${timeline}`,
        `Project Location: ${location.trim() || '[Sample Industrial Site]'}`,
      ].join('\n')
    );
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
        title="Pilar Civil & MEP Engineering"
        servicePath="/en/services/business-websites"
        serviceSlug="business-websites"
      />

      <section className="border-b border-[#d6e0e2] bg-[#0a343f] py-12 text-white">
        <Container className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-widest text-[#e7c37e]">
              Concept Demonstration · Sample Data · Not a Commercial Client Project
            </p>
            <h1 className="font-display mt-2.5 text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
              Civil &amp; MEP Contractor Corporate Showcase
            </h1>
            <p className="mt-3 max-w-[56ch] text-sm leading-relaxed text-white/85 sm:text-base">
              Reference layout showing how engineering and construction contractors organize trade capabilities, sample project documentation, and site survey requests.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#06181e]">
              <img
                src="/images/demos/contractor/hero.webp"
                alt="Construction site structure reference image"
                width={1200}
                height={750}
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </div>
        </Container>
      </section>

      <section className="border-b border-[#d6e0e2] bg-white py-10">
        <Container className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-[#d6e0e2] bg-[#faf9f6] p-5">
            <HardHat size={22} weight="duotone" className="text-[#0a343f]" aria-hidden="true" />
            <h2 className="font-display mt-3 text-base font-bold">Structural &amp; Civil</h2>
            <p className="mt-1 text-xs text-[#465b62]">
              Foundations, steel framing, industrial slabs, and perimeter civil works.
            </p>
          </div>
          <div className="rounded-2xl border border-[#d6e0e2] bg-[#faf9f6] p-5">
            <Wrench size={22} weight="duotone" className="text-[#0a343f]" aria-hidden="true" />
            <h2 className="font-display mt-3 text-base font-bold">MEP Installations</h2>
            <p className="mt-1 text-xs text-[#465b62]">
              Mechanical, electrical panels, plumbing, and ventilation upgrades.
            </p>
          </div>
          <div className="rounded-2xl border border-[#d6e0e2] bg-[#faf9f6] p-5">
            <Buildings size={22} weight="duotone" className="text-[#0a343f]" aria-hidden="true" />
            <h2 className="font-display mt-3 text-base font-bold">Commercial Fit-Out</h2>
            <p className="mt-1 text-xs text-[#465b62]">
              Office remodeling, partitions, flooring, and commercial handover readiness.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-10 sm:py-14">
        <Container className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-2xl font-bold text-[#0b1e24]">
                Sample Project Showcase
              </h2>
              <div role="tablist" aria-label="Filter sample contractor works" className="flex flex-wrap gap-2">
                {filters.map((f) => (
                  <button
                    key={f}
                    type="button"
                    role="tab"
                    aria-selected={filter === f}
                    onClick={() => setFilter(f)}
                    className={`min-h-10 rounded-full px-3.5 text-xs font-semibold transition-base ${
                      filter === f
                        ? 'bg-[#0a343f] text-white'
                        : 'border border-[#d6e0e2] bg-white text-[#0b1e24]'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {visible.map((proj) => (
                <article key={proj.id} className="overflow-hidden rounded-2xl border border-[#d6e0e2] bg-white shadow-soft">
                  <img
                    src={proj.image}
                    alt={proj.title}
                    width={1200}
                    height={750}
                    className="aspect-[16/10] w-full object-cover"
                  />
                  <div className="p-4">
                    <p className="font-mono text-[11px] font-bold text-[#8d5818]">
                      {proj.id} · {proj.scope}
                    </p>
                    <h3 className="font-display mt-1 text-base font-bold text-[#0b1e24]">{proj.title}</h3>
                    <p className="mt-1 text-xs text-[#465b62]">{proj.spec}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-5">
            <form
              onSubmit={handleSubmit}
              className="sticky top-20 rounded-2xl border border-[#0a343f]/20 bg-white p-6 shadow-soft"
            >
              <h2 className="font-display flex items-center gap-2 text-xl font-bold text-[#0b1e24]">
                <Ruler size={20} weight="bold" className="text-[#0a343f]" aria-hidden="true" />
                Sample Site Survey Request
              </h2>
              <p className="mt-1 text-xs text-[#465b62]">
                Concept demonstration form generating a local survey brief.
              </p>

              <div className="mt-4 space-y-4">
                <div>
                  <label htmlFor="con-type" className="block text-xs font-bold text-[#0b1e24]">
                    Work Discipline
                  </label>
                  <select
                    id="con-type"
                    value={workType}
                    onChange={(e) => setWorkType(e.target.value)}
                    className="mt-1.5 min-h-11 w-full rounded-xl border border-[#d6e0e2] bg-[#faf9f6] px-3 text-sm"
                  >
                    <option value="Structural & Civil Works">Structural &amp; Civil Works</option>
                    <option value="MEP Installations">MEP Installations</option>
                    <option value="Commercial Fit-Out">Commercial Fit-Out</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="con-timeline" className="block text-xs font-bold text-[#0b1e24]">
                    Target Schedule
                  </label>
                  <select
                    id="con-timeline"
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                    className="mt-1.5 min-h-11 w-full rounded-xl border border-[#d6e0e2] bg-[#faf9f6] px-3 text-sm"
                  >
                    <option value="Within 30 days">Within 30 days</option>
                    <option value="1 to 3 months">1 to 3 months</option>
                    <option value="Tender planning stage">Tender planning stage</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="con-loc" className="block text-xs font-bold text-[#0b1e24]">
                    Site City / District
                  </label>
                  <input
                    id="con-loc"
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g., North Industrial Estate"
                    className="mt-1.5 min-h-11 w-full rounded-xl border border-[#d6e0e2] bg-[#faf9f6] px-3 text-sm"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="mt-5 inline-flex min-h-11 w-full items-center justify-center rounded-full bg-[#0a343f] px-5 text-xs font-bold text-white transition-base hover:bg-[#134a59]"
              >
                Generate Sample Survey Brief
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
