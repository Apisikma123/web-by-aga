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
  readonly architectureHighlights: readonly {
    readonly heading: string;
    readonly detail: string;
  }[];
  readonly technicalBaseline: readonly string[];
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
      'Structured corporate websites for contractors, engineering firms, and commercial service providers. Built for fast mobile access, technical clarity, and direct B2B inquiries.',
    schemaName: 'Business Website Development',
    summary:
      'Company profiles and capability sites that present your services, field experience, and direct contact pathways with zero template clutter.',
    headline: 'Structured websites for contractors, engineering firms, and B2B service providers.',
    lead: 'Procurement teams and business buyers check your website before requesting a quote. We build fast, readable company websites that explain what you do, where you operate, and how to reach your team.',
    image: '/images/demos/contractor/hero.webp',
    imageAlt: 'Reference visual for an industrial contractor business website',
    imageCaption: 'Concept reference layout for engineering and contracting firms.',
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
    technicalBaseline: [
      'Responsive desktop, tablet, and mobile layouts tested across standard viewports',
      'Clean semantic HTML, accessible keyboard navigation, and WCAG AA text contrast',
      'Static prerendered delivery for fast initial load and clean crawlability',
      'Direct code ownership and handover upon project completion',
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
        q: 'How are scope and pricing determined for international projects?',
        a: 'Every international project is scoped directly based on page structure, content readiness, and functional requirements. Detailed international service packages and inquiry workflows are being finalized in our next release; meanwhile you can reach out via our contact channels.',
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
      'Searchable B2B product catalog websites for industrial suppliers, distributors, and manufacturers. Present SKU specifications, categories, and direct quote workflows.',
    schemaName: 'Industrial Product Catalog Web Development',
    summary:
      'Searchable digital catalogs replacing heavy PDFs with structured SKU specs, category filters, and direct RFQ inquiry flows.',
    headline: 'Searchable B2B catalogs built for industrial suppliers and distributors.',
    lead: 'Buyers should not have to download a 40 MB PDF on their phone just to check a material grade or SKU dimension. We turn complex product lines into fast web catalogs designed around quote-based B2B sales.',
    image: '/images/demos/industrial-catalog/hero.webp',
    imageAlt: 'Reference visual for an industrial product catalog website',
    imageCaption: 'Concept reference layout for industrial parts and materials distributors.',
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
    technicalBaseline: [
      'Structured category taxonomy and instant search across SKU names or specs',
      'Clean specification cards readable on phones, tablets, and office desktops',
      'Flexible architecture: static catalog for stable lines or database-backed for frequent updates',
      'Direct handover of codebase and structured product data files',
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
      'Websites for heavy equipment rental, power generator hire, and commercial fleet operators. Present unit specifications, rental terms, and availability inquiry flows.',
    schemaName: 'Equipment Rental Website Development',
    summary:
      'Fleet and machinery showcase sites presenting unit capacities, operating specs, rental terms, and fast availability checks.',
    headline: 'Fleet and machinery websites built for equipment rental operators.',
    lead: 'Site managers and project coordinators need unit capacity, operating specifications, and availability answers fast. We build rental websites that organize your fleet cleanly so inquiries arrive with the right machine already selected.',
    image: '/images/demos/alat-berat/hero.webp',
    imageAlt: 'Reference visual for a heavy equipment rental website',
    imageCaption: 'Concept reference layout for heavy machinery and commercial fleet hire.',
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
    technicalBaseline: [
      'Filterable unit cards with clear technical specs and rental conditions',
      'Mobile-first layout usable directly from construction and industrial sites',
      'Clean separation between fleet availability inquiry and custom booking software',
      'Accessible interface with fast image loading and structured metadata',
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
    technicalBaseline: [
      'Architecture scoping and data model review before development starts',
      'Authenticated dashboards with empty, loading, and error UI states',
      'Clean separation of static marketing pages and dynamic backend infrastructure',
      'Full source code ownership transferred upon agreed completion milestones',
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
