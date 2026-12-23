import { siteConfig } from '../../config/site';

export const enSite = {
  brand: siteConfig.name,
  developer: siteConfig.owner,
  positioning: 'Independent Web Studio operated by Muhammad Aga Putra, based in Indonesia.',
  headline: 'A website that makes your business easier to understand.',
  subheadline:
    "I'm Muhammad Aga Putra, an independent web developer based in Indonesia. I work directly with business owners worldwide to plan and build websites that explain what they offer and make it easier for customers to get in touch.",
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
    fits: 'Solo owners, cafes, local shops, consultants, and SMBs establishing clear online credibility.',
    scopeTrack: 'Business Launch ($350) / Growth ($750)',
  },
  {
    number: '02',
    name: 'Landing Pages & Campaign Websites',
    fits: 'Focused service pages, product launches, event sign-ups, and clear inquiry routing.',
    scopeTrack: 'Business Launch ($350)',
  },
  {
    number: '03',
    name: 'Company & Corporate Websites',
    fits: 'Growing businesses, property developers, agencies, and teams presenting multi-page capabilities.',
    scopeTrack: 'Business Growth ($750) / Custom SOW',
  },
  {
    number: '04',
    name: 'Professional & Service Business Websites',
    fits: 'Consultants, clinics/wellness (subject to regulations), education/training, and local trades.',
    scopeTrack: 'Launch ($350) / Growth ($750) / Custom SOW',
    requiresExtraReview: true,
  },
  {
    number: '05',
    name: 'Product & Service Catalogs',
    fits: 'Retail, fashion, F&B, and B2B suppliers needing clean category browsing and direct inquiry flows.',
    scopeTrack: 'Retail/F&B: Launch/Growth or Custom Quote · B2B Technical RFQ: $1,100',
  },
  {
    number: '06',
    name: 'Portfolio & Project Showcase Websites',
    fits: 'Creative studios, architects, photographers, contractors, media teams, and event planners.',
    scopeTrack: 'Business Growth ($750)',
  },
  {
    number: '07',
    name: 'Booking & Appointment Websites',
    fits: 'Salons, clinics, hospitality, and training centers needing request forms or live calendar locking.',
    scopeTrack: 'Manual Request Scoped per Requirements · Live DB Lock: Custom App ($2,500+)',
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
  {
    id: 'concept-restaurant-bistro',
    slug: 'restaurant-bistro',
    title: 'Saffron & Hearth Bistro',
    classification: CONCEPT_DEMO_LABEL,
    track: 'Product & Service Catalogs / F&B',
    summary:
      'Editorial restaurant menu demo with category tabs, dietary filters, Dine-In vs Takeaway mode, empty-by-default inquiry bag, and WhatsApp brief builder.',
    capabilities: [
      'Menu categories & dietary filter',
      'Empty-by-default inquiry bag + optional sample loader',
      'Manual WhatsApp order/table brief & Copy Brief',
    ],
    image: '/images/demos/menu-qr/croissant-matcha.webp',
    demoPath: '/en/demos/restaurant-bistro',
    servicePath: '/en/inquiry?service=restaurant-menu',
  },
  {
    id: 'concept-retail-catalog',
    slug: 'retail-catalog',
    title: 'Soraia Artisan Goods',
    classification: CONCEPT_DEMO_LABEL,
    track: 'Product & Service Catalogs / Retail',
    summary:
      'Clean lookbook catalog demo for fashion and lifestyle retail featuring collection filters, SKU search, variant quick-view modal, and manual WhatsApp order brief.',
    capabilities: [
      'Collection filter & keyword/SKU search',
      'Quick-view modal with size/color variants',
      'Empty-by-default inquiry bag + manual WhatsApp brief',
    ],
    image: '/images/demos/catalog/hero.webp',
    demoPath: '/en/demos/retail-catalog',
    servicePath: '/en/inquiry?service=industrial-product-catalogs',
  },
];

export interface EnCustomerJourney {
  readonly number: string;
  readonly customer: string;
  readonly need: string;
  readonly bestService: string;
  readonly startingPrice: string;
  readonly scopeBoundary: string;
  readonly customQuoteNote: string;
  readonly ctaLabel: string;
  readonly ctaTo: string;
  readonly demoTo?: string;
}

/**
 * 10 real-world buyer scenarios mapped honestly to existing Web by Aga services,
 * verified starting prices, and exact static vs. custom-SOW scope boundaries.
 */
export const enCustomerJourneys: readonly EnCustomerJourney[] = [
  {
    number: '01',
    customer: 'Restaurant or Cafe Owner',
    need: 'Digital menu, dietary notes, table/takeaway info, and direct WhatsApp inquiries.',
    bestService: 'Business Launch Website (menu showcase) or Growth Website',
    startingPrice: 'From $350 (Launch) or Custom Quote for larger menus',
    scopeBoundary: 'Static menu & WhatsApp inquiry handoff; no forced industrial RFQ.',
    customQuoteNote: 'Online payment checkout, POS sync, or live table reservation locking.',
    ctaLabel: 'Plan a Menu Website',
    ctaTo: '/en/inquiry?service=restaurant-menu',
    demoTo: '/en/demos/restaurant-bistro',
  },
  {
    number: '02',
    customer: 'Fashion or Lifestyle Retailer',
    need: 'Clean lookbook catalog, product variants, and easy WhatsApp order requests.',
    bestService: 'Retail Lookbook & Product Inquiry (Scoped by item count via Growth or Custom Quote)',
    startingPrice: 'From $750 (static Growth layout) or Custom Quote per catalog size',
    scopeBoundary: 'Static browse + manual WhatsApp inquiry list; never forced into an industrial RFQ or retail checkout.',
    customQuoteNote: 'Cart checkout, payment gateway, live stock inventory, or large multi-variant catalogs.',
    ctaLabel: 'Plan a Retail Catalog',
    ctaTo: '/en/inquiry?service=business-websites',
    demoTo: '/en/demos/retail-catalog',
  },
  {
    number: '03',
    customer: 'Salon or Beauty Business',
    need: 'Treatment list, pricing overview, gallery, and appointment request flow.',
    bestService: 'Business Website with Manual Appointment Inquiry (Launch or Growth)',
    startingPrice: 'From $350 (single-page Launch) / $750 (multi-page Growth)',
    scopeBoundary: 'Appointment requests go manually to WhatsApp; separate from $1,000 Equipment Rental.',
    customQuoteNote: 'Live calendar slot locking, staff rosters, deposits, or client accounts.',
    ctaLabel: 'Plan a Booking Website',
    ctaTo: '/en/inquiry?service=booking-appointments',
  },
  {
    number: '04',
    customer: 'Professional Consultant / Firm',
    need: 'Credible company website explaining expertise, services, and clear inquiry steps.',
    bestService: 'Business Websites (Launch or Growth)',
    startingPrice: 'From $350 (1-page) / $750 (up to 5 routes)',
    scopeBoundary: 'Structured pages, bio/capability overview, and inquiry brief builder.',
    customQuoteNote: 'Client portals, gated document vaults, or multi-language CMS publishing.',
    ctaLabel: 'Plan a Service Site',
    ctaTo: '/en/inquiry?service=business-websites',
  },
  {
    number: '05',
    customer: 'Contractor or Engineering Firm',
    need: 'Project portfolio, technical disciplines, coverage area, and site survey inquiries.',
    bestService: 'Business Growth Website (Portfolio & Showcase)',
    startingPrice: 'From $750 (max 5 routes, up to 12 projects)',
    scopeBoundary: 'Factual capability pages & curated portfolio layout; 3 minor revision rounds.',
    customQuoteNote: 'Tender/vendor document portals or 13+ dynamic filtered project archives.',
    ctaLabel: 'Plan a Portfolio Site',
    ctaTo: '/en/inquiry?service=portfolio-showcase',
    demoTo: '/en/demos/contractor',
  },
  {
    number: '06',
    customer: 'Industrial Supplier / Distributor',
    need: 'Technical SKU catalog, specs, datasheet links, and multi-item RFQ inquiries.',
    bestService: 'Industrial Product Catalog & RFQ',
    startingPrice: 'From $1,100 (max 25 SKUs, 5 categories from CSV)',
    scopeBoundary: 'Static spec view + WhatsApp multi-item RFQ brief; no live ERP sync.',
    customQuoteNote: 'ERP/inventory API sync, wholesale login pricing, or 26+ SKU databases.',
    ctaLabel: 'Plan a B2B Catalog',
    ctaTo: '/en/inquiry?service=industrial-product-catalogs',
    demoTo: '/en/demos/industrial-catalog',
  },
  {
    number: '07',
    customer: 'Equipment or Fleet Rental Business',
    need: 'Machine specifications, rental terms, and structured availability inquiries.',
    bestService: 'Equipment Rental Website',
    startingPrice: 'From $1,000 (max 20 units, 4 categories)',
    scopeBoundary: 'Manual availability confirmation via WhatsApp; no live fleet calendar lock.',
    customQuoteNote: 'Real-time dispatch scheduling, GPS status, or automated contract billing.',
    ctaLabel: 'Plan a Rental Website',
    ctaTo: '/en/inquiry?service=equipment-rental-websites',
    demoTo: '/en/demos/equipment-rental',
  },
  {
    number: '08',
    customer: 'Ecommerce / Online-First Store',
    need: 'Full online storefront with cart, checkout, payment gateway, and order management.',
    bestService: 'Custom Ecommerce Solution (Written SOW)',
    startingPrice: 'Custom quote (From $2,500 baseline)',
    scopeBoundary: 'Never promised inside $350-$1,100 static website packages.',
    customQuoteNote: 'Cart, shipping rates, payment gateway review, tax rules, and order dashboard.',
    ctaLabel: 'Request Ecommerce Quote',
    ctaTo: '/en/inquiry?service=ecommerce-store',
  },
  {
    number: '09',
    customer: 'Startup / Multi-Page Brand',
    need: 'Cohesive product story, multiple feature/service pages, and lead capture CTA.',
    bestService: 'Business Growth Website (or Launch for single-page MVP)',
    startingPrice: 'From $750 (max 5 routes) / $350 (1-page Launch)',
    scopeBoundary: 'Performance-tuned static architecture; source code handed over upon final payment.',
    customQuoteNote: 'User authentication, SaaS billing, dashboards, or live backend APIs.',
    ctaLabel: 'Plan a Startup Website',
    ctaTo: '/en/inquiry?service=business-websites',
  },
  {
    number: '10',
    customer: 'Enterprise / Custom Operations',
    need: 'Tailored internal workflow portal, database app, or multi-role business tool.',
    bestService: 'Custom Business Web Application (Functional Spec & SOW)',
    startingPrice: 'From $2,500 (baseline MVP: 1 workflow, 2 roles, 4 SQL entities)',
    scopeBoundary: 'Quoted strictly after written Functional Specification and security/privacy scoping.',
    customQuoteNote: 'Complex RBAC, third-party integrations, regulated data, and audit logging.',
    ctaLabel: 'Request Custom App Quote',
    ctaTo: '/en/inquiry?service=custom-business-web-applications',
  },
];

export interface EnDemoRoadmapItem {
  readonly phase: string;
  readonly sector: string;
  readonly title: string;
  readonly plannedCapabilities: string;
  readonly status: 'Planned Next' | 'Market-Demand Backlog';
}

export const enDemoRoadmap: readonly EnDemoRoadmapItem[] = [
  {
    phase: 'Priority 01',
    sector: 'Beauty & Appointments',
    title: 'Salon / Wellness Studio Concept',
    plannedCapabilities:
      'Treatment menu with transparent duration, stylist showcase, before/after note guidelines, and manual WhatsApp appointment request brief.',
    status: 'Planned Next',
  },
  {
    phase: 'Priority 02',
    sector: 'Professional Services',
    title: 'Consulting / Advisory Firm Concept',
    plannedCapabilities:
      'Clear practice areas, team credentials layout, structured FAQ, and scoping brief builder without fabricated awards or metrics.',
    status: 'Planned Next',
  },
  {
    phase: 'Priority 03',
    sector: 'Additional Sectors',
    title: 'Education, Travel, Clinics & Multi-Vendor Marketplaces',
    plannedCapabilities:
      'Prioritized strictly according to verified client inquiry volume and applicable compliance/privacy review requirements.',
    status: 'Market-Demand Backlog',
  },
];
