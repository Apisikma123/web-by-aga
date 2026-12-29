export interface EnPricingTier {
  readonly id: string;
  readonly name: string;
  readonly serviceSlug: string;
  readonly startingPrice: string;
  readonly depositAmount: string;
  readonly balanceAmount: string;
  readonly priceStatus: 'Introductory Starting Price' | 'Custom Written Quotation';
  readonly modelType: 'Fixed-Scope Package' | 'Custom SOW Quotation';
  readonly idealFor: string;
  readonly summary: string;
  readonly deliverables: readonly string[];
  readonly boundaries: readonly string[];
}

/**
 * Scope-bounded introductory USD starting prices and custom SOW floors.
 * Final pricing is confirmed in a written quotation and Statement of Work before any deposit.
 */
export const enPricingTiers: readonly EnPricingTier[] = [
  {
    id: 'en-launch',
    name: 'One-Page Business Website',
    serviceSlug: 'business-websites',
    startingPrice: '$350',
    depositAmount: '$175',
    balanceAmount: '$175',
    priceStatus: 'Introductory Starting Price',
    modelType: 'Fixed-Scope Package',
    idealFor: 'Any business needing a clear, focused single-page website: solo owners, consultants, cafes, clinics, or local services.',
    summary:
      'A single-page website to introduce a business, its services, and contact information.',
    deliverables: [
      'One landing page (maximum 6 sections)',
      'Responsive layout across desktop, tablet, and mobile',
      'Core business and service information hierarchy',
      'Direct contact CTA + basic technical SEO baseline',
      '2 consolidated minor revision rounds during staging review',
    ],
    boundaries: [
      'Strict 1-page limit: cannot be extended via $125 Additional Website Page add-ons (multi-page sites start on Multi-Page Business Website at $750)',
      'No searchable catalog, user login, or database workflow',
      'Domain, hosting, and client copy/photos supplied outside package fee',
    ],
  },
  {
    id: 'en-growth',
    name: 'Multi-Page Business Website',
    serviceSlug: 'business-websites',
    startingPrice: '$750',
    depositAmount: '$375',
    balanceAmount: '$375',
    priceStatus: 'Introductory Starting Price',
    modelType: 'Fixed-Scope Package',
    idealFor: 'Any business needing a multi-page website: growing companies, studios, retail brands, professional firms, and contractors.',
    summary:
      'A multi-page business website with structured sections and navigation, portfolio/showcase pages, Schema.org metadata, and clean source handover.',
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
    name: 'B2B Product Catalog Website',
    serviceSlug: 'industrial-product-catalogs',
    startingPrice: '$1,100',
    depositAmount: '$550',
    balanceAmount: '$550',
    priceStatus: 'Introductory Starting Price',
    modelType: 'Fixed-Scope Package',
    idealFor: 'B2B industrial distributors, metal suppliers, PPE vendors, and spare-parts wholesalers.',
    summary:
      'A searchable B2B product catalog with product specifications and Request for Quotation (RFQ) requests sent through WhatsApp.',
    deliverables: [
      'Maximum 25 SKUs across maximum 5 product categories',
      'Instant keyword search and category filtering',
      'Technical specification views (dimensions, material grades, MOQ notes)',
      'Structured multi-item Request for Quotation (RFQ) brief builder sent via WhatsApp & 3 minor revision rounds',
      'Source code & clean product data handover',
    ],
    boundaries: [
      'No ERP stock synchronization, online card checkout, or unlimited SKU import',
      'Self-service admin CMS login requires Custom Web Application scope',
      'Client supplies structured SKU spreadsheet and product photos',
    ],
  },
  {
    id: 'en-rental',
    name: 'Equipment Rental Website',
    serviceSlug: 'equipment-rental-websites',
    startingPrice: '$1,000',
    depositAmount: '$500',
    balanceAmount: '$500',
    priceStatus: 'Introductory Starting Price',
    modelType: 'Fixed-Scope Package',
    idealFor: 'Heavy equipment rental, generator hire, scaffolding suppliers, and commercial fleet operators.',
    summary:
      'A website for presenting rental equipment, specifications, availability information, and inquiry options within the package scope.',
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
      'Live slot locking requires Custom Web Application scope',
    ],
  },
  {
    id: 'en-custom-app',
    name: 'Custom Web Application',
    serviceSlug: 'custom-business-web-applications',
    startingPrice: 'From $2,500',
    depositAmount: '$1,250',
    balanceAmount: '$1,250',
    priceStatus: 'Custom Written Quotation',
    modelType: 'Custom SOW Quotation',
    idealFor: 'Businesses requiring user logins, relational SQL databases, live booking locks, or internal operational portals.',
    summary:
      'A custom web application built around specific business workflows and requirements, scoped by a written Functional Specification and Statement of Work.',
    deliverables: [
      'Mandatory written Functional Specification & Statement of Work (SOW)',
      'Minimum MVP floor: 1 core workflow, role-based auth (max 2 roles), relational SQL DB (max 4 core entities)',
      '2 specification/UI sign-offs + 2 pre-launch UAT defect passes within SOW',
      'Full repository handover, runbook, and 14-day scope-defect warranty',
    ],
    boundaries: [
      'Custom quotation only: no unlimited features or arbitrary third-party integrations',
      'Additional modules or sprints expand solely through separate written quotes',
      'Client owns and pays recurring cloud/VPS server, database, and external API bills',
    ],
  },
];

export interface EnPricingAddon {
  readonly id: string;
  readonly name: string;
  readonly priceLabel: string;
  readonly unitOrCap: string;
  readonly summary: string;
  readonly guardrail: string;
}

export const enPricingAddons: readonly EnPricingAddon[] = [
  {
    id: 'us-extra-page',
    name: 'Additional Website Page',
    priceLabel: '$125',
    unitOrCap: 'per page',
    summary: 'Adds a responsive static page following the established layout and navigation structure.',
    guardrail:
      'Applies solely to expanding multi-page tiers (Multi-Page Business Website, B2B Product Catalog Website, Equipment Rental Website, Custom Web Application) beyond their included page limits. One-Page Business Website ($350) stays strictly 1 landing route.',
  },
  {
    id: 'us-catalog-entry',
    name: 'Additional Product or Rental Unit',
    priceLabel: '$10',
    unitOrCap: 'per item',
    summary: 'Formats and adds extra catalog SKUs or rental units from your structured CSV beyond included tier caps.',
    guardrail:
      'Never resold inside initial 25 SKUs (B2B Product Catalog Website) or 20 units (Equipment Rental Website). Self-service database CMS or ERP sync requires Custom Web Application.',
  },
  {
    id: 'us-advanced-form',
    name: 'Advanced Quote Request Form',
    priceLabel: 'from $150',
    unitOrCap: 'one-time setup',
    summary:
      'Conditional service/product fields, validation masks, itemized quantity summaries, and structured WhatsApp/copy brief output (beyond a basic name/contact/message CTA).',
    guardrail:
      'Already included inside B2B Product Catalog Website ($1,100) and never sold twice there. Database-stored submissions or booking locks require Custom Web Application.',
  },
  {
    id: 'us-booking-embed',
    name: 'External Booking Platform Integration',
    priceLabel: 'from $200',
    unitOrCap: 'external tool connection',
    summary: 'Connects an external client-owned scheduling platform (e.g., Calendly or Cal.com) into your website flow.',
    guardrail:
      'Connects external Client-billed schedulers only (distinct from standard contact inquiry CTAs); custom DB anti-double-booking logic requires Custom Web Application ($2,500+).',
  },
  {
    id: 'us-gbp-setup',
    name: 'Google Business Profile Setup',
    priceLabel: '$125',
    unitOrCap: 'per location',
    summary:
      'Configures business category, service area, opening hours, and business description for one location, assists with verification steps, and sets up an official Google review link and scannable QR code when supplied or available from your verified Business Profile.',
    guardrail:
      'Google Business Profile registration itself is free; verification is controlled by Google. No ranking or search-position guarantee is made. This service is different from adding a Google Maps location link to a website and is not included in base website tiers.',
  },
  {
    id: 'us-local-seo',
    name: 'Advanced On-Page SEO',
    priceLabel: 'from $250',
    unitOrCap: 'maximum 5 pages',
    summary: 'Local keyword mapping, service-area metadata, internal local linking, and tuned Schema.org LocalBusiness markup.',
    guardrail:
      'Extends baseline OG/meta tags (never double-sold with basic page setup) up to max 5 static pages; excludes monthly campaigns or ranking guarantees.',
  },
  {
    id: 'us-ga4-gsc',
    name: 'Google Analytics & Search Console Setup',
    priceLabel: '$100',
    unitOrCap: 'one-time setup',
    summary: 'Wires your Google Analytics 4 tag, XML sitemap submission in Search Console, and key CTA event triggers.',
    guardrail: 'Activated only with Client-owned property IDs and instructions; analytics remain optional and do not guarantee search indexation or rankings.',
  },
  {
    id: 'us-second-language',
    name: 'Additional Language',
    priceLabel: 'from $250',
    unitOrCap: 'maximum 5 pages',
    summary: 'Implements a bilingual UI toggle and localized static routes with reciprocal hreflang metadata.',
    guardrail: 'Requires Client-supplied verified translations; copywriting or human translation work is quoted separately.',
  },
] as const;

export const enAddonQuotationScopeNote =
  'Copywriting, generic custom integrations, extra revision rounds, email relay setup, advertising management, scroll animation, and interactive 3D are not flat add-ons and are quoted separately according to written scope.';

/**
 * Prepared separate support option — intentionally NOT published or imported into public UI pages.
 */
export const enUnpublishedSupportOption = {
  id: 'us-content-update-support',
  name: 'Content Update Support',
  priceLabel: '$49/month',
  published: false,
  note: 'Separate optional support retainer prepared for private client follow-up; excluded from public showcase.',
} as const;

export const enPricingCostSeparation = [
  {
    title: 'Included Work',
    detail:
      'UI engineering, desktop/tablet/mobile QA, core SEO meta tags, staging preview, included revision rounds, and full source code handover within agreed limits.',
  },
  {
    title: 'Optional Add-Ons',
    detail:
      'Scoped enhancements listed under Optional Add-Ons above (extra pages, catalog/rental entries, advanced forms, external booking embed, GBP, local SEO, GA4/GSC, second language).',
  },
  {
    title: 'Hosting & Domain Costs',
    detail:
      'Registered and paid directly by Client under Client billing. Static tiers deploy cleanly on Cloudflare Pages ($0/mo free plan within provider limits); Custom Apps require Client VPS/managed database plans.',
  },
  {
    title: 'Third-Party Costs',
    detail:
      'Paid commercial fonts, licensed photography, external booking platform fees, and cross-border bank/transfer fees are separate from engineering build fees.',
  },
  {
    title: 'Additional Revisions & Authoring',
    detail:
      'Extra consolidated revision rounds beyond included allowances (2 on Launch, 3 on Growth/Catalog/Rental), copywriting, or translation authoring are handled via written quotation.',
  },
  {
    title: 'Out-of-Scope Requests',
    detail:
      'Generic API integrations, advertising management, animation/3D builds, email relay infrastructure, or database booking locks require a separate quote or Custom SOW.',
  },
] as const;

export const enPricingComparison = [
  {
    dimension: 'Starting Pricing Model',
    fixed: 'Clear starting prices ($350-$1,100) confirmed in writing after brief review.',
    custom: 'Custom SOW quotation starting from $2,500 after written Functional Specification.',
  },
  {
    dimension: 'Hosting Architecture',
    fixed: 'Static edge hosting (Cloudflare Pages free tier within limits) with zero mandatory VPS retainer.',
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
    a: 'No. Listed USD amounts are starting prices for standard package limits (pages, products, units, and revisions). After reviewing your WhatsApp brief, I send a clear final quote before any deposit.',
  },
  {
    q: 'What happens if my catalog has more than 25 SKUs or my fleet exceeds 20 units?',
    a: 'Additional structured SKU/unit batches can be quoted transparently from a clean CSV import, or if your business needs a self-service admin login to manage larger inventory independently, I quote under Custom Web Applications.',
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
