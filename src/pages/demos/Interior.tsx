import { ArrowUpRight, Calculator, CheckCircle, Compass, Stack, List, Sun, X } from '@phosphor-icons/react';
import { useEffect, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { DemoBar } from '../../components/ui/DemoBar';
import { DemoProofSection, DemoTopCallStrip } from '../../components/ui/DemoConversionKit';
import { demoConversion } from '../../data/demoConversion';
import { formatRupiah } from '../../data/pricing';
import { useDisclosure } from '../../hooks/useDisclosure';

type RoomFilter = 'Semua' | 'Ruang Keluarga' | 'Dapur' | 'Kamar Tidur';

const filters: readonly RoomFilter[] = ['Semua', 'Ruang Keluarga', 'Dapur', 'Kamar Tidur'];

interface StudioProject {
  id: string;
  title: string;
  category: Exclude<RoomFilter, 'Semua'>;
  location: string;
  year: string;
  area: string;
  material: string;
  lighting: string;
  detail: string;
  image: string;
  alt: string;
}

const projects: readonly StudioProject[] = [
  {
    id: 'paviliun-kemang',
    title: 'Paviliun Kemang',
    category: 'Ruang Keluarga',
    location: 'Jakarta Selatan',
    year: '2025',
    area: '48 m2 ruang hidup terbuka',
    material: 'Jati solid, lantai teraso pucat, bukaan kaca penuh ke taman',
    lighting: 'Ventilasi silang utara-selatan dengan teritis atap 1.4 meter',
    detail:
      'Dirancang untuk menyatukan ruang duduk keluarga dengan taman belakang tanpa batas visual, menjaga suhu ruang tetap sejuk sepanjang siang.',
    image: '/images/demos/interior/hero.webp',
    alt: 'Ruang keluarga tropis modern dengan plafon tinggi berlapis kayu jati dan pintu kaca menuju taman',
  },
  {
    id: 'dapur-dago',
    title: 'Rumah Dago Pakar',
    category: 'Dapur',
    location: 'Bandung',
    year: '2025',
    area: '26 m2 dapur dan area makan',
    material: 'Meja pulau travertine, kabinet jati hangat, pencahayaan taman alami',
    lighting: 'Lampu gantung hangat 2700K dipadu bukaan jendela samping',
    detail:
      'Meja pulau tunggal menjadi titik kumpul keluarga sekaligus area persiapan masak dengan penyimpanan tersembunyi di seluruh dinding.',
    image: '/images/demos/interior/kitchen.webp',
    alt: 'Dapur minimalis modern dengan meja batu travertine dan kabinet kayu hangat',
  },
  {
    id: 'kamar-ubud',
    title: 'Residen Sayan',
    category: 'Kamar Tidur',
    location: 'Gianyar, Bali',
    year: '2026',
    area: '32 m2 kamar utama',
    material: 'Sandaran anyaman rotan, linen katun alami, tirai tipis pagi hari',
    lighting: 'Cahaya pagi tersaring tirai ganda dengan lampu baca tanam',
    detail:
      'Komposisi warna netral dan tekstur rotan alami mengurangi silau siang hari serta menciptakan suasana istirahat yang tenang.',
    image: '/images/demos/interior/bedroom.webp',
    alt: 'Kamar tidur tenang dengan tempat tidur linen dan sandaran rotan terkena cahaya pagi',
  },
];

const materialSpecs = [
  {
    id: 'jati',
    name: 'Jati Solid Oven',
    swatch: '#7B5836',
    finish: 'Matte oil natural, pori terbuka',
    care: 'Lap lembap rutin, poles ulang wax tiap 18 bulan',
    bestFor: 'Plafon kisi, kusen bukaan lebar, dan kabinet dapur kering',
  },
  {
    id: 'teraso',
    name: 'Teraso Pucat',
    swatch: '#D8DDD7',
    finish: 'Honed matte anti-licin, nat tipis 1.5 mm',
    care: 'Pel pH netral tanpa pembersih asam kuat',
    bestFor: 'Lantai ruang keluarga, teras semi-outdoor, dan meja pantry',
  },
  {
    id: 'andesit',
    name: 'Batu Andesit Bakar',
    swatch: '#4C5652',
    finish: 'Permukaan bertekstur tahan hujan tropis',
    care: 'Coating anti-lumut transparan tiap 2 tahun',
    bestFor: 'Dinding taman dalam, foyer masuk, dan area basah',
  },
  {
    id: 'linen',
    name: 'Linen & Rotan Alami',
    swatch: '#C5B89E',
    finish: 'Anyaman rapat tanpa pernis mengilap',
    care: 'Vakum berkala dan sirkulasi udara kering',
    bestFor: 'Tirai saring cahaya, panel sandaran kamar, dan kursi santai',
  },
] as const;

const designRates = {
  'Rumah Tinggal': { rate: 185000, weeks: 5 },
  'Kafe & Komersial': { rate: 225000, weeks: 6 },
  'Renovasi Dapur / Kamar': { rate: 160000, weeks: 3 },
} as const;

type DesignScope = keyof typeof designRates;

const approaches = [
  {
    step: '01',
    title: 'Survei & Audit Cahaya',
    detail: 'Mengukur arah matahari, sirkulasi udara silang, dan kebutuhan aktivitas penghuni sebelum menggambar denah.',
  },
  {
    step: '02',
    title: 'Konsep 3D & Gambar Kerja',
    detail: 'Pemilihan material tahan lembap lengkap dengan gambar teknis potong, titik lampu, dan daftar material.',
  },
  {
    step: '03',
    title: 'Supervisi Lapangan',
    detail: 'Pengawasan berkala selama pengerjaan agar proporsi ruang, sambungan kayu, dan pencahayaan tetap presisi.',
  },
];

export default function Interior() {
  const [searchParams] = useSearchParams();
  const menu = useDisclosure();
  const [activeFilter, setActiveFilter] = useState<RoomFilter>('Semua');
  const [activeMat, setActiveMat] = useState<(typeof materialSpecs)[number]['id']>('jati');
  const [calcScope, setCalcScope] = useState<DesignScope>('Rumah Tinggal');
  const [calcArea, setCalcArea] = useState(65);
  const [selectedProject, setSelectedProject] = useState<StudioProject | null>(null);

  const [name, setName] = useState('');
  const [roomType, setRoomType] = useState('Renovasi Interior Rumah');
  const [city, setCity] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState<{ name: string; roomType: string; city: string } | null>(null);

  useEffect(() => {
    document.title = 'Ruang Teduh Studio | Demo Arsitektur & Interior Tropis';
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute(
        'content',
        'Demo website studio arsitektur dan desain interior tropis dengan katalog proyek, papan material, dan kalkulator estimasi jasa desain.'
      );
  }, []);

  useEffect(() => {
    if (!selectedProject) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setSelectedProject(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedProject]);

  const visibleProjects =
    activeFilter === 'Semua' ? projects : projects.filter((p) => p.category === activeFilter);
  const currentMat = materialSpecs.find((m) => m.id === activeMat) ?? materialSpecs[0];
  const calcResult = designRates[calcScope];
  const calcEstimate = calcResult.rate * calcArea;
  const isShot = searchParams.get('shot') === '1';
  const headerTop = isShot ? 'top-0' : 'top-12';

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || !city.trim()) {
      setError('Mohon isi nama dan kota lokasi proyek terlebih dahulu.');
      return;
    }
    setError('');
    setSubmitted({ name: name.trim(), roomType, city: city.trim() });
  }

  function inquireProject(project: StudioProject) {
    setNotes(`Tertarik konsep ruang serupa ${project.title} (${project.area}).`);
    setSelectedProject(null);
    document.getElementById('konsultasi')?.scrollIntoView({ behavior: 'smooth' });
  }

  function applyCalcToForm() {
    setRoomType(calcScope === 'Kafe & Komersial' ? 'Interior Kafe atau Ruang Usaha' : 'Renovasi Interior Rumah');
    setNotes(
      `Simulasi desain ${calcScope} seluas ${calcArea} m2 (estimasi ${formatRupiah(calcEstimate)}, ${calcResult.weeks} minggu).`
    );
    setSubmitted(null);
    document.getElementById('konsultasi')?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <div className="min-h-[100dvh] overflow-x-clip bg-[#F4F6F4] font-manrope text-[#182924]">
      <DemoBar title="Ruang Teduh Studio (Arsitektur & Interior)" />
      <DemoTopCallStrip config={demoConversion.interior} />

      <header className={`sticky ${headerTop} z-40 border-b border-[#182924]/12 bg-[#F4F6F4]/95 backdrop-blur-sm`}>
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-8">
          <a href="#awal" className="text-base font-bold uppercase tracking-[0.14em] text-[#182924]">
            Ruang Teduh
          </a>

          <nav aria-label="Navigasi Ruang Teduh Studio" className="hidden md:block">
            <ul className="flex items-center gap-7 text-xs font-semibold uppercase tracking-[0.1em] text-[#4C5E57]">
              <li><a href="#proyek" className="transition-base hover:text-[#182924]">Karya</a></li>
              <li><a href="#material" className="transition-base hover:text-[#182924]">Material</a></li>
              <li><a href="#kalkulator" className="transition-base hover:text-[#182924]">Estimasi</a></li>
              <li><a href="#konsultasi" className="transition-base hover:text-[#182924]">Konsultasi</a></li>
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#konsultasi"
              className="hidden min-h-10 items-center whitespace-nowrap rounded-sm bg-[#182924] px-5 text-xs font-semibold uppercase tracking-[0.08em] text-[#F4F6F4] transition-base hover:bg-[#2E4A3E] md:inline-flex"
            >
              Jadwalkan Diskusi
            </a>
            <button
              type="button"
              onClick={menu.toggle}
              aria-expanded={menu.open}
              aria-label={menu.open ? 'Tutup menu studio' : 'Buka menu studio'}
              className="grid size-10 place-items-center rounded-sm border border-[#182924]/20 md:hidden"
            >
              {menu.open ? <X className="size-5" /> : <List className="size-5" />}
            </button>
          </div>
        </div>

        {menu.open && (
          <nav aria-label="Menu mobile Ruang Teduh" className="border-t border-[#182924]/12 bg-[#F4F6F4] px-4 py-4 md:hidden">
            <ul className="space-y-2 text-sm font-semibold uppercase tracking-[0.08em]">
              <li><a href="#proyek" onClick={menu.close} className="block py-2">Karya</a></li>
              <li><a href="#material" onClick={menu.close} className="block py-2">Material</a></li>
              <li><a href="#kalkulator" onClick={menu.close} className="block py-2">Estimasi Desain</a></li>
              <li><a href="#konsultasi" onClick={menu.close} className="block py-2">Konsultasi</a></li>
            </ul>
          </nav>
        )}
      </header>

      <main>
        {/* Full-Viewport Architectural Monograph Hero */}
        <section
          id="awal"
          className={`relative flex w-full items-end overflow-hidden bg-[#182924] text-[#F4F6F4] ${
            isShot ? 'min-h-[calc(100dvh-4rem)]' : 'min-h-[calc(100dvh-7rem)]'
          }`}
        >
          <img
            src="/images/demos/interior/hero.webp"
            alt="Ruang keluarga tropis modern dengan plafon tinggi berlapis kayu jati dan pintu kaca menuju taman"
            width={1376}
            height={768}
            loading="eager"
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#101C18]/92 via-[#101C18]/45 to-[#101C18]/20" />

          <div className="relative mx-auto grid w-full max-w-[1440px] gap-8 px-4 pb-12 pt-20 sm:px-8 lg:grid-cols-[1.25fr_0.75fr] lg:items-end lg:pb-16">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C8D8D1]">
                Demo Konsep: Studio Arsitektur &amp; Interior Tropis
              </p>
              <h1 className="mt-3 max-w-2xl font-cormorant text-balance text-4xl font-medium leading-[1.06] tracking-[-0.02em] sm:text-6xl">
                Ruang terasa sempit, pengap, dan kurang rapi? Kami bantu tata ulang.
              </h1>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#proyek"
                  className="inline-flex min-h-12 items-center gap-2 whitespace-nowrap rounded-sm bg-[#F4F6F4] px-6 text-[15px] font-semibold text-[#182924] transition-base hover:bg-[#DCE4DF]"
                >
                  Lihat Karya
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
                <a
                  href="#kalkulator"
                  className="inline-flex min-h-12 items-center whitespace-nowrap rounded-sm border border-white/35 bg-[#101C18]/40 px-6 text-[15px] font-semibold text-white backdrop-blur-xs transition-base hover:bg-white/15"
                >
                  Hitung Estimasi
                </a>
              </div>
            </div>

            <dl className="grid grid-cols-1 gap-3 border-t border-white/20 pt-5 text-xs text-white/80 sm:grid-cols-3 sm:gap-4 lg:grid-cols-1 lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0">
              <div className="flex items-start gap-2.5">
                <Stack className="mt-0.5 hidden size-4 shrink-0 text-[#C8D8D1] sm:block" aria-hidden="true" />
                <div>
                  <dt className="font-semibold text-white">Material Jujur</dt>
                  <dd className="mt-0.5">Jati oven, teraso, batu andesit</dd>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Sun className="mt-0.5 hidden size-4 shrink-0 text-[#C8D8D1] sm:block" aria-hidden="true" />
                <div>
                  <dt className="font-semibold text-white">Cahaya Alami</dt>
                  <dd className="mt-0.5">Orientasi matahari & ventilasi silang</dd>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Compass className="mt-0.5 hidden size-4 shrink-0 text-[#C8D8D1] sm:block" aria-hidden="true" />
                <div>
                  <dt className="font-semibold text-white">Gambar Siap Bangun</dt>
                  <dd className="mt-0.5">DED lengkap + supervisi berkala</dd>
                </div>
              </div>
            </dl>
          </div>
        </section>

        {/* Filterable Architectural Portfolio */}
        <section id="proyek" className="mx-auto max-w-7xl px-4 py-16 sm:px-8 sm:py-24">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight sm:text-4xl">Arsip Konsep Ruang</h2>
              <p className="mt-2 max-w-lg text-sm text-[#4C5E57] sm:text-base">
                Saring per ruang atau buka detail untuk melihat skema pencahayaan dan materialnya.
              </p>
            </div>

            <div role="tablist" aria-label="Filter kategori ruang" className="flex flex-wrap gap-2">
              {filters.map((filter) => {
                const active = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveFilter(filter)}
                    className={`min-h-10 rounded-sm px-4 text-xs font-semibold uppercase tracking-[0.06em] transition-base ${
                      active
                        ? 'bg-[#182924] text-[#F4F6F4]'
                        : 'border border-[#182924]/20 bg-white text-[#182924] hover:bg-[#DCE4DF]'
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {visibleProjects.map((project, idx) => (
              <article
                key={project.id}
                className={`group flex flex-col border border-[#182924]/14 bg-white ${
                  idx === 0 && visibleProjects.length === 3 ? 'md:col-span-2' : ''
                }`}
              >
                <div className="overflow-hidden bg-[#DCE4DF]">
                  <img
                    src={project.image}
                    alt={project.alt}
                    width={896}
                    height={640}
                    loading="lazy"
                    className={`${
                      idx === 0 && visibleProjects.length === 3 ? 'aspect-[16/9]' : 'aspect-[4/3]'
                    } w-full object-cover transition-base group-hover:scale-[1.03]`}
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#4C5E57]">
                    <span>{project.category}</span>
                    <span>
                      {project.location} / {project.year}
                    </span>
                  </div>
                  <h3 className="mt-2 text-xl font-semibold tracking-tight">{project.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4C5E57]">{project.material}</p>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="mt-auto inline-flex min-h-10 w-fit items-center gap-1.5 pt-5 text-sm font-semibold text-[#182924] underline-offset-4 hover:underline"
                  >
                    Detail Konsep
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Interactive Material Board */}
        <section id="material" className="border-y border-[#182924]/12 bg-[#DCE4DF]/65 py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Papan Material Tropis</h2>
            <p className="mt-2 max-w-xl text-sm text-[#4C5E57] sm:text-base">
              Pilih material untuk melihat spesifikasi finishing dan perawatannya di iklim lembap Indonesia.
            </p>

            <div className="mt-8 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
              <div role="tablist" aria-label="Pilih material arsitektur" className="grid grid-cols-2 gap-3">
                {materialSpecs.map((mat) => {
                  const active = mat.id === activeMat;
                  return (
                    <button
                      key={mat.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveMat(mat.id)}
                      className={`flex items-center gap-3 rounded-sm border p-4 text-left transition-base ${
                        active
                          ? 'border-[#182924] bg-[#182924] text-white'
                          : 'border-[#182924]/15 bg-white text-[#182924] hover:border-[#182924]/40'
                      }`}
                    >
                      <span
                        className="size-8 shrink-0 rounded-sm border border-black/15"
                        style={{ backgroundColor: mat.swatch }}
                        aria-hidden="true"
                      />
                      <span className="text-sm font-semibold leading-snug">{mat.name}</span>
                    </button>
                  );
                })}
              </div>

              <div className="rounded-sm border border-[#182924]/15 bg-white p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  <span
                    className="size-10 rounded-sm border border-black/15"
                    style={{ backgroundColor: currentMat.swatch }}
                    aria-hidden="true"
                  />
                  <h3 className="text-xl font-semibold">{currentMat.name}</h3>
                </div>
                <dl className="mt-6 grid gap-4 border-t border-[#182924]/10 pt-5 text-sm sm:grid-cols-3">
                  <div>
                    <dt className="text-xs font-semibold text-[#4C5E57]">Finishing</dt>
                    <dd className="mt-1.5 font-medium">{currentMat.finish}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-[#4C5E57]">Perawatan</dt>
                    <dd className="mt-1.5 font-medium">{currentMat.care}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-[#4C5E57]">Rekomendasi</dt>
                    <dd className="mt-1.5 font-medium">{currentMat.bestFor}</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Interior Design Fee Estimator */}
        <section id="kalkulator" className="mx-auto max-w-7xl px-4 py-16 sm:px-8 sm:py-24">
          <div className="grid gap-10 border border-[#182924]/15 bg-white p-6 sm:p-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Simulasi Biaya Jasa Desain</h2>
                <p className="mt-2 text-sm text-[#4C5E57]">
                  Hitung perkiraan biaya paket gambar kerja dan visualisasi 3D sebelum diskusi awal.
                </p>
              </div>

              <div>
                <p className="text-xs font-semibold text-[#4C5E57]">Kategori Ruang</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {(Object.keys(designRates) as DesignScope[]).map((scope) => (
                    <button
                      key={scope}
                      type="button"
                      onClick={() => setCalcScope(scope)}
                      className={`min-h-10 rounded-sm px-4 text-sm font-semibold transition-base ${
                        calcScope === scope
                          ? 'bg-[#182924] text-white'
                          : 'border border-[#182924]/20 bg-[#F4F6F4] text-[#182924] hover:bg-[#DCE4DF]'
                      }`}
                    >
                      {scope}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-baseline justify-between text-sm font-semibold">
                  <label htmlFor="int-calc-area">Perkiraan Luas Area Desain</label>
                  <span className="tabular-nums text-[#2E4A3E]">{calcArea} m2</span>
                </div>
                <input
                  id="int-calc-area"
                  type="range"
                  min={20}
                  max={250}
                  step={5}
                  value={calcArea}
                  onChange={(e) => setCalcArea(Number(e.target.value))}
                  className="mt-2 w-full accent-[#182924]"
                />
                <div className="mt-1 flex justify-between text-xs text-[#4C5E57]">
                  <span>20 m2</span>
                  <span>250 m2</span>
                </div>
              </div>
            </div>

            <div className="border border-[#182924]/12 bg-[#F4F6F4] p-6 sm:p-8">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#4C5E57]">
                <Calculator className="size-4 text-[#182924]" aria-hidden="true" />
                <span>Estimasi Indikatif Desain</span>
              </div>
              <p className="mt-3 text-3xl font-bold tracking-tight tabular-nums sm:text-4xl">
                {formatRupiah(calcEstimate)}
              </p>
              <p className="mt-2 text-sm text-[#4C5E57]">
                Acuan {formatRupiah(calcResult.rate)}/m2 untuk {calcScope} ({calcArea} m2). Perkiraan durasi gambar:{' '}
                <strong className="text-[#182924]">{calcResult.weeks} minggu</strong>.
              </p>
              <button
                type="button"
                onClick={applyCalcToForm}
                className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-sm bg-[#182924] px-5 text-sm font-semibold text-white transition-base hover:bg-[#2E4A3E]"
              >
                Bawa ke Form Konsultasi
              </button>
            </div>
          </div>

          <ol className="mt-12 grid gap-6 md:grid-cols-3">
            {approaches.map((item) => (
              <li key={item.step} className="border-t-2 border-[#182924] pt-5">
                <span className="text-xs font-bold tracking-[0.12em] text-[#4C5E57]">{item.step}</span>
                <h3 className="mt-3 text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4C5E57]">{item.detail}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Consultation Section */}
        <section id="konsultasi" className="bg-[#182924] py-16 text-[#F4F6F4] sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-8 lg:grid-cols-2 lg:gap-14">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight sm:text-4xl">
                Rencanakan ruang Anda bersama tim studio.
              </h2>
              <p className="mt-4 max-w-[44ch] text-base leading-relaxed text-[#F4F6F4]/75">
                Isi ringkasan kebutuhan ruang. Tim arsitek menyiapkan bahan diskusi awal sebelum survei lokasi.
              </p>
              <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-white/15 pt-6 text-sm">
                <div>
                  <dt className="text-xs font-medium text-[#C8D8D1]">Wilayah Layanan</dt>
                  <dd className="mt-1 font-medium">Jabodetabek, Bandung, Bali</dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-[#C8D8D1]">Jam Studio</dt>
                  <dd className="mt-1 font-medium">Senin - Sabtu, 09.00 - 17.00</dd>
                </div>
              </dl>
            </div>

            <div className="rounded-sm bg-[#F4F6F4] p-6 text-[#182924] sm:p-8">
              {submitted ? (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-[#182924]">
                    <CheckCircle className="size-5 shrink-0" aria-hidden="true" />
                    <h3 className="text-lg font-semibold">Ringkasan Konsultasi Dicatat</h3>
                  </div>
                  <p className="text-sm leading-relaxed text-[#4C5E57]">
                    Terima kasih, <strong className="text-[#182924]">{submitted.name}</strong>. Permintaan diskusi{' '}
                    <strong className="text-[#182924]">{submitted.roomType}</strong> di{' '}
                    <strong className="text-[#182924]">{submitted.city}</strong> siap diteruskan (simulasi demo).
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(null);
                      setName('');
                      setCity('');
                      setNotes('');
                    }}
                    className="inline-flex min-h-10 items-center rounded-sm border border-[#182924]/25 px-4 text-sm font-semibold"
                  >
                    Kirim Simulasi Lain
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <div>
                    <label htmlFor="int-name" className="block text-sm font-semibold">
                      Nama Lengkap
                    </label>
                    <input
                      id="int-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Contoh: Hendra Wijaya"
                      className="mt-1.5 min-h-11 w-full rounded-sm border border-[#182924]/25 bg-white px-3.5 text-sm text-[#182924] placeholder:text-[#4C5E57]/70"
                    />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="int-type" className="block text-sm font-semibold">
                        Jenis Kebutuhan
                      </label>
                      <select
                        id="int-type"
                        value={roomType}
                        onChange={(e) => setRoomType(e.target.value)}
                        className="mt-1.5 min-h-11 w-full rounded-sm border border-[#182924]/25 bg-white px-3 text-sm text-[#182924]"
                      >
                        <option>Renovasi Interior Rumah</option>
                        <option>Desain Rumah Baru</option>
                        <option>Interior Kafe atau Ruang Usaha</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="int-city" className="block text-sm font-semibold">
                        Kota Lokasi
                      </label>
                      <input
                        id="int-city"
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="Contoh: Bandung"
                        className="mt-1.5 min-h-11 w-full rounded-sm border border-[#182924]/25 bg-white px-3.5 text-sm text-[#182924] placeholder:text-[#4C5E57]/70"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="int-notes" className="block text-sm font-semibold">
                      Catatan Ruang (opsional)
                    </label>
                    <textarea
                      id="int-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Luas lahan atau ruangan yang diprioritaskan"
                      className="mt-1.5 w-full rounded-sm border border-[#182924]/25 bg-white p-3 text-sm text-[#182924] placeholder:text-[#4C5E57]/70"
                    />
                  </div>
                  {error && <p className="text-sm font-medium text-red-700">{error}</p>}
                  <button
                    type="submit"
                    className="inline-flex min-h-12 w-full items-center justify-center rounded-sm bg-[#182924] px-6 text-sm font-semibold text-[#F4F6F4] transition-base hover:bg-[#2E4A3E]"
                  >
                    Ajukan Konsultasi
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#101C18]/70 p-4 backdrop-blur-xs"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="max-h-[90svh] w-full max-w-2xl overflow-y-auto rounded-sm bg-[#F4F6F4] text-[#182924] shadow-float"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <img
                src={selectedProject.image}
                alt={selectedProject.alt}
                width={896}
                height={600}
                className="aspect-[16/9] w-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Tutup detail konsep"
                className="absolute right-4 top-4 grid size-10 place-items-center rounded-sm bg-[#182924] text-white"
              >
                <X className="size-5" />
              </button>
            </div>
            <div className="space-y-4 p-6 sm:p-8">
              <p className="text-xs font-semibold text-[#4C5E57]">
                {selectedProject.category} / {selectedProject.location}
              </p>
              <h3 id="modal-project-title" className="text-2xl font-semibold">
                {selectedProject.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#4C5E57]">{selectedProject.detail}</p>
              <dl className="grid gap-3 border border-[#182924]/12 bg-[#DCE4DF]/55 p-4 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-xs font-semibold text-[#4C5E57]">Skala Ruang</dt>
                  <dd className="mt-1 font-medium">{selectedProject.area}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-[#4C5E57]">Tata Cahaya</dt>
                  <dd className="mt-1 font-medium">{selectedProject.lighting}</dd>
                </div>
              </dl>
              <button
                type="button"
                onClick={() => inquireProject(selectedProject)}
                className="inline-flex min-h-12 w-full items-center justify-center rounded-sm bg-[#182924] px-6 text-sm font-semibold text-white transition-base hover:bg-[#2E4A3E]"
              >
                Diskusikan Konsep Serupa
              </button>
            </div>
          </div>
        </div>
      )}

      <DemoProofSection config={demoConversion.interior} />

      <footer className="border-t border-[#182924]/12 bg-[#F4F6F4] py-8 text-sm text-[#4C5E57]">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 sm:flex-row sm:justify-between sm:px-8">
          <p className="font-semibold text-[#182924]">Ruang Teduh Studio</p>
          <p>Konsep website demo oleh Web by Aga</p>
        </div>
      </footer>
    </div>
  );
}
