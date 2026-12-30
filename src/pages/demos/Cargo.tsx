import { ArrowRight, CheckCircle, MapPin, List, Package, Anchor, Truck, Warehouse, X } from '@phosphor-icons/react';
import { useEffect, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { DemoBar } from '../../components/ui/DemoBar';
import { DemoProofSection, DemoTopCallStrip } from '../../components/ui/DemoConversionKit';
import { demoConversion } from '../../data/demoConversion';
import { buildWhatsAppUrl } from '../../config/site';

type CargoServiceId = 'darat' | 'laut' | 'proyek';

interface CargoService {
  readonly id: CargoServiceId;
  readonly label: string;
  readonly title: string;
  readonly summary: string;
  readonly features: readonly string[];
}

const cargoServices: readonly CargoService[] = [
  {
    id: 'darat',
    label: 'Kargo Darat',
    title: 'Pengiriman Darat (FTL & LTL)',
    summary: 'Angkutan truk antar-kota dan antar-provinsi untuk distribusi pabrik, gudang B2B, dan grosir.',
    features: [
      'Sewa armada penuh (FTL) atau konsolidasi muatan (LTL)',
      'Pilihan armada box tertutup, fuso, hingga wingbox',
      'Penjemputan terjadwal di gudang pengirim (contoh alur door-to-door)',
    ],
  },
  {
    id: 'laut',
    label: 'Kargo Laut',
    title: 'Pengiriman Laut Kontainer & LCL',
    summary: 'Pengiriman muatan besar antarpulau melalui jalur pelayaran reguler ke pelabuhan utama Indonesia.',
    features: [
      'Opsi kontainer 20 feet / 40 feet atau konsolidasi LCL',
      'Koordinasi dokumen surat jalan dan muatan pelabuhan',
      'Sesuai untuk material konstruksi dan suplai rutin cabang',
    ],
  },
  {
    id: 'proyek',
    label: 'Kargo Proyek',
    title: 'Penanganan Muatan Proyek & Mesin',
    summary: 'Pengangkutan khusus untuk mesin industri, baja struktural, dan material proyek berdimensi besar.',
    features: [
      'Penyesuaian armada terhadap dimensi dan bobot muatan',
      'Survei jalur muat serta kebutuhan alat bongkar lokasi',
      'Pembaruan status perjalanan terpusat melalui admin proyek',
    ],
  },
];

const sampleRoutes = [
  { origin: 'Jakarta / Bekasi', dest: 'Surabaya & Sidoarjo', mode: 'Darat / Wingbox', estSample: 'Contoh: 2 - 3 hari (sampel)', minCharge: 'Muatan palet / LTL' },
  { origin: 'Jakarta', dest: 'Semarang & Yogyakarta', mode: 'CDD Box / FTL', estSample: 'Contoh: 1 - 2 hari (sampel)', minCharge: 'Kargo ritel & B2B' },
  { origin: 'Surabaya', dest: 'Makassar', mode: 'Laut Kontainer / LCL', estSample: 'Contoh: 5 - 7 hari pelayaran', minCharge: 'Kubikasi / Kontainer 20ft' },
  { origin: 'Surabaya', dest: 'Balikpapan & Samarinda', mode: 'Laut Roro / Kontainer', estSample: 'Contoh: 4 - 6 hari pelayaran', minCharge: 'Barang proyek & teknik' },
  { origin: 'Bandung', dest: 'Denpasar', mode: 'Darat / LTL', estSample: 'Contoh: 3 - 4 hari (sampel)', minCharge: 'Kemasan & material interior' },
] as const;

const fleetSpecs = [
  { name: 'Engkel / CDD Box', cap: 'Contoh beban s.d. 4 ton · 12-16 m3', use: 'Distribusi barang palet dan karton dalam atau luar kota.' },
  { name: 'Fuso / Wingbox', cap: 'Contoh beban 8 - 15 ton · Bak 7-9 m', use: 'Muatan pabrik, material proyek, dan pengiriman B2B FTL.' },
  { name: 'Tronton / Flatbed', cap: 'Contoh beban 20 - 25 ton', use: 'Material baja, pipa industri, dan muatan berdimensi panjang.' },
  { name: 'Kontainer 20ft / 40ft', cap: 'Layanan FCL & LCL antarpulau', use: 'Pengiriman laut reguler menuju Kalimantan, Sulawesi, dan Sumatera.' },
] as const;

const cargoTypes = [
  'Barang palet & kemasan dus pabrik',
  'Material konstruksi, baja ringan & keramik',
  'Suku cadang & peralatan teknik industri',
  'Furniture custom, perlengkapan toko & proyek',
] as const;

export default function Cargo() {
  const [searchParams] = useSearchParams();
  const isShot = searchParams.get('shot') === '1';
  const [menuOpen, setMenuOpen] = useState(false);
  const [serviceTab, setServiceTab] = useState<CargoServiceId>('darat');

  const [companyName, setCompanyName] = useState('');
  const [origin, setOrigin] = useState('Jakarta / Jabodetabek');
  const [destination, setDestination] = useState('Surabaya');
  const [cargoKind, setCargoKind] = useState<string>(cargoTypes[0]);
  const [weightEst, setWeightEst] = useState('500 kg / 2 palet (contoh)');
  const [note, setNote] = useState('');
  const [previewMsg, setPreviewMsg] = useState<string | null>(null);

  useEffect(() => {
    document.title = 'Nusantara Cargo Logistics | Demo Website Logistik & Freight Forwarding | Web by Aga';
  }, []);

  const currentService = cargoServices.find((s) => s.id === serviceTab) ?? cargoServices[0]!;

  const handleInquiry = (e: FormEvent) => {
    e.preventDefault();
    const lines = [
      'Halo Tim Nusantara Cargo (Simulasi Inquiry Demo Website Logistik), saya ingin meminta penawaran ongkir:',
      companyName ? `- Perusahaan / Pengirim: ${companyName}` : '- Pengirim: Calon Klien (Simulasi)',
      `- Rute: ${origin} -> ${destination}`,
      `- Jenis Muatan: ${cargoKind}`,
      `- Perkiraan Berat/Volume: ${weightEst}`,
      note ? `- Catatan: ${note}` : '',
    ].filter(Boolean);
    const msg = lines.join('\n');
    setPreviewMsg(msg);
    const url = buildWhatsAppUrl(msg);
    if (url) window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-[100dvh] overflow-x-clip bg-[#09131F] font-sans text-[#F1F5F9]">
      <DemoBar title="Nusantara Cargo Logistics" />
      <DemoTopCallStrip config={demoConversion.cargo} />

      <main id="top">
        {/* Full-bleed Maritime Hero (100dvh desktop) */}
        <section
          className={`relative isolate flex w-full flex-col justify-between overflow-hidden bg-[#09131F] ${
            isShot ? 'min-h-[100dvh]' : 'min-h-[calc(100dvh-3rem)]'
          }`}
        >
          <img
            src="/images/demos/cargo/hero.webp"
            alt="Proses pemuatan barang kargo palet ke dalam truk logistik di area gudang"
            width={1280}
            height={720}
            fetchPriority="high"
            className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-[#09131F] via-[#09131F]/72 to-[#09131F]/65"
          />

          <header className="relative z-20 border-b border-white/10 bg-[#09131F]/55 backdrop-blur-md">
            <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-4 sm:px-8">
              <a href="#top" className="font-archivo flex items-center gap-2.5 text-base font-bold tracking-tight text-white sm:text-lg">
                <Anchor className="size-5 text-[#F97316]" aria-hidden="true" />
                <span>Nusantara Cargo</span>
              </a>

              <nav aria-label="Navigasi demo cargo" className="hidden items-center gap-7 text-sm font-medium text-slate-200 md:flex">
                <a href="#layanan" className="whitespace-nowrap transition-base hover:text-white">Layanan</a>
                <a href="#rute" className="whitespace-nowrap transition-base hover:text-white">Rute Domestik</a>
                <a href="#armada" className="whitespace-nowrap transition-base hover:text-white">Armada</a>
                <a
                  href="#penawaran"
                  className="inline-flex h-10 items-center whitespace-nowrap rounded-sm bg-[#F97316] px-4 text-xs font-bold text-[#09131F] transition-base hover:bg-[#FB923C]"
                >
                  Minta Penawaran
                </a>
              </nav>

              <button
                type="button"
                onClick={() => setMenuOpen((v) => !v)}
                aria-label="Toggle menu navigasi"
                aria-expanded={menuOpen}
                className="grid size-10 place-items-center rounded-sm border border-white/20 text-white md:hidden"
              >
                {menuOpen ? <X className="size-5" /> : <List className="size-5" />}
              </button>
            </div>

            {menuOpen && (
              <nav className="border-t border-white/10 bg-[#0D1B2B] px-4 py-4 md:hidden">
                <div className="flex flex-col gap-3 text-sm font-medium text-slate-200">
                  <a href="#layanan" onClick={() => setMenuOpen(false)}>Layanan Kargo</a>
                  <a href="#rute" onClick={() => setMenuOpen(false)}>Cakupan Rute Domestik</a>
                  <a href="#armada" onClick={() => setMenuOpen(false)}>Pilihan Armada</a>
                  <a href="#penawaran" onClick={() => setMenuOpen(false)} className="font-bold text-[#F97316]">Form Minta Penawaran</a>
                </div>
              </nav>
            )}
          </header>

          <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-end px-4 pb-12 pt-16 sm:px-8 lg:pb-16 lg:pt-20">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#FB923C]">
                  Demo Konsep: Freight Forwarding B2B Domestik
                </p>
                <h1 className="font-archivo mt-4 max-w-3xl text-balance text-4xl font-bold leading-[1.06] tracking-[-0.02em] text-white sm:text-5xl lg:text-6xl">
                  Pengiriman proyek telat atau tarif kargo tidak pasti? Siap angkut hari ini.
                </h1>
                <p className="mt-5 max-w-[52ch] text-sm leading-relaxed text-slate-200 sm:text-base">
                  Layanan angkutan truk FTL, kontainer laut, dan kargo proyek dengan informasi armada serta pengajuan tarif langsung.
                </p>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <a
                    href="#penawaran"
                    className="inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-sm bg-[#F97316] px-6 text-sm font-bold text-[#09131F] transition-base hover:bg-[#FB923C]"
                  >
                    Minta Penawaran Rute
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </a>
                  <a
                    href="#rute"
                    className="inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-sm border border-white/30 bg-[#09131F]/60 px-6 text-sm font-semibold text-white transition-base hover:border-white/60 hover:bg-[#102033]"
                  >
                    Cek Koridor Domestik
                  </a>
                </div>
              </div>

              <div className="border-t border-white/15 pt-5 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                <p className="text-xs font-semibold text-slate-300">Jalur Utama Sampel</p>
                <p className="font-archivo mt-1.5 text-lg font-bold text-white">
                  Jawa · Kalimantan · Sulawesi · Bali
                </p>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  Seluruh rute, armada, dan estimasi pada halaman ini adalah data sampel untuk ilustrasi website logistik.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Layanan */}
        <section id="layanan" className="border-t border-white/10 bg-[#0C1929] py-16 sm:py-24">
          <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
            <div className="max-w-2xl">
              <h2 className="font-archivo text-2xl font-bold text-white sm:text-4xl">
                Layanan Pengiriman Sesuai Kebutuhan Muatan
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                Pilih moda angkutan untuk meninjau skema pengiriman darat, kontainer laut, dan penanganan proyek.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Jenis layanan cargo">
              {cargoServices.map((s) => {
                const active = s.id === serviceTab;
                return (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setServiceTab(s.id)}
                    className={`min-h-10 rounded-sm px-5 text-xs font-bold transition-base sm:text-sm ${
                      active
                        ? 'bg-[#F97316] text-[#09131F]'
                        : 'border border-white/15 bg-[#102033] text-slate-200 hover:border-[#F97316]/60 hover:text-white'
                    }`}
                  >
                    {s.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 grid gap-6 rounded-sm border border-white/12 bg-[#102033] p-6 sm:p-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h3 className="font-archivo text-xl font-bold text-white sm:text-2xl">{currentService.title}</h3>
                <p className="mt-3 max-w-[58ch] text-sm leading-relaxed text-slate-300">{currentService.summary}</p>
                <ul className="mt-5 space-y-3 text-sm text-slate-100">
                  {currentService.features.map((f) => (
                    <li key={f} className="flex items-start gap-3">
                      <CheckCircle className="mt-0.5 size-4 shrink-0 text-[#F97316]" aria-hidden="true" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-sm border border-white/10 bg-[#09131F] p-5 lg:col-span-5">
                <h4 className="flex items-center gap-2 text-sm font-bold text-white">
                  <Package className="size-4 text-[#F97316]" aria-hidden="true" />
                  Jenis Muatan Umum
                </h4>
                <ul className="mt-4 space-y-3 text-xs text-slate-300 sm:text-sm">
                  {cargoTypes.map((c) => (
                    <li key={c} className="border-b border-white/10 pb-2.5 last:border-b-0 last:pb-0">
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Rute */}
        <section id="rute" className="border-t border-white/10 bg-[#09131F] py-16 sm:py-24">
          <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
            <div className="max-w-2xl">
              <h2 className="font-archivo text-2xl font-bold text-white sm:text-4xl">
                Cakupan Rute Domestik (Data Sampel)
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Susunan koridor utama agar tim purchasing dapat memeriksa moda pengiriman sebelum meminta tarif resmi.
              </p>
              <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#FB923C]">
                <MapPin className="size-4" aria-hidden="true" />
                Jawa · Kalimantan · Sulawesi · Bali
              </p>
            </div>

            <div className="mt-8 overflow-x-auto rounded-sm border border-white/12 bg-[#102033]">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead className="border-b border-white/12 bg-[#0D1B2B] text-xs font-bold uppercase tracking-wider text-slate-300">
                  <tr>
                    <th className="px-5 py-3.5">Kota Asal</th>
                    <th className="px-5 py-3.5">Kota Tujuan</th>
                    <th className="px-5 py-3.5">Moda Contoh</th>
                    <th className="px-5 py-3.5">Estimasi Sampel</th>
                    <th className="px-5 py-3.5">Skema Muatan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 text-slate-200">
                  {sampleRoutes.map((r) => (
                    <tr key={`${r.origin}-${r.dest}`} className="transition-base hover:bg-white/[0.03]">
                      <td className="px-5 py-4 font-semibold text-white">{r.origin}</td>
                      <td className="px-5 py-4 font-semibold text-[#FB923C]">{r.dest}</td>
                      <td className="px-5 py-4">{r.mode}</td>
                      <td className="px-5 py-4 text-slate-300">{r.estSample}</td>
                      <td className="px-5 py-4 text-xs text-slate-300">{r.minCharge}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Armada */}
        <section id="armada" className="border-t border-white/10 bg-[#0C1929] py-16 sm:py-24">
          <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
            <h2 className="font-archivo text-2xl font-bold text-white sm:text-4xl">
              Pilihan Armada &amp; Kapasitas Sampel
            </h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {fleetSpecs.map((f) => (
                <div key={f.name} className="rounded-sm border border-white/12 bg-[#102033] p-6">
                  <Truck className="size-6 text-[#F97316]" aria-hidden="true" />
                  <h3 className="font-archivo mt-4 text-lg font-bold text-white">{f.name}</h3>
                  <p className="mt-1.5 text-xs font-semibold text-[#FB923C]">{f.cap}</p>
                  <p className="mt-3 text-xs leading-relaxed text-slate-300 sm:text-sm">{f.use}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Penawaran */}
        <section id="penawaran" className="border-t border-white/10 bg-[#09131F] py-16 sm:py-24">
          <div className="mx-auto grid max-w-[1400px] gap-10 px-4 sm:px-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="font-archivo text-2xl font-bold text-white sm:text-4xl">
                Formulir Permintaan Tarif Pengiriman
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Merangkum asal, tujuan, jenis barang, dan berat muatan agar tim operasional langsung membalas penawaran melalui WhatsApp.
              </p>
              <div className="mt-6 space-y-2.5 rounded-sm border border-white/12 bg-[#102033] p-5 text-xs text-slate-300 sm:text-sm">
                <p className="flex items-center gap-2 font-bold text-white">
                  <Warehouse className="size-4 text-[#F97316]" aria-hidden="true" />
                  Kontak Pool Fiktif (Demo Konsep)
                </p>
                <p>Alamat sampel: Jl. Raya Logistik Kav. 12, Jakarta Timur</p>
                <p>Jam operasional sampel: Senin - Sabtu, 08.00 - 17.00 WIB</p>
              </div>
            </div>

            <form onSubmit={handleInquiry} className="rounded-sm border border-white/12 bg-[#102033] p-6 sm:p-8 lg:col-span-7">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="cargo-company" className="block text-xs font-semibold text-slate-200">Nama Perusahaan / Pengirim</label>
                  <input
                    id="cargo-company"
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="Contoh: PT Maju Jaya"
                    className="mt-1.5 w-full rounded-sm border border-white/20 bg-[#09131F] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 focus-visible:border-[#F97316] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]/45"
                  />
                </div>
                <div>
                  <label htmlFor="cargo-weight" className="block text-xs font-semibold text-slate-200">Perkiraan Berat / Volume</label>
                  <input
                    id="cargo-weight"
                    type="text"
                    value={weightEst}
                    onChange={(e) => setWeightEst(e.target.value)}
                    className="mt-1.5 w-full rounded-sm border border-white/20 bg-[#09131F] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 focus-visible:border-[#F97316] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]/45"
                  />
                </div>
                <div>
                  <label htmlFor="cargo-origin" className="block text-xs font-semibold text-slate-200">Kota Asal</label>
                  <input
                    id="cargo-origin"
                    type="text"
                    value={origin}
                    onChange={(e) => setOrigin(e.target.value)}
                    className="mt-1.5 w-full rounded-sm border border-white/20 bg-[#09131F] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 focus-visible:border-[#F97316] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]/45"
                  />
                </div>
                <div>
                  <label htmlFor="cargo-dest" className="block text-xs font-semibold text-slate-200">Kota Tujuan</label>
                  <input
                    id="cargo-dest"
                    type="text"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className="mt-1.5 w-full rounded-sm border border-white/20 bg-[#09131F] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 focus-visible:border-[#F97316] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]/45"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor="cargo-kind" className="block text-xs font-semibold text-slate-200">Jenis Muatan</label>
                <select
                  id="cargo-kind"
                  value={cargoKind}
                  onChange={(e) => setCargoKind(e.target.value)}
                  className="mt-1.5 w-full rounded-sm border border-white/20 bg-[#09131F] px-3.5 py-2.5 text-sm text-white focus-visible:border-[#F97316] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]/45"
                >
                  {cargoTypes.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div className="mt-4">
                <label htmlFor="cargo-note" className="block text-xs font-semibold text-slate-200">Catatan Tambahan (Opsional)</label>
                <textarea
                  id="cargo-note"
                  rows={2}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Misal: perlu forklift bongkar di lokasi atau pengemasan palet"
                  className="mt-1.5 w-full rounded-sm border border-white/20 bg-[#09131F] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 focus-visible:border-[#F97316] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]/45"
                />
              </div>

              <button
                type="submit"
                className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-sm bg-[#F97316] px-6 text-sm font-bold text-[#09131F] transition-base hover:bg-[#FB923C]"
              >
                Kirim Permintaan Penawaran via WhatsApp
                <ArrowRight className="size-4" aria-hidden="true" />
              </button>

              {previewMsg && (
                <div className="mt-4 rounded-sm border border-white/15 bg-[#09131F] p-4 text-xs text-slate-300">
                  <p className="font-bold text-white">Ringkasan pesan penawaran siap kirim:</p>
                  <pre className="mt-1.5 whitespace-pre-wrap font-sans leading-relaxed">{previewMsg}</pre>
                </div>
              )}
            </form>
          </div>
        </section>
      </main>

      <DemoProofSection config={demoConversion.cargo} />

      <footer className="border-t border-white/10 bg-[#070F18] py-8 text-xs text-slate-400">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-2 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p className="font-semibold text-slate-200">Nusantara Cargo Logistics · Demo Konsep Website Logistik by Web by Aga</p>
          <p>Seluruh rute, armada, dan alamat pada halaman ini adalah data sampel fiktif.</p>
        </div>
      </footer>
    </div>
  );
}
