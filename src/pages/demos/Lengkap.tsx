import { CheckCircle, Clock, MapPin, PaperPlaneRight } from '@phosphor-icons/react';
import { useEffect, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { BusinessQrCard } from '../../components/ui/BusinessQrCard';
import { DemoBar } from '../../components/ui/DemoBar';
import { DemoProofSection, DemoTopCallStrip } from '../../components/ui/DemoConversionKit';
import { demoConversion } from '../../data/demoConversion';
import { WhatsAppLink } from '../../components/ui/WhatsAppLink';

const productLines = [
  {
    name: 'Gula Aren Cair Organik (Dirigen 5 kg)',
    segment: 'Kafe, Kedai Kopi & Bakery',
    spec: 'Brix 70%, 100% nira murni tanpa pemanis buatan, siap kirim rutin mingguan.',
    image: '/images/demos/lengkap/aren-hero.webp',
  },
  {
    name: 'Gula Semut Aren Grade A (Karung 25 kg)',
    segment: 'Pabrik Makanan, HoReCa & Ekspor',
    spec: 'Kadar air rendah (< 2%), aroma karamel alami, tersedia kemasan private label.',
    image: '/images/demos/menu-qr/croissant-matcha.webp',
  },
  {
    name: 'Sirup Rempah & Bahan Baku Minuman',
    segment: 'Distributor & Franchise F&B',
    spec: 'Konsistensi rasa teruji batch demi batch, dilengkapi sertifikat Halal & PIRT.',
    image: '/images/umkm/umkm-cafe.webp',
  },
] as const;

const seoTabs = [
  {
    id: 'local',
    label: 'SEO Lokal & Kata Kunci',
    points: [
      'Meta title dan heading disusun dengan kata kunci pembeli B2B (Supplier Gula Aren Medan & Sumatera Utara).',
      'Struktur HTML semantik memudahkan Google memahami katalog produk cair, semut, dan pasokan grosir.',
    ],
  },
  {
    id: 'maps',
    label: 'Google Maps Resmi',
    points: [
      'Pin koordinat kantor pemasaran dan gudang distribusi terhubung langsung dengan jam operasional.',
      'Pembeli luar kota atau kurir ekspedisi bisa langsung buka rute arah dari HP.',
    ],
  },
  {
    id: 'speed',
    label: 'Kecepatan & Konversi WA',
    points: [
      'Foto produk terkompresi WebP agar ringan dibuka lewat jaringan seluler tim purchasing.',
      'Formulir grosir menyusun nama perusahaan, varian, dan volume kebutuhan langsung ke WhatsApp sales.',
    ],
  },
] as const;

const locations = [
  {
    id: 'kantor',
    label: 'Kantor Pemasaran Medan',
    address: 'Jl. Gatot Subroto Km 6.5, Medan Helvetia',
    hours: 'Senin - Sabtu · 08.00 - 17.00 WIB',
    note: 'Tersedia ruang uji sampel produk untuk calon mitra kafe, bakery, dan distributor.',
    mapUrl: 'https://maps.google.com/?q=Medan+Sumatera+Utara',
  },
  {
    id: 'gudang',
    label: 'Gudang Distribusi Deli Serdang',
    address: 'Kawasan Pergudangan Tanjung Morawa Blok C-12',
    hours: 'Senin - Sabtu · 07.30 - 16.30 WIB',
    note: 'Pengambilan grosir skala karung & dirigen serta muat armada kargo antarpulau.',
    mapUrl: 'https://maps.google.com/?q=Tanjung+Morawa+Deli+Serdang',
  },
] as const;

export default function LengkapDemo() {
  const [company, setCompany] = useState('');
  const [need, setNeed] = useState('Gula Aren Cair 5 kg (Kafe/Kedai)');
  const [volume, setVolume] = useState('50 - 200 kg / bulan');
  const [locId, setLocId] = useState<string>(locations[0].id);
  const [seoTabId, setSeoTabId] = useState<string>(seoTabs[0].id);
  const [submitted, setSubmitted] = useState(false);

  const [searchParams] = useSearchParams();
  const isShot = searchParams.get('shot') === '1';
  const activeLoc = locations.find((l) => l.id === locId) ?? locations[0];
  const activeSeo = seoTabs.find((s) => s.id === seoTabId) ?? seoTabs[0];

  useEffect(() => {
    document.title = 'PT. Gulali Marpaung | Demo Website Profil & Galeri Proyek | Web by Aga';
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const waQuote = `Halo tim pemasaran PT. Gulali Marpaung (Demo Website Profil & Galeri Proyek),\nPerusahaan: ${
    company.trim() || 'Mitra Usaha F&B'
  }\nProduk diminati: ${need}\nEstimasi kebutuhan: ${volume}\nMohon kirim daftar harga grosir dan informasi pengiriman.`;

  return (
    <div className="min-h-[100dvh] overflow-x-clip bg-[#FAF8F4] font-sans text-[#192030]">
      <DemoBar title="PT. Gulali Marpaung (Website Profil & Galeri Proyek)" />
      <DemoTopCallStrip config={demoConversion.lengkap} />

      {/* Heritage Agro-Industrial Header */}
      <header className="border-b border-white/10 bg-[#141A29] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-8">
          <div className="flex items-center gap-3">
            <div className="grid size-9 place-items-center rounded-lg bg-[#C9923A] font-cormorant text-xl font-bold text-[#141A29]">
              GM
            </div>
            <div>
              <p className="font-display text-sm font-bold tracking-tight">PT. Gulali Marpaung</p>
              <p className="text-xs text-[#C8D0DF]">Produsen & Distributor Pangan Nusantara</p>
            </div>
          </div>
          <nav aria-label="Navigasi PT Gulali Marpaung" className="hidden items-center gap-7 text-xs font-semibold text-white/80 md:flex">
            <a href="#profil" className="hover:text-[#E7C37E]">Profil</a>
            <a href="#produk" className="hover:text-[#E7C37E]">Lini Produk</a>
            <a href="#lokasi" className="hover:text-[#E7C37E]">Google Maps & SEO</a>
            <a href="#penawaran" className="rounded-full bg-[#C9923A] px-5 py-2.5 text-[#141A29] hover:bg-[#DDA84F]">
              Minta Penawaran
            </a>
          </nav>
        </div>
      </header>

      {/* Executive Corporate Dossier Hero + Widescreen Agro Supply Band (NO 50/50 split) */}
      <section
        id="profil"
        className={`flex w-full flex-col justify-between border-b border-white/10 bg-[#0D1628] text-white ${
          isShot ? 'min-h-[calc(100dvh-4.5rem)]' : 'min-h-[calc(100dvh-7.5rem)]'
        }`}
      >
        <div className="mx-auto flex w-full max-w-4xl flex-col items-center px-4 pb-8 pt-10 text-center sm:px-8 lg:pt-12">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E7C37E]">
            Demo Konsep: Profil B2B, Pin Maps &amp; SEO Lokal
          </p>
          <h1 className="font-display mt-4 text-balance text-3xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl xl:text-[3.5rem]">
            Pasokan gula aren bisnis sering putus atau rasa berubah? Siap suplai rutin.
          </h1>
          <p className="mt-4 max-w-[54ch] text-sm leading-relaxed text-[#CBD3E2] sm:text-base">
            PT. Gulali Marpaung melayani pasokan grosir untuk jaringan kedai kopi, bakery, hotel, dan distributor
            pangan antarpulau dengan mutu batch konsisten.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#penawaran"
              className="inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-lg bg-[#D4A553] px-7 text-sm font-bold text-[#0D1628] transition-base hover:bg-[#E2B86A]"
            >
              Minta Katalog &amp; Sampel
            </a>
            <a
              href="#lokasi"
              className="inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-white/25 px-6 text-sm font-semibold text-white transition-base hover:bg-white/10"
            >
              <MapPin className="size-4 text-[#E7C37E]" aria-hidden="true" />
              Lokasi Gudang
            </a>
          </div>
        </div>

        <div className="mx-auto w-full max-w-[1440px] flex-1 px-4 pb-6 sm:px-8">
          <div className="relative h-64 w-full overflow-hidden rounded-2xl border border-white/15 bg-[#0A1120] sm:h-72 lg:h-80">
            <img
              src="/images/demos/lengkap/aren-hero.webp"
              alt="Produk gula semut aren dan gula aren cair kemasan grosir PT Gulali Marpaung"
              fetchPriority="high"
              className="h-full w-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09101E]/90 via-transparent to-transparent"
            />
            <dl className="absolute inset-x-0 bottom-0 grid grid-cols-3 gap-2 border-t border-white/15 bg-[#09101E]/85 px-3 py-3 text-[11px] backdrop-blur-md sm:gap-4 sm:px-5 sm:py-3.5 sm:text-xs">
              <div className="min-w-0">
                <dt className="truncate text-[#9AA5BA]">Kadar Nira</dt>
                <dd className="mt-0.5 font-bold text-[#E7C37E]">Brix 70% Murni</dd>
              </div>
              <div className="min-w-0 border-l border-white/15 pl-2.5 sm:pl-4">
                <dt className="truncate text-[#9AA5BA]">Legalitas Sampel</dt>
                <dd className="mt-0.5 font-bold text-white">NIB · Halal · PIRT</dd>
              </div>
              <div className="min-w-0 border-l border-white/15 pl-2.5 sm:pl-4">
                <dt className="truncate text-[#9AA5BA]">Pengiriman</dt>
                <dd className="mt-0.5 font-bold text-white">Nasional &amp; Kargo</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Product Lines & Supply Documentation */}
      <section id="produk" className="mx-auto max-w-7xl px-4 py-14 sm:px-8 sm:py-16">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#9A6A1D]">
            Galeri Produk &amp; Dokumentasi Pasokan
          </p>
          <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-[#141A29] sm:text-4xl">
            Produk Unggulan Siap Pasok Skala UMKM hingga Industri.
          </h2>
          <p className="mt-2 text-sm text-[#525D70]">
            Setiap batch diuji kadar air dan kemurnian rasa sebelum dikemas untuk mitra F&B.
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {productLines.map((prod) => (
            <article key={prod.name} className="overflow-hidden rounded-2xl border border-[#E5DEC9] bg-white shadow-soft">
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#EAE4D8]">
                <img src={prod.image} alt={prod.name} className="h-full w-full object-cover" loading="lazy" />
              </div>
              <div className="p-5">
                <p className="text-xs font-bold text-[#9A6A1D]">{prod.segment}</p>
                <h3 className="mt-1.5 text-base font-bold text-[#141A29]">{prod.name}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#525D70] sm:text-sm">{prod.spec}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Google Maps Integration + Interactive SEO Checklist & Quote Form */}
      <section id="lokasi" className="border-y border-[#E5DEC9] bg-white py-14 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-8 lg:grid-cols-2">
          {/* Interactive Google Maps Business Profile Card */}
          <div className="flex flex-col justify-between overflow-hidden rounded-3xl border border-[#E5DEC9] bg-[#FAF8F4]">
            <div className="relative h-60 overflow-hidden bg-[#DCE6E1] p-5">
              <svg viewBox="0 0 600 260" className="absolute inset-0 h-full w-full" aria-hidden="true">
                <rect width="600" height="260" fill="#E6EFEA" />
                <path d="M0 95 L600 65 M0 190 L600 170 M180 0 L150 260 M410 0 L440 260" stroke="#FFFFFF" strokeWidth="14" />
                <path d="M0 95 L600 65 M180 0 L150 260" stroke="#D7C39B" strokeWidth="4" />
                <rect x="210" y="105" width="90" height="50" rx="8" fill="#D5E3DC" />
                <rect x="460" y="90" width="95" height="60" rx="8" fill="#D5E3DC" />
              </svg>
              <div className="relative flex h-full flex-col items-center justify-center text-center">
                <div className="flex items-center gap-2 rounded-full bg-[#141A29] px-4 py-2 text-xs font-bold text-white shadow-float">
                  <MapPin className="size-4 text-[#F0C87D]" aria-hidden="true" />
                  {activeLoc.label}
                </div>
                <span className="mt-2 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-[#141A29] shadow-xs">
                  {activeLoc.address}
                </span>
              </div>
            </div>

            <div className="p-6">
              <div className="flex flex-wrap gap-2">
                {locations.map((loc) => (
                  <button
                    key={loc.id}
                    type="button"
                    onClick={() => setLocId(loc.id)}
                    className={`min-h-10 rounded-full px-4 text-xs font-bold transition-base ${
                      loc.id === activeLoc.id
                        ? 'bg-[#141A29] text-white'
                        : 'border border-[#D7CEB7] bg-white text-[#384357] hover:border-[#141A29]'
                    }`}
                  >
                    {loc.label}
                  </button>
                ))}
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-lg font-bold text-[#141A29]">Integrasi Google Maps Resmi</h2>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#146C43]">
                  <Clock className="size-3.5" aria-hidden="true" />
                  {activeLoc.hours}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#525D70] sm:text-sm">{activeLoc.note}</p>
              <div className="mt-5">
                <BusinessQrCard
                  businessName={`PT. Gulali Marpaung (${activeLoc.label})`}
                  address={activeLoc.address}
                  hours={activeLoc.hours}
                  mapUrl={activeLoc.mapUrl}
                  caption="QR Code siap cetak untuk brosur grosir, kemasan sampel & kartu nama sales."
                  accent="gold"
                  compact
                />
              </div>
            </div>
          </div>

          {/* Interactive SEO Architecture Switcher + Quote Form */}
          <div id="penawaran" className="flex flex-col justify-between gap-6">
            <div className="rounded-3xl border border-[#E5DEC9] bg-[#FAF8F4] p-6">
              <h2 className="text-lg font-bold text-[#141A29]">Fondasi Website Profil &amp; Galeri Proyek</h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {seoTabs.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setSeoTabId(t.id)}
                    className={`min-h-9 rounded-full px-3.5 text-xs font-bold transition-base ${
                      t.id === activeSeo.id
                        ? 'bg-[#9A6A1D] text-white'
                        : 'border border-[#D7CEB7] bg-white text-[#384357] hover:border-[#9A6A1D]'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
              <ul className="mt-4 space-y-2.5 text-xs text-[#384357] sm:text-sm">
                {activeSeo.points.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle className="mt-0.5 size-4 shrink-0 text-[#9A6A1D]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <form onSubmit={handleSubmit} className="rounded-3xl border border-[#E5DEC9] bg-[#141A29] p-6 text-white">
              <h3 className="text-base font-bold">Minta Daftar Harga Grosir / Sampel</h3>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="gm-company" className="text-xs font-medium text-[#CBD3E2]">
                    Nama Usaha / Kafe / Perusahaan
                  </label>
                  <input
                    id="gm-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Nama usaha atau perusahaan Anda"
                    className="mt-1 w-full rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-white/70"
                  />
                </div>
                <div>
                  <label htmlFor="gm-need" className="text-xs font-medium text-[#CBD3E2]">
                    Produk Diminati
                  </label>
                  <select
                    id="gm-need"
                    value={need}
                    onChange={(e) => setNeed(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-white/15 bg-[#1E273D] px-3 py-2.5 text-xs font-medium text-white"
                  >
                    <option>Gula Aren Cair 5 kg (Kafe/Kedai)</option>
                    <option>Gula Semut Aren 25 kg (Grosir)</option>
                    <option>Sirup Rempah & Bahan Minuman</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="gm-vol" className="text-xs font-medium text-[#CBD3E2]">
                    Estimasi Kebutuhan
                  </label>
                  <select
                    id="gm-vol"
                    value={volume}
                    onChange={(e) => setVolume(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-white/15 bg-[#1E273D] px-3 py-2.5 text-xs font-medium text-white"
                  >
                    <option>20 - 50 kg / bulan</option>
                    <option>50 - 200 kg / bulan</option>
                    <option>Di atas 200 kg / bulan</option>
                  </select>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2.5">
                <button
                  type="submit"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-white/12 px-4 text-xs font-bold text-white hover:bg-white/20"
                >
                  <PaperPlaneRight className="size-3.5" aria-hidden="true" />
                  Simpan Rekap
                </button>
                <WhatsAppLink
                  previewOnEmpty
                  message={waQuote}
                  className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full bg-[#C9923A] px-5 text-xs font-bold text-[#141A29] transition-base hover:bg-[#DDA84F]"
                >
                  Kirim Penawaran via WhatsApp
                </WhatsAppLink>
              </div>
              {submitted && (
                <p className="mt-3 text-xs text-[#F0C87D]">
                  Rekap siap untuk {company.trim() || 'usaha Anda'} ({need}, {volume}). Klik Kirim Penawaran via WhatsApp
                  untuk pratinjau pesan otomatis.
                </p>
              )}
            </form>
          </div>
        </div>
      </section>

      <DemoProofSection config={demoConversion.lengkap} />

      <footer className="bg-[#141A29] py-8 text-xs text-[#CBD3E2]">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p className="font-semibold text-white">PT. Gulali Marpaung · Jl. Gatot Subroto Km 6.5, Medan</p>
          <p>Contoh konsep demo Website Profil &amp; Galeri Proyek buatan Web by Aga.</p>
        </div>
      </footer>
    </div>
  );
}
