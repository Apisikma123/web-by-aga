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
    <Container as="section" id="add-on" className="overflow-x-clip pb-20 sm:pb-28">
      <div className="grid gap-10 rounded-3xl border border-line bg-mist p-6 sm:p-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-14 lg:p-14">
        <div>
          <h2 className="font-display text-balance text-2xl font-bold leading-tight tracking-[-0.02em] sm:text-[2rem]">
            Layanan tambahan, hanya jika dibutuhkan.
          </h2>
          <p className="mt-4 max-w-[44ch] text-base leading-relaxed text-ink-muted">
            Semua add-on bersifat opsional dan tidak wajib dibeli di awal. Website dari paket mana pun tetap berfungsi
            lengkap tanpa add-on.
          </p>
        </div>

        {/* 7 add-on: kartu Maintenance tampil full-span gelap agar 0 slot kosong bolong */}
        <ul className="grid gap-3 sm:grid-cols-2">
          {pricingAddons.map((a) => {
            const featured = a.id === 'ADD_SERVER_CARE';
            const Icon = addonIconMap[a.id] ?? ShieldCheck;
            return (
              <li
                key={a.id}
                className={`scroll-addon-card flex flex-col rounded-2xl p-5 ${
                  featured
                    ? 'bg-forest text-white sm:col-span-2'
                    : 'border border-line bg-white text-ink'
                }`}
              >
                <div className="flex items-start gap-3">
                  <Icon3DBadge icon={Icon} tone={featured ? 'champagne' : 'ivory'} size="sm" />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                      <h3 className="text-[16px] font-bold tracking-tight">{a.name}</h3>
                      <p className={`text-[15px] font-bold tabular-nums ${featured ? 'text-lime' : 'text-forest'}`}>
                        {formatRupiah(a.price)}{' '}
                        <span className={`text-xs font-medium ${featured ? 'text-white/75' : 'text-ink-muted'}`}>
                          {a.billing}
                        </span>
                      </p>
                    </div>
                    <p className={`mt-1.5 text-sm leading-relaxed ${featured ? 'text-white/90' : 'text-ink'}`}>
                      {a.description}
                    </p>
                    <p className={`mt-2 text-xs leading-relaxed ${featured ? 'text-white/70' : 'text-ink-muted'}`}>
                      {a.note}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </Container>
  );
}
