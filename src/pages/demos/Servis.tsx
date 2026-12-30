import { CheckCircle } from '@phosphor-icons/react/dist/ssr/CheckCircle';
import { Clock } from '@phosphor-icons/react/dist/ssr/Clock';
import { DeviceMobile } from '@phosphor-icons/react/dist/ssr/DeviceMobile';
import { Drop } from '@phosphor-icons/react/dist/ssr/Drop';
import { Fan } from '@phosphor-icons/react/dist/ssr/Fan';
import { Hammer } from '@phosphor-icons/react/dist/ssr/Hammer';
import { Lightning } from '@phosphor-icons/react/dist/ssr/Lightning';
import { MapPin } from '@phosphor-icons/react/dist/ssr/MapPin';
import { Minus } from '@phosphor-icons/react/dist/ssr/Minus';
import { Plus } from '@phosphor-icons/react/dist/ssr/Plus';
import { ShieldCheck } from '@phosphor-icons/react/dist/ssr/ShieldCheck';
import { WhatsappLogo } from '@phosphor-icons/react/dist/ssr/WhatsappLogo';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { BusinessQrCard } from '../../components/ui/BusinessQrCard';
import { DemoBar } from '../../components/ui/DemoBar';
import { DemoProofSection, DemoTopCallStrip } from '../../components/ui/DemoConversionKit';
import { demoConversion } from '../../data/demoConversion';
import { WhatsAppLink } from '../../components/ui/WhatsAppLink';
import { formatRupiah } from '../../data/pricing';

type TechGroupId = 'ac' | 'air-listrik' | 'elektronik' | 'las-cctv';

interface TechItem {
  readonly id: string;
  readonly group: TechGroupId;
  readonly name: string;
  readonly unitLabel: string;
  readonly price: number;
  readonly duration: string;
  readonly detail: string;
}

const techGroups: readonly { id: TechGroupId; label: string; Icon: typeof Fan }[] = [
  { id: 'ac', label: 'AC & Kulkas', Icon: Fan },
  { id: 'air-listrik', label: 'Pompa, Listrik & Sedot WC', Icon: Lightning },
  { id: 'elektronik', label: 'HP, Laptop & TV', Icon: DeviceMobile },
  { id: 'las-cctv', label: 'Las, Kanopi & CCTV', Icon: Hammer },
];

const techItems: readonly TechItem[] = [
  {
    id: 'cuci-ac',
    group: 'ac',
    name: 'Cuci AC Split 0.5 - 1 PK',
    unitLabel: 'unit',
    price: 75000,
    duration: '45 menit',
    detail: 'Cuci evaporator, filter, kondensor luar, plus cek arus ampere dan saluran pembuangan.',
  },
  {
    id: 'freon-ac',
    group: 'ac',
    name: 'Cek Bocor & Isi Freon R32 / R410A',
    unitLabel: 'unit',
    price: 185000,
    duration: '60 menit',
    detail: 'Uji tekanan manifold, periksa sambungan flare pipa, dan pengisian freon terukur.',
  },
  {
    id: 'kulkas-cuci',
    group: 'ac',
    name: 'Servis Kulkas, Freezer & Mesin Cuci',
    unitLabel: 'unit',
    price: 165000,
    duration: '60 - 90 menit',
    detail: 'Penanganan kulkas kurang dingin, timer defrost, modul mesin cuci, atau pompa buang mampet.',
  },
  {
    id: 'pompa-sumur',
    group: 'air-listrik',
    name: 'Servis Pompa Air, Jet Pump & Sumur Bor',
    unitLabel: 'titik',
    price: 140000,
    duration: '60 menit',
    detail: 'Cek otomatis pressure switch, gulungan dinamo, tusen klep, dan tarikan jalur pipa air.',
  },
  {
    id: 'listrik-rumah',
    group: 'air-listrik',
    name: 'Teknisi Listrik Panggilan & Panel MCB',
    unitLabel: 'titik',
    price: 120000,
    duration: '45 - 60 menit',
    detail: 'Atasi korsleting, MCB sering turun, tambah jalur stop kontak, dan ganti lampu gedung/rumah.',
  },
  {
    id: 'sedot-wc',
    group: 'air-listrik',
    name: 'Sedot WC & Pelancaran Saluran Mampet',
    unitLabel: 'rit',
    price: 350000,
    duration: '60 menit',
    detail: 'Armada selang panjang tanpa bongkar lantai untuk septic tank penuh dan saluran dapur/WC.',
  },
  {
    id: 'servis-hp',
    group: 'elektronik',
    name: 'Ganti LCD, Baterai & Konektor HP',
    unitLabel: 'unit',
    price: 195000,
    duration: '45 - 90 menit',
    detail: 'Tersedia servis di tempat atau antar-jemput bergaransi untuk Android dan iPhone.',
  },
  {
    id: 'servis-laptop',
    group: 'elektronik',
    name: 'Servis Laptop, Ganti SSD & Install Ulang',
    unitLabel: 'unit',
    price: 150000,
    duration: '60 - 120 menit',
    detail: 'Pembersihan kipas, ganti thermal paste, upgrade RAM/SSD, dan perbaikan keyboard/engsel.',
  },
  {
    id: 'servis-tv',
    group: 'elektronik',
    name: 'Servis TV LED & Water Heater Panggilan',
    unitLabel: 'unit',
    price: 175000,
    duration: '60 menit',
    detail: 'Cek backlight, power supply TV LED, atau pembersihan elemen pemanas water heater.',
  },
  {
    id: 'las-kanopi',
    group: 'las-cctv',
    name: 'Bengkel Las Pagar, Kanopi & Teralis',
    unitLabel: 'm2',
    price: 385000,
    duration: 'Survei lokasi',
    detail: 'Pembuatan dan perbaikan pagar besi hollow, kanopi alderon/spandek, dan pintu lipat ruko.',
  },
  {
    id: 'pasang-cctv',
    group: 'las-cctv',
    name: 'Pasang & Setting CCTV Pantau HP',
    unitLabel: 'kamera',
    price: 275000,
    duration: '60 menit/titik',
    detail: 'Instalasi kabel rapi, konfigurasi DVR/NVR, serta aktivasi pantauan real-time lewat HP.',
  },
  {
    id: 'perbaikan-las',
    group: 'las-cctv',
    name: 'Las Panggilan Engsel Pagar & Rangka',
    unitLabel: 'kunjungan',
    price: 150000,
    duration: '60 menit',
    detail: 'Teknisi membawa mesin las portabel langsung ke lokasi untuk perbaikan engsel atau besi patah.',
  },
];

const coverageAreas = [
  'Semarang Tengah',
  'Tembalang & Banyumanik',
  'Pedurungan',
  'Semarang Barat',
  'Ungaran & Sekitarnya',
] as const;

const workStandards = [
  {
    title: 'Cek kendala dan tarif di depan',
    desc: 'Teknisi menjelaskan sumber kerusakan dan estimasi biaya sebelum pengerjaan atau ganti komponen.',
  },
  {
    title: 'Alat ukur dan suku cadang siap di kendaraan',
    desc: 'Mengurangi kunjungan berulang karena manifold, multimeter, dan sparepart umum sudah dibawa.',
  },
  {
    title: 'Cakupan area dan jam kedatangan pasti',
    desc: 'Pelanggan melihat daftar kecamatan terlayani sejak awal tanpa perlu tanya satu per satu.',
  },
  {
    title: 'Garansi servis tertulis 14 hari',
    desc: 'Keluhan berulang pada titik pengerjaan yang sama ditangani ulang tanpa biaya kunjungan tambahan.',
  },
] as const;

export default function ServisDemo() {
  const [searchParams] = useSearchParams();
  const [group, setGroup] = useState<TechGroupId>('ac');
  const [selectedId, setSelectedId] = useState<string>('cuci-ac');
  const [qty, setQty] = useState<number>(2);
  const [area, setArea] = useState<string>(coverageAreas[0]);
  const [customerName, setCustomerName] = useState<string>('');
  const [addressNote, setAddressNote] = useState<string>('');
  const [formError, setFormError] = useState<string>('');
  const [validated, setValidated] = useState<boolean>(false);

  useEffect(() => {
    document.title = 'LokaServis Teknik | Demo Teknisi Panggilan, AC, Pompa, Elektronik & Las | Web by Aga';
  }, []);

  const isShot = searchParams.get('shot') === '1';
  const headerTop = isShot ? 'top-0' : 'top-12';
  const visibleItems = techItems.filter((item) => item.group === group);
  const currentItem =
    visibleItems.find((item) => item.id === selectedId) ?? visibleItems[0] ?? techItems[0]!;
  const totalEstimate = currentItem.price * qty;

  const handleGroupChange = (nextGroup: TechGroupId) => {
    setGroup(nextGroup);
    const first = techItems.find((item) => item.group === nextGroup);
    if (first) setSelectedId(first.id);
    setQty(nextGroup === 'las-cctv' ? 4 : 1);
    setValidated(false);
  };

  const handleCheckForm = () => {
    if (customerName.trim().length < 2 || addressNote.trim().length < 5) {
      setFormError('Isi nama pemesan dan alamat singkat agar teknisi dapat mengatur rute kunjungan.');
      setValidated(false);
      return;
    }
    setFormError('');
    setValidated(true);
  };

  const waMessage = `Halo LokaServis Teknik (Demo Jasa Teknisi Panggilan),\n- Pemesan: ${
    customerName.trim() || 'Pelanggan Baru'
  }\n- Area: ${area}\n- Alamat: ${addressNote.trim() || '-'}\n- Layanan: ${currentItem.name} (${qty} ${
    currentItem.unitLabel
  })\n- Estimasi Awal: ${formatRupiah(totalEstimate)}`;

  return (
    <div className="min-h-[100dvh] overflow-x-clip bg-[#F6F8F6] font-sans text-[#0E241E]">
      <DemoBar title="LokaServis Teknik (Teknisi Panggilan, AC, Elektronik, Pompa & Las)" />
      <DemoTopCallStrip config={demoConversion.servis} />

      <header className={`sticky ${headerTop} z-40 border-b border-[#D9E4DE] bg-[#F6F8F6]/95 backdrop-blur-md`}>
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:gap-4 sm:px-8">
          <a href="#utama" className="inline-flex min-w-0 items-center gap-2 font-display text-sm font-bold tracking-tight sm:gap-2.5 sm:text-lg">
            <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-[#14533C] text-white sm:size-9">
              <Drop className="size-4 sm:size-5" aria-hidden="true" />
            </span>
            <span className="truncate">LokaServis Teknik</span>
          </a>

          <nav aria-label="Navigasi LokaServis Teknik" className="hidden items-center gap-7 text-sm font-semibold text-[#3D524B] md:flex">
            <a href="#tarif" className="transition-base hover:text-[#14533C]">
              Tarif &amp; Kategori
            </a>
            <a href="#standar" className="transition-base hover:text-[#14533C]">
              Standar Teknisi
            </a>
            <a href="#cakupan" className="transition-base hover:text-[#14533C]">
              Area Layanan
            </a>
          </nav>

          <a
            href="#tarif"
            className="inline-flex min-h-9 shrink-0 items-center whitespace-nowrap rounded-full bg-[#14533C] px-3.5 text-[11px] font-bold text-white transition-base hover:bg-[#0E3D2C] active:scale-[0.98] sm:min-h-10 sm:px-5 sm:text-xs"
          >
            Panggil Teknisi
          </a>
        </div>
      </header>

      <main>
        {/* Full-Bleed Atmospheric Technician Dispatch Cover + Bottom 4-Division Dock (NO 50/50 split) */}
        <section
          id="utama"
          className={`relative isolate flex w-full flex-col justify-between overflow-hidden bg-[#0A291F] text-white ${
            isShot ? 'min-h-[calc(100dvh-4rem)]' : 'min-h-[calc(100dvh-7rem)]'
          }`}
        >
          <img
            src="/images/demos/servis/hero.webp"
            alt="Teknisi LokaServis Teknik memeriksa unit AC split di ruang tamu rumah"
            width={1344}
            height={756}
            loading="eager"
            fetchPriority="high"
            className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-[#072018]/92 via-[#072018]/72 to-[#072018]/28"
          />

          <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between px-4 pb-10 pt-14 sm:px-8 lg:pb-12 lg:pt-16">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 rounded-full border border-[#6EE7B7]/35 bg-[#0E3D2C]/80 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.14em] text-[#A7F3D0]">
                Demo Konsep: Layanan Teknisi Panggilan Area Kota
              </p>
              <h1 className="font-display mt-5 text-balance text-4xl font-bold leading-[1.06] tracking-[-0.03em] text-white sm:text-5xl xl:text-[3.75rem]">
                Listrik padam, AC tidak dingin, atau pompa mati? Teknisi siap bantu hari ini.
              </h1>
              <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-white/85">
                Pilih jenis perbaikan, cek estimasi tarif di depan, lalu jadwalkan kedatangan teknisi ke lokasi via WhatsApp.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#tarif"
                  className="inline-flex min-h-12 items-center whitespace-nowrap rounded-xl bg-[#A7F3D0] px-7 text-sm font-bold text-[#072018] transition-base hover:bg-white active:scale-[0.98]"
                >
                  Hitung Estimasi &amp; Panggil
                </a>
                <a
                  href="#standar"
                  className="inline-flex min-h-12 items-center whitespace-nowrap rounded-xl border border-white/30 bg-[#072018]/65 px-6 text-sm font-semibold text-white transition-base hover:border-[#A7F3D0] active:scale-[0.98]"
                >
                  Standar Kerja
                </a>
              </div>
            </div>

            <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {techGroups.map(({ id, label, Icon }) => (
                <a
                  key={id}
                  href="#tarif"
                  onClick={() => handleGroupChange(id)}
                  className="flex items-center gap-3 rounded-xl border border-white/18 bg-[#0A291F]/86 p-4 text-left backdrop-blur-md transition-base hover:border-[#A7F3D0]"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-[#A7F3D0]/15 text-[#A7F3D0]">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-bold leading-snug text-white">{label}</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive 4-Division Technical Tariff & Dispatch Estimator */}
        <section id="tarif" className="border-b border-[#D9E4DE] bg-white py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl font-bold tracking-[-0.025em] text-[#0E241E] sm:text-4xl">
                Pilih Bidang Perbaikan &amp; Hitung Estimasi
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#3D524B] sm:text-base">
                Mencakup servis AC, kulkas, mesin cuci, pompa air, sumur bor, listrik, sedot WC, HP, laptop, TV, bengkel las, dan CCTV.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Kategori jasa teknik panggilan"
              className="mt-7 flex flex-wrap gap-2.5"
            >
              {techGroups.map(({ id, label, Icon }) => {
                const active = id === group;
                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleGroupChange(id)}
                    className={`inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-full px-4 text-xs font-semibold transition-base active:scale-[0.98] sm:px-5 sm:text-sm ${
                      active
                        ? 'bg-[#14533C] text-white'
                        : 'border border-[#CEDCD4] bg-[#F6F8F6] text-[#0E241E] hover:border-[#14533C]'
                    }`}
                  >
                    <Icon className="size-4" aria-hidden="true" />
                    {label}
                  </button>
                );
              })}
            </div>

            <div className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
              <div className="space-y-3">
                {visibleItems.map((item) => {
                  const active = item.id === currentItem.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setSelectedId(item.id);
                        setValidated(false);
                      }}
                      className={`w-full rounded-xl border p-5 text-left transition-base ${
                        active
                          ? 'border-[#14533C] bg-[#F2F8F5] ring-2 ring-[#14533C]/15'
                          : 'border-[#D9E4DE] bg-white hover:border-[#8AB09F]'
                      }`}
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="font-display text-lg font-bold text-[#0E241E]">{item.name}</span>
                        <span className="text-base font-bold text-[#14533C] tabular-nums">
                          {formatRupiah(item.price)}/{item.unitLabel}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#3D524B]">{item.detail}</p>
                      <p className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#14533C]">
                        <Clock className="size-4" aria-hidden="true" />
                        Estimasi {item.duration}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="rounded-xl border border-[#D9E4DE] bg-[#F6F8F6] p-6 sm:p-7">
                <h3 className="font-display text-xl font-bold text-[#0E241E]">Ringkasan Kunjungan Teknisi</h3>

                <div className="mt-5 space-y-4">
                  <div className="flex items-center justify-between gap-3 rounded-xl border border-[#D9E4DE] bg-white px-4 py-3">
                    <div>
                      <p className="text-xs font-semibold text-[#3D524B]">Jumlah ({currentItem.unitLabel})</p>
                      <p className="mt-0.5 text-sm font-bold text-[#0E241E]">{currentItem.name}</p>
                    </div>
                    <div className="inline-flex items-center gap-2 rounded-full border border-[#CEDCD4] bg-[#F6F8F6] p-1">
                      <button
                        type="button"
                        onClick={() => setQty((q) => Math.max(1, q - 1))}
                        aria-label="Kurangi jumlah"
                        className="grid size-8 place-items-center rounded-full bg-white text-[#0E241E] transition-base hover:bg-[#E8F2EE]"
                      >
                        <Minus className="size-3.5" aria-hidden="true" />
                      </button>
                      <span className="min-w-6 text-center text-sm font-bold tabular-nums">{qty}</span>
                      <button
                        type="button"
                        onClick={() => setQty((q) => Math.min(20, q + 1))}
                        aria-label="Tambah jumlah"
                        className="grid size-8 place-items-center rounded-full bg-white text-[#0E241E] transition-base hover:bg-[#E8F2EE]"
                      >
                        <Plus className="size-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <div id="cakupan">
                    <span className="block text-xs font-semibold text-[#3D524B]">Pilih Area Layanan</span>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {coverageAreas.map((loc) => {
                        const active = loc === area;
                        return (
                          <button
                            key={loc}
                            type="button"
                            onClick={() => setArea(loc)}
                            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-base ${
                              active
                                ? 'bg-[#14533C] text-white'
                                : 'border border-[#CEDCD4] bg-white text-[#0E241E] hover:border-[#14533C]'
                            }`}
                          >
                            {loc}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label htmlFor="sv-name" className="block text-xs font-semibold text-[#0E241E]">
                        Nama Pemesan
                      </label>
                      <input
                        id="sv-name"
                        type="text"
                        value={customerName}
                        onChange={(e) => {
                          setCustomerName(e.target.value);
                          setValidated(false);
                        }}
                        placeholder="Contoh: Pak Wahyu"
                        className="mt-1.5 w-full rounded-xl border border-[#BDD0C6] bg-white px-3.5 py-2.5 text-sm text-[#0E241E] placeholder:text-[#5B7069]"
                      />
                    </div>
                    <div>
                      <label htmlFor="sv-address" className="block text-xs font-semibold text-[#0E241E]">
                        Patokan / Alamat Singkat
                      </label>
                      <input
                        id="sv-address"
                        type="text"
                        value={addressNote}
                        onChange={(e) => {
                          setAddressNote(e.target.value);
                          setValidated(false);
                        }}
                        placeholder="Contoh: Jl. Majapahit No. 28"
                        className="mt-1.5 w-full rounded-xl border border-[#BDD0C6] bg-white px-3.5 py-2.5 text-sm text-[#0E241E] placeholder:text-[#5B7069]"
                      />
                    </div>
                  </div>

                  {formError && (
                    <p role="alert" className="rounded-xl border border-[#FCA5A5] bg-[#FEF2F2] px-3.5 py-2.5 text-xs font-semibold text-[#991B1B]">
                      {formError}
                    </p>
                  )}

                  {validated && (
                    <p className="flex items-center gap-2 rounded-xl border border-[#A7F3D0] bg-[#ECFDF5] px-3.5 py-2.5 text-xs font-semibold text-[#065F46]">
                      <CheckCircle className="size-4 shrink-0" aria-hidden="true" />
                      Data lengkap. Klik tombol Panggil Teknisi untuk melihat format chat WhatsApp.
                    </p>
                  )}

                  <div className="flex items-baseline justify-between border-t border-[#D9E4DE] pt-4">
                    <div>
                      <p className="text-xs font-semibold text-[#3D524B]">Estimasi Awal</p>
                      <p className="text-xs text-[#3D524B]">Area {area}</p>
                    </div>
                    <p className="font-display text-2xl font-bold text-[#14533C] tabular-nums">
                      {formatRupiah(totalEstimate)}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={handleCheckForm}
                      className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#BDD0C6] bg-white px-5 text-xs font-bold text-[#0E241E] transition-base hover:border-[#14533C] active:scale-[0.98]"
                    >
                      Cek Data
                    </button>
                    <WhatsAppLink
                      previewOnEmpty
                      message={waMessage}
                      className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#14533C] px-5 text-xs font-bold text-white transition-base hover:bg-[#0E3D2C] active:scale-[0.98]"
                    >
                      <WhatsappLogo className="size-4" aria-hidden="true" />
                      Panggil Teknisi
                    </WhatsAppLink>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Bench & Field Repair Proof Section */}
        <section id="standar" className="py-14 sm:py-20">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
            <div className="overflow-hidden rounded-xl border border-[#D9E4DE] bg-white shadow-soft">
              <img
                src="/images/demos/servis/elektronik.webp"
                alt="Teknisi elektronik mengukur rangkaian laptop dan ponsel dengan multimeter di meja kerja"
                width={1100}
                height={825}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>

            <div>
              <h2 className="font-display text-3xl font-bold tracking-[-0.025em] text-[#0E241E] sm:text-4xl">
                Diagnosis Terukur untuk Panggilan Maupun Workshop
              </h2>
              <p className="mt-2.5 max-w-[54ch] text-sm leading-relaxed text-[#3D524B] sm:text-base">
                Desain ini cocok untuk usaha servis AC, elektronik rumah, servis HP dan laptop, pompa air, sumur bor, listrik, las, CCTV, dan sedot WC.
              </p>

              <div className="mt-7 grid gap-5 sm:grid-cols-2">
                {workStandards.map((item) => (
                  <div key={item.title} className="border-t border-[#C7D8CF] pt-4">
                    <h3 className="flex items-start gap-2 font-display text-base font-bold text-[#0E241E]">
                      <ShieldCheck className="mt-0.5 size-4 shrink-0 text-[#14533C]" aria-hidden="true" />
                      <span>{item.title}</span>
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#3D524B]">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Dokumentasi Kerja & Pin Lokasi Google Maps + QR Code (Benefit Website Profil & Galeri Proyek) */}
          <div className="mx-auto mt-12 max-w-7xl border-t border-[#D9E4DE] px-4 pt-12 sm:px-8">
            <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
              <div className="min-w-0">
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#14533C]">
                  Dokumentasi Pengerjaan
                </p>
                <h3 className="font-display mt-1.5 text-2xl font-bold tracking-[-0.02em] text-[#0E241E]">
                  Contoh Hasil Servis Lapangan &amp; Meja Kerja
                </h3>
                <div className="mt-5 grid gap-4 sm:grid-cols-3">
                  {[
                    {
                      img: '/images/demos/servis/hero.webp',
                      title: 'Cuci & Cek Tekanan AC',
                      area: 'Ruko & Perumahan',
                    },
                    {
                      img: '/images/demos/servis/elektronik.webp',
                      title: 'Uji Modul & Board',
                      area: 'Workshop Elektronik',
                    },
                    {
                      img: '/images/demos/servis/care.webp',
                      title: 'Serah Terima Bersih',
                      area: 'Garansi 30 Hari',
                    },
                  ].map((doc) => (
                    <figure key={doc.title} className="overflow-hidden rounded-xl border border-[#D9E4DE] bg-white">
                      <img
                        src={doc.img}
                        alt={`${doc.title} - ${doc.area}`}
                        width={600}
                        height={420}
                        loading="lazy"
                        decoding="async"
                        className="aspect-[4/3] w-full object-cover"
                      />
                      <figcaption className="p-3">
                        <p className="text-xs font-bold text-[#0E241E]">{doc.title}</p>
                        <p className="mt-0.5 text-[11px] text-[#3D524B]">{doc.area}</p>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>

              <div className="min-w-0">
                <BusinessQrCard
                  businessName="Workshop LokaServis Teknik"
                  address="Jl. Majapahit No. 28, Semarang Timur"
                  hours="Layanan Panggilan & Drop-off · 08.00 - 20.00 WIB"
                  mapUrl="https://maps.google.com/?q=Jalan+Majapahit+Semarang"
                  caption="QR Code siap tempel di stiker unit AC, nota servis & mobil teknisi."
                  accent="emerald"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <DemoProofSection config={demoConversion.servis} />

      <footer className="border-t border-[#D9E4DE] bg-[#EBF1ED] py-8 text-xs text-[#3D524B]">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p className="inline-flex items-center gap-1.5 font-semibold text-[#0E241E]">
            <MapPin className="size-4 text-[#14533C]" aria-hidden="true" />
            LokaServis Teknik · Layanan Panggilan 08.00 - 20.00 WIB
          </p>
          <p>Contoh konsep website teknisi panggilan oleh Web by Aga.</p>
        </div>
      </footer>
    </div>
  );
}
