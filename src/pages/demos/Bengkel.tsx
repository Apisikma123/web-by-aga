import { CalendarCheck } from '@phosphor-icons/react/dist/ssr/CalendarCheck';
import { Car } from '@phosphor-icons/react/dist/ssr/Car';
import { CheckCircle } from '@phosphor-icons/react/dist/ssr/CheckCircle';
import { Clock } from '@phosphor-icons/react/dist/ssr/Clock';
import { MapPin } from '@phosphor-icons/react/dist/ssr/MapPin';
import { ShieldCheck } from '@phosphor-icons/react/dist/ssr/ShieldCheck';
import { SlidersHorizontal } from '@phosphor-icons/react/dist/ssr/SlidersHorizontal';
import { WhatsappLogo } from '@phosphor-icons/react/dist/ssr/WhatsappLogo';
import { Wrench } from '@phosphor-icons/react/dist/ssr/Wrench';
import { useEffect, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { DemoBar } from '../../components/ui/DemoBar';
import { DemoProofSection, DemoTopCallStrip } from '../../components/ui/DemoConversionKit';
import { demoConversion } from '../../data/demoConversion';
import { WhatsAppLink } from '../../components/ui/WhatsAppLink';
import { formatRupiah } from '../../data/pricing';

type VehicleMode = 'motor' | 'mobil' | 'detailing';

interface WorkshopItem {
  readonly id: string;
  readonly mode: VehicleMode;
  readonly title: string;
  readonly price: number;
  readonly minutes: number;
  readonly summary: string;
}

const vehicleTabs: readonly { id: VehicleMode; label: string }[] = [
  { id: 'motor', label: 'Bengkel Motor' },
  { id: 'mobil', label: 'Bengkel Mobil' },
  { id: 'detailing', label: 'Cuci & Detailing' },
];

const workshopMenu: readonly WorkshopItem[] = [
  {
    id: 'motor-tuneup',
    mode: 'motor',
    title: 'Servis Berkala & Tune-Up Injeksi',
    price: 85000,
    minutes: 45,
    summary: 'Pembersihan throttle body, cek busi, rem depan-belakang, CVT, dan setel tekanan ban.',
  },
  {
    id: 'motor-oli',
    mode: 'motor',
    title: 'Ganti Oli Mesin + Oli Gardan',
    price: 95000,
    minutes: 25,
    summary: 'Penggantian oli sintetik sesuai kapasitas mesin plus pengecekan kebocoran seal.',
  },
  {
    id: 'motor-cvt',
    mode: 'motor',
    title: 'Servis CVT & Pembersihan Roller',
    price: 75000,
    minutes: 40,
    summary: 'Pembersihan debu kampas ganda, cek v-belt, dan pelumasan grease tahan panas.',
  },
  {
    id: 'mobil-berkala',
    mode: 'mobil',
    title: 'Servis Ringan & Ganti Oli 4 Liter',
    price: 485000,
    minutes: 75,
    summary: 'Oli full synthetic, filter oli, cek accu, rem 4 roda, dan scan diagnostik OBD.',
  },
  {
    id: 'mobil-ac',
    mode: 'mobil',
    title: 'Flushing AC Mobil & Ganti Filter Kabin',
    price: 360000,
    minutes: 60,
    summary: 'Kuras oli kompresor lama, vakum sistem, pengisian freon terukur, dan filter kabin baru.',
  },
  {
    id: 'mobil-kaki',
    mode: 'mobil',
    title: 'Inspeksi Rem, Kaki-Kaki & Spooring',
    price: 275000,
    minutes: 60,
    summary: 'Pengecekan tie rod, ball joint, shockbreaker, ketebalan kampas, dan pelurusan roda.',
  },
  {
    id: 'det-wash',
    mode: 'detailing',
    title: 'Premium Wash, Jamur Kaca & Vakum Kabin',
    price: 165000,
    minutes: 60,
    summary: 'Cuci pH-netral dua ember, pembersihan kerak kaca, semir ban satin, dan vakum jok.',
  },
  {
    id: 'det-polish',
    mode: 'detailing',
    title: 'One-Step Paint Correction & Sealant',
    price: 650000,
    minutes: 180,
    summary: 'Mengurangi swirl mark ringan, mengangkat kusam cat, dan perlindungan sealant kilap.',
  },
  {
    id: 'det-interior',
    mode: 'detailing',
    title: 'Interior Deep Detailing & Plafon',
    price: 490000,
    minutes: 150,
    summary: 'Pembersihan jok kain atau kulit, trim pintu, karpet dasar, dan penetral bau kabin.',
  },
];

const baySlots = ['08:30', '10:00', '11:30', '13:30', '15:00', '16:30'] as const;

const garageCommitments = [
  {
    title: 'Estimasi tertulis sebelum bongkar',
    desc: 'Jika ditemukan komponen aus saat pemeriksaan, mekanik wajib mengonfirmasi harga penggantian dulu.',
  },
  {
    title: 'Suku cadang lama dikembalikan',
    desc: 'Setiap komponen yang diganti ditunjukkan ke pemilik kendaraan saat serah terima kunci.',
  },
  {
    title: 'Antrean bay terjadwal',
    desc: 'Booking slot jam lewat website membantu pemilik motor atau mobil tidak menunggu lama di ruang tunggu.',
  },
] as const;

export default function BengkelDemo() {
  const [searchParams] = useSearchParams();
  const [mode, setMode] = useState<VehicleMode>('mobil');
  const [selectedIds, setSelectedIds] = useState<string[]>(['mobil-berkala']);
  const [date, setDate] = useState<string>('2026-12-12');
  const [slot, setSlot] = useState<string>(baySlots[1]);
  const [vehicleModel, setVehicleModel] = useState<string>('');
  const [ownerName, setOwnerName] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [ready, setReady] = useState<boolean>(false);

  useEffect(() => {
    document.title = 'Garasi Presisi | Demo Bengkel Motor, Mobil & Detailing | Web by Aga';
  }, []);

  const isShot = searchParams.get('shot') === '1';
  const headerTop = isShot ? 'top-0' : 'top-12';
  const itemsInMode = workshopMenu.filter((item) => item.mode === mode);
  const pickedItems = itemsInMode.filter((item) => selectedIds.includes(item.id));
  const activeSelection = pickedItems.length > 0 ? pickedItems : [itemsInMode[0]!];
  const totalCost = activeSelection.reduce((sum, item) => sum + item.price, 0);
  const totalMinutes = activeSelection.reduce((sum, item) => sum + item.minutes, 0);

  const handleModeChange = (nextMode: VehicleMode) => {
    setMode(nextMode);
    const first = workshopMenu.find((item) => item.mode === nextMode);
    setSelectedIds(first ? [first.id] : []);
    setReady(false);
  };

  const toggleService = (id: string) => {
    setReady(false);
    setSelectedIds((prev) => {
      if (prev.includes(id)) {
        return prev.length > 1 ? prev.filter((item) => item !== id) : prev;
      }
      return [...prev, id];
    });
  };

  const handleValidate = (e: FormEvent) => {
    e.preventDefault();
    if (ownerName.trim().length < 2 || vehicleModel.trim().length < 3) {
      setError('Mohon isi nama pemilik dan tipe kendaraan (contoh: Honda HRV 2022 atau Vario 160).');
      setReady(false);
      return;
    }
    setError('');
    setReady(true);
  };

  const waMessage = `Halo Garasi Presisi (Demo Bengkel & Detailing),\n- Pemilik: ${
    ownerName.trim() || 'Pelanggan'
  }\n- Kendaraan: ${vehicleModel.trim() || '-'}\n- Jadwal Bay: ${date} pukul ${slot} WIB\n- Pekerjaan: ${activeSelection
    .map((item) => item.title)
    .join(', ')}\n- Estimasi Awal: ${formatRupiah(totalCost)} (${totalMinutes} menit)`;

  return (
    <div className="min-h-[100dvh] overflow-x-clip bg-[#11151A] font-sans text-[#F4F6F8]">
      <DemoBar title="Garasi Presisi (Bengkel Motor, Mobil & Detailing)" />
      <DemoTopCallStrip config={demoConversion.bengkel} />

      <header className={`sticky ${headerTop} z-40 border-b border-[#242D37] bg-[#11151A]/95 backdrop-blur-md`}>
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:gap-4 sm:px-8">
          <a href="#utama" className="inline-flex min-w-0 items-center gap-2 font-archivo text-sm font-bold tracking-tight text-white sm:gap-2.5 sm:text-lg">
            <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[#F27441] text-[#11151A] sm:size-9">
              <Wrench className="size-4 sm:size-5" aria-hidden="true" />
            </span>
            <span className="truncate">Garasi Presisi</span>
          </a>

          <nav aria-label="Navigasi Garasi Presisi" className="hidden items-center gap-7 text-sm font-semibold text-[#A4B0BE] md:flex">
            <a href="#servis" className="transition-base hover:text-white">
              Paket Servis
            </a>
            <a href="#booking" className="transition-base hover:text-white">
              Booking Bay
            </a>
            <a href="#standar" className="transition-base hover:text-white">
              Standar Bengkel
            </a>
          </nav>

          <a
            href="#booking"
            className="inline-flex min-h-9 shrink-0 items-center whitespace-nowrap rounded-lg bg-[#F27441] px-3 text-[11px] font-extrabold text-[#11151A] transition-base hover:bg-[#FF8857] active:scale-[0.98] sm:min-h-10 sm:px-4 sm:text-xs"
          >
            Booking Servis
          </a>
        </div>
      </header>

      <main>
        {/* Full-Bleed Dark Motorsport Garage Hero (100dvh PC) */}
        <section
          id="utama"
          className={`relative isolate flex w-full flex-col justify-between overflow-hidden border-b border-[#242D37] bg-[#0B0D10] ${
            isShot ? 'min-h-[calc(100dvh-4rem)]' : 'min-h-[calc(100dvh-7rem)]'
          }`}
        >
          <img
            src="/images/demos/bengkel/hero.webp"
            alt="Mekanik memeriksa mesin mobil di bengkel Garasi Presisi yang bersih dan tertata"
            width={1344}
            height={756}
            loading="eager"
            fetchPriority="high"
            className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-[#0B0D10]/94 via-[#0B0D10]/74 to-[#0B0D10]/32"
          />

          <div className="mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-center px-4 py-14 sm:px-8 lg:py-20">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#F27441]">
                Demo Konsep: Servis Motor, Mobil &amp; Auto Detailing
              </p>
              <h1 className="font-archivo mt-4 text-balance text-4xl font-extrabold leading-[1.04] tracking-tight text-white sm:text-5xl lg:text-6xl">
                Mesin brebet, rem bunyi, atau bodi kusam? Kami tangani hari ini.
              </h1>
              <p className="mt-5 max-w-[46ch] text-base leading-relaxed text-[#CBD5E1]">
                Pilih pekerjaan, cek estimasi biaya dan durasi pengerjaan di depan, lalu kunci slot bay bengkel lewat WhatsApp.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#servis"
                  className="inline-flex min-h-12 items-center whitespace-nowrap rounded-sm bg-[#F27441] px-7 text-sm font-extrabold text-[#0B0D10] transition-base hover:bg-[#FF8857] active:scale-[0.98]"
                >
                  Pilih Servis &amp; Booking Bay
                </a>
                <a
                  href="#standar"
                  className="inline-flex min-h-12 items-center whitespace-nowrap rounded-sm border border-white/25 bg-[#0B0D10]/65 px-6 text-sm font-semibold text-white transition-base hover:border-[#F27441] active:scale-[0.98]"
                >
                  Standar Pengerjaan
                </a>
              </div>
            </div>
          </div>

          <div className="relative z-10 border-t border-white/12 bg-[#0B0D10]/82 backdrop-blur-md">
            <div className="mx-auto grid max-w-[1400px] divide-y divide-white/10 px-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-8">
              {vehicleTabs.map((tab) => (
                <a
                  key={tab.id}
                  href="#servis"
                  onClick={() => handleModeChange(tab.id)}
                  className="flex items-center justify-between py-4 text-sm font-bold text-white transition-base hover:text-[#F27441] sm:px-6 sm:first:pl-0 sm:last:pr-0"
                >
                  <span>{tab.label}</span>
                  <span className="font-mono text-xs text-[#F27441]">Lihat Paket &rarr;</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive Multi-Select Service Menu + Bay Slot Form */}
        <section id="servis" className="border-b border-[#242D37] bg-[#151A21] py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="max-w-2xl">
              <h2 className="font-archivo text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Pilih Jenis Kendaraan &amp; Daftar Pekerjaan
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#A4B0BE] sm:text-base">
                Centang satu atau beberapa layanan sekaligus untuk menghitung total estimasi dan waktu pengerjaan.
              </p>
            </div>

            <div role="tablist" aria-label="Kategori bengkel" className="mt-7 flex flex-wrap gap-2">
              {vehicleTabs.map((tab) => {
                const active = tab.id === mode;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleModeChange(tab.id)}
                    className={`inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-lg px-5 text-sm font-bold transition-base active:scale-[0.98] ${
                      active
                        ? 'bg-[#F27441] text-[#11151A]'
                        : 'border border-[#2C3642] bg-[#181E25] text-[#D7DFE8] hover:border-[#F27441]'
                    }`}
                  >
                    {tab.id === 'mobil' ? (
                      <Car className="size-4" aria-hidden="true" />
                    ) : tab.id === 'detailing' ? (
                      <SlidersHorizontal className="size-4" aria-hidden="true" />
                    ) : (
                      <Wrench className="size-4" aria-hidden="true" />
                    )}
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-8 grid gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-start">
              <div className="space-y-3">
                {itemsInMode.map((item) => {
                  const checked = activeSelection.some((sel) => sel.id === item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleService(item.id)}
                      aria-pressed={checked}
                      className={`w-full rounded-lg border p-5 text-left transition-base ${
                        checked
                          ? 'border-[#F27441] bg-[#1C232B]'
                          : 'border-[#26303B] bg-[#181E25] hover:border-[#49596B]'
                      }`}
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="inline-flex items-center gap-2 font-archivo text-lg font-bold text-white">
                          <CheckCircle
                            className={`size-5 shrink-0 ${checked ? 'text-[#F27441]' : 'text-[#526070]'}`}
                            aria-hidden="true"
                          />
                          {item.title}
                        </span>
                        <span className="text-base font-bold text-[#F27441] tabular-nums">
                          {formatRupiah(item.price)}
                        </span>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-[#A4B0BE]">{item.summary}</p>
                      <p className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#CBD5E1]">
                        <Clock className="size-4 text-[#F27441]" aria-hidden="true" />
                        Estimasi {item.minutes} menit
                      </p>
                    </button>
                  );
                })}
              </div>

              <form
                id="booking"
                onSubmit={handleValidate}
                noValidate
                className="rounded-lg border border-[#28323D] bg-[#181E25] p-6 sm:p-7"
              >
                <h3 className="flex items-center gap-2 font-archivo text-xl font-bold text-white">
                  <CalendarCheck className="size-5 text-[#F27441]" aria-hidden="true" />
                  Kunci Slot Jam Masuk Bay
                </h3>

                <div className="mt-5 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="bg-date" className="block text-xs font-semibold text-[#CBD5E1]">
                        Tanggal Kedatangan
                      </label>
                      <input
                        id="bg-date"
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="mt-1.5 w-full rounded-lg border border-[#344150] bg-[#11151A] px-3 py-2.5 text-sm text-white"
                      />
                    </div>
                    <div>
                      <label htmlFor="bg-owner" className="block text-xs font-semibold text-[#CBD5E1]">
                        Nama Pemilik
                      </label>
                      <input
                        id="bg-owner"
                        type="text"
                        value={ownerName}
                        onChange={(e) => {
                          setOwnerName(e.target.value);
                          setReady(false);
                        }}
                        placeholder="Contoh: Hendra"
                        className="mt-1.5 w-full rounded-lg border border-[#344150] bg-[#11151A] px-3 py-2.5 text-sm text-white placeholder:text-[#7E8C9C]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="bg-vehicle" className="block text-xs font-semibold text-[#CBD5E1]">
                      Merek, Tipe &amp; Tahun Kendaraan
                    </label>
                    <input
                      id="bg-vehicle"
                      type="text"
                      value={vehicleModel}
                      onChange={(e) => {
                        setVehicleModel(e.target.value);
                        setReady(false);
                      }}
                      placeholder="Contoh: Honda Vario 160 2023 / Toyota Avanza 2021"
                      className="mt-1.5 w-full rounded-lg border border-[#344150] bg-[#11151A] px-3 py-2.5 text-sm text-white placeholder:text-[#7E8C9C]"
                    />
                  </div>

                  <div>
                    <span className="block text-xs font-semibold text-[#CBD5E1]">Pilih Jam Masuk (WIB)</span>
                    <div className="mt-2 grid grid-cols-3 gap-2">
                      {baySlots.map((time) => {
                        const active = time === slot;
                        return (
                          <button
                            key={time}
                            type="button"
                            onClick={() => setSlot(time)}
                            className={`min-h-10 rounded-lg border text-xs font-bold tabular-nums transition-base ${
                              active
                                ? 'border-[#F27441] bg-[#F27441] text-[#11151A]'
                                : 'border-[#344150] bg-[#11151A] text-[#D7DFE8] hover:border-[#F27441]'
                            }`}
                          >
                            {time}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {error && (
                    <p role="alert" className="rounded-lg border border-[#7F1D1D] bg-[#2B1416] px-3.5 py-2.5 text-xs font-semibold text-[#FCA5A5]">
                      {error}
                    </p>
                  )}

                  {ready && (
                    <p className="flex items-center gap-2 rounded-lg border border-[#14532D] bg-[#11261B] px-3.5 py-2.5 text-xs font-semibold text-[#86EFAC]">
                      <CheckCircle className="size-4 shrink-0" aria-hidden="true" />
                      Slot siap dikirim. Klik Booking Servis untuk melihat rekap otomatis ke WhatsApp bengkel.
                    </p>
                  )}

                  <div className="rounded-lg border border-[#26303B] bg-[#11151A] p-4">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-xs text-[#A4B0BE]">
                        {activeSelection.length} item · estimasi {totalMinutes} menit
                      </span>
                      <span className="font-archivo text-2xl font-extrabold text-[#F27441] tabular-nums">
                        {formatRupiah(totalCost)}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    <button
                      type="submit"
                      className="inline-flex min-h-11 items-center justify-center rounded-lg border border-[#344150] bg-[#11151A] px-4 text-xs font-bold text-white transition-base hover:border-[#F27441] active:scale-[0.98]"
                    >
                      Cek Data
                    </button>
                    <WhatsAppLink
                      previewOnEmpty
                      message={waMessage}
                      className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#F27441] px-5 text-xs font-extrabold text-[#11151A] transition-base hover:bg-[#FF8857] active:scale-[0.98]"
                    >
                      <WhatsappLogo className="size-4" aria-hidden="true" />
                      Booking Servis
                    </WhatsAppLink>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </section>

        {/* Detailing & Workshop Proof Section */}
        <section id="standar" className="py-14 sm:py-20">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
            <div className="overflow-hidden rounded-lg border border-[#28323D] bg-[#181E25]">
              <img
                src="/images/demos/bengkel/detailing.webp"
                alt="Teknisi memoles kap mesin mobil berwarna gelap di ruang detailing"
                width={1100}
                height={825}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>

            <div>
              <h2 className="font-archivo text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Transparan di Setiap Pekerjaan Bengkel
              </h2>
              <p className="mt-2.5 max-w-[52ch] text-sm leading-relaxed text-[#A4B0BE] sm:text-base">
                Konsep ini mudah diadaptasi untuk bengkel motor, bengkel mobil, spesialis AC mobil, toko ban, hingga studio auto detailing.
              </p>

              <div className="mt-7 space-y-5">
                {garageCommitments.map((item) => (
                  <div key={item.title} className="border-t border-[#26303B] pt-4">
                    <h3 className="flex items-center gap-2 font-archivo text-base font-bold text-white">
                      <ShieldCheck className="size-4 shrink-0 text-[#F27441]" aria-hidden="true" />
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#A4B0BE]">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <DemoProofSection config={demoConversion.bengkel} />

      <footer className="border-t border-[#242D37] bg-[#0D1014] py-8 text-xs text-[#A4B0BE]">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p className="inline-flex items-center gap-1.5 font-semibold text-white">
            <MapPin className="size-4 text-[#F27441]" aria-hidden="true" />
            Garasi Presisi · Senin - Minggu 08.00 - 18.00 WIB
          </p>
          <p>Contoh konsep website bengkel &amp; detailing oleh Web by Aga.</p>
        </div>
      </footer>
    </div>
  );
}
