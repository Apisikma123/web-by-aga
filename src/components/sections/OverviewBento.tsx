import { Smartphone } from 'lucide-react';
import { Container } from '../ui/Container';

const valueRows = [
  {
    title: 'Pelanggan langsung lihat layanan dan harga',
    text: 'Tidak perlu membalas chat berulang kali hanya untuk mengirim foto produk, daftar menu, atau daftar tarif.',
  },
  {
    title: 'Tampil rapi di HP dan terhubung ke WhatsApp',
    text: 'Pengunjung cukup sentuh tombol pesan, lalu isi pesanan atau data booking otomatis rapi ke WhatsApp admin.',
  },
  {
    title: 'Biaya jelas sekali bayar, tanpa biaya bulanan wajib',
    text: 'Skema DP 50% di awal, 2x revisi minor gratis, garansi perbaikan bug 14 hari, dan biaya domain/hosting terpisah apa adanya.',
  },
] as const;

export function OverviewBento() {
  return (
    <section className="overflow-x-clip border-b border-line bg-mist py-16 sm:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="scroll-bento-left lg:col-span-6">
            <h2 className="font-display text-balance text-3xl font-bold leading-[1.14] tracking-[-0.025em] text-ink sm:text-[2.45rem]">
              Kenapa usaha lokal butuh website sendiri, bukan cuma chat bolak-balik.
            </h2>

            <ul className="mt-7 divide-y divide-line border-y border-line">
              {valueRows.map((row) => (
                <li key={row.title} className="scroll-stagger-row py-4">
                  <h3 className="text-base font-bold text-ink">{row.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-muted">{row.text}</p>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-semibold text-ink-muted">
              <span className="inline-flex items-center gap-2">
                <img src="/icons/brands/whatsapp-dark.svg" alt="" width={16} height={16} aria-hidden="true" className="size-4" />
                Integrasi WhatsApp Otomatis
              </span>
              <span className="inline-flex items-center gap-2">
                <img src="/icons/brands/googlemaps.svg" alt="" width={16} height={16} aria-hidden="true" className="size-4" />
                Siap Pin Google Maps
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Smartphone className="size-4 text-forest" aria-hidden="true" />
                Ringan di HP
              </span>
            </div>
          </div>

          <div className="scroll-bento-right grid gap-4 sm:grid-cols-2 lg:col-span-6">
            <figure className="scroll-photo-a overflow-hidden rounded-3xl border border-line bg-white shadow-soft">
              <div className="aspect-[4/3] w-full overflow-hidden border-b border-line bg-paper">
                <img
                  src="/images/umkm/umkm-cafe.webp"
                  srcSet="/images/umkm/umkm-cafe-sm.webp 440w, /images/umkm/umkm-cafe.webp 800w"
                  sizes="(min-width: 1024px) 24vw, (min-width: 640px) 45vw, 90vw"
                  alt="Suasana kedai kopi dan konter kafe UMKM"
                  width={800}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="p-4">
                <p className="text-xs font-bold uppercase tracking-[0.06em] text-accent">Kuliner & Kedai</p>
                <p className="mt-1 text-sm font-semibold text-ink">
                  Menu Digital + QR meja agar tamu langsung pilih pesanan tanpa cetak ulang menu.
                </p>
              </figcaption>
            </figure>

            <figure className="scroll-photo-b overflow-hidden rounded-3xl border border-line bg-white shadow-soft sm:translate-y-6">
              <div className="aspect-[4/3] w-full overflow-hidden border-b border-line bg-paper">
                <img
                  src="/images/umkm/umkm-craft.webp"
                  srcSet="/images/umkm/umkm-craft-sm.webp 440w, /images/umkm/umkm-craft.webp 800w"
                  sizes="(min-width: 1024px) 24vw, (min-width: 640px) 45vw, 90vw"
                  alt="Produk kerajinan dan toko ritel UMKM tertata rapi"
                  width={800}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="p-4">
                <p className="text-xs font-bold uppercase tracking-[0.06em] text-forest">Toko, Jasa & Studio</p>
                <p className="mt-1 text-sm font-semibold text-ink">
                  Katalog produk, profil usaha, hingga portofolio karya yang siap dibagikan satu link.
                </p>
              </figcaption>
            </figure>
          </div>
        </div>
      </Container>
    </section>
  );
}
