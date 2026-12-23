export interface EnServiceFaq {
  readonly q: string;
  readonly a: string;
}

export interface EnServiceSpec {
  readonly slug: string;
  readonly path: string;
  readonly number: string;
  readonly title: string;
  readonly shortTitle: string;
  readonly startingPriceBadge: string;
  readonly startingPriceDetail: string;
  readonly scopeGrowthRule: string;
  readonly referenceLink: { readonly label: string; readonly to: string };
  readonly seoTitle: string;
  readonly seoDescription: string;
  readonly schemaName: string;
  readonly summary: string;
  readonly headline: string;
  readonly lead: string;
  readonly image: string;
  readonly imageAlt: string;
  readonly imageCaption: string;
  readonly idealSectors: readonly {
    readonly name: string;
    readonly detail: string;
  }[];
  readonly problemsAddressed: readonly string[];
  readonly deliverables: readonly string[];
  readonly exclusions: readonly string[];
  readonly optionalAddOns: readonly string[];
  readonly deliveryProcess: readonly {
    readonly phase: string;
    readonly detail: string;
  }[];
  readonly clientInputsNeeded: readonly string[];
  readonly architectureHighlights: readonly {
    readonly heading: string;
    readonly detail: string;
  }[];
  readonly relatedPaths: readonly string[];
  readonly faqs: readonly EnServiceFaq[];
}

export const enServices: readonly EnServiceSpec[] = [
  {
    slug: 'business-websites',
    path: '/en/services/business-websites',
    number: '01',
    title: 'Business Websites',
    shortTitle: 'Business Websites',
    startingPriceBadge: 'Introductory Starting: Launch $350 / Growth $750',
    startingPriceDetail:
      'Business Launch ($350) covers 1 responsive landing page (max 6 sections), core service info, contact CTA, basic technical SEO, and 2 minor revisions. Business Growth ($750) covers max 5 pages, company profile & showcase (max 12 projects), 3 minor revisions, and full source handover.',
    scopeGrowthRule:
      'Extra pages, additional languages, or structural changes after staging approval are quoted transparently via a written Change Request before work starts.',
    referenceLink: {
      label: 'Launch Interactive Contractor Demo',
      to: '/en/demos/contractor',
    },
    seoTitle: 'Business Websites for Companies & Service Brands Worldwide | Web by Aga',
    seoDescription:
      'Focused single-page ($350 Launch) and multi-page ($750 Growth) websites for solo owners, startups, SMEs, cafes, clinics, and companies across industries.',
    schemaName: 'Business Website Development',
    summary:
      'Company profiles, solo business sites, and multi-page company websites built around what you offer, for businesses across all industries.',
    headline: 'Clear websites for solo owners, growing companies, and service brands.',
    lead: 'Buyers check your website before reaching out. I plan and build fast, readable single-page ($350 Launch) or multi-page ($750 Growth) websites that explain what you offer, where you operate, and how to contact you.',
    image: '/images/demos/contractor/hero.webp',
    imageAlt: 'Concept demonstration visual for a multi-page business website',
    imageCaption: 'Concept Demonstration · Sample Data · Not a Commercial Client Project.',
    idealSectors: [
      {
        name: 'Solo Owners, Consultants & Startups',
        detail: 'Present core services, credentials, and direct WhatsApp or brief inquiries in a focused single-page layout.',
      },
      {
        name: 'Retail, F&B & Local Service Businesses',
        detail: 'Show menus, opening hours, locations, and primary services clearly without forcing an industrial RFQ template.',
      },
      {
        name: 'Growing Companies & Studios',
        detail: 'Organize multi-page capability breakdowns, team or case documentation, and inquiry routing.',
      },
      {
        name: 'Contractors, Facilities & Field Trades',
        detail: 'Present service districts, project documentation, safety readiness, and direct survey request channels.',
      },
    ],
    problemsAddressed: [
      'Outdated or abandoned agency websites that fail mobile loading checks in the field.',
      'Prospects struggling to verify what services you cover and which regions you operate in.',
      'Heavy CMS themes requiring constant plugin patching for simple brochure content.',
    ],
    deliverables: [
      'Responsive desktop, tablet, and mobile layouts tested across standard viewports',
      'Clean information architecture (company overview, core services, project gallery if Growth, contact)',
      'Technical SEO baseline (semantic HTML, canonical URLs, Open Graph metadata, sitemap)',
      'Direct source handover and deployment guidance to client-owned domain and static hosting',
    ],
    exclusions: [
      'User logins, customer portals, or relational database workflows (covered under Custom Web Applications)',
      'Searchable multi-SKU catalogs or e-commerce payment checkout',
      'Guaranteed search engine rankings, paid ad spend, or third-party stock media licensing fees',
      'Ongoing content updates after launch unless agreed under an optional care plan',
    ],
    optionalAddOns: [
      'Additional service division or branch pages',
      'Bilingual layout setup with client-supplied translated copy',
      'Optional monthly maintenance and light content updates',
    ],
    deliveryProcess: [
      {
        phase: '01 · Discovery & Written SOW',
        detail: 'Review business goals, existing materials, and exact page cap before locking fixed scope and schedule.',
      },
      {
        phase: '02 · Build & Staging Review',
        detail: 'Develop responsive components and publish to a staging link for consolidated minor revision rounds.',
      },
      {
        phase: '03 · Launch & Handover',
        detail: 'Final sign-off, DNS/domain launch, source code handover, and 14-day scope-defect warranty window.',
      },
    ],
    clientInputsNeeded: [
      'Company name, registration/location details, and service coverage regions',
      'Core service list, capability summary, and verified project photos (if applicable)',
      'Preferred contact channels and domain registrar access for final deployment',
    ],
    architectureHighlights: [
      {
        heading: 'Procurement-Ready Information Hierarchy',
        detail: 'Core capabilities, coverage area, and verified company profile appear early so evaluators do not hunt through marketing fluff.',
      },
      {
        heading: 'Fast Static Delivery Architecture',
        detail: 'Clean semantic HTML, optimized WebP imagery, and lightweight client bundles keep pages responsive on mobile networks in the field.',
      },
      {
        heading: 'Clean Technical SEO Foundation',
        detail: 'Structured headings, descriptive metadata, canonical tags, and Schema.org markup built into every route without making ranking guarantees.',
      },
    ],
    relatedPaths: [
      '/en/services/industrial-product-catalogs',
      '/en/services/equipment-rental-websites',
      '/en/services/custom-business-web-applications',
    ],
    faqs: [
      {
        q: 'Who are Business Websites built for?',
        a: 'Business Launch ($350) fits any solo owner, consultant, shop, cafe, or trade needing one crisp landing page. Business Growth ($750) serves any growing company, studio, retail brand, or contractor needing up to 5 structured routes.',
      },
      {
        q: 'What is included in Business Launch ($350) vs Business Growth ($750)?',
        a: 'Launch covers 1 structured landing page (max 6 sections) and 2 minor revisions for essential business positioning. Growth expands up to 5 pages, showcase cards (max 12 projects), Schema/Open Graph metadata, 3 minor revisions, and full source handover.',
      },
      {
        q: 'What happens if I need more pages later?',
        a: 'Additional pages or division profiles can be added cleanly via a written Change Request specifying the added scope and timeline before work begins.',
      },
    ],
  },
  {
    slug: 'industrial-product-catalogs',
    path: '/en/services/industrial-product-catalogs',
    number: '02',
    title: 'Industrial Product Catalogs',
    shortTitle: 'Industrial Catalogs',
    startingPriceBadge: 'Introductory Starting: $1,100',
    startingPriceDetail:
      'Industrial Catalog & RFQ ($1,100 introductory starting price) covers a searchable catalog seeded up to 25 SKUs across max 5 categories, keyword search, category filters, technical spec view, multi-item RFQ brief builder, and 3 minor revision rounds.',
    scopeGrowthRule:
      'Additional SKU batches beyond 25 items are quoted per CSV batch; live ERP inventory sync or self-service admin CMS login quotes under Custom Business Web Applications.',
    referenceLink: {
      label: 'Launch Interactive Industrial Catalog Demo',
      to: '/en/demos/industrial-catalog',
    },
    seoTitle: 'Industrial Product Catalog Websites for B2B Suppliers | Web by Aga',
    seoDescription:
      'Searchable B2B product catalog websites for industrial suppliers and distributors ($1,100 starting tier: max 25 SKUs, 5 categories, technical specs, and RFQ brief builder).',
    schemaName: 'Industrial Product Catalog Web Development',
    summary:
      'Searchable digital catalogs replacing heavy PDFs with structured SKU specs, category filters, and direct RFQ inquiry flows.',
    headline: 'Searchable B2B catalogs built for industrial suppliers and distributors.',
    lead: 'Buyers should not have to download a 40 MB PDF on their phone just to check a material grade or SKU dimension. I turn technical product lines into fast web catalogs designed around quote-based B2B sales.',
    image: '/images/demos/industrial-catalog/hero.webp',
    imageAlt: 'Concept demonstration visual for an industrial product catalog website',
    imageCaption: 'Concept Demonstration · Sample Data · Not a Commercial Client Project.',
    idealSectors: [
      {
        name: 'Metals, Steel & Building Material Suppliers',
        detail: 'Group grades, thicknesses, sheet sizes, and standard finishes so purchasing teams verify stock quickly.',
      },
      {
        name: 'Industrial Tools, Spare Parts & Hardware',
        detail: 'Make part numbers, compatibility notes, and technical categories searchable in seconds.',
      },
      {
        name: 'PPE, Safety & Workwear Distributors',
        detail: 'Display product specifications, sizing ranges, and minimum order requirements clearly.',
      },
      {
        name: 'Packaging & Custom Manufacturing',
        detail: 'Present material options, dimensions, and custom production specifications before buyers ask for a quote.',
      },
    ],
    problemsAddressed: [
      'Large PDF catalogs that fail to load or require pinching/zooming on purchasing staff phones.',
      'Inquiries arriving without exact part codes, dimensions, or minimum order clarity.',
      'High marketplace commissions or rigid retail templates unsuited to quote-based B2B supply.',
    ],
    deliverables: [
      'Up to 25 SKUs seeded across max 5 product categories from structured Client CSV',
      'Instant keyword/SKU search, category filtering, and technical specification views',
      'Structured multi-item RFQ inquiry brief builder (no retail payment cart)',
      'WebP media pipeline, 3 minor revision rounds, and full data/source code handover',
    ],
    exclusions: [
      'ERP stock synchronization, online card checkout, or unlimited SKU import',
      'Self-service admin CRUD panels (available via Custom Business Web Applications)',
      'Manual extraction/copywriting from unorganized multi-hundred-page PDFs unless scoped separately',
    ],
    optionalAddOns: [
      'Additional initial SKU import batches beyond 25 SKUs from clean CSV',
      'Bilingual catalog labels for cross-border distribution',
      'Upgrade to database-backed admin catalog under Custom Web Applications',
    ],
    deliveryProcess: [
      {
        phase: '01 · Taxonomy & CSV Audit',
        detail: 'Verify product spreadsheet columns, categories (max 5), and initial SKU count (max 25) before confirming fixed scope.',
      },
      {
        phase: '02 · Catalog UI & SKU Import',
        detail: 'Build filter/search views, import SKU specs, wire RFQ brief builder, and review on staging.',
      },
      {
        phase: '03 · Launch & Data Handover',
        detail: 'Deploy fast static bundle and hand over structured product files and source repository.',
      },
    ],
    clientInputsNeeded: [
      'Structured product list (CSV/spreadsheet) with SKU codes, categories, and key specs',
      'Clean product photos or manufacturer spec sheets with usage rights',
      'MOQ notes, unit designations, and target RFQ destination details',
    ],
    architectureHighlights: [
      {
        heading: 'Category Filtering & SKU Lookup',
        detail: 'Instant client-side or database-backed filtering by product line, material, or part code without slow page reloads.',
      },
      {
        heading: 'Quote-First B2B Product Views',
        detail: 'Supports non-fixed pricing, MOQ notes, and technical spec tables tailored to request-for-quote purchasing rather than retail checkout.',
      },
      {
        heading: 'Lightweight Product Media',
        detail: 'Modern WebP image pipelines keep multi-item catalogs fast even on field connections.',
      },
    ],
    relatedPaths: [
      '/en/services/business-websites',
      '/en/services/equipment-rental-websites',
      '/en/services/custom-business-web-applications',
    ],
    faqs: [
      {
        q: 'What is the difference between a product catalog site and a retail e-commerce store?',
        a: 'A B2B product catalog focuses on technical specifications, category discovery, and RFQ requests where pricing depends on volume, delivery terms, or custom specs. Retail checkout carts and ERP sync are excluded from the $1,100 static catalog tier.',
      },
      {
        q: 'Can my team update product items or exceed 25 SKUs?',
        a: 'Yes. Extra SKU batches from CSV can be quoted separately, or if internal staff need a login dashboard to manage larger inventory independently, I scope a Custom Business Web Application.',
      },
      {
        q: 'Have you built a real B2B supplier catalog?',
        a: 'Yes. I maintained and built the industrial metal product catalog module for PT. Waja Mulia Indah (wajamedan.com) covering Stainless Steel, Aluminium, Brass, and Copper lines.',
      },
    ],
  },
  {
    slug: 'equipment-rental-websites',
    path: '/en/services/equipment-rental-websites',
    number: '03',
    title: 'Equipment Rental Websites',
    shortTitle: 'Equipment Rental',
    startingPriceBadge: 'Introductory Starting: $1,000',
    startingPriceDetail:
      'Equipment Rental ($1,000 introductory starting price) covers a fleet directory up to 20 rental units across max 4 categories, equipment capacity and spec cards, rental terms, availability inquiry brief builder, and 3 minor revision rounds.',
    scopeGrowthRule:
      'Extra unit imports beyond 20 machines are quoted separately; automated calendar locking and real-time dispatch control require Custom Business Web Application scope.',
    referenceLink: {
      label: 'Launch Interactive Equipment Rental Demo',
      to: '/en/demos/equipment-rental',
    },
    seoTitle: 'Equipment Rental & Fleet Website Development | Web by Aga',
    seoDescription:
      'Websites for heavy equipment rental and fleet operators ($1,000 starting tier: max 20 units, 4 categories, spec cards, rental terms, and availability inquiry brief).',
    schemaName: 'Equipment Rental Website Development',
    summary:
      'Fleet and machinery showcase sites presenting unit capacities, operating specs, rental terms, and fast availability checks.',
    headline: 'Fleet and machinery websites built for equipment rental operators.',
    lead: 'Site managers and project coordinators need unit capacity, operating specifications, and availability answers fast. I build rental websites that organize your fleet cleanly so inquiries arrive with the right machine already selected.',
    image: '/images/demos/alat-berat/hero.webp',
    imageAlt: 'Concept demonstration visual for a heavy equipment rental website',
    imageCaption: 'Concept Demonstration · Sample Data · Not a Commercial Client Project.',
    idealSectors: [
      {
        name: 'Heavy Equipment Hire',
        detail: 'Excavators, cranes, forklifts, wheel loaders, and earthmoving fleets organized by tonnage and class.',
      },
      {
        name: 'Generator & Power Equipment Rental',
        detail: 'Display kVA ratings, silent-type options, fuel notes, and mobilization coverage clearly.',
      },
      {
        name: 'Commercial & Corporate Fleet Rental',
        detail: 'Structure operational vehicles, contract duration options, and driver or maintenance policies.',
      },
      {
        name: 'Industrial Scaffolding & Site Gear',
        detail: 'List modular sets, technical dimensions, and project-site delivery coverage.',
      },
    ],
    problemsAddressed: [
      'Dispatch teams answering repetitive calls asking for machine capacity, dimensions, or rental minimums.',
      'Rental inquiries arriving without project site location, duration, or operator requirements.',
      'Overpaying for complex booking software when dispatch confirmation happens manually.',
    ],
    deliverables: [
      'Filterable fleet directory (max 20 units across max 4 categories)',
      'Unit cards detailing capacity specifications, minimum shift/duration, and mobilization/operator notes',
      'Structured availability inquiry brief builder capturing unit, duration, and project location',
      'Mobile-first interface QA, 3 minor revision rounds, and full source code handover',
    ],
    exclusions: [
      'Automatic live calendar locking or database reservations (structured inquiries route for manual confirmation; live locking requires Custom Web App)',
      'Online security deposit collection or automated contract e-signing',
      'GPS telematics or third-party fleet tracking integrations unless scoped separately',
    ],
    optionalAddOns: [
      'Additional equipment unit imports beyond initial 20-unit fleet cap',
      'Dedicated mobilization zone breakdown pages',
      'Upgrade to live dispatch & inventory locking system via Custom Web Applications',
    ],
    deliveryProcess: [
      {
        phase: '01 · Fleet & Terms Audit',
        detail: 'Map unit classes (max 4), machine counts (max 20), capacities, and dispatch policies into a clear SOW.',
      },
      {
        phase: '02 · Directory & Brief Build',
        detail: 'Implement fleet filters, unit specs, and availability brief flow for staging review.',
      },
      {
        phase: '03 · Launch & Handover',
        detail: 'Publish to client domain, deliver full source code, and begin 14-day bug warranty.',
      },
    ],
    clientInputsNeeded: [
      'Fleet list with unit models, capacities, and optional daily/monthly reference rates',
      'Rental terms (minimum shifts/hours, operator inclusion, mobilization coverage)',
      'Authentic unit/yard photos (or explicit agreement on placeholder imagery during build)',
    ],
    architectureHighlights: [
      {
        heading: 'Unit-First Fleet Directory',
        detail: 'Filterable equipment categories with key capacity figures, operating specs, and mobilization notes upfront.',
      },
      {
        heading: 'Pre-Structured Availability Requests',
        detail: 'Inquiries capture selected equipment type, estimated duration, and project location to reduce back-and-forth messaging.',
      },
      {
        heading: 'Clear Distinction: Inquiry vs. Live Slot Locking',
        detail: 'I clearly separate static inquiry fleets from database-locked live reservation calendars so you never pay for infrastructure you do not need.',
      },
    ],
    relatedPaths: [
      '/en/services/business-websites',
      '/en/services/industrial-product-catalogs',
      '/en/services/custom-business-web-applications',
    ],
    faqs: [
      {
        q: 'Can I show hourly, daily, or monthly rental rates, or hide rates for quote-only units?',
        a: 'Both approaches are supported. Many heavy equipment operators show baseline specs with quote-based mobilization pricing, while fleet operators display standard rate tiers.',
      },
      {
        q: 'Does an equipment rental website include automatic calendar slot locking?',
        a: 'No. The $1,000 tier routes structured availability inquiries to your dispatch team for manual confirmation. Automatic inventory locking requires a Custom Business Web Application.',
      },
    ],
  },
  {
    slug: 'custom-business-web-applications',
    path: '/en/services/custom-business-web-applications',
    number: '04',
    title: 'Custom Business Web Applications',
    shortTitle: 'Custom Web Apps',
    startingPriceBadge: 'Custom SOW Quote: From $2,500',
    startingPriceDetail:
      'Custom Business Web Application (From $2,500) is quoted strictly from a written Functional Specification & SOW. Minimum MVP floor covers 1 core workflow, role-based auth (max 2 roles), relational SQL DB (max 4 entities), 2 spec sign-offs, and 2 UAT passes.',
    scopeGrowthRule:
      'No unlimited features or integrations: additional workflows, admin modules, or external API bridges expand strictly through separate written quotations.',
    referenceLink: {
      label: 'Inspect Verified Institutional App Case Study (Wilmar Buku)',
      to: '/en/work',
    },
    seoTitle: 'Custom Business Web Application Development | Web by Aga',
    seoDescription:
      'Custom web applications scoped by Functional Specification and SOW (from $2,500): authentication, relational SQL databases, admin workflows, and reporting.',
    schemaName: 'Custom Business Web Application Development',
    summary:
      'Tailored portals, internal operational dashboards, database systems, and custom booking workflows built when static websites are not enough.',
    headline: 'Custom web applications for real operational workflows and structured data.',
    lead: 'When your business needs user roles, relational databases, live booking conflict locks, or automated reporting, a standard brochure website is not the right tool. I build focused web applications matched to your actual workflow.',
    image: '/images/projects/wilmarbuku.webp',
    imageAlt: 'Live institutional web application Wilmar Buku built with authentication and database reporting',
    imageCaption: 'Institutional academic (.ac.id) portal reference: Wilmar Buku (donasi-buku.wbi.ac.id) with OAuth, WebSockets, and PDF export.',
    idealSectors: [
      {
        name: 'Operational Portals & Asset Tracking',
        detail: 'Track equipment records, inventory movements, or service logs with clear user roles and audit trails.',
      },
      {
        name: 'Live Booking & Resource Scheduling',
        detail: 'Database-enforced slot availability, staff assignment, and structured status transitions.',
      },
      {
        name: 'Client & Institutional Portals',
        detail: 'Authenticated portals with document uploads, status dashboards, and automated PDF or CSV exports.',
      },
      {
        name: 'Large Self-Managed B2B Catalogs',
        detail: 'Admin panels allowing internal staff to manage hundreds of SKUs, categories, and spec sheets independently.',
      },
    ],
    problemsAddressed: [
      'Operational bottlenecks caused by manual spreadsheets, duplicated bookings, or untracked status changes.',
      'Off-the-shelf SaaS tools that force unnecessary per-seat subscriptions or fail to match local workflows.',
      'Need for role-based access control, relational audit history, and automated PDF/CSV reporting.',
    ],
    deliverables: [
      'Written functional specification, database schema design, and architecture SOW prior to build',
      'Minimum MVP scope: backend API, relational SQL DB (max 4 entities), role auth (max 2 roles), 1 core workflow',
      'Responsive UI covering loading, empty, validation, and error states across every screen',
      'Source repository handover, environment setup documentation, and 14-day bug-fix warranty',
    ],
    exclusions: [
      'Cloud server, managed database, or third-party API hosting fees (billed directly to client accounts)',
      'Unscoped feature additions mid-sprint without a separate written Change Request',
      '24/7 on-call SLA support outside an explicitly agreed retainer',
      'Third-party payment gateway underwriting or regulatory compliance certifications',
    ],
    optionalAddOns: [
      'Additional user roles, reporting views, or external API bridges via separate written quotation',
      'Post-launch feature sprints under dedicated milestone SOWs',
      'Optional monthly maintenance and monitoring checks',
    ],
    deliveryProcess: [
      {
        phase: '01 · Workflow Discovery & Functional SOW',
        detail: 'Document user roles, data models, edge cases, and milestones before committing to a custom quote.',
      },
      {
        phase: '02 · Iterative Staging Builds',
        detail: 'Deliver backend, database, and UI modules in agreed milestones for hands-on client UAT testing.',
      },
      {
        phase: '03 · Production Deploy & Handover',
        detail: 'Deploy to client-owned server/cloud environment, transfer repository, and provide handover checklist.',
      },
    ],
    clientInputsNeeded: [
      'Clear workflow description, user roles, and existing spreadsheets or sample reports',
      'Required export formats (PDF/CSV) and external integrations (OAuth, email, etc.)',
      'Client-owned cloud/VPS or hosting environment details for production deployment',
    ],
    architectureHighlights: [
      {
        heading: 'Right-Sized Technical Stack',
        detail: 'Built with proven production stacks such as React, TypeScript, Next.js, or Laravel with relational SQL databases.',
      },
      {
        heading: 'Role-Based Access & Data Integrity',
        detail: 'Proper authentication, server-side validation, and clean database schemas instead of fragile spreadsheet workarounds.',
      },
      {
        heading: 'Maintainable Handover',
        detail: 'Structured repository, environment documentation, and deployment guidance so your system is never locked inside a black box.',
      },
    ],
    relatedPaths: [
      '/en/services/business-websites',
      '/en/services/industrial-product-catalogs',
      '/en/services/equipment-rental-websites',
    ],
    faqs: [
      {
        q: 'How do I know if I need a Custom Web Application instead of a Business Website?',
        a: 'If visitors only need to read information, browse <=25 SKUs, and contact your team, a fast static Business Website or Catalog is simpler and cheaper to run. If users must log in, prevent double-bookings in a database, or generate exports, you need a Custom Web Application.',
      },
      {
        q: 'Can you share a verified example of a custom web application?',
        a: 'Yes. Wilmar Buku (donasi-buku.wbi.ac.id) is an institutional academic application I built with Laravel 13, Google OAuth, real-time WebSocket updates, MySQL, and automated PDF reporting.',
      },
    ],
  },
];

export function getEnServiceBySlug(slug: string | undefined): EnServiceSpec | undefined {
  if (!slug) return undefined;
  return enServices.find((s) => s.slug === slug);
}

export function getEnServiceByPath(pathname: string): EnServiceSpec | undefined {
  return enServices.find((s) => s.path === pathname);
}
