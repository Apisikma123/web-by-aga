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
    <section id="add-on" className="section-stage overflow-x-clip border-b border-line bg-paper py-6 sm:py-8">
      <Container>
        <div className="rounded-3xl border border-line bg-mist p-5 sm:p-7">
          <div className="max-w-2xl">
            <h2 className="font-display text-balance text-xl font-bold leading-tight tracking-[-0.02em] sm:text-3xl">
              Layanan tambahan, hanya jika dibutuhkan.
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-ink-muted sm:text-sm">
              Semua add-on bersifat opsional dan tidak wajib dibeli di awal. Website tetap berfungsi lengkap tanpa add-on.
            </p>
          </div>

          <SnapCarousel label="Layanan tambahan opsional" count={pricingAddons.length} className="mt-5">
            {pricingAddons.map((a) => {
              const featured = a.id === 'ADD_SERVER_CARE';
              const Icon = addonIconMap[a.id] ?? ShieldCheck;
              return (
                <article
                  key={a.id}
                  className={`flex w-[86%] shrink-0 snap-start flex-col justify-between rounded-2xl p-4 sm:w-[48%] sm:p-5 lg:w-[calc(33.333%-11px)] ${
                    featured
                      ? 'bg-forest text-white'
                      : 'border border-line bg-white text-ink'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <Icon3DBadge icon={Icon} tone={featured ? 'champagne' : 'ivory'} size="sm" />
                      <p className={`text-right text-sm font-bold tabular-nums ${featured ? 'text-lime' : 'text-forest'}`}>
                        {formatRupiah(a.price)}
                        <span className={`block text-[11px] font-medium ${featured ? 'text-white/75' : 'text-ink-muted'}`}>
                          {a.billing}
                        </span>
                      </p>
                    </div>
                    <h3 className="mt-3 text-base font-bold tracking-tight">{a.name}</h3>
                    <p className={`mt-1 text-xs leading-relaxed ${featured ? 'text-white/90' : 'text-ink'}`}>
                      {a.description}
                    </p>
                  </div>
                  <p className={`mt-3 border-t pt-2.5 text-[11px] leading-relaxed ${featured ? 'border-white/15 text-white/75' : 'border-line text-ink-muted'}`}>
                    {a.note}
                  </p>
                </article>
              );
            })}
          </SnapCarousel>
        </div>
      </Container>
    </section>
  );
}
