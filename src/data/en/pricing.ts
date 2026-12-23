export interface EnPricingTier {
  readonly id: string;
  readonly name: string;
  readonly serviceSlug: string;
  readonly modelType: 'Fixed-Scope Package' | 'Custom SOW Project';
  readonly quoteLabel: 'Inquiry-Based Fixed Quote' | 'Custom Scope Quotation';
  readonly idealFor: string;
  readonly summary: string;
  readonly deliverables: readonly string[];
  readonly boundaries: readonly string[];
}

/**
 * International pricing remains inquiry-based until USD figures in PHASE2_PRICING_RESEARCH.md
 * are explicitly reviewed and approved by the studio owner.
 */
export const enPricingTiers: readonly EnPricingTier[] = [
  {
    id: 'en-launch',
    name: 'Business Launch Website',
    serviceSlug: 'business-websites',
    modelType: 'Fixed-Scope Package',
    quoteLabel: 'Inquiry-Based Fixed Quote',
    idealFor: 'Contractors, field service operators, and local B2B firms needing a crisp single-page presence.',
    summary:
      'Focused single-page corporate site covering positioning, core service lines, regional coverage, and direct contact channels.',
    deliverables: [
      'Responsive single-page layout (desktop, tablet, mobile)',
      'Structured services & coverage area breakdown',
      'Technical SEO baseline & fast static hosting setup',
      '2 minor revision rounds & full source handover',
    ],
    boundaries: [
      'No multi-page CMS, product catalog search, or database features',
      'Client supplies core text, verified company details, and photos',
    ],
  },
  {
    id: 'en-growth',
    name: 'Business Growth Website',
    serviceSlug: 'business-websites',
    modelType: 'Fixed-Scope Package',
    quoteLabel: 'Inquiry-Based Fixed Quote',
    idealFor: 'Established contractors, industrial firms, and commercial service providers needing multi-section credibility.',
    summary:
      'Multi-section or multi-page company profile featuring structured capability breakdowns, project showcase gallery, and clear inquiry flows.',
    deliverables: [
      'Multi-section corporate website + structured project showcase',
      'Open Graph sharing metadata, custom favicon & Schema.org',
      'Up to 4 minor revision rounds during staging review',
      'Full source code handover & 14-day bug warranty',
    ],
    boundaries: [
      'Static architecture (no user login, live booking locks, or payment checkout)',
      'Client supplies authentic project photos and company credentials',
    ],
  },
  {
    id: 'en-catalog',
    name: 'Industrial Catalog & RFQ',
    serviceSlug: 'industrial-product-catalogs',
    modelType: 'Fixed-Scope Package',
    quoteLabel: 'Inquiry-Based Fixed Quote',
    idealFor: 'B2B distributors, metal/material suppliers, safety PPE vendors, and custom manufacturers.',
    summary:
      'Searchable SKU catalog replacing heavy PDFs with category filters, technical spec layouts, and quote-request brief generation.',
    deliverables: [
      'Category filter + instant keyword/SKU search',
      'Technical specification views & MOQ notes',
      'Multi-item RFQ inquiry brief builder',
      'WebP image optimization & structured data handover',
    ],
    boundaries: [
      'Static/JSON catalog (no online payment gateway or ERP stock sync)',
      'Self-service admin CRUD dashboard requires Custom Web Application scope',
    ],
  },
  {
    id: 'en-rental',
    name: 'Equipment Rental Website',
    serviceSlug: 'equipment-rental-websites',
    modelType: 'Fixed-Scope Package',
    quoteLabel: 'Inquiry-Based Fixed Quote',
    idealFor: 'Heavy machinery hire, generator rental, scaffolding suppliers, and commercial fleet operators.',
    summary:
      'Unit-first fleet directory presenting machine capacities, operating specs, rental terms, and structured availability requests.',
    deliverables: [
      'Equipment category filter & capacity spec cards',
      'Rental terms, minimum duration & operator notes',
      'Structured availability inquiry brief builder',
      'Mobile-first field performance & full source handover',
    ],
    boundaries: [
      'Availability checks routed to dispatch team (no automated calendar slot locking)',
      'Live inventory locking requires Custom Business Web Application scope',
    ],
  },
  {
    id: 'en-custom-app',
    name: 'Custom Business Web Application',
    serviceSlug: 'custom-business-web-applications',
    modelType: 'Custom SOW Project',
    quoteLabel: 'Custom Scope Quotation',
    idealFor: 'Businesses requiring user logins, relational databases, live booking locks, internal portals, or automated reporting.',
    summary:
      'Tailored full-stack application engineered from a written functional specification and Statement of Work.',
    deliverables: [
      'Architecture scoping, SQL database design & written SOW',
      'Authenticated role-based workflows & admin dashboards',
      'Staging milestone reviews & deployment documentation',
      'Full repository handover & 14-day scope-defect warranty',
    ],
    boundaries: [
      'Quoted individually based on workflow complexity and integrations',
      'Client owns and pays third-party cloud/VPS/database hosting directly',
    ],
  },
];

export const enPricingComparison = [
  {
    dimension: 'Pricing Structure',
    fixed: 'Fixed project fee agreed in writing before work begins.',
    custom: 'Milestone-based quotation derived from written functional SOW.',
  },
  {
    dimension: 'Infrastructure',
    fixed: 'Static edge hosting (e.g., Cloudflare Pages, $0 platform tier within limits).',
    custom: 'Active server runtime + relational SQL database owned by client.',
  },
  {
    dimension: 'Typical Use Case',
    fixed: 'Company profiles, static SKU catalogs, fleet showcases, inquiry sites.',
    custom: 'Authenticated portals, live booking locks, inventory CRUD, PDF exports.',
  },
  {
    dimension: 'Payment Milestones',
    fixed: '50% deposit upon written scope agreement; 50% prior to final launch.',
    custom: 'Milestone schedule defined in SOW (typically 50% kickoff / staging / final).',
  },
] as const;

export const enPricingFaqs = [
  {
    q: 'Why are fixed dollar prices not listed directly on this page?',
    a: 'International project scope varies depending on page count, catalog SKU volume, content readiness, and integration requirements. After you submit a brief, we review your materials and provide a clear written quote before any commitment.',
  },
  {
    q: 'What is the difference between Fixed-Scope Packages and Custom Projects?',
    a: 'Fixed-Scope Packages cover well-defined static architectures (company websites, searchable static catalogs, fleet showcases) with clear deliverables and revision limits. Custom Business Web Applications involve relational databases, user logins, or tailored operational logic scoped via a dedicated Statement of Work.',
  },
  {
    q: 'Are there mandatory monthly retainer fees?',
    a: 'No. Project development is a milestone-based build fee. You register and own your domain directly, and static sites can run on Cloudflare Pages without mandatory studio hosting retainers. Optional monthly maintenance is only added if requested.',
  },
  {
    q: 'Who owns the domain and source code after completion?',
    a: 'You do. Domain registration stays under your business account, and full source code and build assets are handed over upon final milestone payment.',
  },
] as const;
