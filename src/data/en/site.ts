import { BKJ_PUBLIC_LISTING_ENABLED, siteConfig } from '../../config/site';

export const enSite = {
  brand: siteConfig.name,
  developer: siteConfig.owner,
  positioning: 'Independent Web Studio operated by Muhammad Aga Putra, based in Indonesia.',
  headline: 'A website that makes your business easier to understand.',
  subheadline:
    "I'm Muhammad Aga Putra, an independent web developer based in Indonesia. I work directly with business owners worldwide to build small business websites, contractor portfolios, industrial product catalogs, equipment rental directories, and custom web apps — starting at $349 for the one-page Business Launch package, with written scope, 50/50 milestones, and source code handover on Business Growth, Equipment Rental, Industrial Catalog, and Custom Web Application packages.",
  instagramUrl: siteConfig.instagramUrl,
  googleBusinessUrl: siteConfig.googleBusinessUrl,
  googleReviewUrl: siteConfig.googleReviewUrl,
  portfolioUrl: siteConfig.portfolioUrl,
  githubUrl: 'https://github.com/Apisikma123',
  baseLocation: 'Indonesia (remote async collaboration, UTC+7)',
} as const;

export interface EnSolutionCategory {
  readonly number: string;
  readonly name: string;
  readonly fits: string;
  readonly scopeTrack: string;
  readonly requiresExtraReview?: boolean;
}

/**
 * Broad 10-category solution architecture organized by business need rather than a single industry.
 * Complex features (live booking, online payments, accounts, ecommerce, healthcare, financial/sensitive data)
 * require additional technical, security, privacy, and legal assessment before quoting.
 */
export const enSolutionCategories: readonly EnSolutionCategory[] = [
  {
    number: '01',
    name: 'Business Presence Websites',
    fits: 'Core company identity, opening hours, service summary, and contact credibility for local shops, solo operators, and SMBs.',
    scopeTrack: 'One-Page ($349) / Multi-Page ($749)',
  },
  {
    number: '02',
    name: 'Landing Pages & Campaign Websites',
    fits: 'Single-offer conversion pages built specifically for ad campaigns, seasonal promos, product launches, or event sign-ups.',
    scopeTrack: 'One-Page Business Website ($349)',
  },
  {
    number: '03',
    name: 'Company & Corporate Websites',
    fits: 'Multi-page organizational structure covering company background, service divisions, compliance notes, and team contact routing.',
    scopeTrack: 'Multi-Page ($749) / Custom SOW',
  },
  {
    number: '04',
    name: 'Professional & Service Business Websites',
    fits: 'Authority and intake sites for consultants, legal/accounting firms, training centers, and regulated clinics explaining credentials.',
    scopeTrack: 'One-Page ($349) / Multi-Page ($749) / Custom SOW',
    requiresExtraReview: true,
  },
  {
    number: '05',
    name: 'Product & Service Catalogs',
    fits: 'Static searchable directories (max 25 items) with category filters, technical spec views, and WhatsApp/RFQ inquiry lists (no cart checkout).',
    scopeTrack: 'Retail/F&B: Multi-Page ($749) · B2B Product Catalog: $1,099',
  },
  {
    number: '06',
    name: 'Portfolio & Project Showcase Websites',
    fits: 'Visual case-study galleries organized by discipline so architects, creative studios, and contractors prove past execution quality.',
    scopeTrack: 'Multi-Page Business Website ($749)',
  },
  {
    number: '07',
    name: 'Booking & Appointment Websites',
    fits: 'Schedule-driven businesses (salons, spas, clinics, workshops) structured around treatment menus, duration, and slot requests or DB locks.',
    scopeTrack: 'Manual WA Request ($349-$749) · Live DB Lock: Custom App ($2,499+)',
    requiresExtraReview: true,
  },
  {
    number: '08',
    name: 'Ecommerce Websites',
    fits: 'Transactional online stores featuring shopping carts, automated shipping/tax rules, payment gateways, customer accounts, and order dashboards.',
    scopeTrack: 'Custom Written SOW Quotation · From $2,499',
    requiresExtraReview: true,
  },
  {
    number: '09',
    name: 'Specialized B2B & Industrial Websites',
    fits: 'Procurement-ready portals for heavy equipment fleets, industrial material suppliers, and logistics operators needing tonnage specs and mobilization terms.',
    scopeTrack: 'B2B Catalog ($1,099) / Rental ($999) / Multi-Page ($749)',
  },
  {
    number: '10',
    name: 'Custom Web Application',
    fits: 'Authenticated operational portals, relational SQL databases, inventory CRUD, and tailored multi-role workflow software.',
    scopeTrack: 'Custom Functional Spec & SOW · From $2,499',
    requiresExtraReview: true,
  },
];

export const enNavLinks = [
  { label: 'Home', to: '/en' },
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
  googleBusiness:
    'Hello Aga, I would like to discuss Google Reviews Embed ($59) and website visibility options for my business.',
} as const;

export type EnProjectClassification = 'Commercial Client' | 'Institutional / Academic Project';

export interface EnCaseStudy {
  readonly id: string;
  readonly title: string;
  readonly classification: EnProjectClassification;
  readonly buildOrigin: string;
  readonly relevance: string;
  readonly sector: string;
  readonly location: string;
  readonly clientNeed: string;
  readonly purpose: string;
  readonly challenge: string;
  readonly workCompleted: string;
  readonly technicalConsideration: string;
  readonly outcome: string;
  readonly displayPermissionNote: string;
  readonly stack: readonly string[];
  readonly deliverables: readonly string[];
  readonly image: string;
  readonly mobileImage?: string;
  readonly liveUrl: string;
  readonly domainLabel: string;
}

const enAllVerifiedProjects: readonly EnCaseStudy[] = [
  {
    id: 'waja-mulia-indah',
    title: 'PT. Waja Mulia Indah',
    classification: 'Commercial Client',
    buildOrigin: 'Existing website continued & improved',
    relevance: 'Industrial suppliers, B2B distributors, and companies with a stalled website needing cleanup and catalog structure.',
    sector: 'B2B Metal & Industrial Material Supplier',
    location: 'Medan, Indonesia',
    clientNeed:
      'A working company profile and searchable industrial metal catalog so construction buyers can check available grades and contact sales directly.',
    purpose:
      'Restore and modernize the corporate website and metal catalog for a steel and non-ferrous material supplier.',
    challenge:
      'The previous site had stalled partway through development without a structured product catalog, and large unoptimized images slowed down mobile browsing.',
    workCompleted:
      'I took over the existing PHP, HTML, and CSS codebase, added an Our Products catalog covering Stainless Steel, Aluminium, Brass, and Copper, converted oversized photos to WebP, and updated sales contact links.',
    technicalConsideration:
      'Keeping the working foundation while fixing images and missing catalog sections brought the site back online cleanly without unnecessary rebuild costs.',
    outcome:
      'Live corporate site and metal catalog active at www.wajamedan.com with updated business contact channels.',
    displayPermissionNote:
      'Verified live domain link; displayed as a factual build reference without invented testimonials or metrics.',
    stack: ['HTML', 'PHP', 'CSS', 'WebP Optimization'],
    deliverables: [
      'Official company profile pages',
      'Industrial metal product catalog (Stainless Steel, Aluminium, Brass, Copper)',
      'Direct B2B sales contact routing',
    ],
    image: '/images/projects/waja-mulia-indah.webp',
    mobileImage: '/images/projects/waja-mulia-indah-mobile.webp',
    liveUrl: 'https://www.wajamedan.com/',
    domainLabel: 'wajamedan.com',
  },
  {
    id: 'fastclean',
    title: 'Fastclean Cleaning Service',
    classification: 'Commercial Client',
    buildOrigin: 'Built from scratch',
    relevance: 'Local service providers, cleaning companies, and field trades targeting mobile-first local inquiries.',
    sector: 'Commercial & Residential Cleaning',
    location: 'Semarang, Indonesia',
    clientNeed:
      'One fast mobile website showing commercial and home cleaning services, covered areas, and direct messaging buttons.',
    purpose:
      'Present cleaning service categories, local service coverage, and straightforward booking inquiries cleanly.',
    challenge:
      'Customers browsing on mobile connections need quick answers on what cleaning services are offered and which neighborhoods are covered.',
    workCompleted:
      'I designed and built a lightweight static website with Next.js, TypeScript, and Tailwind CSS deployed on Cloudflare Pages edge hosting with zero monthly server cost.',
    technicalConsideration:
      'Static hosting keeps mobile loading quick across varying data speeds without ongoing VPS fees.',
    outcome:
      'Active live website at fastclean.my.id separating residential and commercial cleaning information.',
    displayPermissionNote:
      'Verified live domain link; factual build scope only with no invented traffic or conversion figures.',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Cloudflare Pages'],
    deliverables: [
      'Commercial & residential cleaning service directory',
      'Regional service coverage list',
      'Direct WhatsApp messaging buttons',
    ],
    image: '/images/projects/fastclean.webp',
    mobileImage: '/images/projects/fastclean-mobile.webp',
    liveUrl: 'https://fastclean.my.id/',
    domainLabel: 'fastclean.my.id',
  },
  {
    id: 'pratama-tehnik',
    title: 'Pratama Tehnik Service',
    classification: 'Commercial Client',
    buildOrigin: 'Built from scratch',
    relevance: 'Repair technicians, appliance services, and local trades needing clear symptom & area coverage.',
    sector: 'Field Technical Repair Service',
    location: 'Jakarta, Indonesia',
    clientNeed:
      'A clear service landing page helping urgent repair customers check supported appliance issues, Jakarta districts covered, and contact buttons immediately.',
    purpose:
      'Organize repair categories and service coverage areas clearly before a customer calls or sends a message.',
    challenge:
      'Visitors needing urgent technician dispatch leave quickly if supported repair issues and covered areas are hidden below long text.',
    workCompleted:
      'I built a structured service site using Next.js, React, TypeScript, Tailwind CSS, symptom breakdowns, district coverage, and clean Schema.org metadata.',
    technicalConsideration:
      'Placing common repair issues and service districts upfront helps callers confirm fit before starting a chat.',
    outcome:
      'Active live domain at www.pratama-tehnik.com with clear repair guides and direct contact links.',
    displayPermissionNote:
      'Verified live domain link; presented strictly for technical delivery reference.',
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS', 'Schema.org'],
    deliverables: [
      'Appliance repair & symptom overview',
      'Jakarta district coverage breakdown',
      'Direct WhatsApp contact & LocalBusiness schema',
    ],
    image: '/images/projects/pratama-tehnik.webp',
    mobileImage: '/images/projects/pratama-tehnik-mobile.webp',
    liveUrl: 'https://www.pratama-tehnik.com/',
    domainLabel: 'pratama-tehnik.com',
  },
  {
    id: 'bkj',
    title: 'BKJ Group (PT Bintang Kepri Jaya)',
    classification: 'Commercial Client',
    buildOrigin: 'Built from scratch (custom portal + CMS)',
    relevance: 'Corporate groups, maritime/logistics firms, and multi-division businesses needing role-based CMS & bilingual content.',
    sector: 'Maritime Logistics, Shipping Agency & Stevedoring',
    location: 'Riau Islands, Indonesia',
    clientNeed:
      'A unified corporate web portal and CMS for a maritime logistics group to manage company profiles, subsidiary directories, service divisions, and bilingual updates.',
    purpose:
      'Present corporate maritime, ship agency, and stevedoring capabilities across parent and subsidiary divisions cleanly.',
    challenge:
      'Managing multiple subsidiary profiles, corporate news, media galleries, and Indonesian/English content centrally without fragmented static files.',
    workCompleted:
      'I built a database-backed corporate portal and custom admin CMS using Laravel 13, MySQL, Tailwind CSS, Alpine.js, and Spatie Media Library with ID/EN localization.',
    technicalConsideration:
      'Selected Laravel MVC and role-based access control so internal teams can update subsidiary profiles, services, and corporate articles independently.',
    outcome:
      'Active live corporate website at bkjgrup.com presenting group logistics and maritime services.',
    displayPermissionNote:
      'Verified live domain link; technical build reference only without invented traffic or financial metrics.',
    stack: ['Laravel 13', 'Tailwind CSS', 'Alpine.js', 'MySQL', 'Spatie Media'],
    deliverables: [
      'Corporate portal & subsidiary directory management',
      'Role-based CMS for services, gallery & news',
      'Indonesian & English bilingual presentation',
    ],
    image: '/images/projects/bkj.webp',
    mobileImage: '/images/projects/bkj-mobile.webp',
    liveUrl: 'https://bkjgrup.com/',
    domainLabel: 'bkjgrup.com',
  },
  {
    id: 'alisha-travel',
    title: 'Alisha Travel (Rental Motor Pontianak)',
    classification: 'Commercial Client',
    buildOrigin: 'Built from scratch',
    relevance: 'Motorbike/car rental operators and local travel businesses needing transparent rates, terms, and WhatsApp booking inquiries.',
    sector: 'Motorbike Rental & Local Travel',
    location: 'Pontianak, Indonesia',
    clientNeed:
      'A clear website for daily, weekly, and monthly motorbike rentals in Pontianak with transparent local rates, clear terms, and direct WhatsApp booking.',
    purpose:
      'Present rental rates, included gear, clear rental requirements, location details, and direct WhatsApp booking.',
    challenge:
      'Out-of-town travelers needed quick clarity on daily/weekly pricing, included helmet/raincoat gear, delivery pickup, and rental requirements before messaging.',
    workCompleted:
      'Built a responsive rental website featuring dedicated Rates, Requirements, Booking Form, Location sections, and direct WhatsApp inquiry links.',
    technicalConsideration:
      'Lightweight mobile-friendly layout putting key rental rates, included facilities, and WhatsApp booking upfront.',
    outcome:
      'Active live website at rentalmotor-pontianak.com serving Pontianak motorbike rental inquiries.',
    displayPermissionNote:
      'Verified live domain link; factual build reference with zero invented metrics.',
    stack: ['Responsive Web', 'Rental Rate Showcase', 'WhatsApp Booking Flow'],
    deliverables: [
      'Daily, weekly & monthly rental rate presentation',
      'Clear requirements, facilities & location sections',
      'Booking form & direct WhatsApp inquiry buttons',
    ],
    image: '/images/projects/alishatravel.webp',
    mobileImage: '/images/projects/alishatravel-mobile.webp',
    liveUrl: 'https://rentalmotor-pontianak.com/',
    domainLabel: 'rentalmotor-pontianak.com',
  },
  {
    id: 'wilmarbuku',
    title: 'Wilmar Buku',
    classification: 'Institutional / Academic Project',
    buildOrigin: 'Institutional / academic project (non-commercial)',
    relevance: 'Technical reference for organizations needing Google login, database workflows, and PDF report exports.',
    sector: 'Academic Library Portal (.ac.id)',
    location: 'Deli Serdang, Indonesia (.ac.id)',
    clientNeed:
      'An institutional web portal for Politeknik Wilmar Bisnis Indonesia library operations to record book donations and generate printable certificates.',
    purpose:
      'Academic/internship (PKL) library portal managing book donation submissions, review status, and PDF receipts.',
    challenge:
      'Tracking donation statuses in spreadsheets made it difficult to verify submissions cleanly or generate consistent PDF donation records.',
    workCompleted:
      'I built a database-backed web portal with Laravel 13, Tailwind CSS, Alpine.js, Laravel Reverb (WebSockets), MySQL, Google OAuth 2.0 sign-in, and automated PDF generation.',
    technicalConsideration:
      'Non-commercial academic/PKL portal presented purely as a software reference without implying institutional endorsement. Shows the clear difference between static brochure sites and custom database applications.',
    outcome:
      'Operating on the official academic subdomain donasi-buku.wbi.ac.id for library donation tracking.',
    displayPermissionNote:
      'Institutional academic project (.ac.id); classified separately from paid commercial clients.',
    stack: ['Laravel 13', 'Tailwind CSS', 'Alpine.js', 'Laravel Reverb', 'MySQL'],
    deliverables: [
      'Authenticated library donation portal (.ac.id)',
      'Google OAuth 2.0 sign-in & MySQL data schema',
      'Real-time status tracking & PDF report export',
    ],
    image: '/images/projects/wilmarbuku.webp',
    mobileImage: '/images/projects/wilmarbuku-mobile.webp',
    liveUrl: 'https://donasi-buku.wbi.ac.id/',
    domainLabel: 'donasi-buku.wbi.ac.id',
  },
];

export const enVerifiedProjects: readonly EnCaseStudy[] = enAllVerifiedProjects.filter(
  (p) => BKJ_PUBLIC_LISTING_ENABLED || p.id !== 'bkj'
);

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
  readonly mobileImage: string;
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
    image: '/images/screens/en-industrial-catalog-desktop.webp?v=1',
    mobileImage: '/images/screens/en-industrial-catalog-mobile.webp?v=1',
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
    image: '/images/screens/en-equipment-rental-desktop.webp?v=1',
    mobileImage: '/images/screens/en-equipment-rental-mobile.webp?v=1',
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
    image: '/images/screens/en-contractor-desktop.webp?v=1',
    mobileImage: '/images/screens/en-contractor-mobile.webp?v=1',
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
    image: '/images/screens/en-restaurant-bistro-desktop.webp?v=1',
    mobileImage: '/images/screens/en-restaurant-bistro-mobile.webp?v=1',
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
    image: '/images/screens/en-retail-catalog-desktop.webp?v=1',
    mobileImage: '/images/screens/en-retail-catalog-mobile.webp?v=1',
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
    bestService: 'One-Page Business Website (menu showcase) or Multi-Page Business Website',
    startingPrice: 'From $349 (Launch) or Custom Quote for larger menus',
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
    startingPrice: 'From $749 (static Growth layout) or Custom Quote per catalog size',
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
    startingPrice: 'From $349 (single-page Launch) / $749 (multi-page Growth)',
    scopeBoundary: 'Appointment requests go manually to WhatsApp; separate from $999 Equipment Rental.',
    customQuoteNote: 'Live calendar slot locking, staff rosters, deposits, or client accounts.',
    ctaLabel: 'Plan a Booking Website',
    ctaTo: '/en/inquiry?service=booking-appointments',
  },
  {
    number: '04',
    customer: 'Professional Consultant / Firm',
    need: 'Credible company website explaining expertise, services, and clear inquiry steps.',
    bestService: 'Business Websites (Launch or Growth)',
    startingPrice: 'From $349 (1-page) / $749 (up to 5 routes)',
    scopeBoundary: 'Structured pages, bio/capability overview, and inquiry brief builder.',
    customQuoteNote: 'Client portals, gated document vaults, or multi-language CMS publishing.',
    ctaLabel: 'Plan a Service Site',
    ctaTo: '/en/inquiry?service=business-websites',
  },
  {
    number: '05',
    customer: 'Contractor or Engineering Firm',
    need: 'Project portfolio, technical disciplines, coverage area, and site survey inquiries.',
    bestService: 'Multi-Page Business Website (Portfolio & Showcase)',
    startingPrice: 'From $749 (max 5 routes, up to 12 projects)',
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
    startingPrice: 'From $1,099 (max 25 SKUs, 5 categories from CSV)',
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
    startingPrice: 'From $999 (max 20 units, 4 categories)',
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
    startingPrice: 'Custom quote (From $2,499 baseline)',
    scopeBoundary: 'Never promised inside $349-$1,099 static website packages.',
    customQuoteNote: 'Cart, shipping rates, payment gateway review, tax rules, and order dashboard.',
    ctaLabel: 'Request Ecommerce Quote',
    ctaTo: '/en/inquiry?service=ecommerce-store',
  },
  {
    number: '09',
    customer: 'Startup / Multi-Page Brand',
    need: 'Cohesive product story, multiple feature/service pages, and lead capture CTA.',
    bestService: 'Multi-Page Business Website (or One-Page for single-page MVP)',
    startingPrice: 'From $749 (max 5 routes) / $349 (1-page Launch)',
    scopeBoundary: 'Performance-tuned static architecture; source code handed over upon final payment.',
    customQuoteNote: 'User authentication, SaaS billing, dashboards, or live backend APIs.',
    ctaLabel: 'Plan a Startup Website',
    ctaTo: '/en/inquiry?service=business-websites',
  },
  {
    number: '10',
    customer: 'Enterprise / Custom Operations',
    need: 'Tailored internal workflow portal, database app, or multi-role business tool.',
    bestService: 'Custom Web Application (Functional Spec & SOW)',
    startingPrice: 'From $2,499 (baseline MVP: 1 workflow, 2 roles, 4 SQL entities)',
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
    title: 'Clinics, Travel & Multi-Vendor Marketplaces',
    plannedCapabilities:
      'Prioritized strictly according to verified client inquiry volume and applicable compliance/privacy review requirements.',
    status: 'Market-Demand Backlog',
  },
];

export const enHomeFaqs = [
  {
    q: 'Why work directly with one developer instead of a multi-layer agency?',
    a: 'You speak directly with me from planning through final source code handover. There are no account managers, recurring studio retainers, or hidden layers of outsourcing.',
  },
  {
    q: 'Are the listed USD figures final quotes for unlimited pages?',
    a: 'No. The USD amounts shown here ($349 to From $2,499) are starting prices with defined page, SKU, equipment unit, and revision limits. Every project gets a written scope quote before you pay a deposit.',
  },
  {
    q: 'Which industries and project types do you work with?',
    a: 'I work remotely from Indonesia (UTC+7) via async written briefs with small businesses, retail shops, restaurants, consultants, contractors, suppliers, and teams looking for scope-bounded websites or custom web software.',
  },
  {
    q: 'Do you build both simple business websites and custom web applications?',
    a: 'Yes. Profiles, landing pages, menus, portfolios, product catalogs, and rental showcases run on fast static hosting without mandatory monthly fees. Logins, live booking locks, ecommerce checkouts, and SQL databases are scoped separately under Custom Web Applications.',
  },
  {
    q: 'Who owns the domain name and source code once launched?',
    a: 'Your business registers and owns its domain directly. Upon final balance settlement, I transfer the complete source repository and handover notes straight to you.',
  },
] as const;
