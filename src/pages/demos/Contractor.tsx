import { Calculator, CheckCircle, ClipboardText, Hammer, HardHat, List, Ruler, ShieldCheck, X } from '@phosphor-icons/react';
import { useEffect, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { DemoBar } from '../../components/ui/DemoBar';
import { DemoProofSection, DemoTopCallStrip } from '../../components/ui/DemoConversionKit';
import { demoConversion } from '../../data/demoConversion';
import { formatRupiah } from '../../data/pricing';
import { useDisclosure } from '../../hooks/useDisclosure';

type WorkFilter = 'Semua' | 'Struktur' | 'Fasad' | 'Koordinasi';

const workFilters: readonly WorkFilter[] = ['Semua', 'Struktur', 'Fasad', 'Koordinasi'];

const capabilities = [
  {
    icon: HardHat,
    code: '01 / STRUKTUR',
    title: 'Bangun Rumah Baru',
    desc: 'Pengerjaan pondasi, beton bertulang, pasangan dinding, rangka atap baja ringan, hingga finishing siap huni.',
  },
  {
    icon: Hammer,
    code: '02 / RENOVASI',
    title: 'Renovasi Menyeluruh',
    desc: 'Perluasan ruang, tambah lantai, perbaikan dak bocor, ganti fasad, serta penataan ulang layout bangunan.',
  },
  {
    icon: Ruler,
    code: '03 / KOMERSIAL',
    title: 'Ruko, Kantor & Kafe',
    desc: 'Pemasangan plafon gypsum, partisi ruang kerja, lantai granit, kelistrikan 3 fase, dan pengecatan komersial.',
  },
  {
    icon: ClipboardText,
    code: '04 / RAB TERBUKA',
    title: 'Pengawasan & Spesifikasi',
    desc: 'Rincian spesifikasi merek material disepakati tertulis sebelum pengerjaan di lapangan dimulai.',
  },
];

const showcase = [
  {
    title: 'Konstruksi Rumah 2 Lantai',
    tag: 'Struktur' as const,
    spec: 'Beton K-250 | Besi SNI 13 mm | 185 m2',
    image: '/images/demos/contractor/hero.webp',
    alt: 'Pekerja konstruksi dengan helm pengaman mengerjakan rumah dua lantai',
  },
  {
    title: 'Fasad Rumah Pasca Renovasi',
    tag: 'Fasad' as const,
    spec: 'Kisi aluminium motif kayu | Cat weatherproof | 140 m2',
    image: '/images/demos/contractor/renovation.webp',
    alt: 'Fasad rumah modern dua lantai yang bersih setelah selesai direnovasi',
  },
  {
    title: 'Koordinasi Gambar Kerja',
    tag: 'Koordinasi' as const,
    spec: 'Audit progres mingguan | Checklist mandor & pengawas',
    image: '/images/demos/contractor/team.webp',
    alt: 'Insinyur proyek dan mandor memeriksa gambar kerja di meja lokasi proyek',
  },
];

const stages = [
  'Survei kondisi lahan dan pengukuran lapangan',
  'Penyusunan gambar kerja serta rincian RAB tertulis',
  'Penjadwalan tenaga tukang dan pengadaan material',
  'Laporan progres mingguan hingga serah terima kunci',
];

const rates = {
  'Bangun Baru dari Nol': { Standar: 3800000, Menengah: 4700000, Premium: 5900000 },
  'Renovasi Rumah': { Standar: 2600000, Menengah: 3400000, Premium: 4400000 },
  'Renovasi Ruko / Kantor': { Standar: 2900000, Menengah: 3750000, Premium: 4800000 },
} as const;

type SimWork = keyof typeof rates;
type SimTier = keyof (typeof rates)['Bangun Baru dari Nol'];

export default function Contractor() {
  const [searchParams] = useSearchParams();
  const menu = useDisclosure();
  const [simWork, setSimWork] = useState<SimWork>('Bangun Baru dari Nol');
  const [simTier, setSimTier] = useState<SimTier>('Menengah');
  const [simFloors, setSimFloors] = useState<1 | 2>(2);
  const [simArea, setSimArea] = useState(110);
  const [docFilter, setDocFilter] = useState<WorkFilter>('Semua');

  const [ownerName, setOwnerName] = useState('');
  const [workType, setWorkType] = useState('Renovasi Rumah');
  const [area, setArea] = useState('');
  const [location, setLocation] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    document.title = 'Pilar Karya Konstruksi | Demo Kontraktor & Simulasi RAB';
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute(
        'content',
        'Demo website kontraktor bangunan bergaya blueprint industrial dengan kalkulator simulasi RAB, rincian struktur, dan jadwal survei.'
      );
  }, []);

  const isShot = searchParams.get('shot') === '1';
  const headerTop = isShot ? 'top-0' : 'top-12';
  const floorFactor = simFloors === 2 ? 1.08 : 1;
  const ratePerSqm = Math.round(rates[simWork][simTier] * floorFactor);
  const estimatedTotal = ratePerSqm * simArea;
  const estMonths = Math.max(2, Math.round(simArea / (simWork === 'Bangun Baru dari Nol' ? 28 : 42)) + (simFloors === 2 ? 1 : 0));

  const visibleShowcase = docFilter === 'Semua' ? showcase : showcase.filter((s) => s.tag === docFilter);

  function applySimulation() {
    setWorkType(simWork);
    setArea(String(simArea));
    setSent(false);
    document.getElementById('estimasi')?.scrollIntoView({ behavior: 'smooth' });
  }

  function handleEstimate(e: FormEvent) {
    e.preventDefault();
    if (!ownerName.trim() || !area.trim() || !location.trim()) {
      setError('Mohon isi nama, perkiraan luas bangunan (m2), dan lokasi proyek.');
      return;
    }
    setError('');
    setSent(true);
  }

  return (
    <div className="min-h-[100dvh] overflow-x-clip bg-white font-sans text-[#14181D]">
      <DemoBar title="Pilar Karya Konstruksi (Kontraktor & Jasa Profesional)" />
      <DemoTopCallStrip config={demoConversion.contractor} />

      <header className={`sticky ${headerTop} z-40 border-b-2 border-[#14181D] bg-white`}>
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-8">
          <a href="#utama" className="font-archivo text-lg font-extrabold uppercase tracking-[0.04em]">
            Pilar Karya
          </a>

          <nav aria-label="Navigasi Pilar Karya" className="hidden md:block">
            <ul className="flex items-center gap-7 text-xs font-bold uppercase tracking-[0.08em] text-[#4B5563]">
              <li><a href="#layanan" className="transition-base hover:text-[#14181D]">Layanan</a></li>
              <li><a href="#simulasi" className="transition-base hover:text-[#14181D]">Kalkulator RAB</a></li>
              <li><a href="#hasil" className="transition-base hover:text-[#14181D]">Dokumentasi</a></li>
              <li><a href="#estimasi" className="transition-base hover:text-[#14181D]">Survei</a></li>
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#estimasi"
              className="hidden min-h-10 items-center whitespace-nowrap rounded-md bg-[#F5B700] px-5 text-xs font-extrabold uppercase tracking-[0.06em] text-[#14181D] transition-base hover:bg-[#e0a800] md:inline-flex"
            >
              Jadwal Survei
            </a>
            <button
              type="button"
              onClick={menu.toggle}
              aria-expanded={menu.open}
              aria-label={menu.open ? 'Tutup menu Pilar Karya' : 'Buka menu Pilar Karya'}
              className="grid size-10 place-items-center rounded-md border-2 border-[#14181D]/20 md:hidden"
            >
              {menu.open ? <X className="size-5" /> : <List className="size-5" />}
            </button>
          </div>
        </div>

        {menu.open && (
          <nav aria-label="Menu mobile Pilar Karya" className="border-t border-[#14181D]/15 bg-white px-4 py-4 md:hidden">
            <ul className="space-y-2 text-sm font-bold uppercase tracking-[0.06em]">
              <li><a href="#layanan" onClick={menu.close} className="block py-2">Layanan</a></li>
              <li><a href="#simulasi" onClick={menu.close} className="block py-2">Kalkulator RAB</a></li>
              <li><a href="#hasil" onClick={menu.close} className="block py-2">Dokumentasi</a></li>
              <li><a href="#estimasi" onClick={menu.close} className="block py-2">Jadwal Survei</a></li>
            </ul>
          </nav>
        )}
      </header>

      <main>
        {/* Architectural Structural Spec Header + Widescreen 21:9 Construction Canvas (NO 50/50 split) */}
        <section
          id="utama"
          className={`flex w-full flex-col justify-between border-b-2 border-[#14181D] bg-[#F7F8FA] text-[#14181D] ${
            isShot ? 'min-h-[calc(100dvh-4rem)]' : 'min-h-[calc(100dvh-7rem)]'
          }`}
        >
          <div className="mx-auto w-full max-w-[1440px] px-4 pb-8 pt-8 sm:px-8 lg:pb-10 lg:pt-10">
            <div className="grid border-y-2 border-[#14181D] bg-white text-xs sm:grid-cols-3">
              <div className="border-b border-[#14181D]/15 px-4 py-3 sm:border-b-0 sm:border-r">
                <span className="font-extrabold uppercase tracking-wider text-[#14181D]">01 / Garansi:</span>{' '}
                <span className="text-[#4B5563]">Pemeliharaan struktur &amp; kebocoran</span>
              </div>
              <div className="border-b border-[#14181D]/15 px-4 py-3 sm:border-b-0 sm:border-r">
                <span className="font-extrabold uppercase tracking-wider text-[#14181D]">02 / Kontrak RAB:</span>{' '}
                <span className="text-[#4B5563]">Spesifikasi material tertulis</span>
              </div>
              <div className="px-4 py-3">
                <span className="font-extrabold uppercase tracking-wider text-[#14181D]">03 / Pelaporan:</span>{' '}
                <span className="text-[#4B5563]">Foto progres tiap minggu</span>
              </div>
            </div>

            <div className="mt-7 grid gap-6 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <span className="inline-block border border-[#14181D] bg-[#F5B700] px-3 py-1 text-xs font-extrabold uppercase tracking-[0.12em] text-[#14181D]">
                  Demo Konsep: Kontraktor Sipil &amp; Renovasi
                </span>
                <h1 className="mt-4 font-archivo text-balance text-4xl font-extrabold uppercase leading-[1.02] tracking-tight text-[#14181D] sm:text-5xl xl:text-[3.6rem]">
                  Takut Renovasi Molor &amp; Biaya Bengkak? RAB Terbuka, Jadwal Jelas.
                </h1>
              </div>

              <div className="lg:col-span-4">
                <p className="text-sm leading-relaxed text-[#4B5563]">
                  Pembangunan rumah tinggal, renovasi ruko, dan pekerjaan sipil dengan pengawasan lapangan serta laporan mingguan.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href="#simulasi"
                    className="inline-flex min-h-12 items-center gap-2 whitespace-nowrap rounded-sm bg-[#14181D] px-6 text-sm font-extrabold uppercase tracking-wider text-[#F5B700] transition-base hover:bg-[#262d36]"
                  >
                    <Calculator className="size-4" aria-hidden="true" />
                    Hitung RAB Awal
                  </a>
                  <a
                    href="#hasil"
                    className="inline-flex min-h-12 items-center whitespace-nowrap rounded-sm border-2 border-[#14181D] bg-white px-5 text-sm font-bold uppercase tracking-wider text-[#14181D] transition-base hover:bg-[#14181D] hover:text-white"
                  >
                    Lihat Pekerjaan
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="relative min-h-[260px] w-full flex-1 overflow-hidden border-t-2 border-[#14181D] bg-[#14181D]">
            <img
              src="/images/demos/contractor/hero.webp"
              alt="Tim konstruksi Pilar Karya mengerjakan proyek bangunan dua lantai"
              width={1376}
              height={768}
              loading="eager"
              fetchPriority="high"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
            <div className="absolute bottom-4 left-4 right-4 flex items-center gap-2.5 border border-white/20 bg-[#14181D]/90 px-4 py-2.5 text-xs font-medium text-white sm:left-8 sm:right-auto">
              <ShieldCheck className="size-4 shrink-0 text-[#F5B700]" aria-hidden="true" />
              <span>Termin pembayaran bertahap sesuai progres lapangan</span>
            </div>
          </div>
        </section>

        {/* Utilitarian 2x2 Capabilities Grid */}
        <section id="layanan" className="mx-auto max-w-7xl px-4 py-16 sm:px-8 sm:py-24">
          <h2 className="font-archivo text-3xl font-extrabold uppercase tracking-tight sm:text-4xl">Bidang Pekerjaan</h2>
          <div className="mt-8 grid border-l border-t border-[#14181D]/20 sm:grid-cols-2">
            {capabilities.map((cap) => {
              const Icon = cap.icon;
              return (
                <article key={cap.title} className="border-b border-r border-[#14181D]/20 bg-[#F8F9FA] p-6 sm:p-8">
                  <div className="flex items-center justify-between">
                    <span className="grid size-10 place-items-center rounded-md bg-[#14181D] text-[#F5B700]">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-extrabold tracking-[0.12em] text-[#4B5563]">{cap.code}</span>
                  </div>
                  <h3 className="mt-5 font-archivo text-xl font-bold">{cap.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">{cap.desc}</p>
                </article>
              );
            })}
          </div>
        </section>

        {/* Enhanced Interactive RAB Calculator */}
        <section id="simulasi" className="border-y-2 border-[#14181D] bg-[#14181D] py-16 text-white sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div className="space-y-6">
              <div>
                <h2 className="font-archivo text-3xl font-extrabold uppercase tracking-tight">Kalkulator Simulasi RAB</h2>
                <p className="mt-2 text-sm text-white/75">
                  Perkiraan indikatif anggaran, proporsi komponen, dan durasi sebelum survei lapangan.
                </p>
              </div>

              <div className="space-y-5">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#F5B700]">Jenis Pekerjaan</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {(Object.keys(rates) as SimWork[]).map((w) => (
                      <button
                        key={w}
                        type="button"
                        onClick={() => setSimWork(w)}
                        className={`min-h-10 rounded-md px-3.5 text-xs font-bold uppercase tracking-[0.04em] transition-base sm:text-sm ${
                          simWork === w
                            ? 'bg-[#F5B700] text-[#14181D]'
                            : 'border border-white/20 text-white hover:bg-white/10'
                        }`}
                      >
                        {w}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#F5B700]">Jumlah Lantai</p>
                    <div className="mt-2 flex gap-2">
                      {([1, 2] as const).map((fl) => (
                        <button
                          key={fl}
                          type="button"
                          onClick={() => setSimFloors(fl)}
                          className={`min-h-10 flex-1 rounded-md px-3 text-sm font-bold transition-base ${
                            simFloors === fl
                              ? 'bg-[#F5B700] text-[#14181D]'
                              : 'border border-white/20 text-white hover:bg-white/10'
                          }`}
                        >
                          {fl} Lantai
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#F5B700]">Kelas Material</p>
                    <div className="mt-2 flex gap-2">
                      {(['Standar', 'Menengah', 'Premium'] as const).map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setSimTier(t)}
                          className={`min-h-10 flex-1 rounded-md px-2 text-xs font-bold transition-base sm:text-sm ${
                            simTier === t
                              ? 'bg-[#F5B700] text-[#14181D]'
                              : 'border border-white/20 text-white hover:bg-white/10'
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-sm font-semibold">
                    <label htmlFor="sim-area">Perkiraan Luas Bangunan</label>
                    <span className="tabular-nums text-[#F5B700]">{simArea} m2</span>
                  </div>
                  <input
                    id="sim-area"
                    type="range"
                    min={36}
                    max={300}
                    step={6}
                    value={simArea}
                    onChange={(e) => setSimArea(Number(e.target.value))}
                    className="mt-2 w-full accent-[#F5B700]"
                  />
                </div>
              </div>
            </div>

            <div className="rounded-md bg-white p-6 text-[#14181D] sm:p-8">
              <div className="flex items-baseline justify-between gap-2">
                <p className="text-xs font-bold uppercase tracking-wider text-[#4B5563]">Perkiraan Indikatif</p>
                <span className="rounded-sm bg-[#F1F3F5] px-2.5 py-1 text-xs font-bold text-[#14181D]">
                  Estimasi {estMonths} bulan
                </span>
              </div>
              <p className="mt-3 font-archivo text-3xl font-extrabold tracking-tight tabular-nums sm:text-4xl">
                {formatRupiah(estimatedTotal)}
              </p>
              <p className="mt-1.5 text-sm text-[#4B5563]">
                Acuan {formatRupiah(ratePerSqm)}/m2 ({simWork}, {simFloors} lantai, kelas {simTier}).
              </p>

              <dl className="mt-5 grid grid-cols-1 gap-2.5 border-y border-[#14181D]/12 py-4 text-xs sm:grid-cols-3 sm:gap-2">
                <div>
                  <dt className="text-[#4B5563]">Struktur (40%)</dt>
                  <dd className="mt-1 font-bold tabular-nums">{formatRupiah(Math.round(estimatedTotal * 0.4))}</dd>
                </div>
                <div>
                  <dt className="text-[#4B5563]">Finishing (45%)</dt>
                  <dd className="mt-1 font-bold tabular-nums">{formatRupiah(Math.round(estimatedTotal * 0.45))}</dd>
                </div>
                <div>
                  <dt className="text-[#4B5563]">MEP (15%)</dt>
                  <dd className="mt-1 font-bold tabular-nums">{formatRupiah(Math.round(estimatedTotal * 0.15))}</dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={applySimulation}
                className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-md bg-[#14181D] px-6 text-sm font-bold text-[#F5B700] transition-base hover:bg-[#262d36]"
              >
                Bawa ke Form Survei
              </button>
            </div>
          </div>
        </section>

        {/* Filterable Project Documentation + SOP */}
        <section id="hasil" className="bg-[#F1F3F5] py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <h2 className="font-archivo text-3xl font-extrabold uppercase tracking-tight sm:text-4xl">
                Dokumentasi Pekerjaan
              </h2>
              <div role="tablist" aria-label="Filter tahap pekerjaan" className="flex flex-wrap gap-2">
                {workFilters.map((wf) => (
                  <button
                    key={wf}
                    type="button"
                    role="tab"
                    aria-selected={docFilter === wf}
                    onClick={() => setDocFilter(wf)}
                    className={`min-h-10 rounded-md px-4 text-xs font-bold uppercase tracking-[0.06em] transition-base ${
                      docFilter === wf
                        ? 'bg-[#14181D] text-[#F5B700]'
                        : 'border border-[#14181D]/20 bg-white text-[#14181D] hover:bg-[#F5B700]/20'
                    }`}
                  >
                    {wf}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {visibleShowcase.map((item) => (
                <article key={item.title} className="overflow-hidden rounded-md border border-[#14181D]/15 bg-white">
                  <img
                    src={item.image}
                    alt={item.alt}
                    width={1100}
                    height={821}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <div className="p-5">
                    <span className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#4B5563]">
                      {item.tag}
                    </span>
                    <h3 className="mt-1 font-archivo text-lg font-bold">{item.title}</h3>
                    <p className="mt-1.5 text-xs font-medium text-[#4B5563]">{item.spec}</p>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-10 rounded-md border border-[#14181D]/15 bg-white p-6 sm:p-8">
              <h3 className="font-archivo text-lg font-bold uppercase">Standar Alur Kerja Lapangan</h3>
              <ol className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {stages.map((st, idx) => (
                  <li key={st} className="flex gap-3 text-sm leading-relaxed text-[#4B5563]">
                    <span className="grid size-7 shrink-0 place-items-center rounded-sm bg-[#F5B700] font-bold text-[#14181D]">
                      {idx + 1}
                    </span>
                    <span>{st}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* Survey Form */}
        <section id="estimasi" className="mx-auto max-w-4xl px-4 py-16 sm:px-8 sm:py-24">
          <div className="rounded-md border-2 border-[#14181D] bg-white p-6 shadow-soft sm:p-10">
            <h2 className="font-archivo text-2xl font-extrabold uppercase tracking-tight sm:text-3xl">
              Minta Jadwal Survei & RAB
            </h2>
            <p className="mt-2 text-sm text-[#4B5563]">
              Sampaikan perkiraan luas dan lokasi bangunan agar tim teknis menyiapkan agenda survei.
            </p>

            {sent ? (
              <div className="mt-6 space-y-4 rounded-md bg-[#F1F3F5] p-6">
                <div className="flex items-center gap-2 font-bold text-[#14181D]">
                  <CheckCircle className="size-5 text-[#14181D]" aria-hidden="true" />
                  <span>Permintaan Survei Tercatat</span>
                </div>
                <p className="text-sm text-[#4B5563]">
                  Halo <strong className="text-[#14181D]">{ownerName}</strong>, kebutuhan{' '}
                  <strong className="text-[#14181D]">{workType}</strong> seluas{' '}
                  <strong className="text-[#14181D]">{area} m2</strong> di{' '}
                  <strong className="text-[#14181D]">{location}</strong> siap ditindaklanjuti (simulasi demo).
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setOwnerName('');
                    setArea('');
                    setLocation('');
                  }}
                  className="inline-flex min-h-10 items-center rounded-md border border-[#14181D]/25 bg-white px-4 text-sm font-semibold"
                >
                  Buat Estimasi Lain
                </button>
              </div>
            ) : (
              <form onSubmit={handleEstimate} className="mt-6 space-y-4" noValidate>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="ct-name" className="block text-sm font-semibold">
                      Nama Pemilik / PIC
                    </label>
                    <input
                      id="ct-name"
                      type="text"
                      value={ownerName}
                      onChange={(e) => setOwnerName(e.target.value)}
                      placeholder="Contoh: Budi Santoso"
                      className="mt-1.5 min-h-11 w-full rounded-md border border-[#14181D]/25 px-3.5 text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="ct-work" className="block text-sm font-semibold">
                      Jenis Pekerjaan
                    </label>
                    <select
                      id="ct-work"
                      value={workType}
                      onChange={(e) => setWorkType(e.target.value)}
                      className="mt-1.5 min-h-11 w-full rounded-md border border-[#14181D]/25 px-3 text-sm"
                    >
                      <option>Renovasi Rumah</option>
                      <option>Bangun Baru dari Nol</option>
                      <option>Renovasi Ruko / Kantor</option>
                    </select>
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="ct-area" className="block text-sm font-semibold">
                      Perkiraan Luas (m2)
                    </label>
                    <input
                      id="ct-area"
                      type="number"
                      min={1}
                      value={area}
                      onChange={(e) => setArea(e.target.value)}
                      placeholder="Contoh: 120"
                      className="mt-1.5 min-h-11 w-full rounded-md border border-[#14181D]/25 px-3.5 text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="ct-loc" className="block text-sm font-semibold">
                      Kecamatan / Kota
                    </label>
                    <input
                      id="ct-loc"
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="Contoh: Bekasi Selatan"
                      className="mt-1.5 min-h-11 w-full rounded-md border border-[#14181D]/25 px-3.5 text-sm"
                    />
                  </div>
                </div>
                {error && <p className="text-sm font-semibold text-red-700">{error}</p>}
                <button
                  type="submit"
                  className="inline-flex min-h-12 w-full items-center justify-center rounded-md bg-[#14181D] px-6 text-sm font-bold text-[#F5B700] transition-base hover:bg-[#262d36]"
                >
                  Kirim Permintaan Survei
                </button>
              </form>
            )}
          </div>
        </section>
      </main>

      <DemoProofSection config={demoConversion.contractor} />

      <footer className="bg-[#14181D] py-8 text-sm text-white/70">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 sm:flex-row sm:justify-between sm:px-8">
          <p className="font-archivo font-bold uppercase text-white">Pilar Karya Konstruksi</p>
          <p>Konsep website demo oleh Web by Aga</p>
        </div>
      </footer>
    </div>
  );
}
