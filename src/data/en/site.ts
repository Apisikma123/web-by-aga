import { siteConfig } from '../../config/site';

export const enSite = {
  brand: siteConfig.name,
  founder: siteConfig.owner,
  positioning: 'Independent Web Development Studio for Industrial & Service Businesses.',
  headline: 'Digital Experiences Built Around Your Business.',
  subheadline:
    'Fast, structured websites, technical catalogs, rental portals, and custom web applications built directly with the developer.',
  instagramUrl: siteConfig.instagramUrl,
  portfolioUrl: siteConfig.portfolioUrl,
  githubUrl: 'https://github.com/Apisikma123',
  baseLocation: 'Indonesia (remote delivery for regional and international clients)',
} as const;

export const enNavLinks = [
  { label: 'Home', to: '/en' },
  { label: 'Services', to: '/en/services' },
  { label: 'About', to: '/en/about' },
] as const;

export const enWaMessages = {
  general:
    'Hello Aga, I visited the international Web by Aga website and would like to discuss a web development project for my business.',
  service: (serviceName: string) =>
    `Hello Aga, I would like to discuss ${serviceName} for my business.`,
} as const;

export interface EnProjectPreview {
  readonly id: string;
  readonly title: string;
  readonly classification: 'Commercial Client' | 'Institutional Project';
  readonly sector: string;
  readonly summary: string;
  readonly stack: readonly string[];
  readonly image: string;
  readonly liveUrl: string;
  readonly domainLabel: string;
}

export const enVerifiedProjects: readonly [EnProjectPreview, ...EnProjectPreview[]] = [
  {
    id: 'waja-mulia-indah',
    title: 'PT. Waja Mulia Indah',
    classification: 'Commercial Client',
    sector: 'B2B Metal & Industrial Material Supplier',
    summary:
      'Corporate website recovery and structured industrial product catalog covering Stainless Steel, Aluminium, Brass, and Copper lines with optimized media and B2B sales routing.',
    stack: ['HTML', 'PHP', 'CSS', 'WebP Optimization'],
    image: '/images/projects/waja-mulia-indah.webp',
    liveUrl: 'https://www.wajamedan.com/',
    domainLabel: 'wajamedan.com',
  },
  {
    id: 'fastclean',
    title: 'Fastclean Cleaning Service',
    classification: 'Commercial Client',
    sector: 'Commercial & Residential Cleaning',
    summary:
      'Lightweight static business site organizing service categories, city coverage, and direct mobile inquiry flow on zero-monthly-cost edge hosting.',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Cloudflare Pages'],
    image: '/images/projects/fastclean.webp',
    liveUrl: 'https://fastclean.my.id/',
    domainLabel: 'fastclean.my.id',
  },
  {
    id: 'pratama-tehnik',
    title: 'Pratama Tehnik Service',
    classification: 'Commercial Client',
    sector: 'Field Technical Repair Service',
    summary:
      'Service landing site structured around equipment issue diagnostics, regional service coverage, structured LocalBusiness schema, and direct dispatch messaging.',
    stack: ['Next.js', 'React', 'TypeScript', 'Schema.org'],
    image: '/images/projects/pratama-tehnik.webp',
    liveUrl: 'https://www.pratama-tehnik.com/',
    domainLabel: 'pratama-tehnik.com',
  },
  {
    id: 'wilmarbuku',
    title: 'Wilmar Buku',
    classification: 'Institutional Project',
    sector: 'Academic Library Portal (.ac.id)',
    summary:
      'Custom database web application for an educational institution featuring Google OAuth sign-in, real-time donation tracking, and automated PDF reporting.',
    stack: ['Laravel', 'MySQL', 'WebSockets', 'Tailwind CSS'],
    image: '/images/projects/wilmarbuku.webp',
    liveUrl: 'https://donasi-buku.wbi.ac.id/',
    domainLabel: 'donasi-buku.wbi.ac.id',
  },
];

export interface EnConceptPreview {
  readonly id: string;
  readonly title: string;
  readonly category: string;
  readonly summary: string;
  readonly image: string;
  readonly servicePath: string;
}

export const enConceptPreviews: readonly EnConceptPreview[] = [
  {
    id: 'concept-industrial-catalog',
    title: 'Industrial Parts & Safety Catalog',
    category: 'Concept Demo',
    summary:
      'Reference layout for technical distributors organizing SKU specs, filtering, and quote requests.',
    image: '/images/demos/industrial-catalog/hero.webp',
    servicePath: '/en/services/industrial-product-catalogs',
  },
  {
    id: 'concept-heavy-equipment',
    title: 'Heavy Equipment & Fleet Rental',
    category: 'Concept Demo',
    summary:
      'Reference structure for excavators, cranes, and generators with unit specs and availability inquiry.',
    image: '/images/demos/alat-berat/hero.webp',
    servicePath: '/en/services/equipment-rental-websites',
  },
  {
    id: 'concept-contractor',
    title: 'Civil & MEP Engineering Contractor',
    category: 'Concept Demo',
    summary:
      'Reference corporate presence displaying capability scope, field track record, and tender readiness.',
    image: '/images/demos/contractor/hero.webp',
    servicePath: '/en/services/business-websites',
  },
];
