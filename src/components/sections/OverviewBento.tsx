import { ArrowUpRight } from '@phosphor-icons/react/dist/ssr/ArrowUpRight';
import { Check } from '@phosphor-icons/react/dist/ssr/Check';
import { Coffee } from '@phosphor-icons/react/dist/ssr/Coffee';
import { DeviceMobile } from '@phosphor-icons/react/dist/ssr/DeviceMobile';
import { ShieldCheck as PhShieldCheck } from '@phosphor-icons/react/dist/ssr/ShieldCheck';
import { ShoppingBag } from '@phosphor-icons/react/dist/ssr/ShoppingBag';
import { SquaresFour } from '@phosphor-icons/react/dist/ssr/SquaresFour';
import { Storefront } from '@phosphor-icons/react/dist/ssr/Storefront';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Container } from '../ui/Container';
import { Icon3DBadge } from '../ui/Icon3DBadge';
import { IPhoneShowcase } from '../ui/IPhoneShowcase';

type PhoneScene = 'portal' | 'menu' | 'katalog';

const valueRows = [
  {
    icon: Storefront,
    tone: 'petrol' as const,
    title: 'Layanan & tarif langsung terbaca',
    text: 'Stop kirim foto menu atau daftar harga satu-satu lewat chat.',
  },
  {
    icon: DeviceMobile,
    tone: 'champagne' as const,
    title: 'Nyaman di HP & tombol WhatsApp',
    text: 'Pengunjung klik pesan, data order langsung tersusun rapi ke WA admin.',
  },
  {
    icon: PhShieldCheck,
    tone: 'ivory' as const,
    title: 'Jasa 1x bayar, tanpa bulanan wajib',
    text: 'DP 50% dari total paket di awal, gratis 2x revisi minor (4x Digital Lengkap), garansi bug 14 hari.',
  },
] as const;

const scenes: readonly { id: PhoneScene; label: string; demoPath: string; glow: 'vermilion' | 'champagne' | 'petrol' }[] = [
  { id: 'portal', label: 'Portal', demoPath: '/demo/custom-app', glow: 'vermilion' },
  { id: 'menu', label: 'Menu QR', demoPath: '/demo/menu-qr', glow: 'champagne' },
  { id: 'katalog', label: 'Katalog', demoPath: '/demo/catalog', glow: 'petrol' },
];

export function OverviewBento() {
  const [scene, setScene] = useState<PhoneScene>('portal');
  const [orderDone, setOrderDone] = useState(false);
  const [coffeeQty, setCoffeeQty] = useState(2);
  const [selectedRattan, setSelectedRattan] = useState<'Kursi' | 'Lampu'>('Kursi');

  const activeScene = scenes.find((s) => s.id === scene) ?? scenes[0]!;

  return (
    <section className="section-stage overflow-x-clip border-b border-line bg-mist py-8 sm:py-10">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
          {/* Left: Value propositions & Trust commitments */}
          <div className="scroll-bento-left lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-wider text-accent">
              Dirancang Sesuai Masalah Usaha · {''}Dikerjakan Langsung oleh Muhammad Aga Putra
            </p>
            <h2 className="font-display mt-2 text-balance text-3xl font-bold leading-[1.14] tracking-[-0.025em] text-ink sm:text-[2.45rem]">
              Usaha jelas, klien lebih yakin sebelum chat admin.
            </h2>

            <ul className="mt-7 divide-y divide-line border-y border-line">
              {valueRows.map((row) => (
                <li key={row.title} className="scroll-stagger-row flex items-start gap-4 py-5">
                  <Icon3DBadge icon={row.icon} tone={row.tone} size="md" />
                  <div className="min-w-0">
                    <h3 className="text-base font-bold text-ink">{row.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink-muted">{row.text}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-6 grid grid-cols-1 gap-2.5 text-xs font-semibold text-ink sm:grid-cols-2 lg:grid-cols-3">
              <span className="rounded-xl border border-line bg-white px-3 py-2.5">Informasi bisnis lebih terstruktur</span>
              <span className="rounded-xl border border-line bg-white px-3 py-2.5">Layanan lebih mudah dipahami</span>
              <span className="rounded-xl border border-line bg-white px-3 py-2.5">Portofolio pekerjaan bisa ditampilkan</span>
              <span className="rounded-xl border border-line bg-white px-3 py-2.5">Katalog produk lebih mudah dibagikan</span>
              <span className="rounded-xl border border-line bg-white px-3 py-2.5">Pelanggan lebih mudah menghubungi bisnis</span>
              <span className="rounded-xl border border-line bg-white px-3 py-2.5">Tampilan responsif di perangkat mobile</span>
            </div>
          </div>

          {/* Right: Interactive 9:19.5 iPhone 16 Pro Showcase */}
          <div className="scroll-bento-right flex flex-col items-center lg:col-span-5">
            {/* Scene Switcher Pills */}
            <div
              role="tablist"
              aria-label="Pilih tampilan layar iPhone"
              className="mb-5 inline-flex items-center gap-1 rounded-full border border-line bg-white p-1 shadow-soft"
            >
              {scenes.map((s) => {
                const active = s.id === scene;
                return (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setScene(s.id)}
                    className={`min-h-8 rounded-full px-3.5 text-xs font-semibold transition-base ${
                      active ? 'bg-forest text-white shadow-xs' : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {s.label}
                  </button>
                );
              })}
            </div>

            <IPhoneShowcase glow={activeScene.glow} className="w-[282px] max-w-full sm:w-[304px]">
              <div className="flex h-full flex-col justify-between bg-[#F5F6F8] p-3.5 text-[#16171A]">
                {scene === 'portal' && (
                  <>
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold">
                          <span className="grid size-6 place-items-center rounded-full bg-[#EF5A29] text-white">
                            <SquaresFour className="size-3" aria-hidden="true" />
                          </span>
                          AgaOps Portal
                        </span>
                        <span className="rounded-full bg-[#16171A] px-2 py-0.5 text-[10px] font-semibold text-white">
                          Sample Data
                        </span>
                      </div>

                      <p className="rounded-lg border border-[#EF5A29]/25 bg-white px-2.5 py-1 text-[9.5px] font-bold leading-snug text-[#16171A]">
                        Concept Dashboard · Sample Data · Not Actual Client Results
                      </p>

                      <div className="rounded-2xl bg-gradient-to-br from-[#F36734] to-[#E54B1A] p-3.5 text-white shadow-sm">
                        <p className="text-[10px] text-white/85">Omzet Bulan Ini</p>
                        <p className="font-display mt-0.5 text-xl font-bold tabular-nums">
                          {orderDone ? 'Rp8.670.000' : 'Rp7.545.000'}
                        </p>
                        <p className="mt-1 text-[10px] text-white/90">+14% dibanding bulan lalu</p>
                      </div>

                      <div className="rounded-2xl border border-[#EAEDF1] bg-white p-3">
                        <p className="text-[10px] font-semibold text-[#7A808A]">Antrean Aktif (tap status)</p>
                        <div className="mt-2 flex items-center justify-between gap-2">
                          <div className="min-w-0">
                            <p className="truncate text-xs font-bold">Kopi Sinar Pagi</p>
                            <p className="text-[10px] text-[#7A808A]">Gula Aren 25 kg · Rp1,12 jt</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => setOrderDone((v) => !v)}
                            className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold transition-base ${
                              orderDone
                                ? 'bg-[#E8F8EE] text-[#15803D]'
                                : 'bg-[#FEF3C7] text-[#B45309]'
                            }`}
                          >
                            {orderDone && <Check className="size-2.5" aria-hidden="true" />}
                            {orderDone ? 'Selesai' : 'Diproses'}
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div className="rounded-xl border border-[#EAEDF1] bg-white p-2.5">
                          <p className="text-[10px] text-[#7A808A]">Target Bulanan</p>
                          <p className="mt-0.5 text-sm font-bold tabular-nums">{orderDone ? '72%' : '63%'}</p>
                        </div>
                        <div className="rounded-xl border border-[#EAEDF1] bg-white p-2.5">
                          <p className="text-[10px] text-[#7A808A]">Cabang Aktif</p>
                          <p className="mt-0.5 text-sm font-bold tabular-nums">3 Unit</p>
                        </div>
                      </div>
                    </div>

                    <Link
                      to="/demo/custom-app"
                      className="inline-flex min-h-9 w-full items-center justify-center gap-1.5 rounded-full bg-[#16171A] text-xs font-bold text-white transition-base hover:bg-[#EF5A29]"
                    >
                      Buka Demo Portal
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </Link>
                  </>
                )}

                {scene === 'menu' && (
                  <>
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1C1917]">
                          <Coffee className="size-4 text-[#8D5818]" aria-hidden="true" />
                          Kedai Kopi Senja
                        </span>
                        <span className="rounded-full bg-[#FEF3C7] px-2 py-0.5 text-[10px] font-bold text-[#92400E]">
                          Meja 04
                        </span>
                      </div>

                      <div className="overflow-hidden rounded-2xl border border-[#E7E5E4] bg-white">
                        <img
                          src="/images/umkm/umkm-cafe-sm.webp"
                          alt="Menu Kedai Kopi Senja"
                          width={440}
                          height={330}
                          loading="lazy"
                          className="h-28 w-full object-cover"
                        />
                        <div className="p-3">
                          <p className="text-xs font-bold text-[#1C1917]">Es Kopi Gula Aren</p>
                          <div className="mt-2 flex items-center justify-between">
                            <span className="text-xs font-bold text-[#8D5818] tabular-nums">
                              Rp{(coffeeQty * 24000).toLocaleString('id-ID')}
                            </span>
                            <div className="inline-flex items-center gap-2 rounded-full border border-[#E7E5E4] px-2 py-0.5 text-xs font-bold">
                              <button
                                type="button"
                                onClick={() => setCoffeeQty((q) => Math.max(1, q - 1))}
                                aria-label="Kurangi porsi"
                                className="px-1"
                              >
                                -
                              </button>
                              <span className="tabular-nums">{coffeeQty}</span>
                              <button
                                type="button"
                                onClick={() => setCoffeeQty((q) => q + 1)}
                                aria-label="Tambah porsi"
                                className="px-1"
                              >
                                +
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>

                      <p className="rounded-xl bg-white p-2.5 text-[11px] leading-relaxed text-[#57534E]">
                        Scan QR meja, pilih menu, lalu rekap pesanan otomatis terkirim ke WA kasir.
                      </p>
                    </div>

                    <Link
                      to="/demo/menu-qr"
                      className="inline-flex min-h-9 w-full items-center justify-center gap-1.5 rounded-full bg-[#1C1917] text-xs font-bold text-[#F3D79B] transition-base hover:bg-[#3A3028]"
                    >
                      Buka Demo Menu QR
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </Link>
                  </>
                )}

                {scene === 'katalog' && (
                  <>
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-forest">
                          <ShoppingBag className="size-4" aria-hidden="true" />
                          Rotan Lestari
                        </span>
                        <span className="rounded-full bg-mist px-2 py-0.5 text-[10px] font-bold text-forest">
                          Katalog WA
                        </span>
                      </div>

                      <div className="overflow-hidden rounded-2xl border border-line bg-white">
                        <img
                          src="/images/umkm/umkm-craft-sm.webp"
                          alt="Produk Rotan Lestari"
                          width={440}
                          height={330}
                          loading="lazy"
                          className="h-28 w-full object-cover"
                        />
                        <div className="p-3">
                          <div className="flex gap-1.5">
                            {(['Kursi', 'Lampu'] as const).map((variant) => (
                              <button
                                key={variant}
                                type="button"
                                onClick={() => setSelectedRattan(variant)}
                                className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold transition-base ${
                                  selectedRattan === variant
                                    ? 'bg-forest text-white'
                                    : 'bg-mist text-ink-muted'
                                }`}
                              >
                                {variant} Rotan
                              </button>
                            ))}
                          </div>
                          <p className="mt-2 text-xs font-bold text-ink">
                            {selectedRattan === 'Kursi' ? 'Kursi Lounge Anyaman' : 'Lampu Gantung Tropis'}
                          </p>
                          <p className="mt-0.5 text-xs font-bold text-forest tabular-nums">
                            {selectedRattan === 'Kursi' ? 'Rp685.000' : 'Rp320.000'}
                          </p>
                        </div>
                      </div>

                      <p className="rounded-xl bg-white p-2.5 text-[11px] leading-relaxed text-ink-muted">
                        Pembeli pilih varian langsung di katalog; nama barang & harga otomatis terisi di WhatsApp.
                      </p>
                    </div>

                    <Link
                      to="/demo/catalog"
                      className="inline-flex min-h-9 w-full items-center justify-center gap-1.5 rounded-full bg-forest text-xs font-bold text-white transition-base hover:bg-forest-soft"
                    >
                      Buka Demo Katalog
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </Link>
                  </>
                )}
              </div>
            </IPhoneShowcase>
          </div>
        </div>
      </Container>
    </section>
  );
}
