import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  WhatsappLogo,
  X,
} from '@phosphor-icons/react';
import { Link } from 'react-router-dom';
import { DemoProofSection, DemoTopCallStrip } from '../../../components/ui/DemoConversionKit';
import { EnDemoBar } from '../../../components/ui/EnDemoBar';
import { demoConversion } from '../../../data/demoConversion';
import { buildWhatsAppUrl } from '../../../config/site';

type DisciplineFilter = 'All' | 'Structural' | 'MEP' | 'Commercial Fit-Out';

interface PilarProject {
  readonly id: string;
  readonly discipline: Exclude<DisciplineFilter, 'All'>;
  readonly title: string;
  readonly locationLabel: string;
  readonly aspectClass: string;
  readonly colSpanClass: string;
  readonly image: string;
  readonly imageAlt: string;
  readonly imgWidth: number;
  readonly imgHeight: number;
  readonly summary: string;
  readonly scope: readonly string[];
  readonly engineeringApproach: string;
  readonly deliverables: readonly string[];
}

const disciplineFilters: readonly DisciplineFilter[] = ['All', 'Structural', 'MEP', 'Commercial Fit-Out'];

const disciplines = [
  {
    index: 'I',
    name: 'Civil & Structural Works',
    description:
      'Reinforced concrete frames, structural steel trusses, industrial floor slabs, foundations, and building shell expansions executed against approved shop drawings.',
    deliverables: 'Structural slab pours, steel framing, formwork QA, and load-bearing retrofits',
  },
  {
    index: 'II',
    name: 'Mechanical, Electrical & Plumbing (MEP)',
    description:
      'Integrated plant rooms, 3-phase power distribution panels, commercial HVAC ducting, sanitary risers, and fire-safety piping coordinated before ceiling closure.',
    deliverables: 'Single-line diagrams, HVAC balancing, pressure testing, and panel commissioning',
  },
  {
    index: 'III',
    name: 'Commercial & Architectural Fit-Out',
    description:
      'Headquarters lobbies, operational showrooms, acoustic wall partitions, natural stone cladding, and architectural lighting coordinated alongside structural and MEP trades.',
    deliverables: 'Material submittals, millwork detailing, lighting integration, and defect snagging',
  },
] as const;

const sampleProjects: readonly PilarProject[] = [
  {
    id: 'PLR-01',
    discipline: 'Structural',
    title: 'Multi-Storey Reinforced Concrete & Facade Frame',
    locationLabel: 'Illustrative Industrial Corridor',
    aspectClass: 'aspect-[4/3]',
    colSpanClass: 'lg:col-span-7',
    image: '/images/demos/en-pilar/proj-structural.webp',
    imageAlt: 'Two-storey reinforced concrete column and beam frame with scaffolding during structural build',
    imgWidth: 960,
    imgHeight: 720,
    summary:
      'Structural concrete frame, rebar detailing, masonry infill, and scaffolding coordination for a commercial operations facility.',
    scope: [
      'Foundation pad and reinforced concrete column-beam erection',
      'Suspended slab formwork, rebar inspection, and staged curing',
      'Exterior masonry wall infill and structural waterproofing prep',
    ],
    engineeringApproach:
      'Sequenced structural pours with documented steel reinforcement sign-offs prior to each concrete batch to preserve slab tolerances for subsequent facade installation.',
    deliverables: ['Structural Shop Drawings', 'Concrete Pour Logs', 'As-Built Structural Pack'],
  },
  {
    id: 'PLR-02',
    discipline: 'Commercial Fit-Out',
    title: 'Architectural Stone & Timber Reception Pavilion',
    locationLabel: 'Illustrative Commercial District',
    aspectClass: 'aspect-[3/4]',
    colSpanClass: 'lg:col-span-5',
    image: '/images/demos/en-pilar/proj-materials.webp',
    imageAlt: 'Travertine stone monolith island, warm oak cabinetry, and black steel architectural glazing',
    imgWidth: 720,
    imgHeight: 960,
    summary:
      'Precision natural stone installation, acoustic timber millwork, and full-height dark steel fenestration.',
    scope: [
      'Custom travertine stone cladding and honed flooring',
      'Concealed ceiling service hatches and pendant wiring',
      'Black anodized aluminum framing and acoustic glazing',
    ],
    engineeringApproach:
      'Coordinated ceiling MEP diffusers and recessed conduits ahead of stone and timber fabrication to eliminate visible service clashes.',
    deliverables: ['Material Sample Board', 'Joinery Shop Drawings', 'Final Handover Manual'],
  },
  {
    id: 'PLR-03',
    discipline: 'Commercial Fit-Out',
    title: 'Timber-Vaulted Corporate Hospitality Hall',
    locationLabel: 'Illustrative Regional Campus',
    aspectClass: 'aspect-[4/3]',
    colSpanClass: 'lg:col-span-5',
    image: '/images/demos/en-pilar/proj-fitout.webp',
    imageAlt: 'High-ceiling architectural timber truss interior opening onto landscaped courtyard through steel-framed doors',
    imgWidth: 960,
    imgHeight: 720,
    summary:
      'Exposed timber roof structure, wide-span sliding glazing systems, and seamless indoor-outdoor drainage grading.',
    scope: [
      'Exposed timber roof truss assembly and acoustic ceiling slats',
      'Wide-span aluminum track glazing and storm-water perimeter drains',
      'Integrated indirect lighting and floor finish leveling',
    ],
    engineeringApproach:
      'Aligned structural roof truss geometry with sliding door head tracks so load deflection remained clear of glazing tolerances.',
    deliverables: ['Architectural Detail Package', 'Drainage Grading Plan', 'Commissioning Sign-Off'],
  },
  {
    id: 'PLR-04',
    discipline: 'MEP',
    title: 'Commercial HVAC & Environmental Systems Installation',
    locationLabel: 'Illustrative Office Facility',
    aspectClass: 'aspect-[4/3]',
    colSpanClass: 'lg:col-span-7',
    image: '/images/demos/en-pilar/proj-mep.webp',
    imageAlt: 'Field technician inspecting and calibrating wall-mounted commercial air conditioning unit inside finished space',
    imgWidth: 960,
    imgHeight: 720,
    summary:
      'Multi-zone air conditioning installation, condensate piping routing, electrical load balancing, and thermal commissioning.',
    scope: [
      'Zone-by-zone cooling load verification and refrigerant line routing',
      'Dedicated electrical circuit breakers and surge protection',
      'Post-installation airflow, drainage, and noise testing',
    ],
    engineeringApproach:
      'Pressure-tested concealed copper lines and condensate slopes prior to interior wall finishing to prevent post-handover leaks.',
    deliverables: ['MEP As-Built Layouts', 'Pressure & Load Test Sheets', 'Maintenance Schedule'],
  },
];

const methodologySteps = [
  {
    num: '01',
    title: 'Site Assessment & Feasibility',
    detail: 'Physical site inspection, structural/MEP condition audit, and constraint mapping before estimating.',
  },
  {
    num: '02',
    title: 'Drawings & Technical Coordination',
    detail: 'Resolve clashes between structural framing, electrical routing, HVAC ducting, and interior finishes on paper first.',
  },
  {
    num: '03',
    title: 'Supervised Field Execution',
    detail: 'Disciplined trade sequencing, material arrival checks, and weekly visual progress documentation.',
  },
  {
    num: '04',
    title: 'Commissioning & As-Built Handover',
    detail: 'Joint defect walkthrough, mechanical/electrical testing logs, and structured handover binder.',
  },
] as const;

const illustrativeRoles = [
  {
    role: 'Structural Site Lead',
    focus: 'Concrete pours, rebar inspections, steel erection tolerances, and formwork safety checks.',
  },
  {
    role: 'MEP Coordination Engineer',
    focus: 'Electrical load calculations, HVAC layouts, plumbing pressure tests, and system commissioning.',
  },
  {
    role: 'QA / Documentation Coordinator',
    focus: 'Material submittals, method statements, snag lists, and final as-built drawings.',
  },
  {
    role: 'Project Scheduler',
    focus: 'Trade sequencing, long-lead procurement alignment, and milestone handover tracking.',
  },
] as const;

export default function EnContractorDemo() {
  const [filter, setFilter] = useState<DisciplineFilter>('All');
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);

  const [contactName, setContactName] = useState('');
  const [projectType, setProjectType] = useState('Structural & Civil Works');
  const [projectLocation, setProjectLocation] = useState('');
  const [requiredScope, setRequiredScope] = useState('');
  const [timeline, setTimeline] = useState('1 to 3 months');
  const [formError, setFormError] = useState('');
  const [preparedBrief, setPreparedBrief] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const activeProject = useMemo(
    () => sampleProjects.find((p) => p.id === activeProjectId) ?? null,
    [activeProjectId]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProjectId(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const visibleProjects = useMemo(
    () =>
      filter === 'All'
        ? sampleProjects
        : sampleProjects.filter((p) => p.discipline === filter),
    [filter]
  );

  const assessSimilarProject = (proj: PilarProject) => {
    setProjectType(
      proj.discipline === 'Structural'
        ? 'Structural & Civil Works'
        : proj.discipline === 'MEP'
          ? 'MEP Systems Installation / Upgrade'
          : 'Commercial Architectural Fit-Out'
    );
    setActiveProjectId(null);
    document.getElementById('site-assessment')?.scrollIntoView({ behavior: 'smooth' });
  };

  const buildAssessmentMessage = () =>
    [
      'SITE ASSESSMENT INQUIRY: PILAR CIVIL & MEP ENGINEERING (CONCEPT DEMO)',
      '----------------------------------------',
      `Contact Name: ${contactName.trim()}`,
      `Project Type: ${projectType}`,
      `Project Location: ${projectLocation.trim()}`,
      `Expected Timeline: ${timeline}`,
      '',
      'Required Scope:',
      requiredScope.trim(),
    ].join('\n');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setCopied(false);

    if (contactName.trim().length < 2) {
      setFormError('Please enter your name (at least 2 characters).');
      return;
    }
    if (projectLocation.trim().length < 3) {
      setFormError('Please enter the project city or site district.');
      return;
    }
    if (requiredScope.trim().length < 15) {
      setFormError('Please outline the required scope in at least 15 characters.');
      return;
    }

    setFormError('');
    const brief = buildAssessmentMessage();
    setPreparedBrief(brief);

    const waUrl = buildWhatsAppUrl(brief);
    if (waUrl && typeof window !== 'undefined') {
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    }
  };

  const handleCopy = async () => {
    if (
      contactName.trim().length < 2 ||
      projectLocation.trim().length < 3 ||
      requiredScope.trim().length < 15
    ) {
      setFormError('Complete name, project location, and required scope before copying the brief.');
      return;
    }
    setFormError('');
    const brief = preparedBrief ?? buildAssessmentMessage();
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
    <div className="min-h-[100dvh] bg-[#EFECE4] text-[#181817]">
      <EnDemoBar
        title="Pilar Civil & MEP Engineering"
        servicePath="/en/services/business-websites"
        serviceSlug="business-websites"
        tone="pilar"
      />
      <DemoTopCallStrip config={demoConversion['en-contractor']} />

      {/* INDEPENDENT EDITORIAL ARCHITECTURAL HEADER (PAUL CONRAD / AWW-INSPIRED) */}
      <header className="sticky top-0 z-30 border-b border-[#D5CFC3] bg-[#EFECE4]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[82rem] items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <nav aria-label="Pilar primary links" className="hidden items-center gap-6 text-xs font-medium tracking-wide text-[#4A4640] lg:flex">
            <a href="#projects" className="inline-flex min-h-11 items-center hover:text-[#181817]">
              Projects
            </a>
            <a href="#disciplines" className="inline-flex min-h-11 items-center hover:text-[#181817]">
              Disciplines
            </a>
            <a href="#methodology" className="inline-flex min-h-11 items-center hover:text-[#181817]">
              Methodology
            </a>
          </nav>

          <a
            href="#pilar-top"
            className="inline-flex min-h-11 items-center font-cormorant text-xl font-medium tracking-[0.04em] text-[#181817] sm:text-2xl"
          >
            Pilar Civil &amp; MEP
          </a>

          <a
            href="#site-assessment"
            className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap border border-[#181817] px-4 text-xs font-semibold tracking-wide text-[#181817] transition-base hover:bg-[#181817] hover:text-[#F7F5F0]"
          >
            Site Assessment
          </a>
        </div>
      </header>

      <main id="pilar-top">
        {/* 1. ARCHITECTURAL EDITORIAL HERO */}
        <section className="border-b border-[#D5CFC3] pb-16 pt-10 sm:pb-24 sm:pt-14">
          <div className="mx-auto max-w-[82rem] px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <h1 className="font-archivo text-balance text-[2.25rem] font-black uppercase leading-[0.96] tracking-[-0.03em] text-[#181817] sm:text-6xl lg:text-[4.5rem]">
                  Delayed build schedules or hidden overruns? Structured scope, on-time delivery.
                </h1>
              </div>
              <div className="lg:col-span-4 lg:pb-1">
                <p className="text-sm leading-relaxed text-[#4A4640] sm:text-[15px]">
                  Disciplined construction execution for commercial buildings, industrial expansions, and integrated mechanical-electrical upgrades.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href="#site-assessment"
                    className="inline-flex min-h-12 items-center gap-2 whitespace-nowrap bg-[#181817] px-6 text-sm font-semibold uppercase tracking-[0.06em] text-[#F7F5F0] transition-base hover:bg-[#3A3733]"
                  >
                    Request a Site Assessment
                    <ArrowRight size={15} weight="bold" aria-hidden="true" />
                  </a>
                  <a
                    href="#projects"
                    className="inline-flex min-h-12 items-center gap-1.5 whitespace-nowrap border border-[#181817]/35 px-5 text-sm font-semibold uppercase tracking-[0.06em] text-[#181817] transition-base hover:border-[#181817]"
                  >
                    Explore Selected Projects
                  </a>
                </div>
              </div>
            </div>

            <figure className="mt-10 sm:mt-14">
              <div className="overflow-hidden border border-[#D5CFC3] bg-[#E5E0D5]">
                <img
                  src="/images/demos/en-pilar/hero-architecture.webp"
                  alt="Completed contemporary commercial concrete, timber-louver, and stone building facade in soft daylight"
                  width={1280}
                  height={800}
                  fetchPriority="high"
                  decoding="async"
                  className="aspect-[16/9] w-full object-cover"
                />
              </div>
              <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#5A554E]">
                <span>Architectural shell, structural steel louvres, and integrated site services (Illustrative Reference)</span>
                <span className="font-mono">CIVIL · STRUCTURAL · MEP</span>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* 2. ENGINEERING COMPANY INTRODUCTION (ASYMMETRIC EDITORIAL) */}
        <section className="border-b border-[#D5CFC3] bg-[#F7F5F0] py-16 sm:py-22">
          <div className="mx-auto grid max-w-[82rem] gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-5">
              <p className="font-cormorant text-3xl font-medium leading-[1.18] text-[#181817] sm:text-4xl">
                Built around coordinated drawings, documented site tolerances, and clean engineering handover.
              </p>
            </div>
            <div className="space-y-4 text-sm leading-relaxed text-[#4A4640] sm:text-[15px] lg:col-span-7">
              <p>
                Commercial builds stall when structural framing, electrical risers, HVAC ducting, and interior finishes are contracted in disconnected silos. Pilar operates as a single technical execution partner aligning structural integrity with mechanical and architectural detail.
              </p>
              <p>
                Every engagement begins with an on-site assessment and written technical scope before mobilization, ensuring realistic schedules and documented inspection checkpoints.
              </p>
            </div>
          </div>
        </section>

        {/* 3. CIVIL, STRUCTURAL & MEP DISCIPLINES (HAIRLINE EDITORIAL ROWS) */}
        <section id="disciplines" className="border-b border-[#D5CFC3] bg-[#EFECE4] py-16 sm:py-22">
          <div className="mx-auto max-w-[82rem] px-4 sm:px-6 lg:px-8">
            <h2 className="font-archivo text-3xl font-black uppercase tracking-tight text-[#181817] sm:text-5xl">
              Core Disciplines
            </h2>

            <div className="mt-10 divide-y divide-[#C9C2B5] border-y border-[#C9C2B5]">
              {disciplines.map((d) => (
                <div key={d.name} className="grid gap-4 py-8 lg:grid-cols-12 lg:items-start">
                  <div className="lg:col-span-1">
                    <span className="font-cormorant text-2xl italic text-[#78654C]">{d.index}</span>
                  </div>
                  <div className="lg:col-span-4">
                    <h3 className="font-display text-xl font-bold text-[#181817] sm:text-2xl">{d.name}</h3>
                  </div>
                  <div className="lg:col-span-7">
                    <p className="max-w-[60ch] text-sm leading-relaxed text-[#4A4640] sm:text-[15px]">
                      {d.description}
                    </p>
                    <p className="mt-3 font-mono text-xs text-[#6B5B45]">
                      Key Scope: {d.deliverables}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4 & 5. SELECTED PROJECT PORTFOLIO (ASYMMETRIC EDITORIAL GALLERY) */}
        <section id="projects" className="border-b border-[#D5CFC3] bg-[#EFECE4] py-16 sm:py-22">
          <div className="mx-auto max-w-[82rem] px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div>
                <h2 className="font-archivo text-4xl font-black uppercase leading-none tracking-[-0.03em] text-[#181817] sm:text-6xl">
                  Selected Projects
                </h2>
                <p className="mt-3 text-sm text-[#4A4640]">
                  Illustrative engineering works organized by trade discipline. Select any study to inspect technical scope and handover deliverables.
                </p>
              </div>

              <div role="tablist" aria-label="Filter projects by engineering discipline" className="flex flex-wrap gap-2">
                {disciplineFilters.map((tab) => {
                  const active = filter === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setFilter(tab)}
                      className={`min-h-11 rounded-full px-4 text-xs font-semibold tracking-wide transition-base ${
                        active
                          ? 'bg-[#181817] text-[#F7F5F0]'
                          : 'border border-[#BDB6A8] bg-transparent text-[#3B3833] hover:border-[#181817] hover:text-[#181817]'
                      }`}
                    >
                      {tab}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-12 grid gap-x-8 gap-y-12 lg:grid-cols-12">
              {visibleProjects.map((proj) => (
                <article
                  key={proj.id}
                  className={`${filter === 'All' ? proj.colSpanClass : 'lg:col-span-6'} group flex flex-col`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveProjectId(proj.id)}
                    className="block w-full text-left focus-visible:outline-2 focus-visible:outline-[#181817]"
                  >
                    <div className={`overflow-hidden border border-[#D5CFC3] bg-[#E5E0D5] ${proj.aspectClass}`}>
                      <img
                        src={proj.image}
                        alt={proj.imageAlt}
                        width={proj.imgWidth}
                        height={proj.imgHeight}
                        decoding="sync"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                    </div>
                    <div className="mt-4 flex items-baseline justify-between gap-4 border-b border-[#D5CFC3] pb-3">
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-wider text-[#78654C]">
                          {proj.discipline} · {proj.locationLabel}
                        </p>
                        <h3 className="font-display mt-1 text-xl font-bold text-[#181817] group-hover:text-[#78654C]">
                          {proj.title}
                        </h3>
                      </div>
                      <span className="inline-flex min-h-11 shrink-0 items-center gap-1 text-xs font-semibold text-[#181817]">
                        Inspect Study
                        <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
                      </span>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#4A4640]">{proj.summary}</p>
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 7. SCOPE & EXECUTION METHODOLOGY */}
        <section id="methodology" className="border-b border-[#D5CFC3] bg-[#F7F5F0] py-16 sm:py-22">
          <div className="mx-auto max-w-[82rem] px-4 sm:px-6 lg:px-8">
            <h2 className="font-archivo text-3xl font-black uppercase tracking-tight text-[#181817] sm:text-4xl">
              Execution Methodology
            </h2>
            <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {methodologySteps.map((step) => (
                <div key={step.num} className="border-t border-[#181817] pt-5">
                  <span className="font-mono text-xs font-bold text-[#78654C]">{step.num}</span>
                  <h3 className="font-display mt-2 text-lg font-bold text-[#181817]">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A4640]">{step.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 8 & 9. QUALITY DOCUMENTATION & ILLUSTRATIVE FIELD CAPABILITY */}
        <section className="border-b border-[#D5CFC3] bg-[#EFECE4] py-16 sm:py-22">
          <div className="mx-auto grid max-w-[82rem] gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
            <div className="lg:col-span-6">
              <div className="overflow-hidden border border-[#D5CFC3] bg-[#E5E0D5]">
                <img
                  src="/images/demos/en-pilar/proj-engineering.webp"
                  alt="Site engineers reviewing architectural blueprints and MEP coordination sheets near a construction crane"
                  width={960}
                  height={720}
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <p className="mt-2.5 text-xs text-[#5A554E]">
                Pre-construction drawing coordination and site inspection review (Illustrative Sample)
              </p>
            </div>

            <div className="lg:col-span-6">
              <h2 className="font-archivo text-3xl font-black uppercase tracking-tight text-[#181817] sm:text-4xl">
                Quality Control &amp; Field Structure
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4A4640]">
                Documentation is treated as an engineering deliverable: every material submittal, pressure test, and structural pour is recorded so facility managers inherit verifiable as-built records.
              </p>

              <div className="mt-8 border-t border-[#C9C2B5] pt-5">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#78654C]">
                  Illustrative Project Role Structure
                </p>
                <dl className="mt-4 divide-y divide-[#D5CFC3]">
                  {illustrativeRoles.map((item) => (
                    <div key={item.role} className="py-3">
                      <dt className="text-sm font-bold text-[#181817]">{item.role}</dt>
                      <dd className="mt-0.5 text-xs leading-relaxed text-[#4A4640]">{item.focus}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* 10. SITE ASSESSMENT INQUIRY */}
        <section id="site-assessment" className="border-b border-[#D5CFC3] bg-[#F7F5F0] py-16 sm:py-22">
          <div className="mx-auto grid max-w-[82rem] gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-5">
              <h2 className="font-archivo text-3xl font-black uppercase tracking-tight text-[#181817] sm:text-5xl">
                Request a Site Assessment
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#4A4640]">
                Outline your project type, location, scope, and target timeline. Your structured site assessment request opens in WhatsApp so you can review and send it directly without starting from a blank chat.
              </p>

              {preparedBrief && (
                <div
                  role="region"
                  aria-label="Prepared Pilar Assessment Brief"
                  className="mt-6 border border-[#181817] bg-[#EFECE4] p-5"
                >
                  <p className="font-mono text-xs font-bold uppercase text-[#181817]">
                    Assessment Brief Ready to Review in WhatsApp
                  </p>
                  <p className="mt-1 text-xs text-[#4A4640]">
                    Nothing is transmitted automatically. Inspect the message in WhatsApp and press Send yourself.
                  </p>
                  <pre className="mt-3 max-h-56 overflow-y-auto whitespace-pre-wrap break-words border border-[#D5CFC3] bg-white p-3.5 font-mono text-[11px] leading-relaxed text-[#181817]">
                    {preparedBrief}
                  </pre>
                </div>
              )}
            </div>

            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="border border-[#C9C2B5] bg-[#EFECE4] p-6 sm:p-8"
              >
                {formError && (
                  <p
                    role="alert"
                    className="mb-5 border border-[#991B1B] bg-[#FEF2F2] px-4 py-3 text-xs font-semibold text-[#991B1B]"
                  >
                    {formError}
                  </p>
                )}

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="pilar-name" className="block text-xs font-bold uppercase tracking-wide text-[#181817]">
                      Your Name <span className="text-[#78654C]">*</span>
                    </label>
                    <input
                      id="pilar-name"
                      type="text"
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="e.g., Reza Mahendra"
                      className="mt-1.5 min-h-11 w-full border border-[#BDB6A8] bg-[#F7F5F0] px-3.5 text-sm text-[#181817]"
                    />
                  </div>

                  <div>
                    <label htmlFor="pilar-type" className="block text-xs font-bold uppercase tracking-wide text-[#181817]">
                      Project Type
                    </label>
                    <select
                      id="pilar-type"
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value)}
                      className="mt-1.5 min-h-11 w-full border border-[#BDB6A8] bg-[#F7F5F0] px-3.5 text-sm text-[#181817]"
                    >
                      <option value="Structural & Civil Works">Structural &amp; Civil Works</option>
                      <option value="MEP Systems Installation / Upgrade">MEP Systems Installation / Upgrade</option>
                      <option value="Commercial Architectural Fit-Out">Commercial Architectural Fit-Out</option>
                      <option value="Industrial Warehouse Expansion">Industrial Warehouse Expansion</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="pilar-location" className="block text-xs font-bold uppercase tracking-wide text-[#181817]">
                      Project Location <span className="text-[#78654C]">*</span>
                    </label>
                    <input
                      id="pilar-location"
                      type="text"
                      required
                      value={projectLocation}
                      onChange={(e) => setProjectLocation(e.target.value)}
                      placeholder="e.g., BSD / South Industrial Zone"
                      className="mt-1.5 min-h-11 w-full border border-[#BDB6A8] bg-[#F7F5F0] px-3.5 text-sm text-[#181817]"
                    />
                  </div>

                  <div>
                    <label htmlFor="pilar-timeline" className="block text-xs font-bold uppercase tracking-wide text-[#181817]">
                      Expected Timeline
                    </label>
                    <select
                      id="pilar-timeline"
                      value={timeline}
                      onChange={(e) => setTimeline(e.target.value)}
                      className="mt-1.5 min-h-11 w-full border border-[#BDB6A8] bg-[#F7F5F0] px-3.5 text-sm text-[#181817]"
                    >
                      <option value="Within 30 days">Within 30 days</option>
                      <option value="1 to 3 months">1 to 3 months</option>
                      <option value="Tender / Planning stage">Tender / Planning stage</option>
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="pilar-scope" className="block text-xs font-bold uppercase tracking-wide text-[#181817]">
                      Required Scope <span className="text-[#78654C]">*</span>
                    </label>
                    <textarea
                      id="pilar-scope"
                      rows={4}
                      required
                      value={requiredScope}
                      onChange={(e) => setRequiredScope(e.target.value)}
                      placeholder="Describe structural work, floor area, MEP upgrades, or existing drawings available..."
                      className="mt-1.5 w-full border border-[#BDB6A8] bg-[#F7F5F0] p-3.5 text-sm text-[#181817]"
                    />
                  </div>
                </div>

                <p className="mt-5 text-xs leading-relaxed text-[#4A4640]">
                  Your site assessment details will open in WhatsApp. Review the formatted message and press <strong>Send</strong> yourself.
                </p>

                <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                  <button
                    type="submit"
                    className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 bg-[#181817] px-6 text-xs font-semibold uppercase tracking-[0.08em] text-[#F7F5F0] transition-base hover:bg-[#3A3733]"
                  >
                    <WhatsappLogo size={17} weight="bold" aria-hidden="true" />
                    Send Site Assessment via WhatsApp
                  </button>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex min-h-12 items-center justify-center gap-2 border border-[#181817] bg-transparent px-5 text-xs font-semibold uppercase tracking-[0.08em] text-[#181817] hover:bg-[#181817] hover:text-[#F7F5F0]"
                  >
                    {copied ? (
                      <Check size={15} weight="bold" aria-hidden="true" />
                    ) : (
                      <Copy size={15} weight="bold" aria-hidden="true" />
                    )}
                    {copied ? 'Brief Copied' : 'Copy Assessment Brief'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>

        {/* 11. FINAL COMPANY CONTACT CTA */}
        <section className="bg-[#181817] py-14 text-[#F7F5F0]">
          <div className="mx-auto flex max-w-[82rem] flex-col justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
            <div className="max-w-2xl">
              <h2 className="font-cormorant text-3xl font-medium leading-tight sm:text-5xl">
                Commission an editorial engineering presence built around your real work.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#C9C2B5]">
                Built by Web by Aga for contractors, architects, and MEP engineering firms starting at $349 (Launch) or $749 (Growth multi-page portfolio).
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href="#site-assessment"
                className="inline-flex min-h-12 items-center gap-2 bg-[#EFECE4] px-6 text-xs font-bold uppercase tracking-[0.08em] text-[#181817] hover:bg-white"
              >
                Request a Site Assessment
              </a>
              <Link
                to="/en/inquiry?service=business-websites"
                className="inline-flex min-h-12 items-center gap-2 border border-[#EFECE4]/35 px-6 text-xs font-semibold uppercase tracking-[0.08em] text-[#EFECE4] hover:border-[#EFECE4]"
              >
                Request Contractor Website
                <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* MONOGRAPH ARCHITECTURAL FOOTER (PAUL CONRAD INSPIRED) */}
      <DemoProofSection config={demoConversion['en-contractor']} />

      <footer className="overflow-hidden border-t border-white/10 bg-[#111110] pt-10 text-xs text-[#A39D92]">
        <div className="mx-auto max-w-[82rem] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 sm:flex-row sm:items-end">
            <p className="max-w-2xl leading-relaxed">
              Concept Website · Illustrative Sample Data. Brand name, project case studies, locations, and engineering role descriptions are illustrative examples built by Web by Aga.
            </p>
            <div className="flex shrink-0 gap-5 text-white/80">
              <a href="#projects" className="hover:text-white">Projects</a>
              <a href="#disciplines" className="hover:text-white">Disciplines</a>
              <Link to="/en/work" className="hover:text-white">Web by Aga</Link>
            </div>
          </div>
          <p
            aria-hidden="true"
            className="select-none pt-6 font-archivo text-[11vw] font-black uppercase leading-[0.82] tracking-[-0.04em] text-white/[0.12] sm:text-[7.5rem]"
          >
            PILAR ENGINEERING
          </p>
        </div>
      </footer>

      {/* 6. PROJECT CASE STUDY DETAIL MODAL */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="pilar-study-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#181817]/75 p-4 backdrop-blur-xs"
          onClick={() => setActiveProjectId(null)}
        >
          <div
            className="max-h-[90dvh] w-full max-w-3xl overflow-y-auto border border-[#C9C2B5] bg-[#F7F5F0] p-6 shadow-float sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#D5CFC3] pb-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[#78654C]">
                  {activeProject.discipline} · {activeProject.locationLabel}
                </p>
                <h2 id="pilar-study-title" className="font-display mt-1 text-2xl font-bold text-[#181817]">
                  {activeProject.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveProjectId(null)}
                aria-label="Close project study"
                className="grid size-11 shrink-0 place-items-center border border-[#181817]/30 text-[#181817] hover:bg-[#181817] hover:text-[#F7F5F0]"
              >
                <X size={18} weight="bold" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5 overflow-hidden border border-[#D5CFC3]">
              <img
                src={activeProject.image}
                alt={activeProject.imageAlt}
                width={activeProject.imgWidth}
                height={activeProject.imgHeight}
                className="max-h-72 w-full object-cover"
              />
            </div>

            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <div>
                <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[#78654C]">
                  Scope of Works
                </h3>
                <ul className="mt-2.5 list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-[#181817] sm:text-sm">
                  {activeProject.scope.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[#78654C]">
                  Execution &amp; Coordination
                </h3>
                <p className="mt-2.5 text-xs leading-relaxed text-[#4A4640] sm:text-sm">
                  {activeProject.engineeringApproach}
                </p>
                <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-[#78654C]">
                  Handover Pack
                </p>
                <p className="mt-1 text-xs font-semibold text-[#181817]">
                  {activeProject.deliverables.join(' · ')}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#D5CFC3] pt-4">
              <span className="text-xs text-[#5A554E]">Illustrative case study data only.</span>
              <button
                type="button"
                onClick={() => assessSimilarProject(activeProject)}
                className="inline-flex min-h-11 items-center gap-2 bg-[#181817] px-5 text-xs font-semibold uppercase tracking-[0.08em] text-[#F7F5F0] hover:bg-[#3A3733]"
              >
                Assess Similar Scope
                <ArrowRight size={14} weight="bold" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
