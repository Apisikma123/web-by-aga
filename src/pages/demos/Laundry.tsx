import { Basket } from '@phosphor-icons/react/dist/ssr/Basket';
import { Broom } from '@phosphor-icons/react/dist/ssr/Broom';
import { CheckCircle } from '@phosphor-icons/react/dist/ssr/CheckCircle';
import { Clock } from '@phosphor-icons/react/dist/ssr/Clock';
import { MapPin } from '@phosphor-icons/react/dist/ssr/MapPin';
import { Minus } from '@phosphor-icons/react/dist/ssr/Minus';
import { Plus } from '@phosphor-icons/react/dist/ssr/Plus';
import { ShieldCheck } from '@phosphor-icons/react/dist/ssr/ShieldCheck';
import { Truck } from '@phosphor-icons/react/dist/ssr/Truck';
import { WhatsappLogo } from '@phosphor-icons/react/dist/ssr/WhatsappLogo';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { BusinessQrCard } from '../../components/ui/BusinessQrCard';
import { DemoBar } from '../../components/ui/DemoBar';
import { DemoProofSection, DemoTopCallStrip } from '../../components/ui/DemoConversionKit';
import { demoConversion } from '../../data/demoConversion';
import { WhatsAppLink } from '../../components/ui/WhatsAppLink';
import { formatRupiah } from '../../data/pricing';

type LaundryTab = 'kiloan' | 'sepatu' | 'homecare';

interface LaundryService {
  readonly id: string;
  readonly tab: LaundryTab;
  readonly name: string;
  readonly unit: string;
  readonly basePrice: number;
  readonly turnaround: string;
  readonly desc: string;
}

const laundryTabs: readonly { id: LaundryTab; label: string; Icon: typeof Basket }[] = [
  { id: 'kiloan', label: 'Laundry Kiloan & Satuan', Icon: Basket },
  { id: 'sepatu', label: 'Cuci Sepatu & Helm', Icon: CheckCircle },
  { id: 'homecare', label: 'Cuci Sofa & Cleaning', Icon: Broom },
];

const laundryServices: readonly LaundryService[] = [
  {
    id: 'cuci-setrika',
    tab: 'kiloan',
    name: 'Cuci Lipat Setrika Uap',
    unit: 'kg',
    basePrice: 8000,
    turnaround: 'Reguler 2 hari / Express 6 jam',
    desc: 'Satu mesin khusus satu pelanggan, deterjen lembut, dan plastik vakum rapi anti-lembap.',
  },
  {
    id: 'bedcover',
    tab: 'kiloan',
    name: 'Bedcover, Sprei & Selimut Tebal',
    unit: 'pcs',
    basePrice: 32000,
    turnaround: '2 hari kerja',
    desc: 'Pencucian tabung besar 18 kg dengan bilas higienis dan pengeringan sempurna tanpa apek.',
  },
  {
    id: 'satuan-jas',
    tab: 'kiloan',
    name: 'Laundry Satuan Kemeja, Kebaya & Jas',
    unit: 'pcs',
    basePrice: 28000,
    turnaround: '2 - 3 hari kerja',
    desc: 'Perawatan khusus kain sensitif lengkap dengan gantungan dan pelindung debu.',
  },
  {
    id: 'sepatu-deep',
    tab: 'sepatu',
    name: 'Deep Clean Sepatu Canvas, Mesh & Kulit',
    unit: 'pasang',
    basePrice: 45000,
    turnaround: '2 hari kerja',
    desc: 'Pembersihan menyeluruh midsole, upper, insole, dan tali menggunakan cairan khusus sepatu.',
  },
  {
    id: 'sepatu-unyellow',
    tab: 'sepatu',
    name: 'Deep Clean + Unyellowing Midsole',
    unit: 'pasang',
    basePrice: 85000,
    turnaround: '3 hari kerja',
    desc: 'Mengembalikan warna sol putih yang menguning disertai pelindung anti-jamur.',
  },
  {
    id: 'helm-clean',
    tab: 'sepatu',
    name: 'Cuci Helm Full Busa & Poles Visor',
    unit: 'helm',
    basePrice: 35000,
    turnaround: '24 jam selesai',
    desc: 'Pencucian busa dalam anti-bakteri, pengeringan mesin khusus, dan pewangi ringan.',
  },
  {
    id: 'sofa-clean',
    tab: 'homecare',
    name: 'Cuci Sofa & Vakum Tungau di Rumah',
    unit: 'dudukan',
    basePrice: 55000,
    turnaround: 'Pengerjaan di lokasi',
    desc: 'Ekstraksi basah aman untuk kain linen maupun beludru agar noda dan bau terangkat.',
  },
  {
    id: 'springbed-clean',
    tab: 'homecare',
    name: 'Cuci Kasur Springbed & Karpet',
    unit: 'unit',
    basePrice: 175000,
    turnaround: 'Pengerjaan di lokasi',
    desc: 'Vakum debu halus, pembilasan noda permukaan, dan pengeringan awal agar cepat dipakai.',
  },
  {
    id: 'bersih-rumah',
    tab: 'homecare',
    name: 'General Cleaning Rumah / Kantor',
    unit: 'jam',
    basePrice: 85000,
    turnaround: 'Tim 2 petugas',
    desc: 'Pembersihan lantai, kamar mandi, kaca, dapur, dan area kerja lengkap dengan alat.',
  },
];

const guarantees = [
  {
    title: 'Timbangan digital di depan pelanggan',
    desc: 'Berat cucian dan rincian nota dihitung langsung saat penjemputan atau drop-off.',
  },
  {
    title: 'Satu mesin untuk satu nota',
    desc: 'Pakaian pelanggan tidak pernah dicampur agar warna terjaga dan tidak tertukar.',
  },
  {
    title: 'Antar-jemput terjadwal radius 5 km',
    desc: 'Gratis antar-jemput untuk minimal 5 kg cucian atau 2 pasang sepatu.',
  },
] as const;

export default function LaundryDemo() {
  const [searchParams] = useSearchParams();
  const [tab, setTab] = useState<LaundryTab>('kiloan');
  const [selectedId, setSelectedId] = useState<string>('cuci-setrika');
  const [qty, setQty] = useState<number>(5);
  const [express, setExpress] = useState<boolean>(false);
  const [pickup, setPickup] = useState<boolean>(true);
  const [address, setAddress] = useState<string>('');
  const [err, setErr] = useState<string>('');
  const [checked, setChecked] = useState<boolean>(false);

  useEffect(() => {
    document.title = 'BersihKilo | Demo Laundry Kiloan, Shoe Care & Cleaning | Web by Aga';
  }, []);

  const isShot = searchParams.get('shot') === '1';
  const headerTop = isShot ? 'top-0' : 'top-12';
  const items = laundryServices.filter((s) => s.tab === tab);
  const current = items.find((s) => s.id === selectedId) ?? items[0]!;
  const unitPrice = express && tab !== 'homecare' ? Math.round(current.basePrice * 1.4) : current.basePrice;
  const pickupFee = pickup && current.basePrice * qty < 40000 ? 10000 : 0;
  const total = unitPrice * qty + pickupFee;

  const handleTab = (next: LaundryTab) => {
    setTab(next);
    const first = laundryServices.find((s) => s.tab === next);
    if (first) setSelectedId(first.id);
    setQty(next === 'kiloan' ? 5 : 2);
    if (next === 'homecare') setExpress(false);
    setChecked(false);
  };

  const handleCheck = () => {
    if (pickup && address.trim().length < 5) {
      setErr('Mohon isi alamat penjemputan minimal 5 karakter agar kurir bisa mengatur jadwal.');
      setChecked(false);
      return;
    }
    setErr('');
    setChecked(true);
  };

  const waMessage = `Halo BersihKilo (Demo Laundry & Cleaning),\n- Layanan: ${current.name} (${qty} ${current.unit})\n- Kecepatan: ${
    express && tab !== 'homecare' ? 'Express 6 - 12 Jam' : 'Reguler'
  }\n- Pengambilan: ${pickup ? `Antar-Jemput (${address.trim() || 'Alamat belum diisi'})` : 'Antar sendiri ke outlet'}\n- Estimasi Total: ${formatRupiah(
    total
  )}`;

  return (
    <div className="min-h-[100dvh] overflow-x-clip bg-[#F5F8FC] font-sans text-[#0D1B2A]">
      <DemoBar title="BersihKilo (Laundry Kiloan, Shoe Care & Home Cleaning)" />
      <DemoTopCallStrip config={demoConversion.laundry} />

      <header className={`sticky ${headerTop} z-40 border-b border-[#D8E2F0] bg-[#F5F8FC]/95 backdrop-blur-md`}>
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:gap-4 sm:px-8">
          <a href="#utama" className="inline-flex min-w-0 items-center gap-2 font-display text-base font-bold tracking-tight sm:gap-2.5 sm:text-lg">
            <span className="grid size-8 shrink-0 place-items-center rounded-2xl bg-[#1B56C6] text-white sm:size-9">
              <Basket className="size-4 sm:size-5" aria-hidden="true" />
            </span>
            <span className="truncate">BersihKilo</span>
          </a>

          <nav aria-label="Navigasi BersihKilo" className="hidden items-center gap-7 text-sm font-semibold text-[#405268] md:flex">
            <a href="#hitung" className="transition-base hover:text-[#1B56C6]">
              Tarif &amp; Hitung
            </a>
            <a href="#jaminan" className="transition-base hover:text-[#1B56C6]">
              Standar Cucian
            </a>
          </nav>

          <a
            href="#hitung"
            className="inline-flex min-h-9 shrink-0 items-center whitespace-nowrap rounded-full bg-[#1B56C6] px-3.5 text-[11px] font-bold text-white transition-base hover:bg-[#1545A1] active:scale-[0.98] sm:min-h-10 sm:px-5 sm:text-xs"
          >
            Jemput Cucian
          </a>
        </div>
      </header>

      <main>
        {/* Centered Airy Typographic Studio + 3-Tile Visual Bento Band (NO 50/50 split) */}
        <section
          id="utama"
          className={`flex w-full flex-col justify-between border-b border-[#D8E2F0] bg-gradient-to-b from-[#EDF4FF] to-[#F5F8FC] px-4 py-10 sm:px-8 lg:py-12 ${
            isShot ? 'min-h-[calc(100dvh-4rem)]' : 'min-h-[calc(100dvh-7rem)]'
          }`}
        >
          <div className="mx-auto w-full max-w-4xl text-center">
            <p className="inline-flex items-center gap-2 rounded-full border border-[#C3D3E8] bg-white px-4 py-1 text-xs font-bold uppercase tracking-[0.14em] text-[#1B56C6]">
              Demo Konsep: Laundry, Shoe Care &amp; Home Cleaning
            </p>
            <h1 className="font-bricolage mt-4 text-balance text-4xl font-bold leading-[1.05] tracking-[-0.03em] text-[#0D1B2A] sm:text-5xl xl:text-[3.5rem]">
              Cucian menumpuk atau sepatu kotor butuh bersih cepat? Kurir jemput hari ini.
            </h1>
            <p className="mx-auto mt-3.5 max-w-[48ch] text-base leading-relaxed text-[#405268]">
              Cek tarif kiloan, cuci sepatu, hingga cuci sofa di satu halaman lalu pesan kurir antar-jemput lewat WhatsApp.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#hitung"
                className="inline-flex min-h-12 items-center whitespace-nowrap rounded-full bg-[#1B56C6] px-7 text-sm font-bold text-white transition-base hover:bg-[#1545A1] active:scale-[0.98]"
              >
                Hitung &amp; Jemput Cucian
              </a>
              <a
                href="#jaminan"
                className="inline-flex min-h-12 items-center whitespace-nowrap rounded-full border border-[#C3D3E8] bg-white px-6 text-sm font-semibold text-[#0D1B2A] transition-base hover:border-[#1B56C6] active:scale-[0.98]"
              >
                Standar Cucian
              </a>
            </div>
          </div>

          <div className="mx-auto mt-8 grid w-full max-w-[1400px] gap-4 lg:grid-cols-12">
            <div className="overflow-hidden rounded-3xl border border-[#D8E2F0] bg-white shadow-soft lg:col-span-5">
              <img
                src="/images/demos/laundry/hero.webp"
                alt="Interior gerai laundry modern BersihKilo dengan mesin cuci stainless dan lipatan pakaian rapi"
                width={1344}
                height={756}
                loading="eager"
                fetchPriority="high"
                className="h-56 w-full object-cover lg:h-64"
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-3 lg:col-span-7">
              {laundryTabs.map(({ id, label, Icon }) => (
                <a
                  key={id}
                  href="#hitung"
                  onClick={() => handleTab(id)}
                  className="flex flex-col justify-between rounded-3xl border border-[#D8E2F0] bg-white p-5 text-left shadow-xs transition-base hover:border-[#1B56C6]"
                >
                  <span className="grid size-10 place-items-center rounded-2xl bg-[#E7F0FD] text-[#1B56C6]">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <div className="mt-6">
                    <p className="font-bricolage text-base font-bold text-[#0D1B2A]">{label}</p>
                    <p className="mt-1 text-xs font-semibold text-[#1B56C6]">Pilih &amp; hitung &rarr;</p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive Calculator & Pickup Form */}
        <section id="hitung" className="border-b border-[#D8E2F0] bg-white py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl font-bold tracking-[-0.025em] text-[#0D1B2A] sm:text-4xl">
                Hitung Perkiraan Tarif &amp; Jadwal Jemput
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#405268] sm:text-base">
                Cocok untuk laundry kiloan, laundry express, cuci sepatu, cuci helm, cuci sofa, dan home cleaning panggilan.
              </p>
            </div>

            <div role="tablist" aria-label="Kategori layanan BersihKilo" className="mt-7 flex flex-wrap gap-2.5">
              {laundryTabs.map(({ id, label, Icon }) => {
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
                        ? 'bg-[#1B56C6] text-white'
                        : 'border border-[#CEDAE9] bg-[#F5F8FC] text-[#0D1B2A] hover:border-[#1B56C6]'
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
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedId(item.id)}
                      className={`w-full rounded-2xl border p-5 text-left transition-base ${
                        active
                          ? 'border-[#1B56C6] bg-[#EFF5FF] ring-2 ring-[#1B56C6]/15'
                          : 'border-[#D8E2F0] bg-white hover:border-[#8AB0E6]'
                      }`}
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="font-display text-lg font-bold text-[#0D1B2A]">{item.name}</span>
                        <span className="text-base font-bold text-[#1B56C6] tabular-nums">
                          {formatRupiah(item.basePrice)}/{item.unit}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#405268]">{item.desc}</p>
                      <p className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B56C6]">
                        <Clock className="size-4" aria-hidden="true" />
                        {item.turnaround}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="rounded-2xl border border-[#D8E2F0] bg-[#F5F8FC] p-6 sm:p-7">
                <h3 className="font-display text-xl font-bold text-[#0D1B2A]">Simulasi Nota &amp; Antar-Jemput</h3>

                <div className="mt-5 space-y-4">
                  <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#D8E2F0] bg-white px-4 py-3">
                    <div>
                      <p className="text-xs font-semibold text-[#405268]">Perkiraan Jumlah ({current.unit})</p>
                      <p className="mt-0.5 text-sm font-bold text-[#0D1B2A]">{current.name}</p>
                    </div>
                    <div className="inline-flex items-center gap-2 rounded-full border border-[#CEDAE9] bg-[#F5F8FC] p-1">
                      <button
                        type="button"
                        onClick={() => setQty((q) => Math.max(1, q - 1))}
                        aria-label="Kurangi jumlah"
                        className="grid size-8 place-items-center rounded-full bg-white text-[#0D1B2A] hover:bg-[#E7F0FD]"
                      >
                        <Minus className="size-3.5" aria-hidden="true" />
                      </button>
                      <span className="min-w-6 text-center text-sm font-bold tabular-nums">{qty}</span>
                      <button
                        type="button"
                        onClick={() => setQty((q) => Math.min(30, q + 1))}
                        aria-label="Tambah jumlah"
                        className="grid size-8 place-items-center rounded-full bg-white text-[#0D1B2A] hover:bg-[#E7F0FD]"
                      >
                        <Plus className="size-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  {tab !== 'homecare' && (
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setExpress(false)}
                        className={`min-h-11 rounded-2xl border px-3 text-xs font-bold transition-base ${
                          !express
                            ? 'border-[#1B56C6] bg-[#1B56C6] text-white'
                            : 'border-[#CEDAE9] bg-white text-[#0D1B2A]'
                        }`}
                      >
                        Reguler (2 Hari)
                      </button>
                      <button
                        type="button"
                        onClick={() => setExpress(true)}
                        className={`min-h-11 rounded-2xl border px-3 text-xs font-bold transition-base ${
                          express
                            ? 'border-[#1B56C6] bg-[#1B56C6] text-white'
                            : 'border-[#CEDAE9] bg-white text-[#0D1B2A]'
                        }`}
                      >
                        Express (6 - 12 Jam)
                      </button>
                    </div>
                  )}

                  <label className="flex cursor-pointer items-center justify-between gap-3 rounded-2xl border border-[#D8E2F0] bg-white px-4 py-3 text-sm font-semibold text-[#0D1B2A]">
                    <span className="inline-flex items-center gap-2">
                      <Truck className="size-4 text-[#1B56C6]" aria-hidden="true" />
                      Gunakan layanan antar-jemput kurir
                    </span>
                    <input
                      type="checkbox"
                      checked={pickup}
                      onChange={(e) => {
                        setPickup(e.target.checked);
                        setChecked(false);
                      }}
                      className="size-4 accent-[#1B56C6]"
                    />
                  </label>

                  {pickup && (
                    <div>
                      <label htmlFor="ld-addr" className="block text-xs font-semibold text-[#0D1B2A]">
                        Alamat Penjemputan / Kost / Rumah
                      </label>
                      <input
                        id="ld-addr"
                        type="text"
                        value={address}
                        onChange={(e) => {
                          setAddress(e.target.value);
                          setChecked(false);
                        }}
                        placeholder="Contoh: Kost Melati Kamar 12, Tembalang"
                        className="mt-1.5 w-full rounded-2xl border border-[#C3D3E8] bg-white px-3.5 py-2.5 text-sm text-[#0D1B2A] placeholder:text-[#5B6E84]"
                      />
                    </div>
                  )}

                  {err && (
                    <p role="alert" className="rounded-2xl border border-[#FCA5A5] bg-[#FEF2F2] px-3.5 py-2.5 text-xs font-semibold text-[#991B1B]">
                      {err}
                    </p>
                  )}

                  {checked && (
                    <p className="flex items-center gap-2 rounded-2xl border border-[#A7F3D0] bg-[#ECFDF5] px-3.5 py-2.5 text-xs font-semibold text-[#065F46]">
                      <CheckCircle className="size-4 shrink-0" aria-hidden="true" />
                      Alamat siap. Klik Jemput Cucian untuk membuka chat WhatsApp outlet.
                    </p>
                  )}

                  <div className="flex items-baseline justify-between border-t border-[#D8E2F0] pt-4">
                    <div>
                      <p className="text-xs font-semibold text-[#405268]">Estimasi Total</p>
                      <p className="text-xs text-[#405268]">
                        {pickupFee === 0 && pickup ? 'Gratis ongkir antar-jemput' : pickupFee > 0 ? 'Termasuk kurir Rp10.000' : 'Antar sendiri ke outlet'}
                      </p>
                    </div>
                    <p className="font-display text-2xl font-bold text-[#1B56C6] tabular-nums">
                      {formatRupiah(total)}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={handleCheck}
                      className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#C3D3E8] bg-white px-5 text-xs font-bold text-[#0D1B2A] hover:border-[#1B56C6] active:scale-[0.98]"
                    >
                      Cek Jadwal
                    </button>
                    <WhatsAppLink
                      previewOnEmpty
                      message={waMessage}
                      className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#1B56C6] px-5 text-xs font-bold text-white transition-base hover:bg-[#1545A1] active:scale-[0.98]"
                    >
                      <WhatsappLogo className="size-4" aria-hidden="true" />
                      Jemput Cucian
                    </WhatsAppLink>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Results, Work Documentation & Pin Lokasi Google Maps + QR Code (Benefit Website Profil & Galeri Proyek) */}
        <section id="jaminan" className="py-14 sm:py-20">
          <div className="mx-auto grid max-w-7xl items-start gap-10 px-4 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
            <div className="min-w-0 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <figure className="overflow-hidden rounded-2xl border border-[#D8E2F0] bg-white shadow-soft">
                  <img
                    src="/images/demos/servis/care.webp"
                    alt="Sofa bersih, handuk katun terlipat rapi, dan sepatu putih setelah perawatan BersihKilo"
                    width={800}
                    height={600}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <figcaption className="px-3.5 py-2.5 text-xs font-semibold text-[#0D1B2A]">
                    Finishing Lipat &amp; Shoe Care
                  </figcaption>
                </figure>
                <figure className="overflow-hidden rounded-2xl border border-[#D8E2F0] bg-white shadow-soft">
                  <img
                    src="/images/demos/laundry/hero.webp"
                    alt="Area mesin cuci dan pengering komersial BersihKilo yang higienis"
                    width={800}
                    height={600}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <figcaption className="px-3.5 py-2.5 text-xs font-semibold text-[#0D1B2A]">
                    1 Mesin 1 Pelanggan
                  </figcaption>
                </figure>
              </div>

              <BusinessQrCard
                businessName="Outlet BersihKilo Express"
                address="Jl. Setiabudi No. 45, Bandung Utara"
                hours="Buka Setiap Hari · 07.00 - 21.00 WIB"
                mapUrl="https://maps.google.com/?q=Jalan+Setiabudi+Bandung"
                caption="QR Code siap tempel di meja kasir, label kantong laundry & brosur komplek."
                accent="cobalt"
              />
            </div>

            <div className="min-w-0">
              <h2 className="font-display text-3xl font-bold tracking-[-0.025em] text-[#0D1B2A] sm:text-4xl">
                Rapi, Higienis &amp; Tidak Pernah Dicampur
              </h2>
              <p className="mt-2.5 max-w-[52ch] text-sm leading-relaxed text-[#405268] sm:text-base">
                Pelanggan dapat langsung memeriksa daftar tarif, memilih kecepatan pengerjaan, dan mengirim titik jemput tanpa chat berulang.
              </p>

              <div className="mt-7 space-y-5">
                {guarantees.map((item) => (
                  <div key={item.title} className="border-t border-[#CFDCEB] pt-4">
                    <h3 className="flex items-center gap-2 font-display text-base font-bold text-[#0D1B2A]">
                      <ShieldCheck className="size-4 shrink-0 text-[#1B56C6]" aria-hidden="true" />
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#405268]">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <DemoProofSection config={demoConversion.laundry} />

      <footer className="border-t border-[#D8E2F0] bg-[#EAF0F8] py-8 text-xs text-[#405268]">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p className="inline-flex items-center gap-1.5 font-semibold text-[#0D1B2A]">
            <MapPin className="size-4 text-[#1B56C6]" aria-hidden="true" />
            BersihKilo · Buka Setiap Hari 07.00 - 21.00 WIB
          </p>
          <p>Contoh konsep website laundry, shoe care &amp; cleaning oleh Web by Aga.</p>
        </div>
      </footer>
    </div>
  );
}
