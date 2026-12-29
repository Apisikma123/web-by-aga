export interface BusinessGoalOption {
  readonly id: 'presence' | 'growth' | 'catalog' | 'rental' | 'custom';
  readonly goal: string;
  readonly serviceName: string;
  readonly startingPrice: string;
  readonly problem: string;
  readonly solutionSummary: string;
  readonly customerOutcome: string;
  readonly includedFeatures: readonly string[];
  readonly scopeBoundaries: readonly string[];
  readonly ctaHref: string;
  readonly ctaService: string;
  readonly ctaLabel: string;
  readonly demoDestination: string;
  readonly demoLinkLabel: string;
}

export const businessGoals: readonly BusinessGoalOption[] = [
  {
    id: 'presence',
    goal: 'Establish a credible online presence',
    serviceName: 'One-Page Business Website',
    startingPrice: '$350',
    problem:
      'Prospects cannot quickly understand your core business offer, service area, or how to contact you.',
    solutionSummary:
      'A focused single-page website built so visitors immediately understand what you offer, where you operate, and how to reach you.',
    customerOutcome:
      'Visitors verify your credibility on mobile or desktop and initiate contact in one action.',
    includedFeatures: [
      'One landing route (maximum six sections)',
      'Responsive desktop, tablet, and mobile layout',
      'Core business information and direct contact CTA',
      'Basic technical SEO metadata',
      'Two consolidated minor revision rounds',
    ],
    scopeBoundaries: [
      'Excludes multi-page navigation',
      'Excludes searchable product catalogs',
      'Excludes user login, CMS, database workflows, and online checkout',
    ],
    ctaHref: '/en/inquiry?service=business-websites',
    ctaService: 'business-websites',
    ctaLabel: 'Request a Project Quote',
    demoDestination: '/en/demos/restaurant-bistro',
    demoLinkLabel: 'Preview Single-Page Menu & Contact Demo',
  },
  {
    id: 'growth',
    goal: 'Explain company services, capabilities & completed work',
    serviceName: 'Multi-Page Business Website',
    startingPrice: '$750',
    problem:
      'A single one-page site forces multiple service lines, company credentials, and completed project evidence into one crowded scroll, leaving B2B or high-value buyers without dedicated proof pages.',
    solutionSummary:
      'Choose Multi-Page Business Website ($750) when you need separate static routes for each core service, detailed company background, and up to twelve completed project case entries so prospects can evaluate capability depth before inquiring.',
    customerOutcome:
      'Buyers navigate directly to the service they need, review up to twelve completed projects, and submit a structured quote inquiry.',
    includedFeatures: [
      'Maximum five static pages/routes',
      'Company profile and structured service breakdown',
      'Project showcase with maximum twelve projects',
      'Schema.org metadata, Open Graph, and responsive QA',
      'Three consolidated minor revision rounds',
      'Full source code handover and bounded 14-day scope-defect warranty',
    ],
    scopeBoundaries: [
      'Excludes dynamic CMS administration',
      'Excludes user authentication and database workflows',
      'Excludes automated booking locks and online payment processing',
    ],
    ctaHref: '/en/inquiry?service=business-websites',
    ctaService: 'business-websites',
    ctaLabel: 'Request a Project Quote',
    demoDestination: '/en/demos/contractor',
    demoLinkLabel: 'Preview Contractor & Project Showcase Demo',
  },
  {
    id: 'catalog',
    goal: 'Show searchable products & collect quote requests',
    serviceName: 'B2B Product Catalog Website',
    startingPrice: '$1,100',
    problem:
      'Buyers lose time requesting heavy PDFs, checking SKU specs, and typing model numbers manually.',
    solutionSummary:
      'A searchable B2B product catalog with product specifications and Request for Quotation (RFQ) requests sent through WhatsApp.',
    customerOutcome:
      'Procurement teams find matching items quickly, compare specifications, and send an organized multi-item Request for Quotation (RFQ) via WhatsApp.',
    includedFeatures: [
      'Maximum 25 SKUs across maximum five product categories',
      'Keyword search and category filtering',
      'Structured technical specifications per product',
      'Structured multi-item Request for Quotation (RFQ) brief sent via WhatsApp',
      'Three minor revision rounds plus source code and clean product data handover',
    ],
    scopeBoundaries: [
      'Excludes ERP synchronization and live inventory sync',
      'Excludes unlimited SKU imports and self-service CMS administration',
      'Excludes online card checkout',
    ],
    ctaHref: '/en/inquiry?service=industrial-product-catalogs',
    ctaService: 'industrial-product-catalogs',
    ctaLabel: 'Request a Project Quote',
    demoDestination: '/en/demos/industrial-catalog',
    demoLinkLabel: 'Preview Industrial Product Catalog Demo',
  },
  {
    id: 'rental',
    goal: 'Showcase equipment fleet, rental terms & availability inquiries',
    serviceName: 'Equipment Rental Website',
    startingPrice: '$1,000',
    problem:
      'Renters repeatedly message to ask for unit capacities, technical specs, minimum hire periods, and availability.',
    solutionSummary:
      'An equipment directory presenting unit specifications, capacity data, rental conditions, and structured availability inquiries.',
    customerOutcome:
      'Clients inspect fleet units by category, review rental rules, and send date/site details for manual dispatch confirmation.',
    includedFeatures: [
      'Maximum twenty rental units across maximum four equipment categories',
      'Unit specifications and capacity information',
      'Clear rental terms and structured availability inquiry',
      'Manual confirmation workflow via WhatsApp or copied brief',
      'Responsive implementation and three consolidated minor revision rounds',
    ],
    scopeBoundaries: [
      'This is NOT an automated live booking platform',
      'Does NOT reserve an equipment unit automatically',
      'Does NOT lock availability in a shared database',
    ],
    ctaHref: '/en/inquiry?service=equipment-rental-websites',
    ctaService: 'equipment-rental-websites',
    ctaLabel: 'Request a Project Quote',
    demoDestination: '/en/demos/equipment-rental',
    demoLinkLabel: 'Preview Equipment Rental Demo',
  },
  {
    id: 'custom',
    goal: 'Manage user accounts, live bookings & custom workflows',
    serviceName: 'Custom Web Application',
    startingPrice: 'From $2,500',
    problem:
      'Static websites cannot support staff/customer logins, live database state, conflict-free booking locks, or internal operational portals.',
    solutionSummary:
      'A custom web application engineered strictly from a written functional specification and Statement of Work (SOW).',
    customerOutcome:
      'Authorized users sign in to operate custom workflows, records, or bookings scoped specifically for your business.',
    includedFeatures: [
      'Capabilities depend strictly on your approved written functional spec and SOW',
      'Authentication and role-based access (when scoped in SOW)',
      'Relational SQL database and custom API endpoints (when scoped in SOW)',
      'Operational dashboards, database-backed workflows, booking locks, or inventory workflows (when included in approved SOW)',
    ],
    scopeBoundaries: [
      'From $2,500 is the minimum starting price for a strictly bounded custom MVP only',
      'Not every listed capability is included at $2,500; complex workflows require a separate written quotation',
    ],
    ctaHref: '/en/inquiry?service=custom-business-web-applications',
    ctaService: 'custom-business-web-applications',
    ctaLabel: 'Request a Project Quote',
    demoDestination: '/en/services/custom-business-web-applications',
    demoLinkLabel: 'Explore Custom Application Scope',
  },
];
