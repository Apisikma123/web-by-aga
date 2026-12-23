import type { Icon } from '@phosphor-icons/react';
import {
  Briefcase,
  Buildings,
  CalendarCheck,
  Code,
  Factory,
  Images,
  Megaphone,
  ShoppingBag,
  Storefront,
  Tag,
} from '@phosphor-icons/react';
import { enSolutionCategories } from '../../data/en/site';

const CATEGORY_ICONS: Readonly<Record<string, Icon>> = {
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

export function EnSolutionGrid({ cardTone = 'paper' }: { readonly cardTone?: 'paper' | 'mist' }) {
  const cardBg = cardTone === 'mist' ? 'bg-mist' : 'bg-white';

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
      {enSolutionCategories.map((cat) => {
        const CategoryIcon = CATEGORY_ICONS[cat.number] ?? Storefront;
        return (
          <article
            key={cat.number}
            className={`flex flex-col justify-between rounded-2xl border border-line ${cardBg} p-4 shadow-xs transition-base hover:border-forest/35`}
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="grid size-9 place-items-center rounded-xl border border-forest/12 bg-forest/[0.06] text-forest">
                  <CategoryIcon size={19} weight="duotone" aria-hidden="true" />
                </span>
                <span className="font-mono text-xs font-bold text-accent">{cat.number}</span>
              </div>
              <h3 className="font-display mt-3 text-base font-bold leading-snug text-ink">{cat.name}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">{cat.fits}</p>
            </div>
            <p className="mt-3 border-t border-line pt-2.5 text-[11px] font-semibold text-forest">
              {cat.scopeTrack}
            </p>
          </article>
        );
      })}
    </div>
  );
}
