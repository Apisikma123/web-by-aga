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
    seoTitle: 'Business Websites for Industrial & Service Companies | Web by Aga',
    seoDescription:
      'Structured corporate websites for contractors, engineering firms, and commercial service providers. Clear deliverables, defined scope boundaries, and inquiry-based quoting.',
    schemaName: 'Business Website Development',
    summary:
      'Company profiles and capability sites that present your services, field experience, and direct contact pathways with zero template clutter.',
    headline: 'Structured websites for contractors, engineering firms, and B2B service providers.',
    lead: 'Procurement teams and business buyers check your website before requesting a quote. We build fast, readable company websites that explain what you do, where you operate, and how to reach your team.',
    image: '/images/demos/contractor/hero.webp',
    imageAlt: 'Concept demonstration visual for an industrial contractor business website',
    imageCaption: 'Concept Demonstration · Sample Data: engineering and contracting reference layout.',
    idealSectors: [
      {
        name: 'General, Civil & MEP Contractors',
        detail: 'Present core trades, project documentation, safety readiness, and survey request channels clearly.',
      },
      {
        name: 'Industrial & HVAC Maintenance',
        detail: 'Organize service lines, commercial maintenance coverage, and emergency dispatch contacts.',
      },
      {
        name: 'Facility & Commercial Cleaning',
        detail: 'Separate commercial contracts from residential requests with clear service scope and coverage areas.',
      },
      {
        name: 'Logistics & Corporate Services',
        detail: 'Communicate operational routes, service reliability, and verified company background without filler copy.',
      },
    ],
    problemsAddressed: [
      'Outdated or abandoned agency websites that fail mobile loading checks in the field.',
      'Prospects struggling to verify what services you cover and which regions you operate in.',
      'Heavy CMS themes requiring constant plugin patching for simple brochure content.',
    ],
    deliverables: [
      'Responsive desktop, tablet, and mobile layouts tested across standard viewports',
      'Clean information architecture (company overview, core services, project gallery if scoped, contact)',
      'Technical SEO baseline (semantic HTML, canonical URLs, Open Graph metadata, sitemap)',
      'Direct code handover and deployment guidance to client-owned domain and static hosting',
    ],
    exclusions: [
      'User logins, customer portals, or relational database workflows (covered under Custom Web Applications)',
      'Searchable multi-SKU catalogs or e-commerce payment checkout',
      'Guaranteed search engine rankings, paid ad spend, or third-party stock media licensing fees',
      'Ongoing content updates after launch unless agreed under an optional care plan',
    ],
    optionalAddOns: [
      'Additional service division or branch sections',
      'Bilingual support with client-supplied translated copy',
      'Optional monthly maintenance and light content updates',
    ],
    deliveryProcess: [
      {
        phase: '01 · Discovery & Written SOW',
        detail: 'Review business goals, existing materials, and page structure before locking fixed scope and schedule.',
      },
      {
        phase: '02 · Build & Staging Review',
        detail: 'Develop responsive components and publish to a staging link for structured minor revision rounds.',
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
        a: 'They are built for contractors, engineering teams, maintenance firms, commercial cleaners, and B2B service businesses that need a credible digital presence without maintaining a heavy CMS.',
      },
      {
        q: 'Do you rebuild outdated corporate websites?',
        a: 'Yes. Depending on the condition of your current codebase and hosting, we either repair and optimize the existing site or rebuild it into a faster modern architecture.',
      },
      {
        q: 'How are scope and pricing determined?',
        a: 'Projects are quoted after reviewing your page count, content readiness, and feature requirements. Fixed-scope brochure builds receive a written SOW quote prior to the 50% milestone deposit.',
      },
    ],
  },
  {
    slug: 'industrial-product-catalogs',
    path: '/en/services/industrial-product-catalogs',
    number: '02',
    title: 'Industrial Product Catalogs',
    shortTitle: 'Industrial Catalogs',
    seoTitle: 'Industrial Product Catalog Websites for B2B Suppliers | Web by Aga',
    seoDescription:
      'Searchable B2B product catalog websites for industrial suppliers, distributors, and manufacturers. Structured SKU specs, defined scope boundaries, and RFQ workflows.',
    schemaName: 'Industrial Product Catalog Web Development',
    summary:
      'Searchable digital catalogs replacing heavy PDFs with structured SKU specs, category filters, and direct RFQ inquiry flows.',
    headline: 'Searchable B2B catalogs built for industrial suppliers and distributors.',
    lead: 'Buyers should not have to download a 40 MB PDF on their phone just to check a material grade or SKU dimension. We turn complex product lines into fast web catalogs designed around quote-based B2B sales.',
    image: '/images/demos/industrial-catalog/hero.webp',
    imageAlt: 'Concept demonstration visual for an industrial product catalog website',
    imageCaption: 'Concept Demonstration · Sample Data: industrial parts and materials distributor layout.',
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
      'Category taxonomy and instant search across SKU codes, names, and specifications',
      'Specification cards or detail views supporting quote-based / MOQ pricing notes',
      'Structured RFQ inquiry brief builder or pre-filled contact handoff per selected item',
      'WebP media pipeline, responsive QA, and full data/source code handover',
    ],
    exclusions: [
      'Online credit card / gateway checkout or automated shipping calculators',
      'Real-time warehouse ERP stock synchronization or multi-user buyer accounts',
      'Self-service admin CRUD panels (available via Custom Business Web Applications)',
      'Bulk manual photography or catalog copywriting beyond the agreed initial SKU import',
    ],
    optionalAddOns: [
      'Additional initial SKU import batches beyond the base catalog limit',
      'Bilingual catalog labels for cross-border distribution',
      'Upgrade to database-backed admin catalog under Custom Web Applications',
    ],
    deliveryProcess: [
      {
        phase: '01 · Taxonomy & Data Review',
        detail: 'Audit your product spreadsheet/PDF, category structure, and spec fields before agreeing on fixed scope.',
      },
      {
        phase: '02 · Catalog UI & SKU Import',
        detail: 'Build filter/search views, import initial SKU dataset, and review on staging.',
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
        a: 'A B2B product catalog focuses on technical specifications, category discovery, and quote requests where pricing depends on volume, delivery terms, or custom specs. Retail checkout carts and payment gateways are only added when explicitly required under a custom application scope.',
      },
      {
        q: 'Can our team update product items later?',
        a: 'Yes. For smaller, stable product lists we structure clean data files that are straightforward to update; for large or frequently changing inventories we recommend a database-backed catalog with an admin dashboard under Custom Business Web Applications.',
      },
      {
        q: 'Have you worked on real B2B supplier catalogs?',
        a: 'Yes. We rebuilt and maintained the industrial metal product catalog for PT. Waja Mulia Indah (wajamedan.com), organizing Stainless Steel, Aluminium, Brass, and Copper product lines.',
      },
    ],
  },
  {
    slug: 'equipment-rental-websites',
    path: '/en/services/equipment-rental-websites',
    number: '03',
    title: 'Equipment Rental Websites',
    shortTitle: 'Equipment Rental',
    seoTitle: 'Equipment Rental & Fleet Website Development | Web by Aga',
    seoDescription:
      'Websites for heavy equipment rental, power generator hire, and commercial fleet operators. Unit specs, rental terms, scope boundaries, and availability inquiries.',
    schemaName: 'Equipment Rental Website Development',
    summary:
      'Fleet and machinery showcase sites presenting unit capacities, operating specs, rental terms, and fast availability checks.',
    headline: 'Fleet and machinery websites built for equipment rental operators.',
    lead: 'Site managers and project coordinators need unit capacity, operating specifications, and availability answers fast. We build rental websites that organize your fleet cleanly so inquiries arrive with the right machine already selected.',
    image: '/images/demos/alat-berat/hero.webp',
    imageAlt: 'Concept demonstration visual for a heavy equipment rental website',
    imageCaption: 'Concept Demonstration · Sample Data: heavy machinery and commercial fleet hire layout.',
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
      'Filterable fleet directory grouped by equipment class and capacity',
      'Unit cards detailing specifications, minimum rental duration, and mobilization/operator notes',
      'Structured availability brief builder capturing unit, duration, and project location',
      'Mobile-first interface tested for field and construction site connections',
    ],
    exclusions: [
      'Real-time database calendar locking or automated dispatch conflict prevention (requires Custom Web App)',
      'Online security deposit collection or automated contract e-signing',
      'GPS telematics or third-party fleet tracking integrations unless scoped separately',
    ],
    optionalAddOns: [
      'Additional equipment unit imports beyond initial fleet count',
      'Dedicated commercial terms or mobilization zone breakdown sections',
      'Upgrade to real-time dispatch & booking lock system via Custom Web Applications',
    ],
    deliveryProcess: [
      {
        phase: '01 · Fleet & Terms Audit',
        detail: 'Map unit classes, tonnage/capacity specs, and dispatch policies into a clear SOW.',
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
        heading: 'Clear Distinction: Static vs. Live Booking',
        detail: 'We clearly separate static inquiry fleets from database-locked live reservation calendars so you never pay for infrastructure you do not need.',
      },
    ],
    relatedPaths: [
      '/en/services/business-websites',
      '/en/services/industrial-product-catalogs',
      '/en/services/custom-business-web-applications',
    ],
    faqs: [
      {
        q: 'Can we show hourly, daily, or monthly rental rates, or hide rates for quote-only units?',
        a: 'Both approaches are supported. Many heavy equipment operators show baseline specs with quote-based mobilization pricing, while fleet operators display standard rate tiers.',
      },
      {
        q: 'Does an equipment rental website include automated calendar slot locking?',
        a: 'Standard rental showcase sites route structured availability requests to your dispatch team for manual confirmation. Real-time inventory locking, user accounts, and dispatch dashboards belong under Custom Business Web Applications.',
      },
    ],
  },
  {
    slug: 'custom-business-web-applications',
    path: '/en/services/custom-business-web-applications',
    number: '04',
    title: 'Custom Business Web Applications',
    shortTitle: 'Custom Web Apps',
    seoTitle: 'Custom Business Web Application Development | Web by Aga',
    seoDescription:
      'Custom web applications with authentication, relational databases, admin dashboards, and automated reporting for industrial, institutional, and operational workflows.',
    schemaName: 'Custom Business Web Application Development',
    summary:
      'Tailored portals, internal operational dashboards, database systems, and custom booking workflows built when static websites are not enough.',
    headline: 'Custom web applications for real operational workflows and structured data.',
    lead: 'When your business needs user roles, relational databases, live status updates, or automated reporting, a standard brochure website is not the right tool. We build focused web applications matched to your actual workflow.',
    image: '/images/projects/wilmarbuku.webp',
    imageAlt: 'Live institutional web application Wilmar Buku built with authentication and database reporting',
    imageCaption: 'Verified institutional application: Wilmar Buku (donasi-buku.wbi.ac.id) with OAuth, real-time updates, and PDF export.',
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
      'Backend API, relational SQL database, authentication, and role-based admin workflows',
      'Responsive UI covering loading, empty, validation, and error states across every screen',
      'Source repository handover, environment setup documentation, and 14-day bug-fix warranty',
    ],
    exclusions: [
      'Cloud server, managed database, or third-party API hosting fees (billed directly to client accounts)',
      'Unscoped feature additions mid-sprint without a written Change Request',
      '24/7 on-call SLA support outside an explicitly agreed retainer',
      'Third-party payment gateway or legal compliance sign-off unless explicitly scoped',
    ],
    optionalAddOns: [
      'Third-party OAuth, email, or webhook integrations scoped in the SOW',
      'Post-launch feature sprints under separate milestone SOWs',
      'Optional monthly maintenance and monitoring checks',
    ],
    deliveryProcess: [
      {
        phase: '01 · Workflow Discovery & SOW',
        detail: 'Document user roles, data models, edge cases, and milestones before committing to a custom quote.',
      },
      {
        phase: '02 · Iterative Staging Builds',
        detail: 'Deliver backend, database, and UI modules in agreed milestones for hands-on client testing.',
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
        a: 'If visitors only need to read information, browse a stable catalog, and contact your team, a fast static Business Website or Catalog is simpler and cheaper to run. If users must log in, store records in a database, prevent double-bookings, or generate reports, you need a Custom Web Application.',
      },
      {
        q: 'Can you share a verified example of a custom web application?',
        a: 'Yes. Wilmar Buku (donasi-buku.wbi.ac.id) is a live institutional application built with Laravel, Google OAuth, real-time WebSocket updates, MySQL, and automated PDF reporting.',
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
