import type { Icon as PhosphorIcon } from '@phosphor-icons/react/dist/lib/types';
import { ChartLineUp } from '@phosphor-icons/react/dist/ssr/ChartLineUp';
import { MagnifyingGlass } from '@phosphor-icons/react/dist/ssr/MagnifyingGlass';
import { MapPinArea } from '@phosphor-icons/react/dist/ssr/MapPinArea';
import { Megaphone } from '@phosphor-icons/react/dist/ssr/Megaphone';
import { ShieldCheck } from '@phosphor-icons/react/dist/ssr/ShieldCheck';
import { SlidersHorizontal } from '@phosphor-icons/react/dist/ssr/SlidersHorizontal';
import { TrendUp } from '@phosphor-icons/react/dist/ssr/TrendUp';
import { formatRupiah, pricingAddons } from '../../data/pricing';
import { Container } from '../ui/Container';
import { Icon3DBadge } from '../ui/Icon3DBadge';
import { SnapCarousel } from '../ui/SnapCarousel';

const addonIconMap: Record<string, PhosphorIcon> = {
  ADD_SEO_DASAR: MagnifyingGlass,
  ADD_GMAPS_SETUP: MapPinArea,
  ADD_GOOGLE_ADS: TrendUp,
  ADD_META_ADS: Megaphone,
  ADD_SERVER_CARE: ShieldCheck,
  ADD_ADS_MGMT: ChartLineUp,
  ADD_EXTRA_REV: SlidersHorizontal,
};

export function AddOns() {
  return (
    <section id="add-on" className="section-stage overflow-x-clip border-b border-ink/12 bg-mist py-6 sm:py-8">
      <Container>
        <div className="max-w-xl">
          <h2 className="font-display text-balance text-2xl font-bold leading-[1.08] tracking-[-0.03em] text-ink sm:text-4xl">
            Layanan tambahan, hanya jika dibutuhkan.
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-ink-muted sm:text-sm">
            Semua add-on bersifat opsional. Website dari paket mana pun tetap berfungsi lengkap tanpa add-on.
          </p>
        </div>

        <SnapCarousel label="Layanan tambahan opsional" count={pricingAddons.length} className="scroll-step-rise mt-6">
          {pricingAddons.map((a) => {
            const featured = a.id === 'ADD_SERVER_CARE';
            const Icon = addonIconMap[a.id] ?? ShieldCheck;
            return (
              <article
                key={a.id}
                className="flex w-[86%] shrink-0 snap-start flex-col justify-between border-t-2 border-forest pt-4 sm:w-[48%] lg:w-[calc(33.333%-11px)]"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <Icon3DBadge icon={Icon} tone={featured ? 'champagne' : 'ivory'} size="sm" />
                    <p className="font-display shrink-0 text-right text-sm font-bold text-forest tabular-nums">
                      {formatRupiah(a.price)}
                      <span className="block font-sans text-[11px] font-normal text-ink-muted">{a.billing}</span>
                    </p>
                  </div>
                  <h3 className="font-display mt-3 text-base font-bold tracking-[-0.02em] text-ink">{a.name}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink">{a.description}</p>
                </div>
                <p className="mt-3 border-t border-ink/10 pt-2.5 text-[11px] leading-relaxed text-ink-muted">
                  {a.note}
                </p>
              </article>
            );
          })}
        </SnapCarousel>
      </Container>
    </section>
  );
}
