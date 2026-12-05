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
        <div className="border-y border-forest/15 py-5 sm:py-7">
          <div className="flex flex-col gap-2 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <h2 className="font-grotesk text-balance text-xl font-medium leading-[1.12] tracking-[-0.03em] text-ink sm:text-3xl">
                Layanan tambahan, <span className="italic text-forest">hanya bila perlu.</span>
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-ink-muted sm:text-sm">
                Semua add-on opsional. Website dari paket mana pun tetap berjalan lengkap tanpa add-on.
              </p>
            </div>
          </div>

          <SnapCarousel label="Layanan tambahan opsional" count={pricingAddons.length} className="mt-5">
            {pricingAddons.map((a, idx) => {
              const featured = a.id === 'ADD_SERVER_CARE';
              const Icon = addonIconMap[a.id] ?? ShieldCheck;
              return (
                <article
                  key={a.id}
                  className={`relative flex w-[86%] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-[1.35rem] p-4 transition-base hover:-translate-y-0.5 sm:w-[48%] sm:p-5 lg:w-[calc(33.333%-11px)] ${
                    featured
                      ? 'bg-[#06181e] text-white shadow-float ring-1 ring-lime/30'
                      : 'card-gallery border border-forest/10 bg-white text-ink'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`font-grotesk pointer-events-none absolute -bottom-3 right-3 text-6xl font-bold tracking-tighter ${
                      featured ? 'text-white/[0.06]' : 'text-forest/[0.05]'
                    }`}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>

                  <div className="relative z-10">
                    <div className="flex items-start justify-between gap-3">
                      <Icon3DBadge icon={Icon} tone={featured ? 'champagne' : 'ivory'} size="sm" />
                      <p
                        className={`font-grotesk text-right text-sm font-bold tabular-nums ${
                          featured ? 'text-lime' : 'text-forest'
                        }`}
                      >
                        {formatRupiah(a.price)}
                        <span
                          className={`block font-sans text-[10px] font-medium ${
                            featured ? 'text-white/70' : 'text-ink-muted'
                          }`}
                        >
                          {a.billing}
                        </span>
                      </p>
                    </div>
                    <h3 className="font-grotesk mt-3 text-base font-semibold tracking-tight">{a.name}</h3>
                    <p className={`mt-1 text-xs leading-relaxed ${featured ? 'text-white/88' : 'text-ink'}`}>
                      {a.description}
                    </p>
                  </div>
                  <p
                    className={`relative z-10 mt-3 border-t pt-2.5 text-[11px] leading-relaxed ${
                      featured ? 'border-white/15 text-white/70' : 'border-line text-ink-muted'
                    }`}
                  >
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
