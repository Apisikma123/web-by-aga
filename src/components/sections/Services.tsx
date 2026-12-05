import type { Icon as PhosphorIcon } from '@phosphor-icons/react/dist/lib/types';
import { Bag } from '@phosphor-icons/react/dist/ssr/Bag';
import { Cpu } from '@phosphor-icons/react/dist/ssr/Cpu';
import { GlobeHemisphereEast } from '@phosphor-icons/react/dist/ssr/GlobeHemisphereEast';
import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { portfolioItems } from '../../data/portfolio';
import { priceLabel, pricingPackages, type PackageGroup } from '../../data/pricing';
import { Container } from '../ui/Container';
import { Icon3DBadge } from '../ui/Icon3DBadge';

const demoByPackage = new Map(portfolioItems.map((item) => [item.packageId, item]));

const groups: readonly {
  id: string;
  title: string;
  subtitle: string;
  icon: PhosphorIcon;
  tone: 'ivory' | 'petrol' | 'champagne';
  members: readonly PackageGroup[];
}[] = [
  {
    id: 'start',
    title: 'Mulai tampil online',
    subtitle: 'Untuk usaha yang butuh alamat rapi dan kredibel cepat.',
    icon: GlobeHemisphereEast,
    tone: 'ivory',
    members: ['start'],
  },
  {
    id: 'sell',
    title: 'Jualan dan reservasi',
    subtitle: 'Untuk kafe, toko, rental, klinik, dan jasa dengan alur order.',
    icon: Bag,
    tone: 'petrol',
    members: ['sell'],
  },
  {
    id: 'system',
    title: 'Solusi bisnis dan sistem',
    subtitle: 'Profil perusahaan lengkap dengan SEO dasar hingga aplikasi kustom.',
    icon: Cpu,
    tone: 'champagne',
    members: ['complete', 'custom'],
  },
];

export function Services() {
  const [activeId, setActiveId] = useState<string>('start');
  const activeGroup = groups.find((g) => g.id === activeId) ?? groups[0]!;
  const items = pricingPackages.filter((p) => activeGroup.members.includes(p.group));

  return (
    <section id="layanan" className="section-stage overflow-x-clip border-b border-line bg-mist py-6 sm:py-8">
      <Container>
        <div className="grid gap-5 lg:grid-cols-12 lg:items-stretch">
          {/* Kolom Kiri: Panel Manifesto Petrol + Selector Kategori Asimetris */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-[1.5rem] bg-forest p-5 text-white sm:p-6 lg:col-span-5">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 size-52 rounded-full bg-[radial-gradient(circle,rgba(231,195,126,0.22),transparent_68%)]"
            />
            <div className="relative z-10">
              <h2 className="font-grotesk text-balance text-xl font-medium leading-[1.12] tracking-[-0.03em] text-white sm:text-3xl">
                Format website sesuai <span className="italic text-lime">cara jualan</span> Anda.
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-white/75 sm:text-sm">
                Pilih jalur kebutuhan usaha di bawah untuk melihat paket dan membuka contoh demonya langsung.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Jalur format website"
              className="relative z-10 mt-5 flex gap-2 overflow-x-auto pb-1 no-scrollbar lg:flex-col lg:overflow-visible"
            >
              {groups.map((g) => {
                const selected = g.id === activeGroup.id;
                return (
                  <button
                    key={g.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveId(g.id)}
                    className={`flex shrink-0 items-center gap-3 rounded-2xl border px-3.5 py-2.5 text-left transition-base lg:w-full ${
                      selected
                        ? 'border-lime/60 bg-white/12 text-white shadow-soft'
                        : 'border-white/12 bg-white/[0.03] text-white/75 hover:border-white/30 hover:text-white'
                    }`}
                  >
                    <Icon3DBadge icon={g.icon} tone={selected ? 'champagne' : 'petrol'} size="sm" />
                    <div className="min-w-0">
                      <span className="block whitespace-nowrap text-xs font-bold sm:text-sm">{g.title}</span>
                      <span className="hidden text-[11px] leading-snug text-white/70 lg:block">{g.subtitle}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Kolom Kanan: Direktori Arsitektural Paket Aktif */}
          <div className="card-gallery flex flex-col justify-between rounded-[1.5rem] border border-forest/10 bg-white p-5 sm:p-6 lg:col-span-7">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-3.5">
              <div>
                <h3 className="font-grotesk text-lg font-semibold tracking-[-0.02em] text-ink sm:text-xl">
                  {activeGroup.title}
                </h3>
                <p className="mt-0.5 text-xs text-ink-muted">{activeGroup.subtitle}</p>
              </div>
              <span className="rounded-full bg-mist px-2.5 py-0.5 text-[11px] font-bold text-forest tabular-nums">
                {items.length} paket
              </span>
            </div>

            <ul className="my-auto divide-y divide-line">
              {items.map((p) => {
                const demo = demoByPackage.get(p.id);
                return (
                  <li
                    key={p.id}
                    className="group flex flex-col gap-2 py-3.5 first:pt-3 last:pb-1 sm:flex-row sm:items-center sm:justify-between sm:gap-5"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                        <span className="font-grotesk text-base font-semibold tracking-tight text-ink">{p.name}</span>
                        <span className="text-[11px] font-medium text-ink-muted">{p.targetNiche}</span>
                      </div>
                      <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-ink-muted">{p.summary}</p>
                    </div>

                    <div className="flex shrink-0 items-center justify-between gap-3 sm:flex-col sm:items-end sm:gap-1.5">
                      <span className="font-grotesk text-base font-bold text-forest tabular-nums sm:text-lg">
                        {priceLabel(p)}
                      </span>
                      {demo && (
                        <Link
                          to={demo.demoPath}
                          className="inline-flex min-h-8 items-center gap-1 rounded-full border border-forest/20 bg-paper px-3 text-[11px] font-semibold text-forest transition-base hover:bg-forest hover:text-white"
                        >
                          Buka Demo
                          <ArrowUpRight className="size-3.5" aria-hidden="true" />
                        </Link>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
