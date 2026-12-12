import { Clock, Flower2, Instagram, MapPin, MessageCircle, Store, Truck, Video } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { DemoBar } from '../../components/ui/DemoBar';
import { WhatsAppLink } from '../../components/ui/WhatsAppLink';

interface BouquetTier {
  readonly id: string;
  readonly name: string;
  readonly stems: string;
  readonly note: string;
  readonly price: number;
}

const bouquets: readonly BouquetTier[] = [
  {
    id: 'petite',
    name: 'Buket Petite Segar',
    stems: '7 tangkai mawar + eucalyptus',
    note: 'Rangkaian ringkas dibalut kertas linen natural, pas untuk wisuda dan ucapan singkat.',
    price: 165000,
  },
  {
    id: 'signature',
    name: 'Buket Signature Senandung',
    stems: '14 tangkai mawar & ranunculus',
    note: 'Komposisi penuh warna peach-ivory dengan pita sutra mentah dan pengawet kesegaran bunga.',
    price: 285000,
  },
  {
    id: 'grand',
    name: 'Standing / Hampers Meja',
    stems: 'Rangkaian vas keramik + kartu cetak',
    note: 'Siap dikirim untuk pembukaan toko, syukuran kantor, maupun ucapan belasungkawa rapi.',
    price: 450000,
  },
];

const channels = [
  { label: 'Instagram @senandungflorist', sub: 'Katalog rangkaian harian & real pict kirim', href: '#pesan', Icon: Instagram },
  { label: 'TikTok @senandungflorist', sub: 'Video proses rangkai & promo hari spesial', href: '#pesan', Icon: Video },
  { label: 'Tokopedia Official Store', sub: 'Transaksi invoice untuk kebutuhan kantor', href: '#pesan', Icon: Store },
  { label: 'Kurir Same-Day Dalam Kota', sub: 'Dikirim tegak dengan pengaman wadah air', href: '#pesan', Icon: Truck },
] as const;

export default function MiniDemo() {
  const [searchParams] = useSearchParams();
  const isShot = searchParams.get('shot') === '1';
  const [selectedId, setSelectedId] = useState<string>(bouquets[1]!.id);
  const [cardNote, setCardNote] = useState<string>('Selamat atas pencapaian barunya! Semoga lancar selalu.');
  const [qty, setQty] = useState<number>(1);

  useEffect(() => {
    document.title = 'Senandung Florist | Demo Website Mini | Web by Aga';
  }, []);

  const current = bouquets.find((b) => b.id === selectedId) ?? bouquets[1]!;
  const total = current.price * qty;

  const waOrder = `Halo Senandung Florist (Demo Website Mini),\nSaya ingin pesan: ${qty}x ${current.name} (Rp${total.toLocaleString(
    'id-ID'
  )})\nIsi kartu ucapan: "${cardNote.trim() || '-'}"`;

  return (
    <div className="min-h-screen bg-[#FAF8F6] font-sans text-[#1C161A]">
      <DemoBar title="Senandung Florist (Website Mini)" />

      {/* Full-Bleed Botanical Editorial Hero (Distinct composition: full-viewport backdrop with left vignette) */}
      <section
        className={`relative isolate flex w-full items-center overflow-hidden bg-[#1B1519] text-[#FAF8F6] ${
          isShot ? 'min-h-[100dvh]' : 'min-h-[calc(100dvh-3rem)]'
        }`}
      >
        <img
          src="/images/demos/mini/florist-hero.webp"
          alt="Buket mawar taman putih, ranunculus persik, dan eucalyptus di atas batu gelap"
          fetchPriority="high"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0 -z-10 bg-gradient-to-r from-[#181115]/92 via-[#181115]/70 to-[#181115]/25"
          aria-hidden="true"
        />

        <div className="mx-auto w-full max-w-[1440px] px-4 py-16 sm:px-8">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#E8B8A2]">
              <Flower2 className="size-4" aria-hidden="true" />
              Demo Konsep · Senandung Florist · Atelier Bunga Segar
            </p>
            <h1 className="font-cormorant mt-3 text-balance text-5xl font-medium leading-[1.03] tracking-tight sm:text-6xl lg:text-[4.25rem]">
              Rangkaian Bunga Segar untuk Setiap Momen Berarti.
            </h1>
            <p className="mt-5 max-w-[46ch] text-base leading-relaxed text-[#E7DDE2] sm:text-lg">
              Pilih ukuran buket, tulis isi kartu ucapan Anda di sini, dan pesan langsung lewat WhatsApp tanpa aplikasi
              tambahan.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#pesan"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#D1543A] px-7 text-sm font-bold text-white transition-base hover:bg-[#B8432B]"
              >
                Pilih Buket & Pesan
              </a>
              <a
                href="#kanal"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/30 bg-[#181115]/55 px-6 text-sm font-semibold text-white transition-base hover:bg-white/15"
              >
                Tautan Resmi Toko
              </a>
            </div>

            <p className="mt-8 flex items-center gap-2 text-xs text-[#D6C8CE]">
              <MapPin className="size-3.5 text-[#E8B8A2]" aria-hidden="true" />
              Kirim same-day setiap hari 08.00 - 18.00 WIB · Gratis kartu ucapan cetak
            </p>
          </div>
        </div>
      </section>

      {/* Band 2: Concise Full-Width Bouquet Picker + Greeting Note + Official Channels */}
      <section id="pesan" className="bg-white py-14 pb-28 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12">
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-cormorant text-3xl font-medium text-[#1C161A] sm:text-4xl">
                Pilih Ukuran & Tulis Kartu Ucapan
              </h2>
              <span className="text-xs font-semibold text-[#8F3523]">Pesan di hari yang sama tersedia</span>
            </div>

            <div className="mt-6 grid gap-3.5">
              {bouquets.map((b) => {
                const active = b.id === current.id;
                return (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setSelectedId(b.id)}
                    className={`w-full rounded-2xl border p-5 text-left transition-base ${
                      active
                        ? 'border-[#8F3523] bg-[#FDF7F5] ring-2 ring-[#8F3523]/15'
                        : 'border-[#EAE2E4] bg-white hover:border-[#C9B7BC]'
                    }`}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-3">
                      <p className="text-base font-bold text-[#1C161A]">{b.name}</p>
                      <span className="shrink-0 text-lg font-bold text-[#B8432B] tabular-nums">
                        Rp{b.price.toLocaleString('id-ID')}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#594B50]">{b.note}</p>
                    <p className="mt-2 text-xs font-semibold text-[#7A3224]">{b.stems}</p>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 rounded-2xl border border-[#EAE2E4] bg-[#FAF8F6] p-5">
              <label htmlFor="florist-note" className="block text-xs font-bold text-[#1C161A]">
                Isi Kartu Ucapan Gratis
              </label>
              <textarea
                id="florist-note"
                rows={2}
                value={cardNote}
                onChange={(e) => setCardNote(e.target.value)}
                placeholder="Tulis ucapan untuk penerima bunga..."
                className="mt-2 w-full rounded-xl border border-[#D8CCD0] bg-white px-3.5 py-2.5 text-sm text-[#1C161A] placeholder:text-[#78686E]"
              />

              <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[#EAE2E4] pt-4">
                <div className="inline-flex items-center gap-3 rounded-full border border-[#D8CCD0] bg-white px-2 py-1">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    aria-label="Kurangi jumlah"
                    className="grid size-8 place-items-center rounded-full bg-[#FAF8F6] font-bold text-[#1C161A] hover:bg-[#EFE7EA]"
                  >
                    -
                  </button>
                  <span className="min-w-6 text-center text-sm font-bold tabular-nums">{qty}</span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.min(20, q + 1))}
                    aria-label="Tambah jumlah"
                    className="grid size-8 place-items-center rounded-full bg-[#FAF8F6] font-bold text-[#1C161A] hover:bg-[#EFE7EA]"
                  >
                    +
                  </button>
                </div>

                <div className="text-right">
                  <p className="text-xs text-[#594B50]">Total ({qty} rangkaian)</p>
                  <p className="font-cormorant text-3xl font-medium text-[#1C161A] tabular-nums">
                    Rp{total.toLocaleString('id-ID')}
                  </p>
                </div>
              </div>
            </div>

            <WhatsAppLink
              previewOnEmpty
              message={waOrder}
              className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#1C161A] px-6 text-sm font-bold text-white transition-base hover:bg-[#33272E]"
            >
              <MessageCircle className="size-4 text-[#E8B8A2]" aria-hidden="true" />
              Pesan {qty} Buket via WhatsApp
            </WhatsAppLink>
          </div>

          <aside id="kanal" className="flex flex-col justify-between gap-6 rounded-3xl border border-[#EAE2E4] bg-[#FAF8F6] p-6 sm:p-8">
            <div>
              <h2 className="font-cormorant text-2xl font-medium text-[#1C161A]">Tautan Resmi & Medsos</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#594B50]">
                Satu alamat website ringkas untuk bio Instagram, WhatsApp, dan marketplace.
              </p>

              <ul className="mt-5 space-y-3">
                {channels.map((ch) => (
                  <li key={ch.label}>
                    <a
                      href={ch.href}
                      className="flex min-h-14 items-center justify-between gap-3 rounded-2xl border border-[#EAE2E4] bg-white px-4 py-3.5 transition-base hover:border-[#8F3523]"
                    >
                      <div>
                        <p className="text-sm font-bold text-[#1C161A]">{ch.label}</p>
                        <p className="text-xs text-[#594B50]">{ch.sub}</p>
                      </div>
                      <ch.Icon className="size-4 shrink-0 text-[#B8432B]" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-[#1B1519] p-5 text-white">
              <p className="flex items-center gap-1.5 text-xs font-bold text-[#E8B8A2]">
                <Clock className="size-4" aria-hidden="true" />
                Jadwal Rangkai & Antar
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-white/80">
                Pemesanan sebelum jam 15.00 WIB bisa langsung dirangkai dan diantar sore hari yang sama.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <footer className="border-t border-[#EAE2E4] bg-[#1B1519] py-8 text-white/75">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 text-xs sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p className="font-semibold text-white">Senandung Florist · Studio Bunga Segar</p>
          <p>Konsep demo Paket Website Mini (1 halaman full) buatan Web by Aga.</p>
        </div>
      </footer>

      {/* Mobile sticky quick-order bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#EAE2E4] bg-white/95 px-4 py-3 backdrop-blur-sm sm:hidden">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-medium text-[#594B50]">
              {qty}x {current.name}
            </p>
            <p className="text-base font-bold text-[#1C161A] tabular-nums">Rp{total.toLocaleString('id-ID')}</p>
          </div>
          <WhatsAppLink
            previewOnEmpty
            message={waOrder}
            className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-full bg-[#1C161A] px-4 text-xs font-bold text-white"
          >
            Pesan WA
          </WhatsAppLink>
        </div>
      </div>
    </div>
  );
}
