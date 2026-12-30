import { CheckCircle } from '@phosphor-icons/react/dist/ssr/CheckCircle';
import { Clock } from '@phosphor-icons/react/dist/ssr/Clock';
import { Heart } from '@phosphor-icons/react/dist/ssr/Heart';
import { MapPin } from '@phosphor-icons/react/dist/ssr/MapPin';
import { PawPrint } from '@phosphor-icons/react/dist/ssr/PawPrint';
import { Stethoscope } from '@phosphor-icons/react/dist/ssr/Stethoscope';
import { WhatsappLogo } from '@phosphor-icons/react/dist/ssr/WhatsappLogo';
import { useEffect, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { DemoBar } from '../../components/ui/DemoBar';
import { DemoProofSection, DemoTopCallStrip } from '../../components/ui/DemoConversionKit';
import { demoConversion } from '../../data/demoConversion';
import { WhatsAppLink } from '../../components/ui/WhatsAppLink';
import { formatRupiah } from '../../data/pricing';

type PetKind = 'kucing' | 'anjing';
type PetServiceTab = 'grooming' | 'klinik' | 'hotel';

interface PetPackage {
  readonly id: string;
  readonly tab: PetServiceTab;
  readonly title: string;
  readonly catPrice: number;
  readonly dogPrice: number;
  readonly duration: string;
  readonly desc: string;
}

const petPackages: readonly PetPackage[] = [
  {
    id: 'groom-basic',
    tab: 'grooming',
    title: 'Grooming Sehat & Blow Dry',
    catPrice: 65000,
    dogPrice: 95000,
    duration: '60 menit',
    desc: 'Mandi sampo lembut, pembersihan telinga, potong kuku, sisir bulu rontok, dan pengeringan tenang.',
  },
  {
    id: 'groom-jamur',
    tab: 'grooming',
    title: 'Grooming Medis Anti-Kutu & Jamur',
    catPrice: 90000,
    dogPrice: 130000,
    duration: '75 menit',
    desc: 'Menggunakan sampo terapi medis dengan perendaman singkat yang aman untuk kulit sensitif.',
  },
  {
    id: 'groom-lion',
    tab: 'grooming',
    title: 'Grooming Lengkap + Styling Potong Bulu',
    catPrice: 120000,
    dogPrice: 165000,
    duration: '90 menit',
    desc: 'Perapian area mata, telapak kaki, serta trim bulu rapi untuk bulu panjang atau kusut.',
  },
  {
    id: 'klinik-cek',
    tab: 'klinik',
    title: 'Pemeriksaan Umum & Konsultasi Dokter',
    catPrice: 75000,
    dogPrice: 85000,
    duration: '30 menit',
    desc: 'Cek suhu, jantung, gigi, telinga, dan rencana penanganan keluhan nafsu makan atau kulit.',
  },
  {
    id: 'klinik-vaksin',
    tab: 'klinik',
    title: 'Vaksinasi Rutin + Buku Vaksin Resmi',
    catPrice: 185000,
    dogPrice: 225000,
    duration: '30 menit',
    desc: 'Pengecekan kondisi sehat sebelum penyuntikan vaksin F3/F4 kucing atau DHPPi anjing.',
  },
  {
    id: 'klinik-steril',
    tab: 'klinik',
    title: 'Konsultasi & Jadwal Steril Terpantau',
    catPrice: 350000,
    dogPrice: 550000,
    duration: 'Observasi klinik',
    desc: 'Prosedur steril oleh dokter hewan berizin lengkap dengan obat pasca-tindakan dan panduan rawat.',
  },
  {
    id: 'hotel-std',
    tab: 'hotel',
    title: 'Pet Hotel Ruang AC (Update Foto Harian)',
    catPrice: 55000,
    dogPrice: 85000,
    duration: 'Per malam',
    desc: 'Kandang bersih terpisah, jadwal makan teratur, serta laporan foto dan video via WhatsApp.',
  },
  {
    id: 'hotel-vip',
    tab: 'hotel',
    title: 'Suite Privat + Playtime Terawasi',
    catPrice: 95000,
    dogPrice: 140000,
    duration: 'Per malam',
    desc: 'Ruang lebih luas untuk 1 - 2 anabul serumah lengkap dengan sesi bermain harian.',
  },
];

const slots = ['09:00', '10:30', '13:00', '15:00', '17:00'] as const;

export default function PetCareDemo() {
  const [searchParams] = useSearchParams();
  const [pet, setPet] = useState<PetKind>('kucing');
  const [tab, setTab] = useState<PetServiceTab>('grooming');
  const [selectedId, setSelectedId] = useState<string>('groom-basic');
  const [date, setDate] = useState<string>('2026-12-13');
  const [slot, setSlot] = useState<string>(slots[1]);
  const [petName, setPetName] = useState<string>('');
  const [ownerName, setOwnerName] = useState<string>('');
  const [err, setErr] = useState<string>('');
  const [ok, setOk] = useState<boolean>(false);

  useEffect(() => {
    document.title = 'Teras Paw | Demo Klinik Hewan, Pet Grooming & Pet Hotel | Web by Aga';
  }, []);

  const isShot = searchParams.get('shot') === '1';
  const headerTop = isShot ? 'top-0' : 'top-12';
  const items = petPackages.filter((p) => p.tab === tab);
  const current = items.find((p) => p.id === selectedId) ?? items[0]!;
  const price = pet === 'kucing' ? current.catPrice : current.dogPrice;

  const handleTab = (next: PetServiceTab) => {
    setTab(next);
    const first = petPackages.find((p) => p.tab === next);
    if (first) setSelectedId(first.id);
    setOk(false);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (ownerName.trim().length < 2 || petName.trim().length < 2) {
      setErr('Mohon isi nama pemilik dan nama anabul agar jadwal bisa dicatat.');
      setOk(false);
      return;
    }
    setErr('');
    setOk(true);
  };

  const waMessage = `Halo Teras Paw (Demo Klinik Hewan & Grooming),\n- Pemilik: ${
    ownerName.trim() || 'Pemilik Anabul'
  }\n- Hewan: ${pet === 'kucing' ? 'Kucing' : 'Anjing'} (${petName.trim() || '-'})\n- Layanan: ${
    current.title
  } (${formatRupiah(price)})\n- Jadwal: ${date} pukul ${slot} WIB`;

  return (
    <div className="min-h-[100dvh] overflow-x-clip bg-[#F4FAF8] font-sans text-[#102A27]">
      <DemoBar title="Teras Paw (Klinik Hewan, Pet Grooming & Pet Hotel)" />
      <DemoTopCallStrip config={demoConversion.petcare} />

      <header className={`sticky ${headerTop} z-40 border-b border-[#D2E6E1] bg-[#F4FAF8]/95 backdrop-blur-md`}>
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:gap-4 sm:px-8">
          <a href="#utama" className="inline-flex min-w-0 items-center gap-2 font-display text-base font-bold tracking-tight sm:gap-2.5 sm:text-lg">
            <span className="grid size-8 shrink-0 place-items-center rounded-2xl bg-[#0F766E] text-white sm:size-9">
              <PawPrint className="size-4 sm:size-5" aria-hidden="true" />
            </span>
            <span className="truncate">Teras Paw</span>
          </a>

          <nav aria-label="Navigasi Teras Paw" className="hidden items-center gap-7 text-sm font-semibold text-[#3C5C57] md:flex">
            <a href="#layanan" className="transition-base hover:text-[#0F766E]">
              Layanan &amp; Tarif
            </a>
            <a href="#booking" className="transition-base hover:text-[#0F766E]">
              Atur Jadwal
            </a>
          </nav>

          <a
            href="#booking"
            className="inline-flex min-h-9 shrink-0 items-center whitespace-nowrap rounded-full bg-[#0F766E] px-3.5 text-[11px] font-bold text-white transition-base hover:bg-[#0B5B55] active:scale-[0.98] sm:min-h-10 sm:px-5 sm:text-xs"
          >
            Booking Jadwal
          </a>
        </div>
      </header>

      <main>
        {/* Friendly Full-Viewport Editorial Showcase Hero (Warm Mint + Rounded Showcase) */}
        <section
          id="utama"
          className={`flex w-full items-center border-b border-[#D2E6E1] bg-[#EEF7F4] ${
            isShot ? 'min-h-[calc(100dvh-4rem)]' : 'min-h-[calc(100dvh-7rem)]'
          }`}
        >
          <div className="mx-auto grid w-full max-w-[1440px] items-center gap-10 px-4 py-12 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:py-14">
            <div className="lg:col-span-5">
              <p className="inline-flex rounded-full bg-white px-4 py-1.5 text-xs font-bold text-[#0F766E] shadow-soft">
                Demo Konsep: Klinik Hewan &amp; Grooming
              </p>
              <h1 className="font-bricolage mt-5 text-balance text-4xl font-bold leading-[1.06] tracking-[-0.03em] text-[#102A27] sm:text-5xl xl:text-[3.4rem]">
                Anabul bau, bulu kusut, atau perlu dicek dokter? Slot tersedia hari ini.
              </h1>
              <p className="mt-4 max-w-[44ch] text-base leading-relaxed text-[#3C5C57]">
                Pilih paket grooming, vaksin, atau pet hotel sesuai jenis anabul, lalu jadwalkan kunjungan langsung via WhatsApp.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#layanan"
                  className="inline-flex min-h-12 items-center whitespace-nowrap rounded-full bg-[#0F766E] px-7 text-sm font-bold text-white transition-base hover:bg-[#0B5B55] active:scale-[0.98]"
                >
                  Booking Jadwal Anabul
                </a>
                <div
                  role="group"
                  aria-label="Pilih jenis anabul di hero"
                  className="inline-flex rounded-full border border-[#BBD8D2] bg-white p-1"
                >
                  {(['kucing', 'anjing'] as const).map((k) => (
                    <button
                      key={k}
                      type="button"
                      onClick={() => setPet(k)}
                      className={`min-h-10 rounded-full px-4 text-xs font-bold capitalize transition-base ${
                        pet === k ? 'bg-[#0F766E] text-white' : 'text-[#3C5C57] hover:text-[#102A27]'
                      }`}
                    >
                      {k}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-[2rem] border-4 border-white bg-white shadow-float">
                <img
                  src="/images/demos/petcare/hero.webp"
                  alt="Groomer Teras Paw menyisir kucing sehat di ruang perawatan hewan yang bersih dan terang"
                  width={1344}
                  height={756}
                  loading="eager"
                  fetchPriority="high"
                  className="aspect-[16/10] w-full object-cover lg:h-[68vh] lg:max-h-[620px] lg:aspect-auto"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Pet Type + Service Picker + Booking */}
        <section id="layanan" className="bg-white py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-xl">
                <h2 className="font-display text-3xl font-bold tracking-[-0.025em] text-[#102A27] sm:text-4xl">
                  Pilih Jenis Hewan &amp; Paket Perawatan
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#3C5C57] sm:text-base">
                  Tarif otomatis menyesuaikan kucing atau anjing agar pemilik langsung melihat rincian sebelum berkunjung.
                </p>
              </div>

              <div
                role="group"
                aria-label="Pilih jenis hewan"
                className="inline-flex self-start rounded-full border border-[#CBE2DC] bg-[#F4FAF8] p-1"
              >
                {(['kucing', 'anjing'] as const).map((k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setPet(k)}
                    className={`min-h-9 rounded-full px-5 text-xs font-bold capitalize transition-base ${
                      pet === k ? 'bg-[#0F766E] text-white' : 'text-[#3C5C57] hover:text-[#102A27]'
                    }`}
                  >
                    {k}
                  </button>
                ))}
              </div>
            </div>

            <div role="tablist" aria-label="Kategori layanan hewan" className="mt-6 flex flex-wrap gap-2.5">
              {(
                [
                  { id: 'grooming', label: 'Pet Grooming', Icon: PawPrint },
                  { id: 'klinik', label: 'Klinik & Vaksin', Icon: Stethoscope },
                  { id: 'hotel', label: 'Pet Hotel', Icon: Heart },
                ] as const
              ).map(({ id, label, Icon }) => {
                const active = id === tab;
                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleTab(id)}
                    className={`inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-full px-5 text-sm font-semibold transition-base active:scale-[0.98] ${
                      active
                        ? 'bg-[#0F766E] text-white'
                        : 'border border-[#CBE2DC] bg-[#F4FAF8] text-[#102A27] hover:border-[#0F766E]'
                    }`}
                  >
                    <Icon className="size-4" aria-hidden="true" />
                    {label}
                  </button>
                );
              })}
            </div>

            <div className="mt-8 grid gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-start">
              <div className="space-y-3">
                {items.map((item) => {
                  const active = item.id === current.id;
                  const itemPrice = pet === 'kucing' ? item.catPrice : item.dogPrice;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedId(item.id)}
                      className={`w-full rounded-2xl border p-5 text-left transition-base ${
                        active
                          ? 'border-[#0F766E] bg-[#EEF8F5] ring-2 ring-[#0F766E]/15'
                          : 'border-[#D2E6E1] bg-white hover:border-[#7BB5AC]'
                      }`}
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="font-display text-lg font-bold text-[#102A27]">{item.title}</span>
                        <span className="text-base font-bold text-[#0F766E] tabular-nums">
                          {formatRupiah(itemPrice)}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#3C5C57]">{item.desc}</p>
                      <p className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F766E]">
                        <Clock className="size-4" aria-hidden="true" />
                        {item.duration}
                      </p>
                    </button>
                  );
                })}
              </div>

              <form
                id="booking"
                onSubmit={handleSubmit}
                noValidate
                className="rounded-2xl border border-[#D2E6E1] bg-[#F4FAF8] p-6 sm:p-7"
              >
                <h3 className="font-display text-xl font-bold text-[#102A27]">Jadwal Kunjungan Anabul</h3>

                <div className="mt-5 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="pt-owner" className="block text-xs font-semibold text-[#102A27]">
                        Nama Pemilik
                      </label>
                      <input
                        id="pt-owner"
                        type="text"
                        value={ownerName}
                        onChange={(e) => {
                          setOwnerName(e.target.value);
                          setOk(false);
                        }}
                        placeholder="Contoh: Kak Clara"
                        className="mt-1.5 w-full rounded-2xl border border-[#BBD8D2] bg-white px-3.5 py-2.5 text-sm text-[#102A27] placeholder:text-[#5B7671]"
                      />
                    </div>
                    <div>
                      <label htmlFor="pt-pet" className="block text-xs font-semibold text-[#102A27]">
                        Nama &amp; Ras Hewan
                      </label>
                      <input
                        id="pt-pet"
                        type="text"
                        value={petName}
                        onChange={(e) => {
                          setPetName(e.target.value);
                          setOk(false);
                        }}
                        placeholder="Contoh: Mochi (Persia)"
                        className="mt-1.5 w-full rounded-2xl border border-[#BBD8D2] bg-white px-3.5 py-2.5 text-sm text-[#102A27] placeholder:text-[#5B7671]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="pt-date" className="block text-xs font-semibold text-[#102A27]">
                      Tanggal Kunjungan
                    </label>
                    <input
                      id="pt-date"
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="mt-1.5 w-full rounded-2xl border border-[#BBD8D2] bg-white px-3.5 py-2.5 text-sm text-[#102A27]"
                    />
                  </div>

                  <div>
                    <span className="block text-xs font-semibold text-[#102A27]">Pilih Jam Kunjungan (WIB)</span>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {slots.map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setSlot(s)}
                          className={`min-h-10 rounded-full border px-4 text-xs font-bold tabular-nums transition-base ${
                            s === slot
                              ? 'border-[#0F766E] bg-[#0F766E] text-white'
                              : 'border-[#BBD8D2] bg-white text-[#102A27] hover:border-[#0F766E]'
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>

                  {err && (
                    <p role="alert" className="rounded-2xl border border-[#FCA5A5] bg-[#FEF2F2] px-3.5 py-2.5 text-xs font-semibold text-[#991B1B]">
                      {err}
                    </p>
                  )}

                  {ok && (
                    <p className="flex items-center gap-2 rounded-2xl border border-[#A7F3D0] bg-[#ECFDF5] px-3.5 py-2.5 text-xs font-semibold text-[#065F46]">
                      <CheckCircle className="size-4 shrink-0" aria-hidden="true" />
                      Data lengkap. Klik Booking Jadwal untuk melihat format chat ke klinik.
                    </p>
                  )}

                  <div className="flex items-baseline justify-between border-t border-[#D2E6E1] pt-4">
                    <div>
                      <p className="text-xs font-semibold text-[#3C5C57]">
                        Paket {pet === 'kucing' ? 'Kucing' : 'Anjing'}
                      </p>
                      <p className="text-xs text-[#3C5C57]">{current.title}</p>
                    </div>
                    <p className="font-display text-2xl font-bold text-[#0F766E] tabular-nums">
                      {formatRupiah(price)}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    <button
                      type="submit"
                      className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#BBD8D2] bg-white px-5 text-xs font-bold text-[#102A27] hover:border-[#0F766E] active:scale-[0.98]"
                    >
                      Cek Data
                    </button>
                    <WhatsAppLink
                      previewOnEmpty
                      message={waMessage}
                      className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#0F766E] px-5 text-xs font-bold text-white transition-base hover:bg-[#0B5B55] active:scale-[0.98]"
                    >
                      <WhatsappLogo className="size-4" aria-hidden="true" />
                      Booking Jadwal
                    </WhatsAppLink>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>

      <DemoProofSection config={demoConversion.petcare} />

      <footer className="border-t border-[#D2E6E1] bg-[#E8F4F1] py-8 text-xs text-[#3C5C57]">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p className="inline-flex items-center gap-1.5 font-semibold text-[#102A27]">
            <MapPin className="size-4 text-[#0F766E]" aria-hidden="true" />
            Teras Paw · Senin - Minggu 09.00 - 19.00 WIB
          </p>
          <p>Contoh konsep website klinik hewan &amp; pet grooming oleh Web by Aga.</p>
        </div>
      </footer>
    </div>
  );
}
