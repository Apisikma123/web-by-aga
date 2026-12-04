import { CheckCircle2, Clock, Instagram, MapPin, MessageCircle, ShoppingBag, Store, Truck, Video } from 'lucide-react';
import { useEffect, useState } from 'react';
import { DemoBar } from '../../components/ui/DemoBar';
import { WhatsAppLink } from '../../components/ui/WhatsAppLink';

interface Variant {
  readonly id: string;
  readonly name: string;
  readonly weight: string;
  readonly spice: string;
  readonly price: number;
  readonly note: string;
}

const variants: readonly Variant[] = [
  {
    id: 'hampers-classic',
    name: 'Hampers Anyaman Classic',
    weight: 'Isi 4 item',
    spice: 'Siap Kirim',
    price: 165000,
    note: 'Keranjang anyaman tangan, kue kering premium, teh melati, dan kartu ucapan cetak.',
  },
  {
    id: 'hampers-deluxe',
    name: 'Hampers Rotan Deluxe',
    weight: 'Isi 6 item',
    spice: 'Best Seller',
    price: 245000,
    note: 'Tas rotan bundar reusable, 2 toples cookies, madu murni, dan pita satin custom nama.',
  },
  {
    id: 'hampers-korporat',
    name: 'Paket Parcel Kantor (Min. 10)',
    weight: 'Custom Logo',
    spice: 'Harga Grosir',
    price: 145000,
    note: 'Bisa pasang logo perusahaan pada kartu ucapan dan stiker segel, pengiriman terjadwal.',
  },
];

const channels = [
  { label: 'Instagram @hampersburina', sub: 'Katalog hampers & testimoni pembeli', href: '#pesan', Icon: Instagram },
  { label: 'TikTok Shop Resmi', sub: 'Video unboxing & promo mingguan', href: '#pesan', Icon: Video },
  { label: 'Shopee & Tokopedia', sub: 'Packing kardus tebal aman luar kota', href: '#pesan', Icon: Store },
  { label: 'GrabExpress / GoSend', sub: 'Kirim instan dalam kota hari yang sama', href: '#pesan', Icon: Truck },
] as const;

export default function MiniDemo() {
  const [selectedId, setSelectedId] = useState<string>(variants[0]!.id);
  const [qty, setQty] = useState<number>(2);

  useEffect(() => {
    document.title = 'Hampers & Kado Bu Rina | Demo Website Mini | Web by Aga';
  }, []);

  const current = variants.find((v) => v.id === selectedId) ?? variants[0]!;
  const total = current.price * qty;

  return (
    <div className="min-h-screen bg-[#F5F7F4] font-sans text-[#17281F]">
      <DemoBar title="Hampers & Kado Bu Rina (Website Mini)" />

      <main className="mx-auto max-w-4xl px-4 pb-24 pt-8 sm:px-6 sm:py-12">
        {/* Compact 1-page hero card */}
        <section className="overflow-hidden rounded-[28px] border border-[#D7E0D5] bg-white shadow-[0_18px_45px_-24px_rgba(23,40,31,0.18)]">
          <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
            <div className="relative min-h-[260px] bg-[#17281F]">
              <img
                src="/images/umkm/umkm-craft.webp"
                alt="Koleksi Hampers & Kado Anyaman Bu Rina"
                className="h-full w-full object-cover opacity-92"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#17281F]/85 via-[#17281F]/15 to-transparent" />
              <div className="absolute inset-x-5 bottom-5 text-white">
                <p className="font-bricolage text-2xl font-bold leading-tight">Hampers & Kado Bu Rina</p>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-white/85">
                  <MapPin className="size-3.5" aria-hidden="true" />
                  Workshop Medan & Kirim Seluruh Indonesia
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-8">
              <div>
                <p className="text-xs font-bold text-[#2D5A43]">
                  Paket Website Mini · 1 Halaman Promo
                </p>
                <h1 className="font-bricolage mt-2 text-2xl font-bold leading-tight tracking-tight text-[#17281F] sm:text-3xl">
                  Hampers Anyaman Cantik untuk Hadiah, Acara & Klien Kantor.
                </h1>
                <p className="mt-3 text-sm leading-relaxed text-[#4A5E53]">
                  Dirangkai rapi dengan keranjang rotan natural yang bisa dipakai ulang, gratis kartu ucapan personal.
                </p>

                <ul className="mt-4 space-y-2 text-xs font-medium text-[#243B2E] sm:text-sm">
                  {[
                    'Bisa pesan satuan maupun jumlah besar untuk instansi',
                    'Gratis cetak kartu ucapan dan pita warna pilihan',
                    'Packing aman untuk pengiriman dalam dan luar kota',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#2D5A43]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-2.5">
                <a
                  href="#pesan"
                  className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full bg-[#C84B31] px-5 text-sm font-bold text-white transition-base hover:bg-[#A63A23]"
                >
                  <ShoppingBag className="size-4" aria-hidden="true" />
                  Pilih Varian & Pesan
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Quick variant selector + direct WA checkout */}
        <section id="pesan" className="mt-6 grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="rounded-[24px] border border-[#D7E0D5] bg-white p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-bricolage text-lg font-bold text-[#17281F]">Pilih Varian Favorit</h2>
              <span className="text-xs font-semibold text-[#244E39]">Ready Stock</span>
            </div>

            <div className="mt-4 space-y-2.5">
              {variants.map((v) => {
                const active = v.id === current.id;
                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setSelectedId(v.id)}
                    className={`w-full rounded-2xl border p-4 text-left transition-base ${
                      active
                        ? 'border-[#2D5A43] bg-[#F4F9F5] ring-1 ring-[#2D5A43]/25'
                        : 'border-[#E2EAE0] bg-white hover:border-[#B6C7B5]'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <p className="font-semibold text-[#17281F]">{v.name}</p>
                      <span className="shrink-0 font-bold text-[#C84B31] tabular-nums">
                        Rp{v.price.toLocaleString('id-ID')}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#4F6358]">{v.note}</p>
                    <p className="mt-2 text-[11px] font-semibold text-[#2D5A43]">
                      {v.weight} · {v.spice}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#F5F7F4] p-4">
              <div>
                <p className="text-xs font-medium text-[#4F6358]">Jumlah paket</p>
                <div className="mt-1.5 inline-flex items-center gap-3 rounded-full border border-[#CAD6C8] bg-white px-2 py-1">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    aria-label="Kurangi jumlah"
                    className="grid size-7 place-items-center rounded-full bg-[#F5F7F4] font-bold text-[#17281F] hover:bg-[#E4ECE2]"
                  >
                    -
                  </button>
                  <span className="min-w-6 text-center text-sm font-bold tabular-nums">{qty}</span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.min(20, q + 1))}
                    aria-label="Tambah jumlah"
                    className="grid size-7 place-items-center rounded-full bg-[#F5F7F4] font-bold text-[#17281F] hover:bg-[#E4ECE2]"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="text-right">
                <p className="text-xs text-[#4F6358]">Estimasi total</p>
                <p className="font-bricolage text-2xl font-bold text-[#17281F] tabular-nums">
                  Rp{total.toLocaleString('id-ID')}
                </p>
              </div>
            </div>

            <WhatsAppLink
              message={`Halo Hampers & Kado Bu Rina (Demo Website Mini), saya ingin pesan ${qty}x ${current.name} (estimasi Rp${total.toLocaleString('id-ID')}).`}
              className="mt-4 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#1F3A2C] px-5 text-sm font-bold text-white transition-base hover:bg-[#172C21] disabled:opacity-60"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              Pesan {qty} Paket via WhatsApp
            </WhatsAppLink>
          </div>

          {/* Link-in-bio social & marketplace strip */}
          <aside className="flex flex-col justify-between gap-4 rounded-[24px] border border-[#D7E0D5] bg-white p-5 sm:p-6">
            <div>
              <h2 className="font-bricolage text-lg font-bold text-[#17281F]">Tautan Resmi & Medsos</h2>
              <p className="mt-1 text-xs text-[#4F6358]">
                Semua kanal jualan dalam satu tautan rapi untuk ditaruh di bio Instagram & TikTok.
              </p>

              <ul className="mt-4 space-y-2.5">
                {channels.map((ch) => (
                  <li key={ch.label}>
                    <a
                      href={ch.href}
                      className="flex min-h-13 items-center justify-between gap-3 rounded-xl border border-[#E2EAE0] bg-[#F7FAF7] px-4 py-3 transition-base hover:border-[#2D5A43]"
                    >
                      <div>
                        <p className="text-sm font-semibold text-[#17281F]">{ch.label}</p>
                        <p className="text-xs text-[#4F6358]">{ch.sub}</p>
                      </div>
                      <ch.Icon className="size-4 shrink-0 text-[#C84B31]" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-[#1F3A2C] p-4 text-white">
              <p className="flex items-center gap-1.5 text-xs font-semibold text-[#F2B89B]">
                <Clock className="size-3.5" aria-hidden="true" />
                Jam Kirim Harian
              </p>
              <p className="mt-1 text-xs leading-relaxed text-white/80">
                Senin - Sabtu, 08.00 - 17.00 WIB. Pesanan sebelum jam 15.00 langsung ikut pengiriman hari yang sama.
              </p>
            </div>
          </aside>
        </section>

        <footer className="mt-8 text-center text-xs text-[#596D62]">
          Konsep demo Paket Website Mini buatan Web by Aga.
        </footer>
      </main>

      {/* Mobile sticky quick-order bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#D7E0D5] bg-white/95 px-4 py-3 backdrop-blur-sm sm:hidden">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-medium text-[#4F6358]">
              {qty}x {current.name}
            </p>
            <p className="font-bricolage text-base font-bold text-[#17281F] tabular-nums">
              Rp{total.toLocaleString('id-ID')}
            </p>
          </div>
          <WhatsAppLink
            message={`Halo Hampers & Kado Bu Rina (Demo Website Mini), saya ingin pesan ${qty}x ${current.name} (estimasi Rp${total.toLocaleString('id-ID')}).`}
            className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-full bg-[#1F3A2C] px-4 text-xs font-bold text-white"
          >
            Pesan WA
          </WhatsAppLink>
        </div>
      </div>
    </div>
  );
}
