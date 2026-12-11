import { ArrowRight, CheckCircle2, MapPin, Menu, Package, Ship, Truck, Warehouse, X } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { DemoBar } from '../../components/ui/DemoBar';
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
    summary: 'Layanan angkutan truk antar-kota dan antar-provinsi untuk distribusi barang B2B, pabrik, maupun toko grosir.',
    features: ['Sewa 1 armada penuh (FTL) atau gabung muatan (LTL)', 'Pilihan armada box tertutup hingga wingbox', 'Jadwal penjemputan di gudang pengirim (contoh alur door-to-door)'],
  },
  {
    id: 'laut',
    label: 'Kargo Laut',
    title: 'Pengiriman Laut Kontainer & LCL',
    summary: 'Pengiriman muatan besar antarpulau menggunakan jalur pelayaran reguler ke pelabuhan utama Indonesia.',
    features: ['Pilihan kontainer 20 feet / 40 feet atau konsolidasi LCL', 'Koordinasi dokumen surat jalan & muatan pelabuhan', 'Cocok untuk material konstruksi dan suplai rutin cabang'],
  },
  {
    id: 'proyek',
    label: 'Kargo Proyek',
    title: 'Penanganan Muatan Proyek & Mesin',
    summary: 'Layanan pengangkutan khusus untuk pengiriman barang berukuran besar, mesin industri, maupun material proyek.',
    features: ['Penyesuaian armada dengan dimensi & berat muatan', 'Survey jalur muat dan kebutuhan alat bongkar di lokasi', 'Komunikasi status perjalanan terpusat melalui admin proyek'],
  },
];

const sampleRoutes = [
  { origin: 'Jakarta / Bekasi', dest: 'Surabaya & Sidoarjo', mode: 'Darat / Wingbox', estSample: 'Contoh: 2 - 3 hari (data sampel)', minCharge: 'Sampel: Muatan palet / LTL' },
  { origin: 'Jakarta', dest: 'Semarang & Yogyakarta', mode: 'CDD Box / FTL', estSample: 'Contoh: 1 - 2 hari (data sampel)', minCharge: 'Sampel: Kargo ritel & B2B' },
  { origin: 'Surabaya', dest: 'Makassar', mode: 'Laut Kontainer / LCL', estSample: 'Contoh: 5 - 7 hari pelayaran', minCharge: 'Sampel: Kubikasi / Kontainer 20ft' },
  { origin: 'Surabaya', dest: 'Balikpapan & Samarinda', mode: 'Laut Roro / Kontainer', estSample: 'Contoh: 4 - 6 hari pelayaran', minCharge: 'Sampel: Barang proyek & teknik' },
  { origin: 'Bandung', dest: 'Denpasar', mode: 'Darat / LTL', estSample: 'Contoh: 3 - 4 hari (data sampel)', minCharge: 'Sampel: Kemasan & material interior' },
] as const;

const fleetSpecs = [
  { name: 'Engkel / CDD Box', cap: 'Contoh beban s.d. 4 ton | Kubikasi ~12-16 m3', use: 'Distribusi barang palet & karton dalam/luar kota' },
  { name: 'Fuso / Wingbox', cap: 'Contoh beban 8 - 15 ton | Panjang bak 7-9 m', use: 'Muatan pabrik, material proyek, dan pengiriman B2B FTL' },
  { name: 'Tronton / Flatbed', cap: 'Contoh beban 20 - 25 ton (tergantung regulasi jalan)', use: 'Material baja, pipa industri, dan muatan berdimensi panjang' },
  { name: 'Kontainer 20ft / 40ft', cap: 'Layanan FCL & LCL antarpulau', use: 'Pengiriman laut reguler menuju Kalimantan, Sulawesi & Sumatera' },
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
    <div className="min-h-screen bg-[#f8fafb] font-sans text-[#0f1f26]">
      <DemoBar title="Nusantara Cargo Logistics" />

      {!isShot && (
        <div className="border-b border-[#d5e0e5] bg-[#eef3f5] px-4 py-2 text-center text-xs font-medium text-[#2c444e]">
          <span className="font-bold uppercase tracking-wider text-[#8d5818]">Demo Konsep</span> — Contoh struktur website perusahaan logistik &amp; cargo (seluruh rute &amp; angka merupakan data sampel fiktif).
        </div>
      )}

      <header className="border-b border-[#dbe4e8] bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <a href="#top" className="font-display flex items-center gap-2 text-lg font-bold tracking-tight text-[#08242e]">
            <Ship className="size-5 text-[#0f5c6e]" aria-hidden="true" />
            <span>Nusantara Cargo Logistics</span>
          </a>

          <nav aria-label="Navigasi demo cargo" className="hidden items-center gap-6 text-sm font-medium text-[#3b525c] md:flex">
            <a href="#layanan" className="hover:text-[#08242e]">Layanan</a>
            <a href="#rute" className="hover:text-[#08242e]">Cakupan Rute</a>
            <a href="#armada" className="hover:text-[#08242e]">Armada</a>
            <a href="#penawaran" className="rounded-full bg-[#08242e] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0f4556]">
              Minta Penawaran
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu navigasi"
            aria-expanded={menuOpen}
            className="grid size-10 place-items-center rounded-lg border border-[#d5e0e5] text-[#08242e] md:hidden"
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>

        {menuOpen && (
          <nav className="border-t border-[#e5ecef] bg-white px-4 py-3 md:hidden">
            <div className="flex flex-col gap-2.5 text-sm font-medium text-[#1b353f]">
              <a href="#layanan" onClick={() => setMenuOpen(false)}>Layanan Kargo</a>
              <a href="#rute" onClick={() => setMenuOpen(false)}>Cakupan Rute Domestik</a>
              <a href="#armada" onClick={() => setMenuOpen(false)}>Pilihan Armada</a>
              <a href="#penawaran" onClick={() => setMenuOpen(false)} className="font-bold text-[#0f5c6e]">Form Minta Penawaran</a>
            </div>
          </nav>
        )}
      </header>

      <main id="top">
        <section className="bg-[#08242e] text-white">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:items-center lg:py-16">
            <div className="lg:col-span-6">
              <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-[#e7c37e]">
                Freight Forwarding &amp; Pengiriman B2B Domestik
              </p>
              <h1 className="font-display mt-4 text-3xl font-bold leading-[1.12] tracking-tight sm:text-5xl">
                Pengiriman Kargo Darat, Laut &amp; Muatan Proyek Antar Kota.
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/82 sm:text-base">
                Profil perusahaan cargo yang menyajikan layanan pengiriman barang B2B, rincian armada, cakupan tujuan domestik, dan jalur permintaan tarif yang jelas bagi klien perusahaan.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#penawaran"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#e7c37e] px-6 text-sm font-bold text-[#08242e] hover:bg-[#f0d195]"
                >
                  Hitung &amp; Minta Penawaran Rute
                  <ArrowRight className="size-4" aria-hidden="true" />
                </a>
                <a
                  href="#rute"
                  className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/25 px-6 text-sm font-semibold text-white hover:bg-white/10"
                >
                  Lihat Rute Domestik
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#0e323f] shadow-lg">
                <img
                  src="/images/demos/cargo/hero.webp"
                  alt="Proses pemuatan barang kargo palet ke dalam truk logistik di area gudang"
                  width={1280}
                  height={720}
                  className="aspect-video w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <section id="layanan" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold text-[#08242e] sm:text-3xl">
              Layanan Pengiriman Sesuai Kebutuhan Muatan
            </h2>
            <p className="mt-2 text-sm text-[#4a626d]">
              Pilih moda angkutan untuk melihat struktur layanan yang ditampilkan kepada calon klien perusahaan.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Jenis layanan cargo">
            {cargoServices.map((s) => {
              const active = s.id === serviceTab;
              return (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setServiceTab(s.id)}
                  className={`min-h-10 rounded-full px-4 text-xs font-semibold transition sm:text-sm ${
                    active ? 'bg-[#08242e] text-white' : 'border border-[#cddae0] bg-white text-[#3b525c] hover:border-[#08242e]'
                  }`}
                >
                  {s.label}
                </button>
              );
            })}
          </div>

          <div className="mt-5 grid gap-6 rounded-2xl border border-[#dbe4e8] bg-white p-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h3 className="font-display text-xl font-bold text-[#08242e]">{currentService.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4a626d]">{currentService.summary}</p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#1b353f]">
                {currentService.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#0f5c6e]" aria-hidden="true" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl bg-[#f1f6f8] p-5 lg:col-span-5">
              <h4 className="flex items-center gap-2 text-sm font-bold text-[#08242e]">
                <Package className="size-4 text-[#8d5818]" aria-hidden="true" />
                Jenis Muatan Umum
              </h4>
              <ul className="mt-3 space-y-2 text-xs text-[#3b525c] sm:text-sm">
                {cargoTypes.map((c) => (
                  <li key={c} className="border-b border-[#dde7ec] pb-2 last:border-b-0 last:pb-0">
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="rute" className="border-y border-[#dbe4e8] bg-white py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="font-display text-2xl font-bold text-[#08242e] sm:text-3xl">
                  Cakupan Rute Domestik (Data Sampel)
                </h2>
                <p className="mt-1.5 text-sm text-[#4a626d]">
                  Contoh penyajian rute tujuan agar tim purchasing bisa mengecek moda pengiriman sebelum bertanya via chat.
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#8d5818]">
                <MapPin className="size-4" aria-hidden="true" />
                Jawa · Kalimantan · Sulawesi · Bali
              </span>
            </div>

            <div className="mt-6 overflow-x-auto rounded-2xl border border-[#dbe4e8]">
              <table className="w-full min-w-[600px] text-left text-sm">
                <thead className="bg-[#f1f6f8] text-xs font-bold uppercase tracking-wider text-[#2c444e]">
                  <tr>
                    <th className="px-4 py-3">Kota Asal</th>
                    <th className="px-4 py-3">Kota Tujuan</th>
                    <th className="px-4 py-3">Moda Contoh</th>
                    <th className="px-4 py-3">Catatan Estimasi Sampel</th>
                    <th className="px-4 py-3">Skema Muatan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e4ecef] bg-white text-[#1b353f]">
                  {sampleRoutes.map((r) => (
                    <tr key={`${r.origin}-${r.dest}`}>
                      <td className="px-4 py-3 font-semibold">{r.origin}</td>
                      <td className="px-4 py-3 font-semibold text-[#0f5c6e]">{r.dest}</td>
                      <td className="px-4 py-3">{r.mode}</td>
                      <td className="px-4 py-3 text-[#4a626d]">{r.estSample}</td>
                      <td className="px-4 py-3 text-xs font-medium text-[#4a626d]">{r.minCharge}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section id="armada" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <h2 className="font-display text-2xl font-bold text-[#08242e] sm:text-3xl">Pilihan Armada &amp; Kapasitas Sampel</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {fleetSpecs.map((f) => (
              <div key={f.name} className="rounded-2xl border border-[#dbe4e8] bg-white p-5">
                <Truck className="size-6 text-[#0f5c6e]" aria-hidden="true" />
                <h3 className="font-display mt-3 text-base font-bold text-[#08242e]">{f.name}</h3>
                <p className="mt-1 text-xs font-semibold text-[#8d5818]">{f.cap}</p>
                <p className="mt-2 text-xs leading-relaxed text-[#4a626d]">{f.use}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="penawaran" className="border-t border-[#dbe4e8] bg-white py-12 sm:py-16">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="font-display text-2xl font-bold text-[#08242e] sm:text-3xl">
                Formulir Permintaan Tarif Pengiriman
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4a626d]">
                Pada website klien logistik, formulir ini merangkum asal, tujuan, jenis barang, dan berat agar tim operasional langsung mengirim penawaran resmi melalui WhatsApp.
              </p>
              <div className="mt-6 space-y-3 rounded-2xl border border-[#dbe4e8] bg-[#f8fafb] p-5 text-xs text-[#2c444e] sm:text-sm">
                <p className="flex items-center gap-2 font-bold text-[#08242e]">
                  <Warehouse className="size-4 text-[#0f5c6e]" aria-hidden="true" />
                  Contoh Kontak Kantor Fiktif (Demo)
                </p>
                <p>Alamat contoh: Jl. Raya Logistik Kav. 12, Jakarta Timur (Fiktif Demo)</p>
                <p>Jam Layanan Contoh: Senin - Sabtu, 08.00 - 17.00 WIB</p>
              </div>
            </div>

            <form onSubmit={handleInquiry} className="rounded-2xl border border-[#dbe4e8] bg-[#f8fafb] p-6 lg:col-span-7">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="cargo-company" className="block text-xs font-semibold text-[#1b353f]">Nama Perusahaan / Pengirim</label>
                  <input
                    id="cargo-company"
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="Contoh: PT Maju Jaya"
                    className="mt-1.5 w-full rounded-xl border border-[#cddae0] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#08242e]"
                  />
                </div>
                <div>
                  <label htmlFor="cargo-weight" className="block text-xs font-semibold text-[#1b353f]">Perkiraan Berat / Volume</label>
                  <input
                    id="cargo-weight"
                    type="text"
                    value={weightEst}
                    onChange={(e) => setWeightEst(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#cddae0] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#08242e]"
                  />
                </div>
                <div>
                  <label htmlFor="cargo-origin" className="block text-xs font-semibold text-[#1b353f]">Kota Asal</label>
                  <input
                    id="cargo-origin"
                    type="text"
                    value={origin}
                    onChange={(e) => setOrigin(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#cddae0] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#08242e]"
                  />
                </div>
                <div>
                  <label htmlFor="cargo-dest" className="block text-xs font-semibold text-[#1b353f]">Kota Tujuan</label>
                  <input
                    id="cargo-dest"
                    type="text"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#cddae0] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#08242e]"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor="cargo-kind" className="block text-xs font-semibold text-[#1b353f]">Jenis Muatan</label>
                <select
                  id="cargo-kind"
                  value={cargoKind}
                  onChange={(e) => setCargoKind(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#cddae0] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#08242e]"
                >
                  {cargoTypes.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div className="mt-4">
                <label htmlFor="cargo-note" className="block text-xs font-semibold text-[#1b353f]">Catatan Tambahan (Opsional)</label>
                <textarea
                  id="cargo-note"
                  rows={2}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Misal: perlu forklift bongkar di lokasi atau pengemasan palet"
                  className="mt-1.5 w-full rounded-xl border border-[#cddae0] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#08242e]"
                />
              </div>

              <button
                type="submit"
                className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#08242e] px-6 text-sm font-bold text-white transition hover:bg-[#0f4556]"
              >
                Kirim Permintaan Penawaran via WhatsApp
                <ArrowRight className="size-4" aria-hidden="true" />
              </button>

              {previewMsg && (
                <div className="mt-4 rounded-xl border border-[#cfe0e5] bg-white p-3.5 text-xs text-[#2c444e]">
                  <p className="font-bold text-[#08242e]">Ringkasan pesan penawaran siap kirim:</p>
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
