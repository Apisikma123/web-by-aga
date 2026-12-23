import type { LucideIcon } from 'lucide-react';
import {
  Briefcase,
  Building2,
  CalendarCheck,
  Code2,
  Factory,
  Images,
  Megaphone,
  ShoppingBag,
  Store,
  Tag,
} from 'lucide-react';
import { enSolutionCategories, type EnSolutionCategory } from '../../data/en/site';

interface SolutionFamily {
  readonly id: string;
  readonly familyLabel: string;
  readonly familySummary: string;
  readonly image: string;
  readonly imageAlt: string;
  readonly numbers: readonly string[];
}

const SOLUTION_FAMILIES: readonly SolutionFamily[] = [
  {
    id: 'business',
    familyLabel: 'Business Websites',
    familySummary: 'Focused single-page sites and campaign landing pages built around a clear offer.',
    image: '/images/demos/mini/florist-hero.webp',
    imageAlt: 'Concept visual of a focused small business landing page',
    numbers: ['01', '02'],
  },
  {
    id: 'catalogs',
    familyLabel: 'Product & Retail Catalogs',
    familySummary: 'Searchable B2B SKU sheets, retail lookbooks, and custom ecommerce stores.',
    image: '/images/demos/catalog/hero.webp',
    imageAlt: 'Concept visual of a curated retail and product catalog website',
    numbers: ['05', '08'],
  },
  {
    id: 'services',
    familyLabel: 'Services & Appointments',
    familySummary: 'Service breakdowns and request flows tailored to clinics, salons, hospitality, and trades.',
    image: '/images/demos/menu-qr/croissant-matcha.webp',
    imageAlt: 'Concept visual of a cafe and hospitality digital experience',
    numbers: ['04', '07'],
  },
  {
    id: 'portfolio',
    familyLabel: 'Portfolio & Company Websites',
    familySummary: 'Multi-page company sites, project archives, and B2B engineering or equipment showcases.',
    image: '/images/demos/en-pilar/hero-architecture.webp',
    imageAlt: 'Concept visual of a multi-page engineering and portfolio website',
    numbers: ['03', '06', '09'],
  },
  {
    id: 'custom',
    familyLabel: 'Custom Web Applications',
    familySummary: 'Authenticated portals, relational databases, live calendar locks, and internal dashboards.',
    image: '/images/projects/wilmarbuku.webp',
    imageAlt: 'Verified custom database web application Wilmar Buku',
    numbers: ['10'],
  },
];

const CATEGORY_ICONS: Readonly<Record<string, LucideIcon>> = {
  '01': Store,
  '02': Megaphone,
  '03': Building2,
  '04': Briefcase,
  '05': Tag,
  '06': Images,
  '07': CalendarCheck,
  '08': ShoppingBag,
  '09': Factory,
  '10': Code2,
};

const categoryByNumber = new Map<string, EnSolutionCategory>(
  enSolutionCategories.map((c) => [c.number, c])
);

/** Groups the 10 solution categories into 5 visual families with consistent 24px Lucide icons. */
export function EnSolutionGrid({ cardTone = 'paper' }: { readonly cardTone?: 'paper' | 'mist' }) {
  const cardBg = cardTone === 'mist' ? 'bg-mist' : 'bg-white';

  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {SOLUTION_FAMILIES.map((family, idx) => {
        const items = family.numbers
          .map((n) => categoryByNumber.get(n))
          .filter((c): c is EnSolutionCategory => Boolean(c));
        const wideFamily = idx === 3;

        return (
          <article
            key={family.id}
            className={`flex flex-col overflow-hidden rounded-2xl border border-line ${cardBg} shadow-xs transition-base hover:border-forest/35 ${
              wideFamily ? 'lg:col-span-2' : ''
            }`}
          >
            <div className="relative h-36 w-full overflow-hidden border-b border-line bg-paper sm:h-40">
              <img
                src={family.image}
                alt={family.imageAlt}
                width={960}
                height={540}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-center"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#06181e]/85 via-[#06181e]/40 to-transparent px-4 py-3 text-white">
                <h3 className="font-display text-lg font-bold tracking-tight">{family.familyLabel}</h3>
                <p className="mt-0.5 line-clamp-1 text-xs text-white/85">{family.familySummary}</p>
              </div>
            </div>

            <div className={`grid flex-1 gap-4 p-4 sm:p-5 ${wideFamily ? 'md:grid-cols-3' : 'grid-cols-1'}`}>
              {items.map((cat) => {
                const CategoryIcon = CATEGORY_ICONS[cat.number] ?? Store;
                return (
                  <div
                    key={cat.number}
                    className="flex flex-col justify-between border-b border-line pb-3 last:border-b-0 last:pb-0 md:border-b-0 md:pb-0"
                  >
                    <div>
                      <div className="flex items-center gap-2.5">
                        <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-forest/15 bg-forest/[0.06] text-forest">
                          <CategoryIcon size={24} strokeWidth={2} aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <span className="block font-mono text-[11px] font-bold text-accent">{cat.number}</span>
                          <h4 className="font-display text-sm font-bold leading-snug text-ink">{cat.name}</h4>
                        </div>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-ink-muted">{cat.fits}</p>
                    </div>
                    <p className="mt-2.5 text-[11px] font-semibold text-forest">{cat.scopeTrack}</p>
                  </div>
                );
              })}
            </div>
          </article>
        );
      })}
    </div>
  );
}
