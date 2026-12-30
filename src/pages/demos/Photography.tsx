import { Aperture, Camera, Check, CheckCircle, CaretLeft, CaretRight, FilmSlate, ArrowsOut, List, X } from '@phosphor-icons/react';
import { useEffect, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { DemoBar } from '../../components/ui/DemoBar';
import { DemoProofSection, DemoTopCallStrip } from '../../components/ui/DemoConversionKit';
import { demoConversion } from '../../data/demoConversion';
import { formatRupiah } from '../../data/pricing';
import { useDisclosure } from '../../hooks/useDisclosure';

type PhotoCategory = 'Semua' | 'Potret' | 'Pasangan' | 'Acara';

const categories: readonly PhotoCategory[] = ['Semua', 'Potret', 'Pasangan', 'Acara'];

const heroReels = [
  {
    id: 'cinema-rig',
    label: '01 / Komersial',
    caption: 'Produksi Video Brand 4K',
    exif: '24mm Anamorphic | f/2.0 | ISO 400',
    image: '/images/demos/photography/hero.webp',
    alt: 'Videografer mengoperasikan kamera sinema dengan gimbal saat golden hour',
  },
  {
    id: 'editorial-portrait',
    label: '02 / Potret Studio',
    caption: 'Editorial Monochrome',
    exif: '85mm Prime | f/1.8 | ISO 160',
    image: '/images/demos/photography/portrait.webp',
    alt: 'Potret studio dramatis dengan pencahayaan samping pada latar gelap',
  },
  {
    id: 'golden-couple',
    label: '03 / Pasangan',
    caption: 'Senja Kebun Raya',
    exif: '50mm Prime | f/1.4 | ISO 200',
    image: '/images/demos/photography/couple.webp',
    alt: 'Pasangan tertawa santai di taman dengan cahaya matahari sore',
  },
] as const;

const gallery = [
  {
    id: 'studio-potret',
    title: 'Editorial Studio Monochrome',
    category: 'Potret' as const,
    format: 'Foto Studio 35mm',
    lens: '85mm f/1.8 | Side Key Light',
    image: '/images/demos/photography/portrait.webp',
    alt: 'Potret studio dramatis dengan pencahayaan samping pada latar gelap',
  },
  {
    id: 'golden-couple',
    title: 'Senja di Kebun Raya',
    category: 'Pasangan' as const,
    format: 'Sesi Outdoor Prewedding',
    lens: '50mm f/1.4 | Natural Backlight',
    image: '/images/demos/photography/couple.webp',
    alt: 'Pasangan tertawa santai di taman dengan cahaya matahari sore',
  },
  {
    id: 'street-cinema',
    title: 'Produksi Film Pendek Jalanan',
    category: 'Acara' as const,
    format: 'Video Komersial 4K',
    lens: '24mm Anamorphic | Gimbal Rig',
    image: '/images/demos/photography/hero.webp',
    alt: 'Videografer mengoperasikan kamera sinema dengan gimbal saat golden hour',
  },
  {
    id: 'malam-resepsi',
    title: 'Resepsi Taman Malam',
    category: 'Acara' as const,
    format: 'Dokumentasi Event',
    lens: '35mm f/1.4 | Ambient String Light',
    image: '/images/demos/wedding/venue.webp',
    alt: 'Suasana resepsi luar ruangan malam hari dengan lampu gantung hangat',
  },
];

const packages = [
  {
    id: 'portrait',
    icon: Camera,
    title: 'Potret & Profil Brand',
    price: 1500000,
    duration: 'Sesi 3 jam',
    desc: 'Untuk personal branding, tim bisnis, atau katalog produk berkarakter.',
    deliverable: '30 foto terkurasi, koreksi warna sinematik, galeri unduhan cloud.',
  },
  {
    id: 'event',
    icon: Aperture,
    title: 'Dokumentasi Acara & Pasangan',
    price: 3800000,
    duration: 'Liputan 8 jam',
    desc: 'Pendekatan candid yang menangkap emosi alami tanpa arahan kaku.',
    deliverable: '2 fotografer + 1 videografer, video highlight 3 menit, arsip penuh.',
  },
  {
    id: 'commercial',
    icon: FilmSlate,
    title: 'Video Profil Bisnis 4K',
    price: 5500000,
    duration: '1 hari produksi',
    desc: 'Video komersial untuk website, iklan sosial media, dan profil perusahaan.',
    deliverable: 'Naskah visual, rig gimbal 4K, color grading, versi 16:9 dan 9:16.',
  },
] as const;

const addons = [
  { id: 'drone', label: 'Aerial Drone 4K', price: 950000 },
  { id: 'express', label: 'Express Edit 48 Jam', price: 600000 },
  { id: 'raw', label: 'Arsip File RAW', price: 400000 },
] as const;

export default function Photography() {
  const [searchParams] = useSearchParams();
  const menu = useDisclosure();
  const [activeReel, setActiveReel] = useState(0);
  const [filter, setFilter] = useState<PhotoCategory>('Semua');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [selectedPkgId, setSelectedPkgId] = useState<(typeof packages)[number]['id']>('portrait');
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);

  const [clientName, setClientName] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [error, setError] = useState('');
  const [booked, setBooked] = useState(false);

  useEffect(() => {
    document.title = 'Kala Frame | Demo Fotografi & Videografi Sinematik';
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute(
        'content',
        'Demo website studio fotografi dan videografi gelap sinematik dengan galeri lightbox, kalkulator paket sesi, dan booking jadwal.'
      );
  }, []);

  const items = filter === 'Semua' ? gallery : gallery.filter((g) => g.category === filter);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') setLightboxIdx((i) => (i === null ? null : (i + 1) % items.length));
      if (e.key === 'ArrowLeft') setLightboxIdx((i) => (i === null ? null : (i - 1 + items.length) % items.length));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, items.length]);

  const isShot = searchParams.get('shot') === '1';
  const headerTop = isShot ? 'top-0' : 'top-12';
  const activePhoto = lightboxIdx !== null ? items[lightboxIdx] : null;
  const currentReel = heroReels[activeReel] ?? heroReels[0];
  const currentPkg = packages.find((p) => p.id === selectedPkgId) ?? packages[0];
  const addonTotal = addons
    .filter((a) => selectedAddons.includes(a.id))
    .reduce((sum, a) => sum + a.price, 0);
  const grandTotal = currentPkg.price + addonTotal;

  function toggleAddon(id: string) {
    setSelectedAddons((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  function handleBooking(e: FormEvent) {
    e.preventDefault();
    if (!clientName.trim() || !eventDate) {
      setError('Mohon lengkapi nama dan rencana tanggal sesi.');
      return;
    }
    setError('');
    setBooked(true);
  }

  function jumpToBooking(id: (typeof packages)[number]['id']) {
    setSelectedPkgId(id);
    setBooked(false);
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <div className="min-h-[100dvh] overflow-x-clip bg-[#09090B] font-sans text-[#F4F3EF]">
      <DemoBar title="Kala Frame (Fotografi & Videografi)" />
      <DemoTopCallStrip config={demoConversion.photography} />

      <header className={`sticky ${headerTop} z-40 border-b border-[#27272A] bg-[#09090B]/95 backdrop-blur-sm`}>
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-8">
          <a href="#top" className="font-grotesk text-lg font-bold tracking-[0.12em]">
            KALA FRAME
          </a>

          <nav aria-label="Navigasi Kala Frame" className="hidden md:block">
            <ul className="flex items-center gap-8 text-xs font-medium uppercase tracking-[0.12em] text-[#A1A1AA]">
              <li><a href="#karya" className="transition-base hover:text-[#F4F3EF]">Galeri</a></li>
              <li><a href="#paket" className="transition-base hover:text-[#F4F3EF]">Rate Card</a></li>
              <li><a href="#booking" className="transition-base hover:text-[#F4F3EF]">Booking</a></li>
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#booking"
              className="hidden min-h-10 items-center whitespace-nowrap rounded-full bg-[#E0A44B] px-5 text-xs font-bold uppercase tracking-[0.08em] text-[#09090B] transition-base hover:bg-[#ebb768] md:inline-flex"
            >
              Cek Jadwal
            </a>
            <button
              type="button"
              onClick={menu.toggle}
              aria-expanded={menu.open}
              aria-label={menu.open ? 'Tutup menu Kala Frame' : 'Buka menu Kala Frame'}
              className="grid size-10 place-items-center rounded-full border border-[#27272A] md:hidden"
            >
              {menu.open ? <X className="size-5" /> : <List className="size-5" />}
            </button>
          </div>
        </div>

        {menu.open && (
          <nav aria-label="Menu mobile Kala Frame" className="border-t border-[#27272A] bg-[#09090B] px-4 py-4 md:hidden">
            <ul className="space-y-2 text-sm font-medium uppercase tracking-[0.08em]">
              <li><a href="#karya" onClick={menu.close} className="block py-2">Galeri</a></li>
              <li><a href="#paket" onClick={menu.close} className="block py-2">Rate Card</a></li>
              <li><a href="#booking" onClick={menu.close} className="block py-2">Booking</a></li>
            </ul>
          </nav>
        )}
      </header>

      <main>
        {/* True Edge-to-Edge Full-Viewport Cinema Stage Hero with Live Reel Switcher */}
        <section
          id="top"
          className={`relative isolate flex w-full flex-col justify-end overflow-hidden border-b border-[#27272A] bg-[#09090B] ${
            isShot ? 'min-h-[calc(100dvh-4rem)]' : 'min-h-[calc(100dvh-7rem)]'
          }`}
        >
          <img
            src={currentReel.image}
            alt={currentReel.alt}
            width={1264}
            height={848}
            loading="eager"
            fetchPriority="high"
            className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover object-top"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-[#09090B]/95 via-[#09090B]/40 to-[#09090B]/25"
          />

          <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-6 px-4 pb-10 pt-20 sm:px-8 lg:flex-row lg:items-end lg:justify-between lg:pb-14">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#E0A44B]">
                Demo Konsep: {currentReel.exif}
              </p>
              <h1 className="mt-3 font-grotesk text-balance text-4xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[3.25rem]">
                Khawatir momen penting lewat tanpa dokumentasi rapi? Kami siap liput.
              </h1>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#karya"
                  className="inline-flex min-h-12 items-center whitespace-nowrap bg-[#E0A44B] px-7 text-sm font-bold text-[#09090B] transition-base hover:bg-[#ebb768]"
                >
                  Lihat Galeri
                </a>
                <a
                  href="#paket"
                  className="inline-flex min-h-12 items-center whitespace-nowrap border border-white/30 bg-[#09090B]/65 px-7 text-sm font-semibold text-white backdrop-blur-xs transition-base hover:border-white/65"
                >
                  Rate Card &amp; Paket
                </a>
              </div>
            </div>

            <div className="flex gap-2.5 overflow-x-auto pb-1 lg:shrink-0">
              {heroReels.map((reel, i) => {
                const active = i === activeReel;
                return (
                  <button
                    key={reel.id}
                    type="button"
                    onClick={() => setActiveReel(i)}
                    className={`flex shrink-0 items-center gap-2.5 border p-2 pr-3.5 text-left transition-base ${
                      active
                        ? 'border-[#E0A44B] bg-[#09090B]/90 text-white'
                        : 'border-white/15 bg-[#09090B]/60 text-[#A1A1AA] hover:border-white/40'
                    }`}
                  >
                    <img
                      src={reel.image}
                      alt=""
                      width={56}
                      height={40}
                      aria-hidden="true"
                      className="h-10 w-12 object-cover object-top"
                    />
                    <span className="text-xs">
                      <span className="block font-semibold text-white">{reel.label}</span>
                      <span className="block text-[11px] text-[#A1A1AA]">{reel.caption}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Curated Gallery */}
        <section id="karya" className="mx-auto max-w-7xl px-4 py-16 sm:px-8 sm:py-24">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-grotesk text-3xl font-bold tracking-tight sm:text-4xl">Kurasi Galeri</h2>
              <p className="mt-2 text-sm text-[#A1A1AA]">
                Pilih kategori atau klik foto untuk membuka lightbox layar penuh.
              </p>
            </div>

            <div role="tablist" aria-label="Filter galeri foto" className="flex flex-wrap gap-2">
              {categories.map((cat) => {
                const active = filter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setFilter(cat);
                      setLightboxIdx(null);
                    }}
                    className={`min-h-10 rounded-full px-4 text-sm font-medium transition-base ${
                      active
                        ? 'bg-[#E0A44B] text-[#09090B]'
                        : 'border border-[#27272A] bg-[#141417] text-[#F4F3EF] hover:border-white/35'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {items.map((item, idx) => (
              <figure
                key={item.id}
                className="group overflow-hidden rounded-2xl border border-[#27272A] bg-[#141417]"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  aria-label={`Perbesar foto ${item.title}`}
                  className="relative block w-full overflow-hidden text-left"
                >
                  <img
                    src={item.image}
                    alt={item.alt}
                    width={896}
                    height={672}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover object-top transition-base group-hover:scale-[1.03]"
                  />
                  <span className="absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-[#09090B]/75 text-[#F4F3EF] opacity-85 transition-base group-hover:opacity-100">
                    <ArrowsOut className="size-4" aria-hidden="true" />
                  </span>
                </button>
                <figcaption className="flex items-baseline justify-between gap-4 p-5">
                  <div>
                    <h3 className="font-grotesk text-lg font-semibold">{item.title}</h3>
                    <p className="mt-0.5 text-xs text-[#A1A1AA]">
                      {item.format} | {item.lens}
                    </p>
                  </div>
                  <span className="shrink-0 text-xs font-semibold text-[#E0A44B]">{item.category}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* Rate Card + Interactive Add-ons */}
        <section id="paket" className="border-y border-[#27272A] bg-[#141417] py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <h2 className="font-grotesk text-3xl font-bold tracking-tight sm:text-4xl">Rate Card & Tambahan</h2>
            <p className="mt-2 max-w-xl text-sm text-[#A1A1AA]">
              Pilih paket utama lalu centang kebutuhan tambahan untuk melihat estimasi biaya sesi langsung.
            </p>

            <div className="mt-10 grid gap-5 lg:grid-cols-3">
              {packages.map((pkg) => {
                const Icon = pkg.icon;
                const active = pkg.id === selectedPkgId;
                return (
                  <article
                    key={pkg.id}
                    className={`flex flex-col rounded-2xl border p-6 transition-base ${
                      active ? 'border-[#E0A44B] bg-[#09090B]' : 'border-[#27272A] bg-[#09090B]/55'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="grid size-10 place-items-center rounded-xl border border-[#27272A] bg-[#141417] text-[#E0A44B]">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <span className="text-xs font-medium text-[#A1A1AA]">{pkg.duration}</span>
                    </div>
                    <h3 className="mt-5 font-grotesk text-xl font-bold">{pkg.title}</h3>
                    <p className="mt-2 font-grotesk text-2xl font-bold tabular-nums text-[#E0A44B]">
                      {formatRupiah(pkg.price)}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">{pkg.desc}</p>
                    <p className="mt-4 border-t border-[#27272A] pt-4 text-xs leading-relaxed text-[#F4F3EF]/85">
                      {pkg.deliverable}
                    </p>
                    <button
                      type="button"
                      onClick={() => jumpToBooking(pkg.id)}
                      className={`mt-6 inline-flex min-h-11 w-full items-center justify-center rounded-full text-sm font-semibold transition-base ${
                        active
                          ? 'bg-[#E0A44B] text-[#09090B] hover:bg-[#ebb768]'
                          : 'border border-[#27272A] text-[#F4F3EF] hover:border-[#E0A44B] hover:text-[#E0A44B]'
                      }`}
                    >
                      {active ? 'Paket Terpilih' : 'Pilih Paket'}
                    </button>
                  </article>
                );
              })}
            </div>

            <div className="mt-6 flex flex-col gap-5 rounded-2xl border border-[#27272A] bg-[#09090B] p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap gap-2.5">
                {addons.map((a) => {
                  const checked = selectedAddons.includes(a.id);
                  return (
                    <button
                      key={a.id}
                      type="button"
                      onClick={() => toggleAddon(a.id)}
                      aria-pressed={checked}
                      className={`inline-flex min-h-10 items-center gap-2 rounded-full border px-4 text-xs font-semibold transition-base ${
                        checked
                          ? 'border-[#E0A44B] bg-[#E0A44B]/15 text-[#E0A44B]'
                          : 'border-[#27272A] text-[#A1A1AA] hover:border-white/35 hover:text-white'
                      }`}
                    >
                      {checked && <Check className="size-3.5" aria-hidden="true" />}
                      {a.label} (+{formatRupiah(a.price)})
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#27272A] pt-4 lg:border-t-0 lg:pt-0">
                <div className="min-w-0">
                  <p className="text-xs text-[#A1A1AA]">Total Estimasi ({currentPkg.title})</p>
                  <p className="font-grotesk text-xl font-bold tabular-nums text-white sm:text-2xl">{formatRupiah(grandTotal)}</p>
                </div>
                <a
                  href="#booking"
                  className="inline-flex min-h-10 shrink-0 items-center whitespace-nowrap rounded-full bg-[#E0A44B] px-5 text-xs font-bold text-[#09090B] transition-base hover:bg-[#ebb768]"
                >
                  Lanjut Booking
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Booking Section */}
        <section id="booking" className="mx-auto max-w-7xl px-4 py-16 sm:px-8 sm:py-24">
          <div className="grid gap-10 rounded-3xl border border-[#27272A] bg-[#141417] p-6 sm:p-10 lg:grid-cols-2">
            <div>
              <h2 className="font-grotesk text-3xl font-bold tracking-tight">Booking Jadwal Produksi</h2>
              <p className="mt-3 max-w-[42ch] text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                Kami memeriksa ketersediaan kru dan mengirimkan rincian persiapan lokasi serta jadwal pemotretan.
              </p>
              <div className="mt-6 rounded-2xl border border-[#27272A] bg-[#09090B] p-4 text-sm">
                <p className="text-xs uppercase tracking-[0.12em] text-[#E0A44B]">Ringkasan Pilihan</p>
                <p className="mt-1 font-semibold text-white">
                  {currentPkg.title} ({formatRupiah(grandTotal)})
                </p>
                {selectedAddons.length > 0 && (
                  <p className="mt-1 text-xs text-[#A1A1AA]">
                    Tambahan: {addons.filter((a) => selectedAddons.includes(a.id)).map((a) => a.label).join(', ')}
                  </p>
                )}
              </div>
            </div>

            {booked ? (
              <div className="flex flex-col justify-center space-y-4 rounded-2xl border border-[#E0A44B]/35 bg-[#09090B] p-6">
                <div className="flex items-center gap-2 text-[#E0A44B]">
                  <CheckCircle className="size-5" aria-hidden="true" />
                  <h3 className="font-grotesk text-lg font-semibold">Permintaan Jadwal Terkirim</h3>
                </div>
                <p className="text-sm leading-relaxed text-[#A1A1AA]">
                  Halo <strong className="text-[#F4F3EF]">{clientName}</strong>, permintaan{' '}
                  <strong className="text-[#F4F3EF]">{currentPkg.title}</strong> ({formatRupiah(grandTotal)}) untuk
                  tanggal <strong className="text-[#F4F3EF]">{eventDate}</strong> dicatat pada simulasi demo.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setBooked(false);
                    setClientName('');
                    setEventDate('');
                  }}
                  className="inline-flex min-h-10 w-fit items-center rounded-full border border-[#27272A] px-4 text-sm text-[#F4F3EF]"
                >
                  Ubah Simulasi
                </button>
              </div>
            ) : (
              <form onSubmit={handleBooking} className="space-y-4" noValidate>
                <div>
                  <label htmlFor="ph-name" className="block text-sm font-medium">
                    Nama Anda / Nama Brand
                  </label>
                  <input
                    id="ph-name"
                    type="text"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="Contoh: Nadia Pratama"
                    className="mt-1.5 min-h-11 w-full rounded-xl border border-[#27272A] bg-[#09090B] px-3.5 text-sm text-[#F4F3EF] placeholder:text-[#A1A1AA]/65"
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="ph-type" className="block text-sm font-medium">
                      Paket Sesi
                    </label>
                    <select
                      id="ph-type"
                      value={selectedPkgId}
                      onChange={(e) => setSelectedPkgId(e.target.value as (typeof packages)[number]['id'])}
                      className="mt-1.5 min-h-11 w-full rounded-xl border border-[#27272A] bg-[#09090B] px-3 text-sm text-[#F4F3EF]"
                    >
                      {packages.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.title}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="ph-date" className="block text-sm font-medium">
                      Rencana Tanggal
                    </label>
                    <input
                      id="ph-date"
                      type="date"
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      className="mt-1.5 min-h-11 w-full rounded-xl border border-[#27272A] bg-[#09090B] px-3 text-sm text-[#F4F3EF]"
                    />
                  </div>
                </div>
                {error && <p className="text-sm text-amber-400">{error}</p>}
                <button
                  type="submit"
                  className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[#E0A44B] px-6 text-sm font-semibold text-[#09090B] transition-base hover:bg-[#ebb768]"
                >
                  Konfirmasi Jadwal
                </button>
              </form>
            )}
          </div>
        </section>
      </main>

      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          onClick={() => setLightboxIdx(null)}
        >
          <div className="relative w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Tutup lightbox"
              className="absolute right-3 top-3 z-10 grid size-10 place-items-center rounded-full bg-[#09090B]/85 text-white"
            >
              <X className="size-5" />
            </button>
            <img
              src={activePhoto.image}
              alt={activePhoto.alt}
              className="max-h-[75vh] w-full rounded-2xl bg-[#141417] object-contain"
            />
            <div className="mt-4 flex items-center justify-between gap-4 text-sm">
              <div>
                <p className="font-grotesk text-base font-semibold text-white">{activePhoto.title}</p>
                <p className="text-[#A1A1AA]">
                  {activePhoto.format} | {activePhoto.lens}
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setLightboxIdx((i) => (i === null ? 0 : (i - 1 + items.length) % items.length))}
                  aria-label="Foto sebelumnya"
                  className="grid size-10 place-items-center rounded-full border border-[#27272A] text-white"
                >
                  <CaretLeft className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxIdx((i) => (i === null ? 0 : (i + 1) % items.length))}
                  aria-label="Foto berikutnya"
                  className="grid size-10 place-items-center rounded-full border border-[#27272A] text-white"
                >
                  <CaretRight className="size-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <DemoProofSection config={demoConversion.photography} />

      <footer className="border-t border-[#27272A] py-8 text-sm text-[#A1A1AA]">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 sm:flex-row sm:justify-between sm:px-8">
          <p className="font-grotesk font-semibold text-[#F4F3EF]">Kala Frame</p>
          <p>Konsep website demo oleh Web by Aga</p>
        </div>
      </footer>
    </div>
  );
}
