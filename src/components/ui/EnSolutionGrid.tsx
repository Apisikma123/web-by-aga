import {
  Briefcase,
  Buildings,
  CalendarCheck,
  Code,
  Factory,
  ForkKnife,
  Images,
  Megaphone,
  ShoppingBag,
  Storefront,
  Tag,
  type Icon as PhosphorIcon,
} from '@phosphor-icons/react';
import { enSolutionCategories, type EnSolutionCategory } from '../../data/en/site';

interface SolutionFamily {
  readonly id: string;
  readonly familyLabel: string;
  readonly familySummary: string;
  readonly variant: 'petrol' | 'photo-top' | 'mist' | 'blueprint';
  readonly image?: string;
  readonly imageAlt?: string;
  readonly numbers: readonly string[];
}

const SOLUTION_FAMILIES: readonly SolutionFamily[] = [
  {
    id: 'business',
    familyLabel: 'Company Profiles & Local Services',
    familySummary: 'Focused single-page sites and campaigns structured so visitors understand your offer immediately.',
    variant: 'petrol',
    numbers: ['01', '02'],
  },
  {
    id: 'services',
    familyLabel: 'Restaurants, Menus & Hospitality',
    familySummary: 'Digital menus, dining info, salons, and manual appointment request websites built for mobile visitors.',
    variant: 'photo-top',
    image: '/images/generated/fnb-bistro.webp',
    imageAlt: 'Espresso pour and artisanal pastries arranged cleanly on an oak café counter',
    numbers: ['04', '07'],
  },
  {
    id: 'catalogs',
    familyLabel: 'Retail & Product Catalogs',
    familySummary: 'Structured product lookbooks, SKU sheets, and custom ecommerce storefronts with direct customer inquiry.',
    variant: 'photo-top',
    image: '/images/generated/retail-showroom.webp',
    imageAlt: 'Folded linen apparel, canvas bag, and leather goods styled on a studio stone table',
    numbers: ['05', '08'],
  },
  {
    id: 'portfolio',
    familyLabel: 'Suppliers, Contractors & Rental',
    familySummary: 'Multi-page company sites, technical engineering portfolios, and heavy fleet availability hubs.',
    variant: 'mist',
    numbers: ['03', '06', '09'],
  },
  {
    id: 'custom',
    familyLabel: 'Custom Business Web Apps',
    familySummary: 'Authenticated client portals, SQL databases, live calendar locks, and internal workflow dashboards.',
    variant: 'blueprint',
    numbers: ['10'],
  },
];

const CATEGORY_ICONS: Readonly<Record<string, PhosphorIcon>> = {
  '01': Storefront,
  '02': Megaphone,
  '03': Buildings,
  '04': Briefcase,
  '05': Tag,
  '06': Images,
  '07': CalendarCheck,
  '08': ShoppingBag,
  '09': Factory,
  '10': Code,
};

const categoryByNumber = new Map<string, EnSolutionCategory>(
  enSolutionCategories.map((c) => [c.number, c])
);

/**
 * Renders the 5 solution families matching our editorial reference:
 * asymmetric 2-up wide row + 3-up bottom row with zero empty cells and zero overlaid badges on photography.
 */
export function EnSolutionGrid({ cardTone = 'paper' }: { readonly cardTone?: 'paper' | 'mist' }) {
  const neutralBg = cardTone === 'mist' ? 'bg-mist' : 'bg-white';

  return (
    <div className="space-y-5">
      {/* Row 1: Two primary hero-weighted solution tiles */}
      <div className="grid gap-5 md:grid-cols-2">
        {SOLUTION_FAMILIES.slice(0, 2).map((family) => {
          const items = family.numbers
            .map((n) => categoryByNumber.get(n))
            .filter((c): c is EnSolutionCategory => Boolean(c));
          const isPetrol = family.variant === 'petrol';

          return (
            <article
              key={family.id}
              className={`flex flex-col justify-between overflow-hidden rounded-2xl border transition-base ${
                isPetrol
                  ? 'border-[#0a343f] bg-[#0a343f] text-white'
                  : 'border-ink/14 bg-white text-ink shadow-soft'
              }`}
            >
              {family.image ? (
                <div className="aspect-[16/9] w-full overflow-hidden border-b border-line bg-mist">
                  <img
                    src={family.image}
                    alt={family.imageAlt ?? family.familyLabel}
                    width={960}
                    height={540}
                    loading="eager"
                    decoding="async"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              ) : (
                <div className="px-6 pt-6">
                  <span className="inline-grid size-11 place-items-center rounded-xl border border-[#e7c37e]/35 bg-[#06181e] text-[#e7c37e]">
                    <Storefront size={24} weight="bold" aria-hidden="true" />
                  </span>
                </div>
              )}

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="font-display text-xl font-bold tracking-tight">
                    {family.familyLabel}
                  </h3>
                  <p className={`mt-1.5 text-sm leading-relaxed ${isPetrol ? 'text-white/80' : 'text-ink-muted'}`}>
                    {family.familySummary}
                  </p>
                </div>

                <div className={`mt-5 grid gap-3 border-t pt-4 sm:grid-cols-2 ${isPetrol ? 'border-white/15' : 'border-line'}`}>
                  {items.map((cat) => {
                    const CategoryIcon = CATEGORY_ICONS[cat.number] ?? ForkKnife;
                    return (
                      <div key={cat.number} className="space-y-1">
                        <div className="flex items-center gap-2">
                          <CategoryIcon
                            size={18}
                            weight="bold"
                            className={isPetrol ? 'text-[#e7c37e]' : 'text-forest'}
                            aria-hidden="true"
                          />
                          <h4 className={`font-display text-xs font-bold ${isPetrol ? 'text-white' : 'text-ink'}`}>
                            {cat.number}. {cat.name}
                          </h4>
                        </div>
                        <p className={`text-[11px] leading-relaxed ${isPetrol ? 'text-white/85' : 'text-ink-muted'}`}>
                          {cat.fits}
                        </p>
                        <p className={`text-[11px] font-semibold ${isPetrol ? 'text-[#e7c37e]' : 'text-forest'}`}>
                          {cat.scopeTrack}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Row 2: Three grounded companion tiles (exact 5-of-5 grid symmetry) */}
      <div className="grid gap-5 md:grid-cols-3">
        {SOLUTION_FAMILIES.slice(2).map((family) => {
          const items = family.numbers
            .map((n) => categoryByNumber.get(n))
            .filter((c): c is EnSolutionCategory => Boolean(c));

          return (
            <article
              key={family.id}
              className={`flex flex-col justify-between overflow-hidden rounded-2xl border border-ink/14 ${
                family.variant === 'blueprint' ? 'bg-white' : neutralBg
              } p-6 shadow-xs transition-base hover:border-forest/35`}
            >
              <div>
                {family.image ? (
                  <div className="mb-4 aspect-[16/10] w-full overflow-hidden rounded-xl border border-line bg-paper">
                    <img
                      src={family.image}
                      alt={family.imageAlt ?? family.familyLabel}
                      width={640}
                      height={400}
                      loading="eager"
                      decoding="async"
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                ) : (
                  <div className="mb-4 flex items-center justify-between rounded-xl border border-line bg-paper px-4 py-3">
                    <span className="inline-grid size-10 place-items-center rounded-xl bg-forest text-[#e7c37e]">
                      {family.variant === 'blueprint' ? (
                        <Code size={22} weight="bold" aria-hidden="true" />
                      ) : (
                        <Buildings size={22} weight="bold" aria-hidden="true" />
                      )}
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-ink-muted">
                      {family.variant === 'blueprint' ? 'Written SOW' : 'Multi-Page & B2B'}
                    </span>
                  </div>
                )}

                <h3 className="font-display text-lg font-bold tracking-tight text-ink">
                  {family.familyLabel}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-muted sm:text-[13px]">
                  {family.familySummary}
                </p>
              </div>

              <div className="mt-5 space-y-2.5 border-t border-line pt-4">
                {items.map((cat) => {
                  const CategoryIcon = CATEGORY_ICONS[cat.number] ?? Tag;
                  return (
                    <div key={cat.number} className="flex items-start gap-2">
                      <CategoryIcon size={16} weight="bold" className="mt-0.5 shrink-0 text-forest" aria-hidden="true" />
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-ink">
                          {cat.number}. {cat.name}
                        </p>
                        <p className="mt-0.5 text-[11px] leading-relaxed text-ink-muted">{cat.fits}</p>
                        <p className="mt-0.5 text-[11px] font-semibold text-forest">{cat.scopeTrack}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
