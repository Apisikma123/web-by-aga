import { formatRupiah, pricingAddons } from '../../data/pricing';
import { Container } from '../ui/Container';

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
            return (
              <li
                key={a.id}
                className={`scroll-addon-card flex flex-col rounded-2xl p-5 ${
                  featured
                    ? 'bg-forest text-white sm:col-span-2'
                    : 'border border-line bg-white text-ink'
                }`}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                  <h3 className="text-[17px] font-bold tracking-tight">{a.name}</h3>
                  <p className={`text-[15px] font-bold tabular-nums ${featured ? 'text-lime' : 'text-forest'}`}>
                    {formatRupiah(a.price)}{' '}
                    <span className={`text-sm font-medium ${featured ? 'text-white/75' : 'text-ink-muted'}`}>
                      {a.billing}
                    </span>
                  </p>
                </div>
                <p className={`mt-2 text-[15px] leading-relaxed ${featured ? 'text-white/90' : 'text-ink'}`}>
                  {a.description}
                </p>
                <p className={`mt-2.5 text-sm leading-relaxed ${featured ? 'text-white/70' : 'text-ink-muted'}`}>
                  {a.note}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </Container>
  );
}
