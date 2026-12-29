export interface EnPricingTier {
  readonly id: string;
  readonly name: string;
  readonly shortName: string;
  readonly serviceSlug: string;
  readonly basePriceUsd: number;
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
    shortName: 'Business Launch',
    serviceSlug: 'business-websites',
    basePriceUsd: 349,
    startingPrice: '$349',
    depositAmount: '$175',
    balanceAmount: '$174',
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
      'Strict 1-page limit: cannot be extended via $49 Additional Standard Page add-ons (multi-page sites start on Business Growth / Multi-Page Business Website at $749)',
      'No searchable catalog, user login, or database workflow',
      'Domain, hosting, and client copy/photos supplied outside package fee',
    ],
  },
  {
    id: 'en-growth',
    name: 'Multi-Page Business Website',
    shortName: 'Business Growth',
    serviceSlug: 'business-websites',
    basePriceUsd: 749,
    startingPrice: '$749',
    depositAmount: '$375',
    balanceAmount: '$374',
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
    shortName: 'Industrial Catalog',
    serviceSlug: 'industrial-product-catalogs',
    basePriceUsd: 1099,
    startingPrice: '$1,099',
    depositAmount: '$550',
    balanceAmount: '$549',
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
    shortName: 'Equipment Rental',
    serviceSlug: 'equipment-rental-websites',
    basePriceUsd: 999,
    startingPrice: '$999',
    depositAmount: '$500',
    balanceAmount: '$499',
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
    shortName: 'Custom App',
    serviceSlug: 'custom-business-web-applications',
    basePriceUsd: 2499,
    startingPrice: 'From $2,499',
    depositAmount: '$1,250',
    balanceAmount: '$1,249',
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
  readonly unitPriceUsd: number;
  readonly priceLabel: string;
  readonly isStartingPrice?: boolean;
  readonly billingType: 'one-time';
  readonly quantityBased?: boolean;
  readonly maxQuantity?: number;
  readonly compatibleTierIds?: readonly string[];
  readonly unitOrCap: string;
  readonly summary: string;
  readonly excluded: string;
  readonly thirdPartyNote: string;
  readonly clientContentRequired: string;
  readonly customQuoteCondition?: string;
  readonly guardrail: string;
}

export const enPricingAddons: readonly EnPricingAddon[] = [
  {
    id: 'us-extra-page',
    name: 'Additional Standard Page',
    unitPriceUsd: 49,
    priceLabel: '$49',
    billingType: 'one-time',
    quantityBased: true,
    maxQuantity: 5,
    compatibleTierIds: ['en-growth', 'en-catalog', 'en-rental', 'en-custom-app'],
    unitOrCap: 'per page · one-time',
    summary: 'Adds one additional static page using an existing approved layout and navigation structure.',
    excluded: 'Custom UI layout from scratch, copywriting, or database/login functionality.',
    thirdPartyNote: 'No extra third-party subscription required.',
    clientContentRequired: 'Yes — finalized text and images supplied by the client.',
    customQuoteCondition: 'More than 5 extra pages or custom interactive layouts require a written quote.',
    guardrail:
      'Applies only to multi-page tiers (Business Growth, Equipment Rental, Industrial Catalog, Custom App). Business Launch ($349) stays strictly 1 landing page.',
  },
  {
    id: 'us-service-location-page',
    name: 'Service / Location Page',
    unitPriceUsd: 59,
    priceLabel: '$59',
    billingType: 'one-time',
    quantityBased: true,
    maxQuantity: 5,
    compatibleTierIds: ['en-growth', 'en-catalog', 'en-rental', 'en-custom-app'],
    unitOrCap: 'per page · one-time',
    summary: 'Builds one dedicated service-area or city/location page using supplied business details and clean local metadata.',
    excluded: 'Monthly local SEO retainers, keyword campaigns, or bulk doorway pages.',
    thirdPartyNote: 'No extra third-party subscription required.',
    clientContentRequired: 'Yes — specific service area details, hours, and verified business facts.',
    customQuoteCondition: 'Large multi-region rollouts require a separate written scope.',
    guardrail:
      'Each page requires genuine business information for that location; never used for mass thin keyword pages.',
  },
  {
    id: 'us-blog-upload',
    name: 'Blog Article Upload',
    unitPriceUsd: 39,
    priceLabel: '$39',
    billingType: 'one-time',
    quantityBased: true,
    maxQuantity: 10,
    compatibleTierIds: ['en-growth', 'en-catalog', 'en-rental', 'en-custom-app'],
    unitOrCap: 'per article · one-time',
    summary: 'Formats, structures headings/metadata, and publishes client-provided finished article content into the static site.',
    excluded: 'Article writing, editorial research, or paid stock photography licenses.',
    thirdPartyNote: 'No extra third-party subscription required.',
    clientContentRequired: 'Yes — finished article text and licensed images supplied by the client.',
    guardrail:
      'One-time formatting and publishing per article; self-service CMS publishing requires Custom Web Application scope.',
  },
  {
    id: 'us-page-copywriting',
    name: 'Page Copywriting',
    unitPriceUsd: 99,
    priceLabel: 'From $99/page',
    isStartingPrice: true,
    billingType: 'one-time',
    quantityBased: true,
    maxQuantity: 5,
    unitOrCap: 'per page · starting price',
    summary: 'Writes clear, fact-checked website copy for one page based on your briefing and verified business facts.',
    excluded: 'Fabricated claims, unverified metrics, or deep technical whitepapers.',
    thirdPartyNote: 'No third-party subscription required.',
    clientContentRequired: 'Yes — completed discovery notes and verified product/service facts.',
    customQuoteCondition: 'Starting price — complex technical or long-form pages are confirmed in a written quote.',
    guardrail:
      'Starting price per page; exact fee depends on page length and research complexity confirmed before work starts.',
  },
  {
    id: 'us-google-reviews-embed',
    name: 'Google Reviews Embed',
    unitPriceUsd: 59,
    priceLabel: '$59',
    billingType: 'one-time',
    unitOrCap: 'one-time setup',
    summary: 'Integrates a simple supported public review embed or verified Google review link/QR card into your site.',
    excluded: 'Paid third-party review widget subscriptions or fabricated testimonials.',
    thirdPartyNote: 'Any paid third-party widget subscription is billed separately by the provider.',
    clientContentRequired: 'Yes — your verified Google Business Profile link or widget embed code.',
    guardrail:
      'Displays genuine public reviews only; never alters review meaning or fabricates ratings.',
  },
  {
    id: 'us-ga4-gsc',
    name: 'Basic Analytics Setup',
    unitPriceUsd: 49,
    priceLabel: '$49',
    billingType: 'one-time',
    unitOrCap: 'one-time setup',
    summary: 'Standard Google Analytics 4 (GA4) tag and Google Search Console property verification with core CTA event triggers.',
    excluded: 'XML sitemap generation (already included in foundational technical SEO), custom Looker Studio dashboards, paid ad attribution, or ongoing monthly SEO reporting.',
    thirdPartyNote: 'Uses free Google Analytics and Search Console accounts owned by the client.',
    clientContentRequired: 'Yes — client-owned GA4 measurement ID / Google account verification access.',
    guardrail:
      'Analytics remain optional and consent-respecting; setup does not guarantee search indexation or rankings.',
  },
  {
    id: 'us-email-crm',
    name: 'Basic Email / CRM Integration',
    unitPriceUsd: 119,
    priceLabel: '$119',
    billingType: 'one-time',
    unitOrCap: 'one-time setup',
    summary: 'Connects your inquiry form to one straightforward supported email relay or CRM webhook (e.g., Formspree, Mailchimp, or HubSpot).',
    excluded: 'Multi-step CRM automation, custom API middleware, or paid CRM plan fees.',
    thirdPartyNote: 'Client pays any paid email/CRM subscription charges above provider free tiers.',
    clientContentRequired: 'Yes — client CRM/email account credentials or API/webhook endpoint.',
    customQuoteCondition: 'Multi-step CRM workflows or custom APIs require a Custom Quote.',
    guardrail:
      'Covers one straightforward supported integration only; complex automation triggers Custom Web Application review.',
  },
  {
    id: 'us-booking-form',
    name: 'Booking Inquiry Form',
    unitPriceUsd: 149,
    priceLabel: '$149',
    billingType: 'one-time',
    compatibleTierIds: ['en-launch', 'en-growth', 'en-custom-app'],
    unitOrCap: 'one-time setup',
    summary: 'Adds a structured booking/appointment request form with service, date/time selection, and standard WhatsApp/email notification.',
    excluded: 'Live database slot locking, two-way calendar sync, or online payment checkout.',
    thirdPartyNote: 'No third-party fee for WhatsApp/static form routing; external schedulers remain client-billed.',
    clientContentRequired: 'Yes — list of bookable services, operating hours, and recipient details.',
    customQuoteCondition: 'Live calendar synchronization or anti-double-booking locks require a Custom Quote.',
    guardrail:
      'Not sold on Equipment Rental ($999) or Industrial Catalog ($1,099), which already include dedicated WhatsApp/RFQ inquiry flows.',
  },
  {
    id: 'us-campaign-landing',
    name: 'Campaign Landing Page',
    unitPriceUsd: 149,
    priceLabel: '$149',
    billingType: 'one-time',
    compatibleTierIds: ['en-growth', 'en-catalog', 'en-rental', 'en-custom-app'],
    unitOrCap: 'per page · one-time',
    summary: 'Creates one additional focused campaign or offer landing page using the existing approved design system.',
    excluded: 'Paid ad account management, ad spend, or copywriting.',
    thirdPartyNote: 'No extra third-party subscription required.',
    clientContentRequired: 'Yes — campaign offer details, approved copy, and visuals.',
    guardrail:
      'Applies to multi-page packages only (Business Launch at $349 is already a single-page landing site).',
  },
  {
    id: 'us-second-language',
    name: 'Additional Language',
    unitPriceUsd: 149,
    priceLabel: 'From $149',
    isStartingPrice: true,
    billingType: 'one-time',
    compatibleTierIds: ['en-growth', 'en-catalog', 'en-rental', 'en-custom-app'],
    unitOrCap: 'per language · starting price',
    summary: 'Implements one additional language switcher and localized static routes with reciprocal hreflang metadata.',
    excluded: 'Human translation or multilingual copywriting.',
    thirdPartyNote: 'No third-party translation subscription required.',
    clientContentRequired: 'Yes — verified translated copy supplied by the client.',
    customQuoteCondition: 'Starting price for up to 5 pages; larger catalogs require written quotation.',
    guardrail:
      'Applies to multi-page tiers; final quote scales with total localized route count.',
  },
  {
    id: 'us-brand-starter-kit',
    name: 'Basic Brand Starter Kit',
    unitPriceUsd: 99,
    priceLabel: 'From $99',
    isStartingPrice: true,
    billingType: 'one-time',
    unitOrCap: 'one-time · starting price',
    summary: 'Defines a clean starter color palette, web typography pairing, and minimalist SVG/PNG logo assets for your site.',
    excluded: 'Full corporate brand guidelines book, print packaging, or trademark filing.',
    thirdPartyNote: 'Commercial font licenses (if specifically requested) are billed separately by the foundry.',
    clientContentRequired: 'Yes — business name, style references, and industry context.',
    customQuoteCondition: 'Starting price — complex custom illustration or multi-concept branding requires a custom quote.',
    guardrail:
      'Starting price for web-ready starter identity assets; existing client logos are integrated at no extra charge.',
  },
] as const;

export interface EnComplexQuoteItem {
  readonly id: string;
  readonly name: string;
  readonly reason: string;
}

export const enComplexQuoteItems: readonly EnComplexQuoteItem[] = [
  {
    id: 'cq-ecommerce',
    name: 'Full ecommerce & inventory systems',
    reason: 'Requires cart state, SKU stock rules, shipping/tax matrices, and order lifecycle QA.',
  },
  {
    id: 'cq-payment',
    name: 'Payment gateway workflows',
    reason: 'Requires webhook verification, idempotency, refund states, and PCI-compliant provider setup.',
  },
  {
    id: 'cq-booking-sync',
    name: 'Advanced booking with calendar synchronization',
    reason: 'Requires real-time slot locking, timezone handling, and external calendar API webhooks.',
  },
  {
    id: 'cq-crm-auto',
    name: 'CRM automation & multi-step integrations',
    reason: 'Depends on third-party API schemas, retry logic, and field mapping across systems.',
  },
  {
    id: 'cq-custom-api',
    name: 'Custom APIs',
    reason: 'Requires written endpoint specs, auth tokens, rate limits, and staging integration testing.',
  },
  {
    id: 'cq-membership',
    name: 'Membership & user dashboards',
    reason: 'Requires role-based access control, session security, and protected account views.',
  },
  {
    id: 'cq-realtime-db',
    name: 'Real-time database systems',
    reason: 'Requires relational schema design, migrations, backups, and managed VPS/cloud sizing.',
  },
  {
    id: 'cq-automation',
    name: 'Complex automation & advanced custom web apps',
    reason: 'Scoped via written Functional Specification & SOW so delivery stays predictable.',
  },
] as const;

export const enThirdPartyCosts = [
  {
    item: 'Domain registration',
    detail: 'Registered under your own registrar account and billing (e.g., Namecheap, Cloudflare Registrar, Porkbun).',
  },
  {
    item: 'Paid hosting (if required)',
    detail: 'Static tiers run on Cloudflare Pages ($0/mo free plan within limits); Custom Apps require client-billed VPS or managed database hosting.',
  },
  {
    item: 'Professional business email',
    detail: 'Google Workspace, Microsoft 365, or Zoho Mail subscriptions are billed directly by your chosen provider.',
  },
  {
    item: 'Premium tools, licenses, themes & fonts',
    detail: 'Any paid font license, stock media, or commercial plugin you request is billed separately at provider cost.',
  },
  {
    item: 'API usage & third-party subscriptions',
    detail: 'External CRM, email relay, review widget, or map/SMS API usage charges remain client-owned.',
  },
  {
    item: 'Payment processor transaction fees',
    detail: 'Stripe, PayPal, or gateway processing fees apply directly on client merchant accounts for ecommerce/custom apps.',
  },
] as const;

export const enAddonQuotationScopeNote =
  'Full ecommerce, payment gateways, live calendar booking sync, multi-step CRM automation, custom APIs, membership dashboards, and real-time database workflows always require a written Functional Specification and Custom Quote.';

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
      'Scoped enhancements listed under Optional Add-Ons above (additional pages, service/location pages, blog uploads, copywriting, reviews embed, analytics, email/CRM, booking form, campaign landing page, second language, brand starter kit).',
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
    fixed: 'Clear starting prices ($349-$1,099) confirmed in writing after brief review.',
    custom: 'Custom SOW quotation starting from $2,499 after written Functional Specification.',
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
