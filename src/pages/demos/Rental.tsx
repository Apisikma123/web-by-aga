import { Bed, CalendarDots, Car, CheckCircle, Clock, MapPin, ShieldCheck, Users } from '@phosphor-icons/react';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { DemoBar } from '../../components/ui/DemoBar';
import { DemoProofSection, DemoTopCallStrip } from '../../components/ui/DemoConversionKit';
import { demoConversion } from '../../data/demoConversion';
import { WhatsAppLink } from '../../components/ui/WhatsAppLink';

type RentalTab = 'armada' | 'kost';

interface RentalUnit {
  readonly id: string;
  readonly kind: RentalTab;
  readonly name: string;
  readonly subtitle: string;
  readonly rate: number;
  readonly unitLabel: string;
  readonly available: boolean;
  readonly statusNote: string;
  readonly summarySpec: string;
  readonly image: string;
}

const rentalUnits: readonly RentalUnit[] = [
  {
    id: 'avanza-2024',
    kind: 'armada',
    name: 'MPV Keluarga 7-Seater (Matic)',
    subtitle: 'Lepas Kunci atau Dengan Sopir',
    rate: 350000,
    unitLabel: 'hari',
    available: true,
    statusNote: 'Tersedia hari ini',
    summarySpec: '7 Penumpang · Transmisi Matic · AC Double Blower · Antar Stasiun/Bandara',
    image: '/images/demos/rental/mpv.webp',
  },
  {
    id: 'innova-zenix',
    kind: 'armada',
    name: 'MPV Executive Hybrid',
    subtitle: 'Kunjungan Dinas & Keluarga',
    rate: 650000,
    unitLabel: 'hari',
    available: true,
    statusNote: 'Tersedia hari ini',
    summarySpec: '7 Penumpang · Captain Seat · Termasuk Kebersihan Unit Harian · Sopir Opsional',
    image: '/images/demos/rental/mpv.webp',
  },
  {
    id: 'shuttle-bandara',
    kind: 'armada',
    name: 'Paket Sewa Mingguan Korporat',
    subtitle: 'Fleksibel 7 Hari Pemakaian',
    rate: 2100000,
    unitLabel: 'minggu',
    available: false,
    statusNote: 'Terisi sampai besok 14.00',
    summarySpec: 'Maintenance Berkala · Asuransi All-Risk · Unit Pengganti Siap',
    image: '/images/demos/rental/mpv.webp',
  },
  {
    id: 'kost-deluxe',
    kind: 'kost',
    name: 'Kamar Deluxe Balkon',
    subtitle: 'Lantai 2 · Dekat Area Perkantoran',
    rate: 1650000,
    unitLabel: 'bulan',
    available: true,
    statusNote: 'Sisa 2 kamar kosong',
    summarySpec: 'Luas 24 m2 · AC & Water Heater · Wi-Fi 100 Mbps · Kamar Mandi Dalam',
    image: '/images/demos/interior/bedroom.webp',
  },
  {
    id: 'kost-studio',
    kind: 'kost',
    name: 'Kamar Studio Smart Lock',
    subtitle: 'Lantai 1 · Akses 24 Jam',
    rate: 1350000,
    unitLabel: 'bulan',
    available: true,
    statusNote: 'Sisa 1 kamar kosong',
    summarySpec: 'Kasur Queen · Meja Kerja · Dapur Bersama Bersih · CCTV 24 Jam',
    image: '/images/demos/interior/kitchen.webp',
  },
  {
    id: 'kost-suite',
    kind: 'kost',
    name: 'Kamar Suite Full Furnished',
    subtitle: 'Lantai 3 · View Taman',
    rate: 2100000,
    unitLabel: 'bulan',
    available: false,
    statusNote: 'Penuh bulan ini',
    summarySpec: 'Smart TV 43" · Kulkas Mini · Balkon Pribadi · Laundry Mingguan Termasuk',
    image: '/images/demos/interior/hero.webp',
  },
];

export default function RentalDemo() {
  const [searchParams] = useSearchParams();
  const isShot = searchParams.get('shot') === '1';
  const [tab, setTab] = useState<RentalTab>('kost');
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [duration, setDuration] = useState<number>(3);

  useEffect(() => {
    document.title = 'Nusantara Rent & Stay | Demo Kost & Rental | Web by Aga';
  }, []);

  const units = rentalUnits.filter((u) => u.kind === tab && (!onlyAvailable || u.available));
  const heroImage = tab === 'armada' ? '/images/demos/rental/mpv.webp' : '/images/demos/interior/bedroom.webp';
  const heroCaption =
    tab === 'armada' ? 'Unit MPV terawat siap lepas kunci atau dengan sopir' : 'Kamar bersih dengan akses 24 jam dan Wi-Fi cepat';

  return (
    <div className="min-h-[100dvh] overflow-x-clip bg-[#F3F6F8] font-grotesk text-[#0E1E2B]">
      <DemoBar title="Nusantara Rent & Stay (Kost & Rental)" />
      <DemoTopCallStrip config={demoConversion.rental} />

      {/* Full-Bleed Live-Switching Stay & Fleet Hero (100dvh PC) */}
      <header
        className={`relative isolate flex w-full flex-col justify-between overflow-hidden bg-[#0E2233] text-white ${
          isShot ? 'min-h-[100dvh]' : 'min-h-[calc(100dvh-3rem)]'
        }`}
      >
        <img
          src={heroImage}
          alt={heroCaption}
          fetchPriority="high"
          className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover object-center transition-opacity duration-500"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-[#081520]/92 via-[#0E2233]/72 to-[#0E2233]/35"
        />

        <div className="mx-auto flex h-16 w-full max-w-[1440px] items-center justify-between border-b border-white/12 px-4 sm:px-8">
          <span className="font-grotesk text-base font-bold tracking-tight text-white sm:text-lg">
            Nusantara Rent &amp; Stay
          </span>
          <a
            href="#daftar-unit"
            className="inline-flex h-10 items-center whitespace-nowrap rounded-xl bg-[#6EE7B7] px-4 font-sans text-xs font-bold text-[#081520] transition-base hover:bg-[#A7F3D0]"
          >
            Cek Ketersediaan
          </a>
        </div>

        <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-end px-4 pb-12 pt-16 sm:px-8 lg:pb-16">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 font-sans text-xs font-bold uppercase tracking-[0.16em] text-[#6EE7B7]">
              <ShieldCheck className="size-4" aria-hidden="true" />
              Demo Konsep: Kost Eksklusif &amp; Rental Armada
            </p>
            <h1 className="mt-4 text-balance text-4xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Cari kost bersih siap huni atau mobil sewa hari ini? Cek unit langsung.
            </h1>
            <p className="mt-5 max-w-[48ch] font-sans text-sm leading-relaxed text-white/85 sm:text-base">
              Cek foto asli unit, bandingkan fasilitas serta tarif sewa, lalu booking unit yang tersedia langsung lewat WhatsApp.
            </p>

            <div className="mt-8 flex flex-wrap gap-3 font-sans">
              <button
                type="button"
                onClick={() => {
                  setTab('kost');
                  setDuration(3);
                }}
                className={`inline-flex min-h-12 items-center gap-2 whitespace-nowrap rounded-xl px-6 text-xs font-bold transition-base sm:text-sm ${
                  tab === 'kost'
                    ? 'bg-[#6EE7B7] text-[#081520]'
                    : 'border border-white/30 bg-[#081520]/60 text-white hover:bg-white/15'
                }`}
              >
                <Bed className="size-4" aria-hidden="true" />
                Lihat Kamar Kost
              </button>
              <button
                type="button"
                onClick={() => {
                  setTab('armada');
                  setDuration(2);
                }}
                className={`inline-flex min-h-12 items-center gap-2 whitespace-nowrap rounded-xl px-6 text-xs font-bold transition-base sm:text-sm ${
                  tab === 'armada'
                    ? 'bg-[#6EE7B7] text-[#081520]'
                    : 'border border-white/30 bg-[#081520]/60 text-white hover:bg-white/15'
                }`}
              >
                <Car className="size-4" aria-hidden="true" />
                Lihat Armada Mobil
              </button>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-5 font-sans text-xs text-white/80">
            <span>{heroCaption}</span>
            <span className="font-bold text-[#6EE7B7]">Status unit diperbarui · Tanpa biaya tersembunyi</span>
          </div>
        </div>
      </header>

      <main id="daftar-unit" className="mx-auto max-w-[1440px] px-4 py-10 sm:px-8 sm:py-16">
        {/* Clean filter & duration toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D8E2E8] pb-5">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="text-xl font-bold text-[#0E2233] sm:text-2xl">
              {tab === 'kost' ? 'Daftar Kamar Kost' : 'Daftar Armada Rental'}
            </h2>
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#CBD8E0] bg-white px-4 py-2 font-sans text-xs font-semibold text-[#2A4152]">
              <input
                type="checkbox"
                checked={onlyAvailable}
                onChange={(e) => setOnlyAvailable(e.target.checked)}
                className="accent-[#0F766E]"
              />
              Hanya yang tersedia
            </label>
          </div>

          <div className="flex items-center gap-3 font-sans text-xs">
            <span className="flex items-center gap-1.5 font-semibold text-[#354E61]">
              <CalendarDots className="size-4 text-[#0F766E]" aria-hidden="true" />
              Simulasi durasi:
            </span>
            <select
              aria-label="Pilih durasi sewa"
              value={duration}
              onChange={(e) => setDuration(Number(e.target.value))}
              className="min-h-10 rounded-full border border-[#CBD8E0] bg-white px-4 font-bold text-[#0E2233]"
            >
              {[1, 2, 3, 6, 12].map((d) => (
                <option key={d} value={d}>
                  {d} {tab === 'armada' ? 'Hari' : 'Bulan'}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Unit grid + empty state */}
        {units.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-[#D8E2E8] bg-white p-8 text-center font-sans">
            <p className="text-sm font-bold text-[#0E1E2B]">Belum ada unit kosong pada filter ini.</p>
            <p className="mt-1 text-xs text-[#546B7D]">
              Tampilkan semua unit untuk melihat jadwal kosong berikutnya.
            </p>
            <button
              type="button"
              onClick={() => setOnlyAvailable(false)}
              className="mt-4 inline-flex min-h-10 items-center rounded-full bg-[#0E2233] px-5 text-xs font-bold text-white"
            >
              Tampilkan Semua Unit
            </button>
          </div>
        ) : (
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {units.map((unit) => {
              const est = unit.rate * duration;
              return (
                <article
                  key={unit.id}
                  className="flex flex-col overflow-hidden rounded-2xl border border-[#D8E2E8] bg-white shadow-soft"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#DCE5EB]">
                    <img src={unit.image} alt={unit.name} className="h-full w-full object-cover" loading="lazy" />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5 font-sans">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-grotesk text-lg font-bold text-[#0E1E2B]">{unit.name}</h3>
                        <span
                          className={`inline-flex shrink-0 items-center gap-1 text-[11px] font-bold ${
                            unit.available ? 'text-[#0F766E]' : 'text-[#64748B]'
                          }`}
                        >
                          {unit.available ? (
                            <CheckCircle className="size-3.5" aria-hidden="true" />
                          ) : (
                            <Clock className="size-3.5" aria-hidden="true" />
                          )}
                          {unit.statusNote}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs font-medium text-[#546B7D]">{unit.subtitle}</p>
                      <p className="mt-3 border-t border-[#EDF2F5] pt-3 text-xs leading-relaxed text-[#2A4152]">
                        {unit.summarySpec}
                      </p>
                    </div>

                    <div className="mt-5 border-t border-[#E6EEF2] pt-4">
                      <p className="font-grotesk text-xl font-bold text-[#0E2233] tabular-nums">
                        Rp{unit.rate.toLocaleString('id-ID')}
                        <span className="text-xs font-normal text-[#546B7D]"> / {unit.unitLabel}</span>
                      </p>
                      <p className="mt-0.5 text-xs font-semibold text-[#0F766E] tabular-nums">
                        Estimasi {duration} {unit.unitLabel}: Rp{est.toLocaleString('id-ID')}
                      </p>

                      <WhatsAppLink
                        previewOnEmpty
                        message={`Halo Nusantara Rent & Stay (Demo Kost & Rental),\nSaya ingin menanyakan unit: ${unit.name}\nDurasi: ${duration} ${unit.unitLabel} (estimasi Rp${est.toLocaleString(
                          'id-ID'
                        )}).\nApakah unit masih tersedia?`}
                        className={`mt-3.5 inline-flex min-h-11 w-full items-center justify-center rounded-full px-4 text-xs font-bold transition-base ${
                          unit.available
                            ? 'bg-[#0E2233] text-white hover:bg-[#193A54]'
                            : 'border border-[#CBD8E0] bg-[#F8FAFB] text-[#2A4152] hover:bg-[#EEF3F6]'
                        }`}
                      >
                        {unit.available ? 'Booking Unit via WA' : 'Tanya Jadwal Kosong via WA'}
                      </WhatsAppLink>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Location & requirements strip */}
        <section className="mt-10 grid gap-6 border-t border-[#D8E2E8] pt-8 font-sans sm:grid-cols-2">
          <div className="flex items-start gap-3">
            <Users className="mt-0.5 size-5 shrink-0 text-[#0F766E]" aria-hidden="true" />
            <div>
              <h3 className="font-grotesk text-sm font-bold text-[#0E1E2B]">Syarat Sewa Ringkas</h3>
              <p className="mt-1 text-xs leading-relaxed text-[#546B7D]">
                Cukup KTP aktif (dan SIM A untuk armada lepas kunci). Serah terima unit bisa langsung di lokasi atau
                diantar ke stasiun dan bandara.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <MapPin className="mt-0.5 size-5 shrink-0 text-[#0F766E]" aria-hidden="true" />
            <div>
              <h3 className="font-grotesk text-sm font-bold text-[#0E1E2B]">Lokasi Strategis</h3>
              <p className="mt-1 text-xs leading-relaxed text-[#546B7D]">
                Jl. Ringroad Setia Budi No. 48, Medan. 10 menit dari pusat perkantoran dan akses tol bandara.
              </p>
            </div>
          </div>
        </section>
      </main>

      <DemoProofSection config={demoConversion.rental} />

      <footer className="border-t border-[#D8E2E8] bg-[#0E2233] py-8 text-white/75">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 font-sans text-xs sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p className="font-semibold text-white">Nusantara Rent & Stay · Jl. Ringroad Setia Budi No. 48</p>
          <p>Konsep demo Paket Kost & Rental buatan Web by Aga.</p>
        </div>
      </footer>
    </div>
  );
}
