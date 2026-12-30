import { CheckCircle } from '@phosphor-icons/react/dist/ssr/CheckCircle';
import { MapPin } from '@phosphor-icons/react/dist/ssr/MapPin';
import { Printer } from '@phosphor-icons/react/dist/ssr/Printer';
import { Ruler } from '@phosphor-icons/react/dist/ssr/Ruler';
import { Stack } from '@phosphor-icons/react/dist/ssr/Stack';
import { TShirt } from '@phosphor-icons/react/dist/ssr/TShirt';
import { WhatsappLogo } from '@phosphor-icons/react/dist/ssr/WhatsappLogo';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { DemoBar } from '../../components/ui/DemoBar';
import { DemoProofSection, DemoTopCallStrip } from '../../components/ui/DemoConversionKit';
import { demoConversion } from '../../data/demoConversion';
import { WhatsAppLink } from '../../components/ui/WhatsAppLink';
import { formatRupiah } from '../../data/pricing';

type PrintTab = 'cetak' | 'kemasan' | 'konveksi';

interface PrintSpec {
  readonly id: string;
  readonly tab: PrintTab;
  readonly name: string;
  readonly unitLabel: string;
  readonly baseUnitPrice: number;
  readonly minQty: number;
  readonly qtyPresets: readonly number[];
  readonly material: string;
  readonly leadTime: string;
}

const printTabs: readonly { id: PrintTab; label: string; Icon: typeof Printer }[] = [
  { id: 'cetak', label: 'Banner, Brosur & Stiker', Icon: Printer },
  { id: 'kemasan', label: 'Kemasan & Undangan', Icon: Stack },
  { id: 'konveksi', label: 'Sablon, Konveksi & Jahit', Icon: TShirt },
];

const printSpecs: readonly PrintSpec[] = [
  {
    id: 'stiker-vinyl',
    tab: 'cetak',
    name: 'Stiker Label Vinyl Kiss-Cut A3+',
    unitLabel: 'lembar A3+',
    baseUnitPrice: 14000,
    minQty: 5,
    qtyPresets: [5, 10, 25, 50],
    material: 'Vinyl anti-air + potong mengikuti pola logo',
    leadTime: '1 hari kerja',
  },
  {
    id: 'spanduk-flexy',
    tab: 'cetak',
    name: 'Spanduk & Banner Flexy Korea 440 gsm',
    unitLabel: 'm2',
    baseUnitPrice: 38000,
    minQty: 2,
    qtyPresets: [2, 4, 8, 12],
    material: 'Tinta outdoor tajam + mata ayam sudut rapi',
    leadTime: 'Same-day / 1 hari',
  },
  {
    id: 'brosur-ap',
    tab: 'cetak',
    name: 'Brosur A5 Art Paper 150 gsm 2 Sisi',
    unitLabel: 'lembar',
    baseUnitPrice: 650,
    minQty: 250,
    qtyPresets: [250, 500, 1000, 2000],
    material: 'Cetak offset warna tajam siap sebar promosi',
    leadTime: '2 hari kerja',
  },
  {
    id: 'box-makanan',
    tab: 'kemasan',
    name: 'Box Kemasan Kue / Makanan Ivory 300 gsm',
    unitLabel: 'pcs',
    baseUnitPrice: 2800,
    minQty: 100,
    qtyPresets: [100, 250, 500, 1000],
    material: 'Ivory food-grade + rel lipat siap rakit',
    leadTime: '3 - 4 hari kerja',
  },
  {
    id: 'paperbag',
    tab: 'kemasan',
    name: 'Paperbag Custom Logo + Tali Kur',
    unitLabel: 'pcs',
    baseUnitPrice: 4500,
    minQty: 100,
    qtyPresets: [100, 200, 500, 1000],
    material: 'Art carton 230 gsm laminasi doff',
    leadTime: '4 - 5 hari kerja',
  },
  {
    id: 'kaos-sablon',
    tab: 'konveksi',
    name: 'Kaos Seragam Combed 24s + Sablon DTF/Plastisol',
    unitLabel: 'pcs',
    baseUnitPrice: 72000,
    minQty: 12,
    qtyPresets: [12, 24, 50, 100],
    material: 'Katun combed adem + jahit rantai bahu',
    leadTime: '5 - 7 hari kerja',
  },
  {
    id: 'kemeja-pdh',
    tab: 'konveksi',
    name: 'Kemeja Seragam Drill + Bordir Komputer',
    unitLabel: 'pcs',
    baseUnitPrice: 135000,
    minQty: 12,
    qtyPresets: [12, 24, 50, 100],
    material: 'American drill tebal + bordir logo dada & punggung',
    leadTime: '7 - 10 hari kerja',
  },
  {
    id: 'jahit-custom',
    tab: 'konveksi',
    name: 'Jasa Jahit Custom Gamis, Jas & Permak Rapi',
    unitLabel: 'potong',
    baseUnitPrice: 145000,
    minQty: 1,
    qtyPresets: [1, 2, 5, 10],
    material: 'Ukur badan langsung di workshop atau kirim contoh pola',
    leadTime: '4 - 7 hari kerja',
  },
];

const finishingOptions = [
  { id: 'standar', label: 'Finishing Standar', multiplier: 1 },
  { id: 'plus', label: 'Laminasi Doff / Bordir Tambahan (+15%)', multiplier: 1.15 },
] as const;

export default function PercetakanDemo() {
  const [searchParams] = useSearchParams();
  const [tab, setTab] = useState<PrintTab>('cetak');
  const [specId, setSpecId] = useState<string>('stiker-vinyl');
  const [qty, setQty] = useState<number>(10);
  const [finishingId, setFinishingId] = useState<'standar' | 'plus'>('standar');
  const [brandNote, setBrandNote] = useState<string>('');

  useEffect(() => {
    document.title = 'Lini Cetak & Konveksi | Demo Percetakan, Sablon & Penjahit | Web by Aga';
  }, []);

  const isShot = searchParams.get('shot') === '1';
  const headerTop = isShot ? 'top-0' : 'top-12';
  const items = printSpecs.filter((p) => p.tab === tab);
  const current = items.find((p) => p.id === specId) ?? items[0]!;
  const finishing = finishingOptions.find((f) => f.id === finishingId) ?? finishingOptions[0];
  const volumeDiscount = qty >= current.qtyPresets[2]! ? 0.9 : 1;
  const effectiveUnit = Math.round(current.baseUnitPrice * finishing.multiplier * volumeDiscount);
  const total = effectiveUnit * qty;

  const handleTab = (next: PrintTab) => {
    setTab(next);
    const first = printSpecs.find((p) => p.tab === next);
    if (first) {
      setSpecId(first.id);
      setQty(first.qtyPresets[1]!);
    }
  };

  const handleSelectSpec = (item: PrintSpec) => {
    setSpecId(item.id);
    setQty(item.qtyPresets[1]!);
  };

  const waMessage = `Halo Lini Cetak & Konveksi (Demo Percetakan & Jahit),\n- Produk: ${current.name}\n- Jumlah: ${qty} ${
    current.unitLabel
  }\n- Finishing: ${finishing.label}\n- Estimasi: ${formatRupiah(total)} (${formatRupiah(
    effectiveUnit
  )}/${current.unitLabel})\n- Catatan/Ukuran: ${brandNote.trim() || 'Siap kirim file desain'}`;

  return (
    <div className="min-h-[100dvh] overflow-x-clip bg-[#F8F8F6] font-sans text-[#141414]">
      <DemoBar title="Lini Cetak & Konveksi (Percetakan, Sablon & Penjahit)" />
      <DemoTopCallStrip config={demoConversion.percetakan} />

      <header className={`sticky ${headerTop} z-40 border-b border-[#D8D8D2] bg-[#F8F8F6]/95 backdrop-blur-md`}>
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:gap-4 sm:px-8">
          <a href="#utama" className="inline-flex min-w-0 items-center gap-2 font-archivo text-sm font-extrabold tracking-tight sm:gap-2.5 sm:text-lg">
            <span className="grid size-8 shrink-0 place-items-center rounded-sm bg-[#C92A2A] text-white sm:size-9">
              <Printer className="size-4 sm:size-5" aria-hidden="true" />
            </span>
            <span className="truncate">Lini Cetak &amp; Konveksi</span>
          </a>

          <nav aria-label="Navigasi Lini Cetak" className="hidden items-center gap-7 text-sm font-semibold text-[#4A4A46] md:flex">
            <a href="#kalkulator" className="transition-base hover:text-[#C92A2A]">
              Hitung Harga
            </a>
            <a href="#alur" className="transition-base hover:text-[#C92A2A]">
              Cara Pesan
            </a>
          </nav>

          <a
            href="#kalkulator"
            className="inline-flex min-h-9 shrink-0 items-center whitespace-nowrap rounded-sm bg-[#C92A2A] px-3 text-[11px] font-bold text-white transition-base hover:bg-[#A61E1E] active:scale-[0.98] sm:min-h-10 sm:px-5 sm:text-xs"
          >
            Kirim Spesifikasi
          </a>
        </div>
      </header>

      <main>
        {/* Swiss Print Poster Full-Viewport Hero (Oversized Typography + Full-Bleed Workshop Band) */}
        <section
          id="utama"
          className={`flex w-full flex-col justify-between border-b-2 border-[#141414] bg-[#F7F6F2] ${
            isShot ? 'min-h-[calc(100dvh-4rem)]' : 'min-h-[calc(100dvh-7rem)]'
          }`}
        >
          <div className="mx-auto w-full max-w-[1440px] px-4 pb-8 pt-10 sm:px-8 lg:pb-10 lg:pt-12">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#141414]/20 pb-3 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#C92A2A]">
              <span>Demo Konsep: Percetakan, Kemasan &amp; Konveksi</span>
              <span className="text-[#4A4A46]">CMYK / OFFSET / SABLON / JAHIT</span>
            </div>

            <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <h1 className="font-archivo text-balance text-4xl font-extrabold uppercase leading-[0.98] tracking-[-0.03em] text-[#141414] sm:text-5xl lg:text-6xl">
                  Cetak Kemasan atau Seragam Mepet Deadline? Kami Proses Cepat.
                </h1>
              </div>

              <div className="lg:col-span-4">
                <p className="text-sm leading-relaxed text-[#4A4A46]">
                  Pilih bahan, jumlah pesanan, dan finishing untuk simulasi harga satuan otomatis sebelum kirim file desain ke WhatsApp.
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <a
                    href="#kalkulator"
                    className="inline-flex min-h-12 items-center whitespace-nowrap bg-[#C92A2A] px-6 text-sm font-bold uppercase tracking-wider text-white transition-base hover:bg-[#A61E1E] active:scale-[0.98]"
                  >
                    Hitung Harga Cetak
                  </a>
                  <a
                    href="#alur"
                    className="inline-flex min-h-12 items-center whitespace-nowrap border border-[#141414] bg-white px-6 text-sm font-bold uppercase tracking-wider text-[#141414] transition-base hover:bg-[#141414] hover:text-white active:scale-[0.98]"
                  >
                    Alur Produksi
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="relative min-h-[260px] w-full flex-1 overflow-hidden border-t-2 border-[#141414] bg-[#E5E4DF]">
            <img
              src="/images/demos/percetakan/hero.webp"
              alt="Hasil cetak kemasan, katalog warna, dan kaos katun siap sablon di meja produksi Lini Cetak"
              width={1344}
              height={756}
              loading="eager"
              fetchPriority="high"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
          </div>
        </section>

        {/* Interactive Print & Garment Estimator */}
        <section id="kalkulator" className="border-b border-[#D8D8D2] bg-white py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="max-w-2xl">
              <h2 className="font-archivo text-3xl font-extrabold tracking-tight text-[#141414] sm:text-4xl">
                Simulasi Harga Cetak &amp; Produksi
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#4A4A46] sm:text-base">
                Cocok untuk percetakan digital, cetak kemasan UMKM, sablon kaos, konveksi seragam, hingga jasa penjahit custom.
              </p>
            </div>

            <div role="tablist" aria-label="Kategori produksi" className="mt-7 flex flex-wrap gap-2">
              {printTabs.map(({ id, label, Icon }) => {
                const active = id === tab;
                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleTab(id)}
                    className={`inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-sm px-5 text-sm font-bold transition-base active:scale-[0.98] ${
                      active
                        ? 'bg-[#141414] text-white'
                        : 'border border-[#D8D8D2] bg-[#F8F8F6] text-[#141414] hover:border-[#141414]'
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
                      onClick={() => handleSelectSpec(item)}
                      className={`w-full rounded-sm border p-5 text-left transition-base ${
                        active
                          ? 'border-[#C92A2A] bg-[#FDF6F6]'
                          : 'border-[#D8D8D2] bg-white hover:border-[#141414]'
                      }`}
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="font-archivo text-lg font-bold text-[#141414]">{item.name}</span>
                        <span className="text-base font-bold text-[#C92A2A] tabular-nums">
                          {formatRupiah(item.baseUnitPrice)}/{item.unitLabel}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#4A4A46]">{item.material}</p>
                      <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#141414]">
                        <Ruler className="size-4 text-[#C92A2A]" aria-hidden="true" />
                        Minimal {item.minQty} {item.unitLabel} · Estimasi {item.leadTime}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="rounded-sm border border-[#141414] bg-[#F8F8F6] p-6 sm:p-7">
                <h3 className="font-archivo text-xl font-bold text-[#141414]">Rincian Pesanan Produksi</h3>

                <div className="mt-5 space-y-4">
                  <div>
                    <span className="block text-xs font-bold text-[#141414]">
                      Pilih Jumlah ({current.unitLabel})
                    </span>
                    <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {current.qtyPresets.map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => setQty(preset)}
                          className={`min-h-10 rounded-sm border text-xs font-bold tabular-nums transition-base ${
                            preset === qty
                              ? 'border-[#C92A2A] bg-[#C92A2A] text-white'
                              : 'border-[#CFCFC8] bg-white text-[#141414] hover:border-[#141414]'
                          }`}
                        >
                          {preset}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="block text-xs font-bold text-[#141414]">Opsi Finishing</span>
                    <div className="mt-2 space-y-2">
                      {finishingOptions.map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setFinishingId(opt.id)}
                          className={`flex w-full items-center justify-between rounded-sm border px-3.5 py-2.5 text-left text-xs font-semibold transition-base ${
                            finishingId === opt.id
                              ? 'border-[#141414] bg-[#141414] text-white'
                              : 'border-[#CFCFC8] bg-white text-[#141414]'
                          }`}
                        >
                          <span>{opt.label}</span>
                          {finishingId === opt.id && <CheckCircle className="size-4 shrink-0" aria-hidden="true" />}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="pr-note" className="block text-xs font-bold text-[#141414]">
                      Catatan Ukuran / Link File Desain (Opsional)
                    </label>
                    <input
                      id="pr-note"
                      type="text"
                      value={brandNote}
                      onChange={(e) => setBrandNote(e.target.value)}
                      placeholder="Contoh: Ukuran 5x5 cm, file PDF siap cetak"
                      className="mt-1.5 w-full rounded-sm border border-[#CFCFC8] bg-white px-3.5 py-2.5 text-sm text-[#141414] placeholder:text-[#6B6B65]"
                    />
                  </div>

                  <div className="border-t border-[#D8D8D2] pt-4">
                    <div className="flex items-baseline justify-between gap-2 text-xs text-[#4A4A46]">
                      <span>
                        Harga satuan ({volumeDiscount < 1 ? 'potongan jumlah besar 10%' : 'tarif normal'})
                      </span>
                      <span className="font-bold text-[#141414] tabular-nums">
                        {formatRupiah(effectiveUnit)}/{current.unitLabel}
                      </span>
                    </div>
                    <div className="mt-2 flex items-baseline justify-between gap-2">
                      <span className="text-xs font-bold text-[#141414]">Total Estimasi</span>
                      <span className="font-archivo text-2xl font-extrabold text-[#C92A2A] tabular-nums">
                        {formatRupiah(total)}
                      </span>
                    </div>
                  </div>

                  <WhatsAppLink
                    previewOnEmpty
                    message={waMessage}
                    className="inline-flex min-h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-sm bg-[#C92A2A] px-5 text-sm font-bold text-white transition-base hover:bg-[#A61E1E] active:scale-[0.98]"
                  >
                    <WhatsappLogo className="size-4" aria-hidden="true" />
                    Kirim Spesifikasi
                  </WhatsAppLink>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Production Workflow Strip */}
        <section id="alur" className="py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <h2 className="font-archivo text-2xl font-extrabold tracking-tight text-[#141414] sm:text-3xl">
              Alur Produksi Tanpa Salah Ukuran
            </h2>
            <div className="mt-7 grid gap-6 sm:grid-cols-3">
              {[
                {
                  title: 'Kirim file atau ukuran',
                  text: 'Pelanggan kirim PDF/CDR atau ukuran badan, tim cek resolusi dan dimensi sebelum masuk produksi.',
                },
                {
                  title: 'Acc proof warna dan harga',
                  text: 'Mockup final dan rincian nota dikonfirmasi tertulis agar hasil cetak atau jahitan sesuai pesanan.',
                },
                {
                  title: 'Produksi dan ambil/kirim',
                  text: 'Pesanan selesai dicek kualitasnya lalu siap diambil di workshop atau dikirim via kurir lokal.',
                },
              ].map((step) => (
                <div key={step.title} className="border-t-2 border-[#141414] pt-4">
                  <h3 className="font-archivo text-lg font-bold text-[#141414]">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A4A46]">{step.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <DemoProofSection config={demoConversion.percetakan} />

      <footer className="border-t border-[#D8D8D2] bg-[#EFEFE9] py-8 text-xs text-[#4A4A46]">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p className="inline-flex items-center gap-1.5 font-semibold text-[#141414]">
            <MapPin className="size-4 text-[#C92A2A]" aria-hidden="true" />
            Lini Cetak &amp; Konveksi · Senin - Sabtu 08.30 - 18.00 WIB
          </p>
          <p>Contoh konsep website percetakan, sablon &amp; penjahit oleh Web by Aga.</p>
        </div>
      </footer>
    </div>
  );
}
