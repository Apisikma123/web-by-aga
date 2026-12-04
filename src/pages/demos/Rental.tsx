import { BedDouble, CalendarClock, Car, CheckCircle2, Clock, MapPin, ShieldCheck, Users } from 'lucide-react';
import { useEffect, useState } from 'react';
import { DemoBar } from '../../components/ui/DemoBar';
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
  readonly specs: readonly string[];
  readonly image?: string;
  readonly plateTag?: string;
}

const rentalUnits: readonly RentalUnit[] = [
  {
    id: 'avanza-2024',
    kind: 'armada',
    name: 'Toyota Avanza 1.5 G CVT',
    subtitle: 'Lepas Kunci atau Dengan Sopir',
    rate: 350000,
    unitLabel: 'hari',
    available: true,
    statusNote: 'Tersedia hari ini',
    specs: ['7 Penumpang', 'Matic CVT', 'AC Double Blower', 'BBM Irit'],
    plateTag: 'MPV · UNIT 2024',
  },
  {
    id: 'innova-zenix',
    kind: 'armada',
    name: 'Innova Zenix Hybrid',
    subtitle: 'Kunjungan Dinas & Keluarga',
    rate: 650000,
    unitLabel: 'hari',
    available: true,
    statusNote: 'Tersedia hari ini',
    specs: ['7 Penumpang', 'Captain Seat', 'Layanan Bandara', 'Unit 2024'],
    plateTag: 'EXECUTIVE · HYBRID',
  },
  {
    id: 'nmax-155',
    kind: 'armada',
    name: 'Yamaha NMAX 155 Connected',
    subtitle: 'Sewa Harian & Mingguan',
    rate: 110000,
    unitLabel: 'hari',
    available: false,
    statusNote: 'Terisi sampai besok 14.00',
    specs: ['2 Helm SNI', 'Jas Hujan', 'Holder HP', 'Antar Stasiun/Hotel'],
    plateTag: 'MATIC · 155 CC',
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
    specs: ['AC & Water Heater', 'Wi-Fi 100 Mbps', 'Kamar Mandi Dalam', 'Parkir Mobil'],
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
    specs: ['Kasur Queen', 'Meja Kerja', 'Dapur Bersama', 'CCTV 24 Jam'],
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
    specs: ['Smart TV 43"', 'Kulkas Mini', 'Balkon Pribadi', 'Laundry Mingguan'],
    image: '/images/demos/interior/hero.webp',
  },
];

export default function RentalDemo() {
  const [tab, setTab] = useState<RentalTab>('kost');
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [duration, setDuration] = useState<number>(3);

  useEffect(() => {
    document.title = 'Nusantara Rent & Stay | Demo Kost & Rental | Web by Aga';
  }, []);

  const units = rentalUnits.filter((u) => u.kind === tab && (!onlyAvailable || u.available));

  return (
    <div className="min-h-screen bg-[#F3F6F8] font-grotesk text-[#0E1E2B]">
      <DemoBar title="Nusantara Rent & Stay (Kost & Rental)" />

      <header className="bg-[#0E2233] text-white">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-8 sm:py-14">
          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div>
              <p className="inline-flex items-center gap-2 text-xs font-semibold text-[#6EE7B7]">
                <ShieldCheck className="size-3.5" aria-hidden="true" />
                Paket Kost & Rental · Status Unit Terbuka
              </p>
              <h1 className="mt-2 text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
                Nusantara Rent & Stay
              </h1>
              <p className="mt-3 max-w-xl font-sans text-sm leading-relaxed text-white/80 sm:text-base">
                Lihat daftar armada atau kamar, cek fasilitas, tarif transparan, dan status ketersediaan sebelum
                menghubungi admin.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-3 rounded-2xl border border-white/12 bg-white/5 p-4 text-center font-sans">
              <div>
                <p className="text-xl font-bold text-[#6EE7B7]">24 Jam</p>
                <p className="mt-0.5 text-[11px] text-white/70">Admin WA</p>
              </div>
              <div>
                <p className="text-xl font-bold text-white">Terawat</p>
                <p className="mt-0.5 text-[11px] text-white/70">Unit Rutin Cek</p>
              </div>
              <div>
                <p className="text-xl font-bold text-white">Jelas</p>
                <p className="mt-0.5 text-[11px] text-white/70">Tanpa Biaya Gelap</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-8 sm:py-10">
        {/* Filter & duration toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#D8E2E8] bg-white p-4 shadow-soft">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setTab('armada');
                setDuration(2);
              }}
              className={`inline-flex min-h-10 items-center gap-2 rounded-full px-4 text-xs font-bold transition-base ${
                tab === 'armada' ? 'bg-[#0E2233] text-white' : 'bg-[#EEF3F6] text-[#354E61] hover:bg-[#E1EBF1]'
              }`}
            >
              <Car className="size-4" aria-hidden="true" />
              Armada Rental
            </button>
            <button
              type="button"
              onClick={() => {
                setTab('kost');
                setDuration(3);
              }}
              className={`inline-flex min-h-10 items-center gap-2 rounded-full px-4 text-xs font-bold transition-base ${
                tab === 'kost' ? 'bg-[#0E2233] text-white' : 'bg-[#EEF3F6] text-[#354E61] hover:bg-[#E1EBF1]'
              }`}
            >
              <BedDouble className="size-4" aria-hidden="true" />
              Kamar Kost Eksklusif
            </button>

            <label className="ml-1 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#D8E2E8] px-3.5 py-2 font-sans text-xs font-semibold text-[#2A4152]">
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
              <CalendarClock className="size-4 text-[#0F766E]" aria-hidden="true" />
              Simulasi durasi:
            </span>
            <select
              aria-label="Pilih durasi sewa"
              value={duration}
              onChange={(e) => setDuration(Number(e.target.value))}
              className="min-h-9 rounded-full border border-[#CBD8E0] bg-[#F8FAFB] px-3 font-bold text-[#0E2233]"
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
        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {units.map((unit) => {
            const est = unit.rate * duration;
            return (
              <article
                key={unit.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#D8E2E8] bg-white shadow-soft"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#DCE5EB]">
                  {unit.image ? (
                    <img src={unit.image} alt={unit.name} className="h-full w-full object-cover" loading="lazy" />
                  ) : (
                    <div className="flex h-full w-full flex-col justify-end bg-gradient-to-br from-[#0E2233] via-[#15354D] to-[#0F4F5F] p-5 text-white">
                      <Car className="size-10 text-[#6EE7B7]/85" aria-hidden="true" />
                      <p className="mt-3 font-grotesk text-xs font-bold uppercase tracking-[0.16em] text-[#6EE7B7]">
                        {unit.plateTag}
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-white/85">{unit.name}</p>
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between p-5 font-sans">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h2 className="font-grotesk text-lg font-bold text-[#0E1E2B]">{unit.name}</h2>
                      <span
                        className={`inline-flex items-center gap-1 text-[11px] font-bold ${
                          unit.available ? 'text-[#0F766E]' : 'text-[#64748B]'
                        }`}
                      >
                        {unit.available ? (
                          <CheckCircle2 className="size-3.5" aria-hidden="true" />
                        ) : (
                          <Clock className="size-3.5" aria-hidden="true" />
                        )}
                        {unit.statusNote}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-[#546B7D]">{unit.subtitle}</p>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {unit.specs.map((spec) => (
                        <span
                          key={spec}
                          className="rounded-md bg-[#F1F5F8] px-2.5 py-1 text-[11px] font-medium text-[#2A4152]"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 border-t border-[#E6EEF2] pt-4">
                    <div className="flex items-baseline justify-between gap-2">
                      <div>
                        <p className="font-grotesk text-xl font-bold text-[#0E2233] tabular-nums">
                          Rp{unit.rate.toLocaleString('id-ID')}
                          <span className="text-xs font-normal text-[#546B7D]"> / {unit.unitLabel}</span>
                        </p>
                        <p className="mt-0.5 text-[11px] font-semibold text-[#0F766E] tabular-nums">
                          Estimasi {duration} {unit.unitLabel}: Rp{est.toLocaleString('id-ID')}
                        </p>
                      </div>
                    </div>

                    <WhatsAppLink
                      message={`Halo Nusantara Rent & Stay (Demo Kost & Rental), saya tertarik booking ${unit.name} untuk ${duration} ${unit.unitLabel} (estimasi Rp${est.toLocaleString('id-ID')}). Apakah masih tersedia?`}
                      className={`mt-3.5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full px-4 text-xs font-bold transition-base disabled:opacity-60 ${
                        unit.available
                          ? 'bg-[#0E2233] text-white hover:bg-[#193A54]'
                          : 'border border-[#CBD8E0] bg-[#F8FAFB] text-[#354E61] hover:bg-[#EEF3F6]'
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
        <section className="mt-8 grid gap-4 rounded-2xl border border-[#D8E2E8] bg-white p-5 font-sans sm:grid-cols-2 sm:p-6">
          <div className="flex items-start gap-3">
            <Users className="mt-0.5 size-5 shrink-0 text-[#0F766E]" aria-hidden="true" />
            <div>
              <h3 className="font-grotesk text-sm font-bold text-[#0E1E2B]">Syarat Sewa Ringkas</h3>
              <p className="mt-1 text-xs leading-relaxed text-[#546B7D]">
                Cukup KTP aktif (dan SIM A/C untuk armada lepas kunci). Serah terima unit bisa langsung di garasi atau
                antar ke bandara/stasiun.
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
    </div>
  );
}
