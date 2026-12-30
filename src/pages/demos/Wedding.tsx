import { Calendar, CheckCircle, CaretDown, Clock, Handshake, List, X } from '@phosphor-icons/react';
import { useEffect, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { DemoBar } from '../../components/ui/DemoBar';
import { DemoProofSection, DemoTopCallStrip } from '../../components/ui/DemoConversionKit';
import { demoConversion } from '../../data/demoConversion';
import { useDisclosure } from '../../hooks/useDisclosure';

const moodboards = [
  {
    id: 'garden',
    name: 'Garden Intimate',
    palette: 'Putih mineral, hijau eucalyptus, dan kayu alami',
    swatches: ['#F8FAF7', '#DCE5D9', '#5A7156', '#253324'],
    note: 'Suasana taman terbuka sore hari dengan meja panjang dan rangkaian bunga rendah agar tamu leluasa berbincang.',
    image: '/images/demos/wedding/venue.webp',
    alt: 'Penataan meja resepsi taman dengan bunga putih dan lampu gantung',
  },
  {
    id: 'classic',
    name: 'Morning Walk & Vows',
    palette: 'Putih mawar, daun zaitun muda, dan linen sejuk',
    swatches: ['#FFFFFF', '#E6EDE4', '#6E856A', '#354B34'],
    note: 'Akad pagi di taman teduh dengan pencahayaan alami bersih, dilanjutkan sesi foto keluarga terstruktur.',
    image: '/images/demos/wedding/hero.webp',
    alt: 'Pasangan pengantin berjalan santai di taman acara pernikahan',
  },
  {
    id: 'details',
    name: 'Botanical Details',
    palette: 'Putih melati, sage gelap, dan pita satin matte',
    swatches: ['#F4F7F3', '#C9D6C5', '#4B6349', '#1F2C1E'],
    note: 'Kurasi detail seserahan, buket pengantin, hingga tata meja penerima tamu yang seragam dari awal hingga akhir.',
    image: '/images/demos/wedding/details.webp',
    alt: 'Detail cincin pernikahan di atas buket bunga putih dan daun sage',
  },
] as const;

const rundowns = {
  akad: [
    { time: '06.30', activity: 'Persiapan rias, pengecekan mic, dan briefing keluarga inti' },
    { time: '08.00', activity: 'Prosesi penyambutan keluarga & persiapan meja akad' },
    { time: '08.30', activity: 'Ijab kabul, doa bersama, dan penandatanganan buku nikah' },
    { time: '09.45', activity: 'Sesi sungkeman, foto keluarga terurut, dan jamuan pagi' },
  ],
  resepsi: [
    { time: '15.30', activity: 'Cek dekorasi lampu taman, sound check, dan koordinasi katering' },
    { time: '17.00', activity: 'Open gate tamu undangan dengan penerima tamu & buku digital' },
    { time: '18.15', activity: 'Kirab pengantin, sambutan singkat, dan santap malam bersama' },
    { time: '20.30', activity: 'Sesi foto sahabat, penutupan acara, dan serah terima barang' },
  ],
} as const;

const packages = [
  {
    name: 'Intimate Reception',
    guide: 'Mulai Rp8.500.000',
    capacity: 'Hingga 150 tamu',
    summary: 'Cocok untuk akad dan jamuan keluarga hangat di kebun atau rumah kaca.',
    points: ['Penyusunan konsep & layout', 'Koordinasi 4 vendor inti', '3 kru pendamping hari acara'],
  },
  {
    name: 'Pendampingan Hari H',
    guide: 'Mulai Rp12.500.000',
    capacity: 'Vendor sudah dipilih keluarga',
    summary: 'Tim kami mengambil alih jadwal teknis sejak H-30 agar keluarga fokus menikmati acara.',
    points: ['Rapat teknis seluruh vendor', 'Penyusunan rundown menit demi menit', '6 kru lapangan saat acara'],
  },
  {
    name: 'Full Planning',
    guide: 'Mulai Rp24.000.000',
    capacity: 'Persiapan 6 hingga 12 bulan',
    summary: 'Pendampingan menyeluruh mulai dari kurasi tempat, dekorasi, katering, hingga hari resepsi.',
    points: ['Manajemen anggaran terstruktur', 'Kurasi dan negosiasi vendor', '8 kru lapangan penuh hingga selesai'],
  },
];

const weddingFaqs = [
  {
    q: 'Kapan waktu ideal menghubungi Wedding Organizer?',
    a: 'Untuk Full Planning disarankan 6 hingga 12 bulan sebelum acara, sedangkan Pendampingan Hari H idealnya 2 hingga 3 bulan sebelumnya.',
  },
  {
    q: 'Apakah bisa memakai vendor pilihan keluarga sendiri?',
    a: 'Bisa. Pada paket Pendampingan Hari H, tim kami menyelaraskan semua vendor pilihan keluarga dalam satu rapat teknis dan rundown resmi.',
  },
  {
    q: 'Apakah melayani acara di luar kota?',
    a: 'Ya, tim kami berpengalaman menangani resepsi di Yogyakarta, Bandung, Semarang, dan Jabodetabek dengan jadwal survei lokasi terencana.',
  },
] as const;

export default function Wedding() {
  const [searchParams] = useSearchParams();
  const menu = useDisclosure();
  const [activeMood, setActiveMood] = useState<(typeof moodboards)[number]['id']>('garden');
  const [activeSession, setActiveSession] = useState<keyof typeof rundowns>('akad');

  const [couple, setCouple] = useState('');
  const [date, setDate] = useState('');
  const [selectedPkg, setSelectedPkg] = useState('Pendampingan Hari H');
  const [guests, setGuests] = useState('150 - 300 tamu');
  const [city, setCity] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    document.title = 'Sekar Wedding Organizer | Demo Wedding & Event Editorial';
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute(
        'content',
        'Demo website wedding organizer editorial dengan moodboard interaktif, contoh rundown hari-H, pilihan paket, dan form konsultasi tanggal.'
      );
  }, []);

  const isShot = searchParams.get('shot') === '1';
  const currentMood = moodboards.find((m) => m.id === activeMood) ?? moodboards[0];
  const headerTop = isShot ? 'top-0' : 'top-12';

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!couple.trim() || !date || !city.trim()) {
      setError('Mohon isi nama pasangan, tanggal rencana, dan kota acara.');
      return;
    }
    setError('');
    setSubmitted(true);
  }

  function pickPackage(name: string) {
    setSelectedPkg(name);
    setSubmitted(false);
    document.getElementById('konsultasi')?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <div className="min-h-[100dvh] overflow-x-clip bg-[#F8FAF7] font-manrope text-[#253324]">
      <DemoBar title="Sekar Wedding Organizer (Wedding & Event)" />
      <DemoTopCallStrip config={demoConversion.wedding} />

      <header className={`sticky ${headerTop} z-40 border-b border-[#253324]/10 bg-[#F8FAF7]/95 backdrop-blur-sm`}>
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-8">
          <a href="#beranda" className="font-cormorant text-2xl font-medium tracking-tight">
            Sekar Organizer
          </a>

          <nav aria-label="Navigasi Sekar Wedding Organizer" className="hidden md:block">
            <ul className="flex items-center gap-8 text-sm text-[#546452]">
              <li><a href="#galeri" className="transition-base hover:text-[#253324]">Moodboard</a></li>
              <li><a href="#rundown" className="transition-base hover:text-[#253324]">Rundown</a></li>
              <li><a href="#paket" className="transition-base hover:text-[#253324]">Layanan</a></li>
              <li><a href="#konsultasi" className="transition-base hover:text-[#253324]">Konsultasi</a></li>
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#konsultasi"
              className="hidden min-h-10 items-center whitespace-nowrap rounded-full bg-[#354B34] px-5 text-sm font-medium text-white transition-base hover:bg-[#273826] md:inline-flex"
            >
              Diskusi Tanggal
            </a>
            <button
              type="button"
              onClick={menu.toggle}
              aria-expanded={menu.open}
              aria-label={menu.open ? 'Tutup menu Sekar' : 'Buka menu Sekar'}
              className="grid size-10 place-items-center rounded-full border border-[#253324]/15 md:hidden"
            >
              {menu.open ? <X className="size-5" /> : <List className="size-5" />}
            </button>
          </div>
        </div>

        {menu.open && (
          <nav aria-label="Menu mobile Sekar" className="border-t border-[#253324]/10 bg-[#F8FAF7] px-4 py-4 md:hidden">
            <ul className="space-y-2 text-base font-medium">
              <li><a href="#galeri" onClick={menu.close} className="flex min-h-11 items-center py-2">Moodboard</a></li>
              <li><a href="#rundown" onClick={menu.close} className="flex min-h-11 items-center py-2">Contoh Rundown</a></li>
              <li><a href="#paket" onClick={menu.close} className="flex min-h-11 items-center py-2">Layanan</a></li>
              <li><a href="#konsultasi" onClick={menu.close} className="flex min-h-11 items-center py-2">Konsultasi</a></li>
            </ul>
          </nav>
        )}
      </header>

      <main>
        {/* Full-Viewport Botanical Editorial Cover Hero (100dvh PC) + Triptych Band */}
        <section
          id="beranda"
          className={`relative isolate flex w-full flex-col justify-center overflow-hidden bg-[#1D2B1D] text-white ${
            isShot ? 'min-h-[calc(100dvh-4rem)]' : 'min-h-[calc(100dvh-7rem)]'
          }`}
        >
          <img
            src="/images/demos/wedding/venue.webp"
            alt="Penataan meja resepsi taman malam hari dengan lampu hangat"
            width={1376}
            height={768}
            loading="eager"
            fetchPriority="high"
            className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-[#162316]/72 via-[#162316]/58 to-[#162316]/82"
          />

          <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-8">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D8E6D4]">
              Demo Konsep: Perencana Pernikahan &amp; Acara Keluarga
            </p>
            <h1 className="mt-4 pb-1 font-cormorant text-balance text-5xl font-medium leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-[4.5rem]">
              Bingung atur banyak vendor menjelang hari H? Biar tim kami atur hingga <em className="italic text-[#D8E6D4]">tenang dinikmati.</em>
            </h1>
            <p className="mx-auto mt-5 max-w-[48ch] text-base leading-relaxed text-white/85">
              Dari penyusunan konsep, kurasi vendor, hingga alur acara menit demi menit di hari bahagia Anda.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#konsultasi"
                className="inline-flex min-h-12 items-center gap-2 whitespace-nowrap rounded-full bg-white px-7 text-sm font-semibold text-[#1D2B1D] transition-base hover:bg-[#E6EDE4]"
              >
                <Calendar className="size-4" aria-hidden="true" />
                Cek Tanggal Acara
              </a>
              <a
                href="#paket"
                className="inline-flex min-h-12 items-center whitespace-nowrap rounded-full border border-white/35 bg-[#162316]/55 px-7 text-sm font-semibold text-white transition-base hover:bg-white/15"
              >
                Lihat Paket
              </a>
            </div>
          </div>
        </section>

        {/* Triptych Photo Editorial Strip */}
        <section className="mx-auto max-w-[1440px] px-4 py-12 sm:px-8 sm:py-16">
          <div className="grid gap-4 sm:grid-cols-12 sm:items-center">
            <div className="overflow-hidden rounded-2xl bg-[#E6EDE4] sm:col-span-4">
              <img
                src="/images/demos/wedding/details.webp"
                alt="Detail cincin pernikahan di atas buket bunga putih"
                width={800}
                height={600}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover sm:aspect-[4/5]"
              />
            </div>
            <div className="overflow-hidden rounded-2xl bg-[#E6EDE4] sm:col-span-4">
              <img
                src="/images/demos/wedding/hero.webp"
                alt="Pasangan pengantin berjalan santai di taman acara pernikahan"
                width={896}
                height={1120}
                loading="lazy"
                className="aspect-[4/5] w-full object-cover object-top"
              />
            </div>
            <div className="overflow-hidden rounded-2xl bg-[#E6EDE4] sm:col-span-4">
              <img
                src="/images/demos/wedding/venue.webp"
                alt="Penataan meja resepsi taman malam hari dengan lampu hangat"
                width={800}
                height={600}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover sm:aspect-[4/5]"
              />
            </div>
          </div>
        </section>

        {/* Interactive Moodboard & Swatches */}
        <section id="galeri" className="bg-[#E6EDE4] py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <h2 className="font-cormorant text-3xl font-medium tracking-tight sm:text-5xl">
                  Konsep Suasana Acara
                </h2>
                <p className="mt-2 text-sm text-[#546452]">
                  Pilih inspirasi konsep untuk melihat palet warna dan arahan tata ruangnya.
                </p>
              </div>
              <div role="tablist" aria-label="Pilih konsep moodboard" className="flex flex-wrap gap-2">
                {moodboards.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    role="tab"
                    aria-selected={activeMood === m.id}
                    onClick={() => setActiveMood(m.id)}
                    className={`min-h-10 rounded-full px-4 text-sm font-medium transition-base ${
                      activeMood === m.id
                        ? 'bg-[#354B34] text-white'
                        : 'border border-[#253324]/15 bg-white text-[#253324] hover:bg-[#F8FAF7]'
                    }`}
                  >
                    {m.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-10 grid items-center gap-8 rounded-3xl bg-white p-5 sm:p-8 lg:grid-cols-[1.2fr_0.8fr]">
              <img
                src={currentMood.image}
                alt={currentMood.alt}
                width={1100}
                height={738}
                loading="lazy"
                className="aspect-[16/10] w-full rounded-2xl object-cover"
              />
              <div className="space-y-4">
                <h3 className="font-cormorant text-3xl font-medium">{currentMood.name}</h3>
                <p className="text-sm leading-relaxed text-[#546452]">{currentMood.note}</p>
                <div className="rounded-2xl bg-[#E6EDE4]/80 p-4">
                  <div className="flex items-center gap-2">
                    {currentMood.swatches.map((hex) => (
                      <span
                        key={hex}
                        className="size-7 rounded-full border border-black/10"
                        style={{ backgroundColor: hex }}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="mt-3 text-sm text-[#253324]">
                    <span className="font-semibold">Palet Warna:</span> {currentMood.palette}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Sample Rundown */}
        <section id="rundown" className="mx-auto max-w-7xl px-4 py-16 sm:px-8 sm:py-24">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
            <div>
              <h2 className="font-cormorant text-3xl font-medium tracking-tight sm:text-5xl">
                Contoh Alur Hari Acara
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#546452] sm:text-base">
                Semua keluarga dan vendor menerima satu jadwal presisi agar acara berjalan tenang tanpa tergesa.
              </p>
              <div role="tablist" aria-label="Pilih sesi rundown" className="mt-6 flex gap-2">
                {(['akad', 'resepsi'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={activeSession === tab}
                    onClick={() => setActiveSession(tab)}
                    className={`min-h-10 rounded-full px-5 text-sm font-semibold transition-base ${
                      activeSession === tab
                        ? 'bg-[#354B34] text-white'
                        : 'border border-[#253324]/15 bg-white text-[#253324] hover:bg-[#E6EDE4]'
                    }`}
                  >
                    {tab === 'akad' ? 'Sesi Akad Pagi' : 'Sesi Resepsi Sore'}
                  </button>
                ))}
              </div>
            </div>

            <ol className="divide-y divide-[#253324]/12 rounded-3xl border border-[#253324]/12 bg-white px-6 py-2">
              {rundowns[activeSession].map((row) => (
                <li key={row.time} className="flex items-start gap-4 py-5">
                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#E6EDE4] px-3 py-1 text-xs font-bold tabular-nums text-[#253324]">
                    <Clock className="size-3.5 text-[#354B34]" aria-hidden="true" />
                    {row.time}
                  </span>
                  <p className="text-sm leading-relaxed text-[#253324] sm:text-base">{row.activity}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Packages */}
        <section id="paket" className="border-t border-[#253324]/10 bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <h2 className="font-cormorant text-3xl font-medium tracking-tight sm:text-5xl">
              Pilihan Pendampingan Acara
            </h2>
            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {packages.map((pkg) => (
                <article key={pkg.name} className="flex min-w-0 flex-col rounded-3xl border border-[#253324]/12 bg-[#F8FAF7] p-6">
                  <p className="text-xs font-semibold text-[#546452]">{pkg.capacity}</p>
                  <h3 className="mt-2 font-cormorant text-2xl font-medium sm:text-3xl">{pkg.name}</h3>
                  <p className="mt-1 text-sm font-bold text-[#354B34]">{pkg.guide}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#546452]">{pkg.summary}</p>
                  <ul className="mt-6 space-y-2.5 border-t border-[#253324]/10 pt-5 text-sm">
                    {pkg.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <Handshake className="mt-0.5 size-4 shrink-0 text-[#354B34]" aria-hidden="true" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => pickPackage(pkg.name)}
                    className="mt-6 inline-flex min-h-11 w-full items-center justify-center rounded-full border border-[#253324]/25 text-sm font-semibold text-[#253324] transition-base hover:bg-[#354B34] hover:text-white"
                  >
                    Pilih Paket Ini
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Consultation Form + Compact FAQ */}
        <section id="konsultasi" className="bg-[#E6EDE4] py-16 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-8 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="rounded-3xl bg-white p-6 shadow-soft sm:p-10">
              <h2 className="font-cormorant text-3xl font-medium sm:text-4xl">Konsultasi Rencana Pernikahan</h2>
              <p className="mt-2 text-sm text-[#546452]">
                Bagikan rencana tanggal dan kota acara Anda untuk sesi diskusi awal bersama planner kami.
              </p>

              {submitted ? (
                <div className="mt-6 space-y-4 rounded-2xl bg-[#E6EDE4] p-6">
                  <div className="flex items-center gap-2 font-semibold text-[#253324]">
                    <CheckCircle className="size-5 text-[#354B34]" aria-hidden="true" />
                    <span>Jadwal Diskusi Siap Diproses</span>
                  </div>
                  <p className="text-sm leading-relaxed text-[#546452]">
                    Terima kasih, <strong className="text-[#253324]">{couple}</strong>. Rencana{' '}
                    <strong className="text-[#253324]">{selectedPkg}</strong> pada tanggal{' '}
                    <strong className="text-[#253324]">{date}</strong> di{' '}
                    <strong className="text-[#253324]">{city}</strong> ({guests}) tercatat pada simulasi demo ini.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setCouple('');
                      setDate('');
                      setCity('');
                    }}
                    className="inline-flex min-h-10 items-center rounded-full border border-[#253324]/20 bg-white px-4 text-sm font-medium"
                  >
                    Isi Ulang Form
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="wd-couple" className="block text-sm font-medium">
                        Nama Pasangan
                      </label>
                      <input
                        id="wd-couple"
                        type="text"
                        value={couple}
                        onChange={(e) => setCouple(e.target.value)}
                        placeholder="Contoh: Raka & Sekar"
                        className="mt-1.5 min-h-11 w-full rounded-xl border border-[#253324]/20 px-3.5 text-sm placeholder:text-[#546452]/65"
                      />
                    </div>
                    <div>
                      <label htmlFor="wd-date" className="block text-sm font-medium">
                        Tanggal Rencana Acara
                      </label>
                      <input
                        id="wd-date"
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="mt-1.5 min-h-11 w-full rounded-xl border border-[#253324]/20 px-3 text-sm"
                      />
                    </div>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-3">
                    <div>
                      <label htmlFor="wd-pkg" className="block text-sm font-medium">
                        Pendampingan
                      </label>
                      <select
                        id="wd-pkg"
                        value={selectedPkg}
                        onChange={(e) => setSelectedPkg(e.target.value)}
                        className="mt-1.5 min-h-11 w-full rounded-xl border border-[#253324]/20 px-3 text-sm"
                      >
                        <option>Intimate Reception</option>
                        <option>Pendampingan Hari H</option>
                        <option>Full Planning</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="wd-guests" className="block text-sm font-medium">
                        Perkiraan Tamu
                      </label>
                      <select
                        id="wd-guests"
                        value={guests}
                        onChange={(e) => setGuests(e.target.value)}
                        className="mt-1.5 min-h-11 w-full rounded-xl border border-[#253324]/20 px-3 text-sm"
                      >
                        <option>Di bawah 150 tamu</option>
                        <option>150 - 300 tamu</option>
                        <option>300 - 600 tamu</option>
                        <option>Lebih dari 600 tamu</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="wd-city" className="block text-sm font-medium">
                        Kota Acara
                      </label>
                      <input
                        id="wd-city"
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="Contoh: Yogyakarta"
                        className="mt-1.5 min-h-11 w-full rounded-xl border border-[#253324]/20 px-3.5 text-sm placeholder:text-[#546452]/65"
                      />
                    </div>
                  </div>
                  {error && <p className="text-sm font-medium text-red-700">{error}</p>}
                  <button
                    type="submit"
                    className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[#354B34] px-6 text-sm font-semibold text-white transition-base hover:bg-[#273826]"
                  >
                    Kirim Rencana Acara
                  </button>
                </form>
              )}
            </div>

            <div className="space-y-3">
              <h3 className="font-cormorant text-3xl font-medium">Pertanyaan Calon Pengantin</h3>
              {weddingFaqs.map((item) => (
                <details
                  key={item.q}
                  className="group rounded-2xl border border-[#253324]/12 bg-white px-5 py-4"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold text-[#253324]">
                    <span>{item.q}</span>
                    <CaretDown
                      className="size-4 shrink-0 text-[#546452] transition-transform group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-[#546452]">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <DemoProofSection config={demoConversion.wedding} />

      <footer className="border-t border-[#253324]/10 bg-[#F8FAF7] py-8 text-sm text-[#546452]">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 sm:flex-row sm:justify-between sm:px-8">
          <p className="font-cormorant text-xl font-medium text-[#253324]">Sekar Wedding Organizer</p>
          <p>Konsep website demo oleh Web by Aga</p>
        </div>
      </footer>
    </div>
  );
}
