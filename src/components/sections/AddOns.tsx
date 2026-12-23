import type { Icon as PhosphorIcon } from '@phosphor-icons/react/dist/lib/types';
import { ChartLineUp } from '@phosphor-icons/react/dist/ssr/ChartLineUp';
import { Globe } from '@phosphor-icons/react/dist/ssr/Globe';
import { MagnifyingGlass } from '@phosphor-icons/react/dist/ssr/MagnifyingGlass';
import { MapPinArea } from '@phosphor-icons/react/dist/ssr/MapPinArea';
import { Megaphone } from '@phosphor-icons/react/dist/ssr/Megaphone';
import { PaintBrushBroad } from '@phosphor-icons/react/dist/ssr/PaintBrushBroad';
import { ShieldCheck } from '@phosphor-icons/react/dist/ssr/ShieldCheck';
import { SlidersHorizontal } from '@phosphor-icons/react/dist/ssr/SlidersHorizontal';
import { TrendUp } from '@phosphor-icons/react/dist/ssr/TrendUp';
import { useState } from 'react';
import { formatRupiah, pricingAddons, type AddonCategory } from '../../data/pricing';
import { Container } from '../ui/Container';
import { Icon3DBadge } from '../ui/Icon3DBadge';
import { SnapCarousel } from '../ui/SnapCarousel';

type AddonTab = 'all' | AddonCategory;

const addonIconMap: Record<string, PhosphorIcon> = {
  ADD_LOGO_SIMPLE: PaintBrushBroad,
  ADD_PIN_QR_BUNDLE: MapPinArea,
  ADD_GMAPS_SETUP: MapPinArea,
  ADD_REVISI_EKSTRA: SlidersHorizontal,
  ADD_FORM_BOOKING: SlidersHorizontal,
  ADD_BRANCH_PAGE: Globe,
  ADD_THEME_TOGGLE: PaintBrushBroad,
  ADD_BILINGUAL_ID_EN: Globe,
  ADD_SCROLL_SEQUENCE: PaintBrushBroad,
  ADD_INTERACTIVE_3D: PaintBrushBroad,
  ADD_SEO_AUTHORITY: MagnifyingGlass,
  ADD_GOOGLE_ADS: TrendUp,
  ADD_META_ADS: Megaphone,
  ADD_SERVER_CARE: ShieldCheck,
  ADD_ADS_MGMT: ChartLineUp,
};

const addonTabs: readonly { id: AddonTab; label: string }[] = [
  { id: 'all', label: 'Semua' },
  { id: 'identity', label: 'Identitas & Lokasi' },
  { id: 'features', label: 'Fitur & Pengembangan Website' },
  { id: 'marketing', label: 'Optimasi & Pemasaran' },
  { id: 'care', label: 'Pemeliharaan' },
];

export function AddOns() {
  const [activeGroup, setActiveGroup] = useState<AddonTab>('all');

  const visibleAddons =
    activeGroup === 'all' ? pricingAddons : pricingAddons.filter((a) => a.category === activeGroup);

  return (
    <section id="add-on" className="section-stage overflow-x-clip border-b border-ink/12 bg-paper py-6 sm:py-8">
      <Container>
        <div className="flex flex-col gap-3 border-b border-ink/12 pb-3.5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <h2 className="font-display text-balance text-2xl font-bold leading-[1.08] tracking-[-0.03em] text-ink sm:text-4xl">
              Layanan tambahan, hanya jika dibutuhkan.
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-ink-muted sm:text-sm">
              Semua add-on bersifat <strong>opsional</strong>. Fitur yang sudah termasuk di dalam paket yang Anda pilih
              tidak ditagihkan ulang.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Kelompok layanan tambahan opsional"
            className="no-scrollbar flex gap-2 overflow-x-auto pb-1 lg:flex-wrap lg:justify-end lg:overflow-visible"
          >
            {addonTabs.map((t) => {
              const selected = activeGroup === t.id;
              const count =
                t.id === 'all'
                  ? pricingAddons.length
                  : pricingAddons.filter((a) => a.category === t.id).length;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveGroup(t.id)}
                  className={`inline-flex min-h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3 text-xs font-semibold transition-base ${
                    selected
                      ? 'bg-forest text-white shadow-soft'
                      : 'border border-ink/14 bg-white text-ink-muted hover:border-forest hover:text-ink'
                  }`}
                >
                  <span>{t.label}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold tabular-nums ${
                      selected ? 'bg-white/18 text-lime' : 'bg-mist text-forest'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <SnapCarousel
          label="Layanan tambahan opsional"
          count={visibleAddons.length}
          resetKey={activeGroup}
          className="scroll-step-rise mt-5"
        >
          {visibleAddons.map((a) => {
            const featured = a.id === 'ADD_SERVER_CARE';
            const Icon = addonIconMap[a.id] ?? ShieldCheck;
            return (
              <article
                key={a.id}
                className={`flex w-[86%] shrink-0 snap-start flex-col justify-between rounded-2xl p-5 transition-base duration-300 hover:-translate-y-0.5 sm:w-[48%] lg:w-[calc(33.333%-11px)] ${
                  featured
                    ? 'bg-forest text-white shadow-float'
                    : 'border border-forest/14 bg-white text-ink shadow-soft hover:border-forest/35'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <Icon3DBadge icon={Icon} tone={featured ? 'champagne' : 'ivory'} size="sm" />
                      {a.badge && (
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                            featured ? 'bg-white/15 text-lime' : 'bg-mist text-forest'
                          }`}
                        >
                          {a.badge}
                        </span>
                      )}
                    </div>
                    <p
                      className={`font-display shrink-0 text-right text-sm font-bold tabular-nums ${
                        featured ? 'text-lime' : 'text-forest'
                      }`}
                    >
                      {a.priceByRequest ? 'By Request' : a.price === 0 ? 'Gratis' : formatRupiah(a.price)}
                      <span
                        className={`block font-sans text-[11px] font-normal ${
                          featured ? 'text-white/75' : 'text-ink-muted'
                        }`}
                      >
                        {a.priceByRequest ? 'Opsional' : a.price === 0 ? 'Bonus semua paket' : a.billing}
                      </span>
                    </p>
                  </div>
                  <h3 className="font-display mt-3.5 text-base font-bold tracking-[-0.02em]">{a.name}</h3>
                  <p className={`mt-1.5 text-xs leading-relaxed ${featured ? 'text-white/90' : 'text-ink'}`}>
                    {a.description}
                  </p>
                </div>
                <p
                  className={`mt-3 border-t pt-2.5 text-[11px] leading-relaxed ${
                    featured ? 'border-white/15 text-white/75' : 'border-ink/10 text-ink-muted'
                  }`}
                >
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
