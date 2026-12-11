import { ArrowRight, CheckCircle2, Construction, MapPin, Menu, ShieldAlert, Wrench, X } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { DemoBar } from '../../components/ui/DemoBar';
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
    name: 'Mini / Midi Excavator (Contoh: Kelas 7 - 10 Ton)',
    sampleSpec: 'Data sampel: Bucket ±0.28 m3 | Kedalaman gali contoh ±4.1 m | Opsi operator',
    sampleRateDay: 2400000,
    minDuration: 'Sampel sewa: min. 3 shift / harian proyek',
    useCase: 'Galian saluran drainase, pondasi ruko, dan area proyek dengan akses jalan terbatas.',
  },
  {
    id: 'ex-pc200',
    category: 'Excavator',
    name: 'Excavator Standar (Contoh: Kelas 20 Ton)',
    sampleSpec: 'Data sampel: Bucket ±0.8 - 0.9 m3 | Lengan standar | Siap mobilisasi tronton',
    sampleRateDay: 3600000,
    minDuration: 'Sampel sewa: min. 50 jam atau paket bulanan',
    useCase: 'Pekerjaan cut & fill lahan pabrik, perataan area pergudangan, dan timbunan jalan.',
  },
  {
    id: 'fl-3ton',
    category: 'Forklift',
    name: 'Forklift Diesel / Gudang (Contoh: 3 - 5 Ton)',
    sampleSpec: 'Data sampel: Tinggi angkat ±3 - 4.5 m | Garpu standar industri | Dengan/tanpa operator',
    sampleRateDay: 1450000,
    minDuration: 'Sampel sewa: harian, mingguan, atau kontrak pabrik bulanan',
    useCase: 'Bongkar muat mesin produksi, kontainer, dan penataan barang palet di gudang.',
  },
  {
    id: 'cr-25ton',
    category: 'Crane',
    name: 'Mobile Crane (Contoh: Kapasitas 25 Ton)',
    sampleSpec: 'Data sampel: Panjang boom ilustrasi ±30 m | Area kerja outrigger rata',
    sampleRateDay: 5200000,
    minDuration: 'Sampel sewa: paket shift 8 jam + biaya mobilisasi',
    useCase: 'Pengangkatan rangka baja WF, pemasangan chiller/genset rooftop, dan konstruksi gedung.',
  },
  {
    id: 'wl-18',
    category: 'Wheel Loader',
    name: 'Wheel Loader (Contoh: Bucket 1.8 - 2.2 m3)',
    sampleSpec: 'Data sampel: Muat agregat/pasir/batu | Mobilitas roda karet antar titik batching',
    sampleRateDay: 3100000,
    minDuration: 'Sampel sewa: mingguan / kontrak bulanan proyek',
    useCase: 'Pemuatan material ke dump truck, stockyard pasir/batu, dan batching plant.',
  },
];

const rentalModels = [
  { title: 'Sewa Harian / Shift', desc: 'Cocok untuk pekerjaan bongkar muat singkat atau pengangkatan unit spesifik (tergantung jadwal mobilisasi).' },
  { title: 'Sewa Mingguan Proyek', desc: 'Skema fleksibel untuk tahap pekerjaan tanah, drainase, atau pemasangan struktur baja.' },
  { title: 'Kontrak Bulanan B2B', desc: 'Umum digunakan pabrik, gudang logistik, maupun kontraktor proyek konstruksi berjangka.' },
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
    <div className="min-h-screen bg-[#f4f4f1] font-sans text-[#1b1c1a]">
      <DemoBar title="Garuda Heavy Equipment Rental" />

      {!isShot && (
        <div className="border-b border-[#e5d2a7] bg-[#fdf6e7] px-4 py-2 text-center text-xs font-medium text-[#5e420b]">
          <span className="font-bold uppercase tracking-wider">Demo Konsep</span> — Seluruh spesifikasi unit, tarif harian, dan ketersediaan adalah data sampel fiktif untuk ilustrasi desain website.
        </div>
      )}

      <header className="border-b border-[#d9d9d2] bg-[#16181a] text-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <a href="#top" className="font-display flex items-center gap-2 text-lg font-bold tracking-tight">
            <Construction className="size-5 text-[#eab308]" aria-hidden="true" />
            <span>Garuda Heavy Equipment</span>
          </a>

          <nav aria-label="Navigasi rental alat berat" className="hidden items-center gap-6 text-sm font-medium text-white/80 md:flex">
            <a href="#katalog" className="hover:text-white">Katalog Unit</a>
            <a href="#skema" className="hover:text-white">Skema Sewa</a>
            <a href="#cakupan" className="hover:text-white">Pemakaian &amp; Area</a>
            <a href="#sewa" className="rounded-full bg-[#eab308] px-4 py-2 text-xs font-bold text-[#16181a] hover:bg-[#facc15]">
              Cek Unit &amp; Tarif
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu navigasi"
            aria-expanded={menuOpen}
            className="grid size-10 place-items-center rounded-lg border border-white/20 md:hidden"
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>

        {menuOpen && (
          <nav className="border-t border-white/15 bg-[#1e2124] px-4 py-3 md:hidden">
            <div className="flex flex-col gap-2.5 text-sm font-medium text-white/90">
              <a href="#katalog" onClick={() => setMenuOpen(false)}>Katalog Unit Alat Berat</a>
              <a href="#skema" onClick={() => setMenuOpen(false)}>Pilihan Skema Sewa</a>
              <a href="#cakupan" onClick={() => setMenuOpen(false)}>Penggunaan Proyek &amp; Area</a>
              <a href="#sewa" onClick={() => setMenuOpen(false)} className="font-bold text-[#eab308]">Ajukan Inquiry Sewa</a>
            </div>
          </nav>
        )}
      </header>

      <main id="top">
        <section className="bg-[#16181a] text-white">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:items-center lg:py-16">
            <div className="lg:col-span-6">
              <p className="inline-flex items-center gap-2 rounded-full border border-[#eab308]/40 bg-[#eab308]/10 px-3 py-1 text-xs font-semibold text-[#facc15]">
                Rental Excavator · Forklift · Crane · Wheel Loader
              </p>
              <h1 className="font-display mt-4 text-3xl font-bold leading-[1.12] tracking-tight sm:text-5xl">
                Sewa Alat Berat Terjadwal untuk Proyek Konstruksi &amp; Gudang.
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
                Contoh website rental alat berat yang memudahkan kontraktor dan tim operasional memeriksa daftar kapasitas unit, estimasi sewa, serta mengirim permintaan mobilisasi melalui WhatsApp.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#sewa"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#eab308] px-6 text-sm font-bold text-[#16181a] hover:bg-[#facc15]"
                >
                  Ajukan Permintaan Sewa
                  <ArrowRight className="size-4" aria-hidden="true" />
                </a>
                <a
                  href="#katalog"
                  className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/25 px-6 text-sm font-semibold text-white hover:bg-white/10"
                >
                  Lihat Katalog Unit
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#232629] shadow-lg">
                <img
                  src="/images/demos/alat-berat/hero.webp"
                  alt="Deretan unit alat berat excavator, forklift, dan crane pada halaman depot proyek"
                  width={1280}
                  height={720}
                  className="aspect-video w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <section id="katalog" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#16181a] sm:text-3xl">
                Katalog Unit &amp; Spesifikasi Sampel
              </h2>
              <p className="mt-1.5 text-sm text-[#575953]">
                Seluruh kapasitas &amp; tarif di bawah hanyalah data sampel contoh tampilan; disesuaikan dengan daftar unit asli usaha Anda.
              </p>
            </div>
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter tipe alat berat">
              {categories.map((cat) => {
                const active = cat === filter;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(cat)}
                    className={`min-h-9 rounded-full px-3.5 text-xs font-semibold transition ${
                      active ? 'bg-[#16181a] text-white' : 'border border-[#d1d1c8] bg-white text-[#4b4d47] hover:border-[#16181a]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visibleUnits.map((u) => (
              <article key={u.id} className="flex flex-col justify-between rounded-2xl border border-[#deded6] bg-white p-5">
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-bold">
                    <span className="rounded-md bg-[#f4f4f1] px-2.5 py-1 text-[#16181a]">{u.category}</span>
                    <span className="text-[#8d5818]">Data Sampel</span>
                  </div>
                  <h3 className="font-display mt-3 text-lg font-bold text-[#16181a]">{u.name}</h3>
                  <p className="mt-2 text-xs font-medium leading-relaxed text-[#4b4d47]">{u.sampleSpec}</p>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#676962]">{u.useCase}</p>
                </div>

                <div className="mt-5 border-t border-[#ecece6] pt-4">
                  <p className="text-xs text-[#676962]">{u.minDuration}</p>
                  <div className="mt-2 flex items-center justify-between gap-2">
                    <p className="text-sm font-bold text-[#16181a] tabular-nums">
                      Contoh {formatRupiah(u.sampleRateDay)}<span className="text-xs font-normal text-[#676962]">/hari</span>
                    </p>
                    <a
                      href="#sewa"
                      onClick={() => setSelectedUnit(u.name)}
                      className="rounded-full bg-[#16181a] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#35393e]"
                    >
                      Pilih Unit
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="skema" className="border-y border-[#deded6] bg-white py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className="font-display text-2xl font-bold text-[#16181a] sm:text-3xl">Pilihan Skema Penyewaan &amp; Cakupan Layanan</h2>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {rentalModels.map((m) => (
                <div key={m.title} className="rounded-2xl border border-[#e3e3dc] bg-[#f9f9f7] p-5">
                  <Wrench className="size-5 text-[#a16207]" aria-hidden="true" />
                  <h3 className="font-display mt-3 text-base font-bold text-[#16181a]">{m.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#575953] sm:text-sm">{m.desc}</p>
                </div>
              ))}
            </div>

            <div id="cakupan" className="mt-8 grid gap-4 rounded-2xl border border-[#deded6] bg-[#16181a] p-6 text-white sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-5 shrink-0 text-[#eab308]" aria-hidden="true" />
                <div>
                  <h3 className="font-bold">Cakupan Wilayah Layanan (Contoh Halaman)</h3>
                  <p className="mt-1 text-xs leading-relaxed text-white/75 sm:text-sm">
                    Bagian ini bisa diisi area layanan aktual usaha Anda, misalnya Surabaya, Gresik, Sidoarjo, Pasuruan, atau Jabodetabek lengkap dengan rincian biaya mobilisasi tronton/lowbed.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <ShieldAlert className="mt-0.5 size-5 shrink-0 text-[#eab308]" aria-hidden="true" />
                <div>
                  <h3 className="font-bold">Keterangan Legalitas &amp; Operator</h3>
                  <p className="mt-1 text-xs leading-relaxed text-white/75 sm:text-sm">
                    Pada website asli klien, bagian ini menampilkan sertifikasi/SLO atau standar K3 yang benar-benar dimiliki perusahaan (demo ini tidak mengklaim izin kepemilikan nyata).
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="sewa" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="font-display text-2xl font-bold text-[#16181a] sm:text-3xl">
                Cek Ketersediaan &amp; Jadwal Mobilisasi
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#575953]">
                Bantu calon penyewa memilih unit dan menuliskan lokasi proyek sejak awal agar diskusi biaya mobilisasi di WhatsApp berlangsung cepat.
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-[#16181a]">
                <li className="flex items-center gap-2"><CheckCircle2 className="size-4 text-[#a16207]" /> Menuliskan kapasitas tonase &amp; unit jelas</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="size-4 text-[#a16207]" /> Memilah pengajuan sewa harian vs kontrak bulanan</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="size-4 text-[#a16207]" /> Rekap otomatis siap kirim ke admin pool</li>
              </ul>
            </div>

            <form onSubmit={handleInquiry} className="rounded-2xl border border-[#deded6] bg-white p-6 lg:col-span-7">
              <div>
                <label htmlFor="ab-unit" className="block text-xs font-semibold text-[#16181a]">Unit Alat Berat Dibutuhkan</label>
                <select
                  id="ab-unit"
                  value={selectedUnit}
                  onChange={(e) => setSelectedUnit(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#d1d1c8] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#16181a]"
                >
                  {units.map((u) => (
                    <option key={u.id} value={u.name}>{u.name}</option>
                  ))}
                </select>
              </div>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="ab-city" className="block text-xs font-semibold text-[#16181a]">Lokasi Proyek</label>
                  <input
                    id="ab-city"
                    type="text"
                    value={projectCity}
                    onChange={(e) => setProjectCity(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#d1d1c8] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#16181a]"
                  />
                </div>
                <div>
                  <label htmlFor="ab-dur" className="block text-xs font-semibold text-[#16181a]">Perkiraan Durasi Sewa</label>
                  <input
                    id="ab-dur"
                    type="text"
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#d1d1c8] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#16181a]"
                  />
                </div>
              </div>

              <label className="mt-4 flex cursor-pointer items-center gap-2.5 text-sm text-[#16181a]">
                <input
                  type="checkbox"
                  checked={needOperator}
                  onChange={(e) => setNeedOperator(e.target.checked)}
                  className="size-4 accent-[#16181a]"
                />
                <span>Butuh operator alat berat berpengalaman</span>
              </label>

              <button
                type="submit"
                className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#16181a] px-6 text-sm font-bold text-white transition hover:bg-[#35393e]"
              >
                Kirim Permintaan Sewa ke WhatsApp
                <ArrowRight className="size-4" aria-hidden="true" />
              </button>

              {previewMsg && (
                <div className="mt-4 rounded-xl border border-[#deded6] bg-[#f9f9f7] p-3.5 text-xs text-[#4b4d47]">
                  <p className="font-bold text-[#16181a]">Ringkasan pengajuan unit siap kirim:</p>
                  <pre className="mt-1 whitespace-pre-wrap font-sans leading-relaxed">{previewMsg}</pre>
                </div>
              )}
            </form>
          </div>
        </section>
      </main>
    </div>
  );
}
