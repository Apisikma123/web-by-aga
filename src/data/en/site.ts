import { siteConfig } from '../../config/site';

export const enSite = {
  brand: siteConfig.name,
  founder: siteConfig.owner,
  positioning: 'Global Web Development Studio for Businesses Worldwide Across Industries & Sizes.',
  headline: 'Websites & Web Solutions Built Around Your Business.',
  subheadline:
    'Serving solo owners, SMBs, startups, retail, hospitality, professional services, ecommerce, specialized B2B/industrial firms, and enterprises worldwide. Built remotely from Indonesia around clear written scope.',
  instagramUrl: siteConfig.instagramUrl,
  googleBusinessUrl: siteConfig.googleBusinessUrl,
  portfolioUrl: siteConfig.portfolioUrl,
  githubUrl: 'https://github.com/Apisikma123',
  baseLocation: 'Indonesia (remote delivery for businesses worldwide)',
} as const;

export interface EnSolutionCategory {
  readonly number: string;
  readonly name: string;
  readonly fits: string;
  readonly scopeTrack: string;
  readonly requiresExtraReview?: boolean;
}

/**
 * Broad 10-category global solution architecture organized by business need rather than a single industry.
 * Complex features (live booking, online payments, accounts, ecommerce, healthcare, financial/sensitive data)
 * require additional technical, security, privacy, and legal assessment before quoting.
 */
export const enSolutionCategories: readonly EnSolutionCategory[] = [
  {
    number: '01',
    name: 'Business Presence Websites',
    fits: 'Solo founders, local businesses, startups, and SMBs establishing clear online credibility.',
    scopeTrack: 'Business Launch ($350) / Growth ($750)',
  },
  {
    number: '02',
    name: 'Landing Pages & Campaign Websites',
    fits: 'Product launches, service promotions, event sign-ups, and focused lead capture pages.',
    scopeTrack: 'Business Launch ($350)',
  },
  {
    number: '03',
    name: 'Company & Corporate Websites',
    fits: 'Established companies, property developers, agencies, and enterprises presenting multi-page capabilities.',
    scopeTrack: 'Business Growth ($750) / Custom SOW',
  },
  {
    number: '04',
    name: 'Professional & Service Business Websites',
    fits: 'Consultants, clinics/wellness (subject to regulations), education/training, and home/field services.',
    scopeTrack: 'Business Launch / Growth or Custom SOW',
    requiresExtraReview: true,
  },
  {
    number: '05',
    name: 'Product & Service Catalogs',
    fits: 'Retailers, wholesalers, fashion/beauty brands, F&B, agriculture/producers, and B2B distributors.',
    scopeTrack: 'Industrial Catalog & RFQ ($1,100) / Custom SOW',
  },
  {
    number: '06',
    name: 'Portfolio & Project Showcase Websites',
    fits: 'Creative studios, architects, photographers, contractors, media teams, and event/wedding planners.',
    scopeTrack: 'Business Growth ($750)',
  },
  {
    number: '07',
    name: 'Booking & Appointment Websites',
    fits: 'Salons, clinics, rentals, hospitality, tourism, and training centers needing scheduled inquiries or live slot systems.',
    scopeTrack: 'Manual Inquiry ($1,000) or Live DB Lock via Custom App',
    requiresExtraReview: true,
  },
  {
    number: '08',
    name: 'Ecommerce Websites',
    fits: 'Online-first retail, wholesale storefronts, and multi-product brands selling directly online.',
    scopeTrack: 'Custom Written SOW Quotation · From $2,500',
    requiresExtraReview: true,
  },
  {
    number: '09',
    name: 'Specialized B2B & Industrial Websites',
    fits: 'Manufacturing, technical suppliers, heavy equipment rentals, logistics fleets, and engineering contractors.',
    scopeTrack: 'Catalog ($1,100) / Rental ($1,000) / Growth ($750)',
  },
  {
    number: '10',
    name: 'Custom Business Web Applications',
    fits: 'Operational portals, dashboards, role-based systems, inventory databases, and tailored workflows.',
    scopeTrack: 'Custom Functional Spec & SOW · From $2,500',
    requiresExtraReview: true,
  },
];

export const enNavLinks = [
  { label: 'Home', to: '/' },
  { label: 'Work', to: '/en/work' },
  { label: 'Services', to: '/en/services' },
  { label: 'Pricing', to: '/en/pricing' },
  { label: 'Process', to: '/en/process' },
  { label: 'About', to: '/en/about' },
] as const;

export const enWaMessages = {
  general:
    'Hello Aga, I visited the Web by Aga website and would like to discuss a web development project for my business.',
  service: (serviceName: string) =>
    `Hello Aga, I would like to discuss ${serviceName} for my business.`,
} as const;

export type EnProjectClassification = 'Commercial Client' | 'Institutional / Academic Project';

export interface EnCaseStudy {
  readonly id: string;
  readonly title: string;
  readonly classification: EnProjectClassification;
  readonly sector: string;
  readonly location: string;
  readonly purpose: string;
  readonly challenge: string;
  readonly workCompleted: string;
  readonly technicalConsideration: string;
  readonly outcome: string;
  readonly displayPermissionNote: string;
  readonly stack: readonly string[];
  readonly deliverables: readonly string[];
  readonly image: string;
  readonly liveUrl: string;
  readonly domainLabel: string;
}

export const enVerifiedProjects: readonly [EnCaseStudy, ...EnCaseStudy[]] = [
  {
    id: 'waja-mulia-indah',
    title: 'PT. Waja Mulia Indah',
    classification: 'Commercial Client',
    sector: 'B2B Metal & Industrial Material Supplier',
    location: 'Medan, Indonesia',
    purpose:
      'Restore and modernize the corporate website and industrial metal catalog for a B2B material supplier serving procurement teams and contractors.',
    challenge:
      'Development on the previous vendor codebase had stalled without a structured material catalog, and unoptimized media slowed down mobile loading.',
    workCompleted:
      'Took over codebase maintenance (HTML, PHP, CSS), built the Our Products catalog module covering Stainless Steel, Aluminium, Brass, and Copper, converted heavy imagery to WebP, and updated B2B sales contact routing.',
    technicalConsideration:
      'Preserved the viable core codebase while migrating heavy assets to WebP so the site returned to full operation without unnecessary rebuild cost.',
    outcome:
      'Live corporate site and industrial material catalog operating at www.wajamedan.com with verified B2B contact channels.',
    displayPermissionNote:
      'Verified live domain link; displayed as factual portfolio reference without client quote or commercial endorsement claims.',
    stack: ['HTML', 'PHP', 'CSS', 'WebP Optimization'],
    deliverables: [
      'Official corporate company profile',
      'Industrial metal product catalog module',
      'Verified B2B sales inquiry routing',
    ],
    image: '/images/projects/waja-mulia-indah.webp',
    liveUrl: 'https://www.wajamedan.com/',
    domainLabel: 'wajamedan.com',
  },
  {
    id: 'fastclean',
    title: 'Fastclean Cleaning Service',
    classification: 'Commercial Client',
    sector: 'Commercial & Residential Cleaning',
    location: 'Semarang, Indonesia',
    purpose:
      'Organize commercial and residential cleaning services, regional service coverage, and direct mobile inquiry pathways in one lightweight site.',
    challenge:
      'Local field customers frequently open the site on mobile connections and need clear service coverage and fast inquiry actions without heavy multi-step forms.',
    workCompleted:
      'Built a static business and service website using Next.js, TypeScript, and Tailwind CSS deployed on Cloudflare Pages edge hosting with zero monthly server overhead.',
    technicalConsideration:
      'Static edge architecture eliminated recurring VPS costs and kept mobile loading fast across variable cellular networks.',
    outcome:
      'Active production website at fastclean.my.id covering residential and commercial service categories.',
    displayPermissionNote:
      'Verified live domain link; shown strictly as factual build scope with no fabricated conversion or traffic figures.',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Cloudflare Pages'],
    deliverables: [
      'Commercial & residential service directory',
      'City coverage documentation',
      'Direct mobile messaging flow',
    ],
    image: '/images/projects/fastclean.webp',
    liveUrl: 'https://fastclean.my.id/',
    domainLabel: 'fastclean.my.id',
  },
  {
    id: 'pratama-tehnik',
    title: 'Pratama Tehnik Service',
    classification: 'Commercial Client',
    sector: 'Field Technical Repair Service',
    location: 'Jakarta, Indonesia',
    purpose:
      'Help customers identify equipment repair issues, verify technician service coverage across Jakarta, and dispatch inquiries directly.',
    challenge:
      'Urgent repair visitors need immediate clarity on supported technical issues and service districts before contacting a technician.',
    workCompleted:
      'Designed and built a technical service landing page with Next.js 16, React 19, TypeScript, Tailwind CSS, issue diagnostic breakdowns, and structured Schema.org LocalBusiness markup.',
    technicalConsideration:
      'Placed symptom-based service categories above the fold and paired them with structured JSON-LD metadata for clear service indexing.',
    outcome:
      'Active live domain at www.pratama-tehnik.com with structured service details and dispatch links.',
    displayPermissionNote:
      'Verified live domain link; presented strictly for technical delivery verification.',
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS', 'Schema.org'],
    deliverables: [
      'Technical symptom & repair guide',
      'Multi-district service coverage mapping',
      'LocalBusiness structured schema & direct dispatch',
    ],
    image: '/images/projects/pratama-tehnik.webp',
    liveUrl: 'https://www.pratama-tehnik.com/',
    domainLabel: 'pratama-tehnik.com',
  },
  {
    id: 'wilmarbuku',
    title: 'Wilmar Buku',
    classification: 'Institutional / Academic Project',
    sector: 'Academic Library Portal (.ac.id)',
    location: 'Deli Serdang, Indonesia (.ac.id)',
    purpose:
      'Academic/internship (PKL) institutional portal built for Politeknik Wilmar Bisnis Indonesia library operations to manage book donations with real-time tracking and automated reporting.',
    challenge:
      'Manual spreadsheet tracking made it difficult to verify donation receipt status immediately or generate standardized donor certificates and reports.',
    workCompleted:
      'Engineered a custom database web application using Laravel 13, Tailwind CSS, Alpine.js, Laravel Reverb (WebSockets), and MySQL featuring Google OAuth 2.0 login and automated PDF report generation.',
    technicalConsideration:
      'Non-commercial academic/PKL institutional project shown as a technical reference without implying official institutional endorsement. Demonstrates the architectural boundary between static business websites and database-driven web applications.',
    outcome:
      'Deployed on the official academic subdomain donasi-buku.wbi.ac.id for library donation operations.',
    displayPermissionNote:
      'Institutional academic project (.ac.id); classified separately from paid commercial clients and not an institutional endorsement.',
    stack: ['Laravel 13', 'Tailwind CSS', 'Alpine.js', 'Laravel Reverb', 'MySQL'],
    deliverables: [
      'Authenticated institutional portal (.ac.id)',
      'Google OAuth 2.0 & MySQL data model',
      'Real-time WebSocket updates & PDF export',
    ],
    image: '/images/projects/wilmarbuku.webp',
    liveUrl: 'https://donasi-buku.wbi.ac.id/',
    domainLabel: 'donasi-buku.wbi.ac.id',
  },
];

export const CONCEPT_DEMO_LABEL =
  'Concept Demonstration · Sample Data · Not a Commercial Client Project' as const;

export interface EnConceptDemoItem {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly classification: typeof CONCEPT_DEMO_LABEL;
  readonly track: string;
  readonly summary: string;
  readonly capabilities: readonly string[];
  readonly image: string;
  readonly demoPath: string;
  readonly servicePath: string;
}

export const enConceptDemos: readonly EnConceptDemoItem[] = [
  {
    id: 'concept-industrial-catalog',
    slug: 'industrial-catalog',
    title: 'Prima Industrial Supply Catalog',
    classification: CONCEPT_DEMO_LABEL,
    track: 'Industrial Product Catalogs',
    summary:
      'Interactive B2B SKU catalog with category filters, keyword search, technical spec view, and a multi-item RFQ brief builder.',
    capabilities: [
      'Category filter across industrial lines',
      'SKU & specification lookup',
      'Multi-item RFQ brief builder',
    ],
    image: '/images/demos/en-prima/hero-warehouse.webp',
    demoPath: '/en/demos/industrial-catalog',
    servicePath: '/en/services/industrial-product-catalogs',
  },
  {
    id: 'concept-equipment-rental',
    slug: 'equipment-rental',
    title: 'Apex Heavy Fleet Rental',
    classification: CONCEPT_DEMO_LABEL,
    track: 'Equipment Rental Websites',
    summary:
      'Interactive fleet showcase for excavators, forklifts, cranes, and loaders with capacity specs and structured availability inquiry generation.',
    capabilities: [
      'Equipment category filter',
      'Sample tonnage & operating specs',
      'Availability inquiry brief builder',
    ],
    image: '/images/demos/en-apex/hero-fleet.webp',
    demoPath: '/en/demos/equipment-rental',
    servicePath: '/en/services/equipment-rental-websites',
  },
  {
    id: 'concept-contractor',
    slug: 'contractor',
    title: 'Pilar Civil & MEP Engineering',
    classification: CONCEPT_DEMO_LABEL,
    track: 'Business Websites',
    summary:
      'Interactive corporate contractor showcase with discipline filtering, technical capability overview, and site survey request brief builder.',
    capabilities: [
      'Discipline filter (Structural / MEP / Commercial)',
      'Structured capability & project documentation layout',
      'Site survey scope brief builder',
    ],
    image: '/images/demos/en-pilar/hero-architecture.webp',
    demoPath: '/en/demos/contractor',
    servicePath: '/en/services/business-websites',
  },
];
