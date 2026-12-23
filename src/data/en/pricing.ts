export interface EnPricingTier {
  readonly id: string;
  readonly name: string;
  readonly serviceSlug: string;
  readonly startingPrice: string;
  readonly priceStatus: 'Proposed Starting Price';
  readonly modelType: 'Fixed-Scope Starting Tier' | 'Custom SOW Quotation';
  readonly idealFor: string;
  readonly summary: string;
  readonly deliverables: readonly string[];
  readonly boundaries: readonly string[];
}

/**
 * Phase 3 preview pricing tiers per GLOBAL_PRICING_DECISION.md.
 * Displayed for owner review with explicit scope boundaries; final cross-border release
 * remains subject to owner sign-off and legal/currency review.
 */
export const enPricingTiers: readonly EnPricingTier[] = [
  {
    id: 'en-launch',
    name: 'Business Launch Website',
    serviceSlug: 'business-websites',
    startingPrice: '$350',
    priceStatus: 'Proposed Starting Price',
    modelType: 'Fixed-Scope Starting Tier',
    idealFor: 'Contractors, field technicians, and local B2B operators needing one clear corporate landing page.',
    summary:
      'Focused single-page responsive website structured around your core service lines, operating area, and direct contact CTA.',
    deliverables: [
      'One landing page (maximum 6 sections)',
      'Responsive layout across desktop, tablet, and mobile',
      'Core business and service information hierarchy',
      'Direct contact CTA + basic technical SEO baseline',
      '2 consolidated minor revision rounds during staging review',
    ],
    boundaries: [
      'Maximum 1 landing route (no multi-page navigation or CMS)',
      'No searchable catalog, user login, or database workflow',
      'Domain, hosting, and client copy/photos supplied outside package fee',
    ],
  },
  {
    id: 'en-growth',
    name: 'Business Growth Website',
    serviceSlug: 'business-websites',
    startingPrice: '$750',
    priceStatus: 'Proposed Starting Price',
    modelType: 'Fixed-Scope Starting Tier',
    idealFor: 'Established contractors, engineering firms, and commercial operators needing multi-page credibility.',
    summary:
      'Structured multi-page corporate website with project documentation, Schema.org metadata, and clean source handover.',
    deliverables: [
      'Maximum 5 static pages/routes',
      'Structured company profile & project showcase (up to 12 projects)',
      'Schema.org JSON-LD, Open Graph share cards, and fast static build',
      '3 consolidated minor revision rounds during staging review',
      'Complete source code handover & bounded 14-day scope-defect warranty',
    ],
    boundaries: [
      'Clearly defined initial content and project limits',
      'Static architecture (no user login, live booking locks, or payment gateway)',
      'Domain, hosting, and extra pages/languages quoted separately',
    ],
  },
  {
    id: 'en-catalog',
    name: 'Industrial Catalog & RFQ',
    serviceSlug: 'industrial-product-catalogs',
    startingPrice: '$1,100',
    priceStatus: 'Proposed Starting Price',
    modelType: 'Fixed-Scope Starting Tier',
    idealFor: 'B2B industrial distributors, metal suppliers, PPE vendors, and spare-parts wholesalers.',
    summary:
      'Searchable SKU showcase replacing heavy PDFs with category filters, technical spec sheets, and structured RFQ inquiry building.',
    deliverables: [
      'Maximum 25 SKUs across maximum 5 product categories',
      'Instant keyword search and category filtering',
      'Technical specification views (dimensions, material grades, MOQ notes)',
      'Structured multi-item RFQ brief builder & 3 minor revision rounds',
      'Source code & clean product data handover',
    ],
    boundaries: [
      'No ERP stock synchronization, online card checkout, or unlimited SKU import',
      'Self-service admin CMS login requires Custom Business Web Application scope',
      'Client supplies structured SKU spreadsheet and product photos',
    ],
  },
  {
    id: 'en-rental',
    name: 'Equipment Rental Website',
    serviceSlug: 'equipment-rental-websites',
    startingPrice: '$1,000',
    priceStatus: 'Proposed Starting Price',
    modelType: 'Fixed-Scope Starting Tier',
    idealFor: 'Heavy equipment rental, generator hire, scaffolding suppliers, and commercial fleet operators.',
    summary:
      'Fleet showcase built for project coordinators to verify unit capacities, review rental terms, and send availability requests.',
    deliverables: [
      'Maximum 20 rental units across maximum 4 equipment categories',
      'Equipment capacity and specification cards',
      'Rental terms, minimum shift/duration, and mobilization coverage notes',
      'Structured availability inquiry brief builder & 3 minor revision rounds',
      'Mobile-first field speed + full source code handover',
    ],
    boundaries: [
      'No automatic live calendar locking or database inventory reservations',
      'No online deposit checkout or GPS telematics integration',
      'Live slot locking requires Custom Business Web Application scope',
    ],
  },
  {
    id: 'en-custom-app',
    name: 'Custom Business Web Application',
    serviceSlug: 'custom-business-web-applications',
    startingPrice: 'From $2,500',
    priceStatus: 'Proposed Starting Price',
    modelType: 'Custom SOW Quotation',
    idealFor: 'Businesses requiring user logins, relational SQL databases, live booking locks, or internal operational portals.',
    summary:
      'Custom-quoted operational software built strictly from a written Functional Specification and Statement of Work.',
    deliverables: [
      'Mandatory written Functional Specification & Statement of Work (SOW)',
      'Minimum MVP floor: 1 core workflow, role-based auth (max 2 roles), relational SQL DB (max 4 core entities)',
      '2 specification/UI sign-offs + 2 pre-launch UAT defect passes within SOW',
      'Full repository handover, runbook, and 14-day scope-defect warranty',
    ],
    boundaries: [
      'Custom quotation only — no unlimited features or arbitrary third-party integrations',
      'Additional modules or sprints expand solely through separate written quotes',
      'Client owns and pays recurring cloud/VPS server, database, and external API bills',
    ],
  },
];

export const enPricingCostSeparation = [
  {
    title: 'Included Work',
    detail:
      'UI engineering, responsive desktop/tablet/mobile QA, core technical SEO tags, staging preview, specified revision rounds, and source code handover within the written SOW caps.',
  },
  {
    title: 'Optional Work & Add-Ons',
    detail:
      'Extra pages/sections, extra batches of SKUs/rental units, second-language UI setups (with client-provided translations), transactional email relay wiring, or optional monthly light care.',
  },
  {
    title: 'Hosting & Domain Costs',
    detail:
      'Registered and paid directly by Client under Client billing. Static tiers deploy cleanly on Cloudflare Pages ($0/mo free plan within provider limits); Custom Apps require Client VPS/managed database plans.',
  },
  {
    title: 'Third-Party Costs',
    detail:
      'Paid commercial fonts, licensed photography, paid transactional email plans, SaaS APIs, and cross-border bank/transfer fees are separate from engineering build fees.',
  },
  {
    title: 'Additional Revisions',
    detail:
      'Extra consolidated minor revision rounds beyond included allowances (2 on Launch, 3 on Growth/Catalog/Rental) are quoted cleanly per round in writing.',
  },
  {
    title: 'Out-of-Scope Requests',
    detail:
      'Features outside signed caps (e.g., ERP sync, live calendar locking added after launch, new workflows) are estimated via a separate written Change Request before work begins.',
  },
] as const;

export const enPricingComparison = [
  {
    dimension: 'Starting Pricing Model',
    fixed: 'Scope-bounded starting prices ($350–$1,100) confirmed in writing after brief review.',
    custom: 'Custom SOW quotation starting from $2,500 after written Functional Specification.',
  },
  {
    dimension: 'Hosting Architecture',
    fixed: 'Static edge hosting (e.g., Cloudflare Pages free tier within limits) — zero mandatory VPS retainer.',
    custom: 'Active backend server runtime + relational SQL database paid directly by Client.',
  },
  {
    dimension: 'Typical Use Case',
    fixed: 'Company profiles, static SKU catalogs (<=25), fleet showcases (<=20), quote brief sites.',
    custom: 'Authenticated portals, live calendar locks, inventory CRUD, PDF/CSV exports.',
  },
  {
    dimension: 'Payment Milestones',
    fixed: '50% deposit upon written scope agreement; 50% prior to production launch & handover.',
    custom: 'Milestone schedule defined in written SOW (typically 40%/30%/30% or 50%/50%).',
  },
] as const;

export const enPricingFaqs = [
  {
    q: 'Are the USD amounts listed on this page unlimited flat-rate guarantees?',
    a: 'No. Every listed USD figure is a proposed starting price tied to strict page, SKU, unit, and revision caps. Once you submit a project brief, we review your exact materials and issue a written scope quotation before any commitment.',
  },
  {
    q: 'What happens if my catalog has more than 25 SKUs or my fleet exceeds 20 units?',
    a: 'Additional structured SKU/unit batches can be quoted transparently from a clean CSV import, or if your team needs a self-service admin login to manage large inventory dynamically, we quote under Custom Business Web Applications.',
  },
  {
    q: 'Are hosting, domains, or monthly retainers mandatory?',
    a: 'No mandatory monthly studio retainers exist. Your business registers and owns its domain directly, static sites run cleanly on Cloudflare Pages within free-tier limits, and optional monthly care is only added upon written request.',
  },
  {
    q: 'Who owns the code and website assets after project completion?',
    a: 'Your business owns the domain from day one, and complete custom deliverables and source code are transferred upon 100% final milestone settlement.',
  },
] as const;
