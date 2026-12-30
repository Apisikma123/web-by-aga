import { ArrowRight, CheckCircle, TrafficCone, MapPin, List, ShieldWarning, Wrench, X } from '@phosphor-icons/react';
import { useEffect, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { DemoBar } from '../../components/ui/DemoBar';
import { DemoProofSection, DemoTopCallStrip } from '../../components/ui/DemoConversionKit';
import { demoConversion } from '../../data/demoConversion';
import { buildWhatsAppUrl } from '../../config/site';
import { formatRupiah } from '../../data/pricing';

type EquipmentCategory = 'Semua' | 'Excavator' | 'Forklift' | 'Crane' | 'Wheel Loader';

interface HeavyUnit {
  readonly id: string;
  readonly category: Exclude<EquipmentCategory, 'Semua'>;
  readonly name: string;
  readonly sampleSpec: string;
  readonly sampleRateDay: number;
  readonly minDuration: string;
  readonly useCase: string;
}

const categories: readonly EquipmentCategory[] = ['Semua', 'Excavator', 'Forklift', 'Crane', 'Wheel Loader'];

const units: readonly HeavyUnit[] = [
  {
    id: 'ex-pc75',
    category: 'Excavator',
    name: 'Mini / Midi Excavator (Contoh: 7 - 10 Ton)',
    sampleSpec: 'Bucket ±0.28 m3 · Kedalaman gali ±4.1 m · Opsi operator',
    sampleRateDay: 2400000,
    minDuration: 'Sampel sewa: min. 3 shift / harian proyek',
    useCase: 'Galian saluran drainase, pondasi ruko, dan area proyek dengan akses terbatas.',
  },
  {
    id: 'ex-pc200',
    category: 'Excavator',
    name: 'Excavator Standar (Contoh: 20 Ton)',
    sampleSpec: 'Bucket ±0.8 - 0.9 m3 · Lengan standar · Siap mobilisasi tronton',
    sampleRateDay: 3600000,
    minDuration: 'Sampel sewa: min. 50 jam atau kontrak bulanan',
    useCase: 'Pekerjaan cut & fill lahan pabrik, perataan gudang, dan timbunan jalan.',
  },
  {
    id: 'fl-3ton',
    category: 'Forklift',
    name: 'Forklift Diesel / Gudang (Contoh: 3 - 5 Ton)',
    sampleSpec: 'Tinggi angkat ±3 - 4.5 m · Garpu standar industri · Dengan/tanpa operator',
    sampleRateDay: 1450000,
    minDuration: 'Sampel sewa: harian, mingguan, atau kontrak pabrik',
    useCase: 'Bongkar muat mesin produksi, kontainer, dan penataan barang palet.',
  },
  {
    id: 'cr-25ton',
    category: 'Crane',
    name: 'Mobile Crane (Contoh: Kapasitas 25 Ton)',
    sampleSpec: 'Panjang boom ilustrasi ±30 m · Area outrigger rata',
    sampleRateDay: 5200000,
    minDuration: 'Sampel sewa: paket shift 8 jam + mobilisasi',
    useCase: 'Pengangkatan rangka baja WF, pemasangan chiller rooftop, dan konstruksi gedung.',
  },
  {
    id: 'wl-18',
    category: 'Wheel Loader',
    name: 'Wheel Loader (Contoh: Bucket 1.8 - 2.2 m3)',
    sampleSpec: 'Muat agregat pasir/batu · Mobilitas roda karet antar titik batching',
    sampleRateDay: 3100000,
    minDuration: 'Sampel sewa: mingguan / kontrak bulanan proyek',
    useCase: 'Pemuatan material ke dump truck, stockyard agregat, dan batching plant.',
  },
];

const rentalModels = [
  { title: 'Sewa Harian / Shift', desc: 'Cocok untuk pekerjaan bongkar muat singkat atau pengangkatan unit spesifik sesuai jadwal mobilisasi.' },
  { title: 'Sewa Mingguan Proyek', desc: 'Skema fleksibel untuk pekerjaan tanah, drainase, dan pemasangan struktur baja.' },
  { title: 'Kontrak Bulanan B2B', desc: 'Umum digunakan pabrik, gudang logistik, dan kontraktor proyek konstruksi berjangka.' },
] as const;

export default function AlatBerat() {
  const [searchParams] = useSearchParams();
  const isShot = searchParams.get('shot') === '1';
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState<EquipmentCategory>('Semua');

  const [selectedUnit, setSelectedUnit] = useState(units[2]!.name);
  const [projectCity, setProjectCity] = useState('Surabaya / Sidoarjo');
  const [duration, setDuration] = useState('Mingguan / Kontrak Bulanan (contoh)');
  const [needOperator, setNeedOperator] = useState(true);
  const [previewMsg, setPreviewMsg] = useState<string | null>(null);

  useEffect(() => {
    document.title = 'Garuda Heavy Equipment Rental | Demo Website Sewa Alat Berat | Web by Aga';
  }, []);

  const visibleUnits = filter === 'Semua' ? units : units.filter((u) => u.category === filter);

  const handleInquiry = (e: FormEvent) => {
    e.preventDefault();
    const msg = [
      'Halo Garuda Heavy Equipment (Simulasi Demo Website Rental Alat Berat), saya ingin cek ketersediaan unit:',
      `- Jenis Unit: ${selectedUnit}`,
      `- Lokasi Proyek: ${projectCity}`,
      `- Durasi Perkiraan: ${duration}`,
      `- Kebutuhan Operator: ${needOperator ? 'Ya, termasuk operator' : 'Unit saja (konsultasi)'}`,
    ].join('\n');
    setPreviewMsg(msg);
    const url = buildWhatsAppUrl(msg);
    if (url) window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-[100dvh] overflow-x-clip bg-[#121315] font-sans text-[#F3F4F6]">
      <DemoBar title="Garuda Heavy Equipment Rental" />
      <DemoTopCallStrip config={demoConversion['alat-berat']} />

      <header className="border-b border-white/10 bg-[#121315]">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:px-8">
          <a href="#top" className="font-archivo flex items-center gap-2.5 text-base font-bold uppercase tracking-tight text-white sm:text-lg">
            <TrafficCone className="size-5 text-[#EAB308]" aria-hidden="true" />
            <span>Garuda Heavy</span>
          </a>

          <nav aria-label="Navigasi rental alat berat" className="hidden items-center gap-7 text-sm font-medium text-neutral-300 md:flex">
            <a href="#katalog" className="whitespace-nowrap transition-base hover:text-white">Katalog Unit</a>
            <a href="#skema" className="whitespace-nowrap transition-base hover:text-white">Skema Sewa</a>
            <a href="#cakupan" className="whitespace-nowrap transition-base hover:text-white">Area Proyek</a>
            <a
              href="#sewa"
              className="inline-flex h-10 items-center whitespace-nowrap bg-[#EAB308] px-4 text-xs font-bold uppercase tracking-wide text-[#121315] transition-base hover:bg-[#FACC15]"
            >
              Cek Unit &amp; Tarif
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu navigasi"
            aria-expanded={menuOpen}
            className="grid size-10 place-items-center border border-white/20 text-white md:hidden"
          >
            {menuOpen ? <X className="size-5" /> : <List className="size-5" />}
          </button>
        </div>

        {menuOpen && (
          <nav className="border-t border-white/10 bg-[#191B1E] px-4 py-4 md:hidden">
            <div className="flex flex-col gap-3 text-sm font-medium text-neutral-200">
              <a href="#katalog" onClick={() => setMenuOpen(false)}>Katalog Unit Alat Berat</a>
              <a href="#skema" onClick={() => setMenuOpen(false)}>Pilihan Skema Sewa</a>
              <a href="#cakupan" onClick={() => setMenuOpen(false)}>Penggunaan Proyek &amp; Area</a>
              <a href="#sewa" onClick={() => setMenuOpen(false)} className="font-bold text-[#EAB308]">Ajukan Inquiry Sewa</a>
            </div>
          </nav>
        )}
      </header>

      <main id="top">
        {/* Industrial Command Edge-to-Edge 50/50 Split Hero */}
        <section
          className={`grid w-full border-b border-white/10 bg-[#121315] lg:grid-cols-2 ${
            isShot ? 'min-h-[calc(100dvh-4rem)]' : 'min-h-[calc(100dvh-7rem)]'
          }`}
        >
          <div className="flex flex-col justify-between border-white/10 px-6 py-12 sm:px-10 lg:border-r lg:px-16 lg:py-16">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#EAB308]">
                Demo Konsep: Rental Alat Berat &amp; Proyek
              </p>
              <h1 className="font-archivo mt-5 max-w-xl text-balance text-4xl font-bold leading-[1.05] tracking-[-0.02em] text-white sm:text-5xl xl:text-6xl">
                Alat proyek telat atau butuh unit mendadak? Siap mobilisasi hari ini.
              </h1>
              <p className="mt-5 max-w-[46ch] text-sm leading-relaxed text-neutral-300 sm:text-base">
                Cek kapasitas unit, skema sewa harian atau bulanan, dan ajukan jadwal mobilisasi langsung ke admin pool.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#sewa"
                  className="inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap bg-[#EAB308] px-6 text-sm font-bold text-[#121315] transition-base hover:bg-[#FACC15]"
                >
                  Ajukan Permintaan Sewa
                  <ArrowRight className="size-4" aria-hidden="true" />
                </a>
                <a
                  href="#katalog"
                  className="inline-flex min-h-12 items-center justify-center whitespace-nowrap border border-white/25 px-6 text-sm font-semibold text-white transition-base hover:bg-white/10"
                >
                  Lihat Katalog Unit
                </a>
              </div>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-white/10 pt-6 font-mono text-xs">
              <div>
                <p className="text-neutral-400">KELAS UNIT</p>
                <p className="mt-1 font-bold text-white">3T - 25T</p>
              </div>
              <div>
                <p className="text-neutral-400">SKEMA</p>
                <p className="mt-1 font-bold text-white">Shift / Bulan</p>
              </div>
              <div>
                <p className="text-neutral-400">STATUS DATA</p>
                <p className="mt-1 font-bold text-[#EAB308]">Sampel Demo</p>
              </div>
            </div>
          </div>

          <div className="relative min-h-[320px] bg-[#1B1D20] lg:min-h-full">
            <img
              src="/images/demos/alat-berat/hero.webp"
              alt="Deretan unit alat berat excavator, forklift, dan crane pada halaman depot proyek"
              width={1280}
              height={720}
              fetchPriority="high"
              className="h-full w-full object-cover object-center"
            />
          </div>
        </section>

        {/* Katalog */}
        <section id="katalog" className="mx-auto max-w-[1440px] px-4 py-16 sm:px-8 sm:py-24">
          <div className="max-w-2xl">
            <h2 className="font-archivo text-2xl font-bold text-white sm:text-4xl">
              Katalog Unit &amp; Spesifikasi Sampel
            </h2>
            <p className="mt-2.5 text-sm text-neutral-400">
              Kapasitas dan tarif di bawah adalah data ilustrasi tampilan yang dapat disesuaikan dengan armada usaha Anda.
            </p>
          </div>

          <div className="mt-7 flex flex-wrap gap-2" role="tablist" aria-label="Filter tipe alat berat">
            {categories.map((cat) => {
              const active = cat === filter;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(cat)}
                  className={`min-h-10 px-4 font-mono text-xs font-bold uppercase tracking-wider transition-base ${
                    active
                      ? 'bg-[#EAB308] text-[#121315]'
                      : 'border border-white/15 bg-[#1B1D20] text-neutral-300 hover:border-[#EAB308]/60 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visibleUnits.map((u) => (
              <article key={u.id} className="flex flex-col justify-between border border-white/12 bg-[#1B1D20] p-6">
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px] font-bold uppercase">
                    <span className="bg-[#121315] px-2.5 py-1 text-[#EAB308]">{u.category}</span>
                    <span className="text-neutral-400">Sampel</span>
                  </div>
                  <h3 className="font-archivo mt-4 text-lg font-bold text-white">{u.name}</h3>
                  <p className="mt-2 font-mono text-xs leading-relaxed text-neutral-300">{u.sampleSpec}</p>
                  <p className="mt-3 text-xs leading-relaxed text-neutral-400 sm:text-sm">{u.useCase}</p>
                </div>

                <div className="mt-6 border-t border-white/10 pt-4">
                  <p className="text-xs text-neutral-400">{u.minDuration}</p>
                  <div className="mt-2.5 flex items-center justify-between gap-2">
                    <p className="font-mono text-sm font-bold text-white tabular-nums">
                      {formatRupiah(u.sampleRateDay)}
                      <span className="text-xs font-normal text-neutral-400">/hari</span>
                    </p>
                    <a
                      href="#sewa"
                      onClick={() => setSelectedUnit(u.name)}
                      className="bg-[#EAB308] px-3.5 py-1.5 text-xs font-bold text-[#121315] transition-base hover:bg-[#FACC15]"
                    >
                      Pilih Unit
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Skema & Cakupan */}
        <section id="skema" className="border-y border-white/10 bg-[#17191C] py-16 sm:py-24">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
            <h2 className="font-archivo text-2xl font-bold text-white sm:text-4xl">
              Pilihan Skema Penyewaan &amp; Cakupan Proyek
            </h2>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {rentalModels.map((m) => (
                <div key={m.title} className="border border-white/12 bg-[#121315] p-6">
                  <Wrench className="size-5 text-[#EAB308]" aria-hidden="true" />
                  <h3 className="font-archivo mt-4 text-lg font-bold text-white">{m.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-neutral-300 sm:text-sm">{m.desc}</p>
                </div>
              ))}
            </div>

            <div id="cakupan" className="mt-8 grid gap-6 border border-white/12 bg-[#121315] p-6 sm:grid-cols-2 sm:p-8">
              <div className="flex items-start gap-3.5">
                <MapPin className="mt-0.5 size-5 shrink-0 text-[#EAB308]" aria-hidden="true" />
                <div>
                  <h3 className="font-archivo font-bold text-white">Cakupan Wilayah Layanan (Contoh)</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-neutral-300 sm:text-sm">
                    Bagian ini menampilkan area layanan aktual usaha Anda seperti Surabaya, Gresik, Sidoarjo, atau Jabodetabek beserta ketentuan mobilisasi tronton dan lowbed.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <ShieldWarning className="mt-0.5 size-5 shrink-0 text-[#EAB308]" aria-hidden="true" />
                <div>
                  <h3 className="font-archivo font-bold text-white">Keterangan Operator &amp; K3</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-neutral-300 sm:text-sm">
                    Pada website klien asli, blok ini memuat standar keselamatan kerja dan kelengkapan operator aktual yang dimiliki perusahaan.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Inquiry Form */}
        <section id="sewa" className="mx-auto max-w-[1440px] px-4 py-16 sm:px-8 sm:py-24">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="font-archivo text-2xl font-bold text-white sm:text-4xl">
                Cek Ketersediaan &amp; Jadwal Mobilisasi
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-neutral-300">
                Bantu calon penyewa memilih tipe alat dan lokasi proyek agar estimasi mobilisasi di WhatsApp berlangsung cepat.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-neutral-200">
                <li className="flex items-center gap-2.5"><CheckCircle className="size-4 text-[#EAB308]" /> Kapasitas tonase dan tipe unit tertulis jelas</li>
                <li className="flex items-center gap-2.5"><CheckCircle className="size-4 text-[#EAB308]" /> Memisahkan kebutuhan harian dan kontrak bulanan</li>
                <li className="flex items-center gap-2.5"><CheckCircle className="size-4 text-[#EAB308]" /> Rekap otomatis siap kirim ke admin pool</li>
              </ul>
            </div>

            <form onSubmit={handleInquiry} className="border border-white/12 bg-[#1B1D20] p-6 sm:p-8 lg:col-span-7">
              <div>
                <label htmlFor="ab-unit" className="block text-xs font-bold uppercase tracking-wider text-neutral-300">Unit Alat Berat Dibutuhkan</label>
                <select
                  id="ab-unit"
                  value={selectedUnit}
                  onChange={(e) => setSelectedUnit(e.target.value)}
                  className="mt-2 w-full border border-white/20 bg-[#121315] px-3.5 py-3 text-sm text-white focus-visible:border-[#EAB308] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EAB308]/45"
                >
                  {units.map((u) => (
                    <option key={u.id} value={u.name}>{u.name}</option>
                  ))}
                </select>
              </div>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="ab-city" className="block text-xs font-bold uppercase tracking-wider text-neutral-300">Lokasi Proyek</label>
                  <input
                    id="ab-city"
                    type="text"
                    value={projectCity}
                    onChange={(e) => setProjectCity(e.target.value)}
                    className="mt-2 w-full border border-white/20 bg-[#121315] px-3.5 py-3 text-sm text-white focus-visible:border-[#EAB308] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EAB308]/45"
                  />
                </div>
                <div>
                  <label htmlFor="ab-dur" className="block text-xs font-bold uppercase tracking-wider text-neutral-300">Perkiraan Durasi Sewa</label>
                  <input
                    id="ab-dur"
                    type="text"
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    className="mt-2 w-full border border-white/20 bg-[#121315] px-3.5 py-3 text-sm text-white focus-visible:border-[#EAB308] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EAB308]/45"
                  />
                </div>
              </div>

              <label className="mt-5 flex cursor-pointer items-center gap-2.5 text-sm text-neutral-200">
                <input
                  type="checkbox"
                  checked={needOperator}
                  onChange={(e) => setNeedOperator(e.target.checked)}
                  className="size-4 accent-[#EAB308]"
                />
                <span>Butuh operator alat berat berpengalaman</span>
              </label>

              <button
                type="submit"
                className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 bg-[#EAB308] px-6 text-sm font-bold text-[#121315] transition-base hover:bg-[#FACC15]"
              >
                Kirim Permintaan Sewa ke WhatsApp
                <ArrowRight className="size-4" aria-hidden="true" />
              </button>

              {previewMsg && (
                <div className="mt-4 border border-white/15 bg-[#121315] p-4 text-xs text-neutral-300">
                  <p className="font-bold text-white">Ringkasan pengajuan unit siap kirim:</p>
                  <pre className="mt-1.5 whitespace-pre-wrap font-sans leading-relaxed">{previewMsg}</pre>
                </div>
              )}
            </form>
          </div>
        </section>
      </main>

      <DemoProofSection config={demoConversion['alat-berat']} />

      <footer className="border-t border-white/10 bg-[#0D0E10] py-8 text-xs text-neutral-400">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-2 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p className="font-semibold text-neutral-200">Garuda Heavy Equipment · Demo Konsep Rental Alat Berat by Web by Aga</p>
          <p>Seluruh spesifikasi unit dan tarif harian di halaman ini adalah data sampel fiktif.</p>
        </div>
      </footer>
    </div>
  );
}
