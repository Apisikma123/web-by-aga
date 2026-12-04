import type { Icon as PhosphorIcon } from '@phosphor-icons/react/dist/lib/types';
import { Bag } from '@phosphor-icons/react/dist/ssr/Bag';
import { Cpu } from '@phosphor-icons/react/dist/ssr/Cpu';
import { GlobeHemisphereEast } from '@phosphor-icons/react/dist/ssr/GlobeHemisphereEast';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { portfolioItems } from '../../data/portfolio';
import { priceLabel, pricingPackages, type PackageGroup } from '../../data/pricing';
import { Container } from '../ui/Container';
import { Icon3DBadge } from '../ui/Icon3DBadge';

const demoByPackage = new Map(portfolioItems.map((item) => [item.packageId, item]));

const groups: readonly {
  title: string;
  subtitle: string;
  icon: PhosphorIcon;
  tone: 'ivory' | 'petrol' | 'champagne';
  members: readonly PackageGroup[];
}[] = [
  {
    title: 'Mulai tampil online',
    subtitle: 'Untuk usaha yang butuh alamat rapi dan kredibel cepat.',
    icon: GlobeHemisphereEast,
    tone: 'ivory',
    members: ['start'],
  },
  {
    title: 'Jualan dan reservasi',
    subtitle: 'Untuk kafe, toko, rental, klinik, dan jasa dengan alur order.',
    icon: Bag,
    tone: 'petrol',
    members: ['sell'],
  },
  {
    title: 'Menyeluruh dan sistem khusus',
    subtitle: 'Profil bisnis plus Google Maps & SEO, hingga aplikasi custom.',
    icon: Cpu,
    tone: 'champagne',
    members: ['complete', 'custom'],
  },
];

export function Services() {
  return (
    <section id="layanan" className="overflow-x-clip border-b border-line bg-paper py-20 sm:py-28">
      <Container>
        <div className="max-w-2xl">
          <h2 className="font-display text-balance text-3xl font-bold leading-tight tracking-[-0.02em] sm:text-[2.6rem]">
            Pilih format website sesuai cara jualan Anda.
          </h2>
          <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-ink-muted sm:text-lg">
            Semua paket disusun dari kebutuhan nyata UMKM, bukan istilah teknis. Klik paket mana pun untuk membuka
            contoh demonya langsung.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {groups.map((g, gi) => (
            <div
              key={g.title}
              className={`scroll-slide-right flex flex-col rounded-3xl p-6 sm:p-7 ${
                gi === 2 ? 'bg-forest text-white' : 'border border-line bg-white text-ink'
              }`}
            >
              <div className="flex items-start gap-3.5">
                <Icon3DBadge icon={g.icon} tone={g.tone} size="md" />
                <div>
                  <h3 className="font-display text-lg font-bold tracking-tight">{g.title}</h3>
                  <p className={`mt-1 text-sm leading-relaxed ${gi === 2 ? 'text-white/75' : 'text-ink-muted'}`}>
                    {g.subtitle}
                  </p>
                </div>
              </div>

              <ul className={`mt-6 space-y-5 border-t pt-5 ${gi === 2 ? 'border-white/15' : 'border-line'}`}>
                {pricingPackages
                  .filter((p) => g.members.includes(p.group))
                  .map((p) => {
                    const demo = demoByPackage.get(p.id);
                    return (
                      <li key={p.id} className="space-y-1">
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="text-base font-bold tracking-tight">{p.name}</span>
                          <span
                            className={`shrink-0 text-xs font-bold tabular-nums ${
                              gi === 2 ? 'text-lime' : 'text-forest'
                            }`}
                          >
                            {priceLabel(p)}
                          </span>
                        </div>
                        <p className={`text-sm leading-relaxed ${gi === 2 ? 'text-white/80' : 'text-ink-muted'}`}>
                          {p.summary}
                        </p>
                        <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
                          <span className={gi === 2 ? 'text-white/65' : 'text-ink-muted'}>{p.targetNiche}</span>
                          {demo && (
                            <Link
                              to={demo.demoPath}
                              className={`inline-flex items-center gap-1 font-bold transition-base ${
                                gi === 2 ? 'text-lime hover:text-white' : 'text-forest hover:text-accent'
                              }`}
                            >
                              Demo
                              <ArrowUpRight className="size-3.5" aria-hidden="true" />
                            </Link>
                          )}
                        </div>
                      </li>
                    );
                  })}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
