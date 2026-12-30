import { ArrowUpRight, Clock, InstagramLogo, ChatCircle, Storefront, Truck, VideoCamera } from '@phosphor-icons/react';
import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { BusinessQrCard } from '../../components/ui/BusinessQrCard';
import { DemoBar } from '../../components/ui/DemoBar';
import { DemoProofSection, DemoTopCallStrip } from '../../components/ui/DemoConversionKit';
import { demoConversion } from '../../data/demoConversion';
import { WhatsAppLink } from '../../components/ui/WhatsAppLink';

interface MainService {
  readonly id: string;
  readonly name: string;
  readonly detail: string;
  readonly priceLabel: string;
}

const services: readonly MainService[] = [
  {
    id: 'petite',
    name: 'Buket Petite Segar',
    detail: '7 tangkai mawar + eucalyptus dengan balutan linen natural & kartu ucapan.',
    priceLabel: 'Mulai Rp165.000',
  },
  {
    id: 'signature',
    name: 'Buket Signature Senandung',
    detail: '14 tangkai mawar & ranunculus warna peach-ivory, siap kirim same-day.',
    priceLabel: 'Mulai Rp285.000',
  },
  {
    id: 'standing',
    name: 'Standing & Hampers Meja',
    detail: 'Rangkaian vas keramik atau papan ucapan untuk pembukaan toko & acara kantor.',
    priceLabel: 'Mulai Rp449.999',
  },
];

const channels = [
  { label: 'Instagram @senandungflorist', sub: 'Foto rangkaian harian & update stok bunga', href: '#layanan', Icon: InstagramLogo },
  { label: 'TikTok @senandungflorist', sub: 'Cuplikan proses rangkai di studio', href: '#layanan', Icon: VideoCamera },
  { label: 'Tokopedia Official Store', sub: 'Opsi transaksi invoice untuk pemesanan kantor', href: '#layanan', Icon: Storefront },
  { label: 'Kurir Same-Day Dalam Kota', sub: 'Dikirim tegak dengan wadah air khusus bunga segar', href: '#lokasi', Icon: Truck },
] as const;

export default function MiniDemo() {
  const [searchParams] = useSearchParams();
  const isShot = searchParams.get('shot') === '1';

  useEffect(() => {
    document.title = 'Senandung Florist | Demo Website Mini | Web by Aga';
  }, []);

  return (
    <div className="min-h-[100dvh] overflow-x-clip bg-[#FAF8F6] font-sans text-[#1C161A]">
      <DemoBar title="Senandung Florist (Website Mini)" />
      <DemoTopCallStrip config={demoConversion.mini} />

      {/* Minimalist Full-Bleed Botanical Cover - 1 Halaman Ringkas */}
      <section
        className={`relative isolate flex w-full flex-col justify-between overflow-hidden bg-[#1B1519] text-[#FAF8F6] ${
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
          className="absolute inset-0 -z-10 bg-gradient-to-r from-[#181115]/92 via-[#181115]/72 to-[#181115]/28"
          aria-hidden="true"
        />

        {/* Minimal Top Bar with Logo Simple Gratis */}
        <header className="mx-auto flex h-16 w-full max-w-[1440px] items-center justify-between gap-2 border-b border-white/12 px-3 sm:px-8">
          <div className="inline-flex min-w-0 items-center gap-2">
            <span
              aria-hidden="true"
              className="grid size-8 shrink-0 place-items-center rounded-full border border-[#E8B8A2]/50 bg-[#2A1E24] font-cormorant text-sm font-semibold text-[#F4D3C3]"
            >
              SF
            </span>
            <span className="truncate font-cormorant text-lg font-medium tracking-wide text-white sm:text-xl">
              Senandung Florist
            </span>
          </div>
          <WhatsAppLink
            previewOnEmpty
            message="Halo Senandung Florist (Demo Website Mini), saya ingin menanyakan stok rangkaian bunga hari ini."
            className="inline-flex min-h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#D1543A] px-3.5 text-xs font-bold text-white transition-base hover:bg-[#B8432B] sm:px-4"
          >
            <ChatCircle className="size-3.5" aria-hidden="true" />
            Chat WA
          </WhatsAppLink>
        </header>

        <div className="mx-auto flex w-full max-w-[1440px] flex-1 items-center px-4 py-14 sm:px-8 sm:py-16">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#E8B8A2]">
              Demo Konsep: Website Mini Studio Bunga Segar
            </p>
            <h1 className="font-cormorant mt-3 text-balance text-4xl font-medium leading-[1.04] tracking-tight sm:text-6xl lg:text-[4.25rem]">
              Butuh buket bunga segar kirim mendadak hari ini? Kami rangkai cepat.
            </h1>
            <p className="mt-5 max-w-[46ch] text-sm leading-relaxed text-[#E7DDE2] sm:text-lg">
              Satu halaman ringkas berisi profil studio, daftar layanan utama, tautan media sosial, Pin Google Maps, dan
              tombol WhatsApp langsung tanpa ribet.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <WhatsAppLink
                previewOnEmpty
                message="Halo Senandung Florist (Demo Website Mini), saya ingin pesan rangkaian bunga. Boleh dibantu pilihan yang ready hari ini?"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#D1543A] px-6 text-sm font-bold text-white transition-base hover:bg-[#B8432B] sm:px-7"
              >
                <ChatCircle className="size-4" aria-hidden="true" />
                Pesan via WhatsApp
              </WhatsAppLink>
              <a
                href="#layanan"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/30 bg-[#181115]/55 px-6 text-sm font-semibold text-white transition-base hover:bg-white/15"
              >
                Lihat Layanan &amp; Lokasi
              </a>
            </div>

            <p className="mt-8 flex items-center gap-2 text-xs text-[#D6C8CE]">
              <Clock className="size-3.5 shrink-0 text-[#E8B8A2]" aria-hidden="true" />
              Buka setiap hari 08.00 - 18.00 WIB · Pengiriman same-day dalam kota
            </p>
          </div>
        </div>
      </section>

      {/* Band 2: Profil Ringkas, Layanan Utama (Direct WA), Tautan Resmi & Pin Maps + QR */}
      <main id="layanan" className="bg-white py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#8F3523]">Layanan Utama</p>
            <h2 className="font-cormorant mt-2 text-3xl font-medium text-[#1C161A] sm:text-4xl">
              Pilihan Rangkaian &amp; Pemesanan Langsung
            </h2>
            <p className="mt-2 max-w-[50ch] text-sm leading-relaxed text-[#594B50]">
              Klik salah satu pilihan untuk langsung terhubung ke WhatsApp admin dengan format pesan siap kirim.
            </p>

            <div className="mt-6 divide-y divide-[#EAE2E4] border-y border-[#EAE2E4]">
              {services.map((item) => (
                <div key={item.id} className="flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                      <h3 className="text-base font-bold text-[#1C161A]">
                        {item.name}
                      </h3>
                      <span className="text-xs font-bold text-[#8F3523] tabular-nums">{item.priceLabel}</span>
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-[#594B50]">{item.detail}</p>
                  </div>
                  <WhatsAppLink
                    previewOnEmpty
                    message={`Halo Senandung Florist (Demo Website Mini), saya tertarik dengan ${item.name} (${item.priceLabel}). Boleh cek ketersediaan hari ini?`}
                    className="inline-flex min-h-10 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-[#1C161A]/20 px-4 text-xs font-bold text-[#1C161A] transition-base hover:border-[#8F3523] hover:bg-[#FDF7F5] hover:text-[#8F3523]"
                  >
                    Tanya via WA
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </WhatsAppLink>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-2xl bg-[#FAF8F6] p-5 text-sm text-[#594B50]">
              <p className="font-bold text-[#1C161A]">Tentang Studio</p>
              <p className="mt-1.5 leading-relaxed">
                Senandung Florist menyiapkan rangkaian bunga potong segar setiap pagi untuk ucapan wisuda, ulang tahun,
                hingga kebutuhan acara kantor. Pemesanan sebelum pukul 15.00 WIB dapat dikirim di hari yang sama.
              </p>
            </div>
          </div>

          <aside id="lokasi" className="flex min-w-0 flex-col gap-5">
            <BusinessQrCard
              businessName="Senandung Florist"
              address="Jl. Kemang Selatan VIII No. 14, Jakarta Selatan"
              hours="Buka Setiap Hari · 08.00 - 18.00 WIB"
              mapUrl="https://maps.google.com/?q=Kemang+Selatan+Jakarta+Selatan"
              caption="QR Code siap cetak untuk kartu ucapan, stiker kemasan & bio link."
              accent="rose"
            />

            <div className="rounded-2xl border border-[#EAE2E4] bg-[#FAF8F6] p-5 sm:p-6">
              <h2 className="font-cormorant text-2xl font-medium text-[#1C161A]">Tautan Resmi &amp; Medsos</h2>
              <p className="mt-1 text-xs leading-relaxed text-[#594B50]">
                Satu tautan bersih pengganti Linktree untuk bio Instagram, TikTok, dan WhatsApp bisnis.
              </p>

              <ul className="mt-4 space-y-2.5">
                {channels.map((ch) => (
                  <li key={ch.label}>
                    <a
                      href={ch.href}
                      className="flex min-h-12 items-center justify-between gap-3 rounded-xl border border-[#EAE2E4] bg-white px-3.5 py-2.5 transition-base hover:border-[#8F3523]"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-xs font-bold text-[#1C161A] sm:text-sm">{ch.label}</p>
                        <p className="truncate text-[11px] text-[#594B50]">{ch.sub}</p>
                      </div>
                      <ch.Icon className="size-4 shrink-0 text-[#B8432B]" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </main>

      <DemoProofSection config={demoConversion.mini} />

      <footer className="border-t border-[#EAE2E4] bg-[#1B1519] py-8 text-white/75">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 text-xs sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p className="font-semibold text-white">Senandung Florist · Studio Bunga Segar</p>
          <p>Demo konsep Paket Website Mini (1 halaman · Pin Maps &amp; QR · Logo Simple) oleh Web by Aga.</p>
        </div>
      </footer>
    </div>
  );
}
