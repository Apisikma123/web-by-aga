import {
  ArrowUpRight,
  Buildings,
  Check,
  MapPin,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Truck,
  WhatsappLogo,
} from '@phosphor-icons/react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BeforeAfterComparison } from '../components/sections/BeforeAfterComparison';
import { FinalCta } from '../components/sections/FinalCta';
import { Hero } from '../components/sections/Hero';
import { Process } from '../components/sections/Process';
import { RealProjects } from '../components/sections/RealProjects';
import { Container } from '../components/ui/Container';
import { BrowserFrame, PhoneFrame } from '../components/ui/DeviceFrames';
import { Reveal } from '../components/ui/MotionPrimitives';
import { StaticVsCustomDiagram } from '../components/ui/VisualDiagrams';
import { WhatsAppLink } from '../components/ui/WhatsAppLink';
import { btn } from '../components/ui/button';
import { siteConfig, waMessages } from '../config/site';
import { faqs } from '../data/content';
import { portfolioItems } from '../data/portfolio';
import { formatRupiah, pricingPackages } from '../data/pricing';
import { trackEvent } from '../lib/analytics';
import { getStandardBundle, standardBundlePriceLabel } from '../lib/calculator';

const problemCards = [
  {
    icon: ShieldCheck,
    category: 'Jasa Panggilan & Teknisi',
    question: 'Calon pelanggan belum tahu layanan, wilayah kerja, dan cara menghubungi teknisi?',
    solution: 'Website merangkum jenis servis, jangkauan area kota, dan tombol WhatsApp langsung di layar pertama HP.',
    to: '/jasa-website-umkm',
    cta: 'Lihat solusi jasa lokal',
  },
  {
    icon: ShoppingBag,
    category: 'Supplier & Distributor',
    question: 'Pembeli masih harus meminta PDF dan bertanya kode produk satu per satu?',
    solution: 'Katalog web berfilter kategori dan pencarian SKU membuat pembeli cek spesifikasi lalu kirim permintaan langsung ke WhatsApp.',
    to: '/jasa-website-katalog-produk',
    cta: 'Lihat solusi katalog',
  },
  {
    icon: Buildings,
    category: 'Kontraktor & MEP',
    question: 'Calon klien belum bisa melihat spesialisasi dan dokumentasi proyek Anda?',
    solution: 'Company profile rapi menyajikan bidang keahlian, galeri hasil kerja nyata, dan alur jadwal survei yang meyakinkan.',
    to: '/jasa-website-company-profile',
    cta: 'Lihat solusi company profile',
  },
  {
    icon: Truck,
    category: 'Rental Armada & Alat Berat',
    question: 'Penyewa kesulitan membandingkan unit, kapasitas, dan persyaratan sewa?',
    solution: 'Halaman daftar unit menampilkan kapasitas kerja, syarat sewa, dan tombol cek ketersediaan unit langsung via WhatsApp.',
    to: '/panduan/website-rental-alat-berat-armada',
    cta: 'Lihat solusi rental',
  },
] as const;

const miniBundle = getStandardBundle('PKG_WEB_MINI');
const menuBundle = getStandardBundle('PKG_MENU_DIGITAL');
const bookingBundle = getStandardBundle('PKG_BOOKING_LITE');
const profilBundle = getStandardBundle('PKG_PROFIL_USAHA');
const katalogBundle = getStandardBundle('PKG_KATALOG_PRODUK');
const rentalBundle = getStandardBundle('PKG_KOST_RENTAL');
const lengkapBundle = getStandardBundle('PKG_DIGITAL_LENGKAP');
const customBundle = getStandardBundle('PKG_CUSTOM_APP');

const coreSolutions = [
  {
    icon: ShieldCheck,
    name: 'Jasa Panggilan & Teknisi',
    detail: 'Halaman ringkas untuk servis AC, listrik, CCTV, pompa air, cleaning, dan bengkel agar area kerja & tombol WA langsung jelas.',
    priceHint: `Mini ${standardBundlePriceLabel(miniBundle)} · Booking WA ${standardBundlePriceLabel(bookingBundle)}`,
    to: '/jasa-website-umkm',
  },
  {
    icon: ShoppingBag,
    name: 'Supplier & Distributor B2B',
    detail: 'Katalog produk berfilter kategori, pencarian SKU, spesifikasi teknis, & tombol permintaan penawaran (RFQ) ke WhatsApp.',
    priceHint: `Katalog Produk ${standardBundlePriceLabel(katalogBundle)} · Menu QR ${standardBundlePriceLabel(menuBundle)}`,
    to: '/jasa-website-katalog-produk',
  },
  {
    icon: Buildings,
    name: 'Kontraktor, MEP & Company Profile',
    detail: 'Profil resmi CV/PT, spesialisasi pekerjaan, galeri dokumentasi proyek, dan alur jadwal survei B2B.',
    priceHint: `Profil Usaha ${standardBundlePriceLabel(profilBundle)} · Digital Lengkap ${standardBundlePriceLabel(lengkapBundle)}`,
    to: '/jasa-website-company-profile',
  },
  {
    icon: Truck,
    name: 'Rental Armada, Alat Berat & Custom',
    detail: 'Katalog unit sewa dengan spesifikasi kapasitas, syarat sewa, cek ketersediaan WA, hingga sistem aplikasi web custom.',
    priceHint: `Rental ${standardBundlePriceLabel(rentalBundle)} · Custom ${standardBundlePriceLabel(customBundle)}`,
    to: '/jasa-website-custom',
  },
] as const;

const supportedSecondaryNiches = [
  'Katering & Kuliner',
  'Klinik & Salon',
  'Interior & Furniture',
  'Percetakan & Konveksi',
  'Laundry & UMKM Lokal',
] as const;

const corePackageIds = [
  'PKG_WEB_MINI',
  'PKG_PROFIL_USAHA',
  'PKG_KATALOG_PRODUK',
  'PKG_DIGITAL_LENGKAP',
] as const;

const homePackages = corePackageIds
  .map((id) => pricingPackages.find((p) => p.id === id))
  .filter((p): p is NonNullable<typeof p> => Boolean(p));

const packageById = new Map(pricingPackages.map((p) => [p.id, p]));

const featuredDemoSlugs = [
  'servis',
  'industrial-catalog',
  'contractor',
  'alat-berat',
  'mini',
  'lengkap',
] as const;

const featuredDemos = featuredDemoSlugs
  .map((slug) => portfolioItems.find((item) => item.slug === slug))
  .filter((item): item is NonNullable<typeof item> => Boolean(item));

const paymentSummaryCards = [
  {
    title: 'DP 50% dari Total Paket',
    detail: 'Pembayaran awal 50% dihitung dari total investasi tahun pertama (termasuk domain & fitur wajib), pelunasan 50% setelah website selesai sebelum tayang.',
  },
  {
    title: 'Revisi Minor Gratis',
    detail: 'Termasuk 2 putaran revisi minor untuk paket standar (4 putaran untuk Paket Digital Lengkap) agar isi halaman sesuai usaha Anda.',
  },
  {
    title: 'Domain & Source Code Milik Klien',
    detail: 'Domain terdaftar resmi atas nama usaha Anda dan seluruh source code diserahkan penuh setelah pelunasan 100% tanpa iuran bulanan wajib.',
  },
  {
    title: 'Garansi Bug Teknis 14 Hari',
    detail: 'Garansi perbaikan bug teknis gratis selama 14 hari kalender setelah serah terima untuk fitur yang disepakati tertulis.',
  },
] as const;

const conciseHomeFaqs = faqs.slice(0, 5);

const idPackageGuides = [
  {
    id: 'mini',
    need: 'Baru mulai info usaha ringkas + WA',
    pkgId: 'PKG_WEB_MINI',
    pkgName: 'Website Mini',
    price: standardBundlePriceLabel(miniBundle),
    dp: `DP 50% ${formatRupiah(miniBundle.initialUpfrontTotal)} · Pelunasan ${formatRupiah(miniBundle.finalPaymentAmount)}`,
    summary: 'Cocok untuk usaha jasa lokal, teknisi panggilan & UMKM pemula yang butuh 1 halaman ringkas (maks. 5 layanan teks), tombol WA, Pin Maps + QR Code, & .my.id thn-1.',
    limit: 'Tanpa galeri proyek, katalog filter, form booking, atau SEO lanjutan.',
    demoTo: '/demo/mini',
  },
  {
    id: 'profil',
    need: 'Perkenalkan usaha & layanan (Company Profile)',
    pkgId: 'PKG_PROFIL_USAHA',
    pkgName: 'Website Profil Usaha',
    price: standardBundlePriceLabel(profilBundle),
    dp: `DP 50% ${formatRupiah(profilBundle.initialUpfrontTotal)} · Pelunasan ${formatRupiah(profilBundle.finalPaymentAmount)}`,
    summary: 'Cocok untuk CV, PT, kontraktor, atau usaha jasa yang butuh 1 halaman profil profesional (maks. 6 layanan, keunggulan kerja, & kontak WA).',
    limit: 'Ketat 1 halaman profil usaha; tanpa galeri 15 proyek, form pengajuan jadwal, atau Pin Lokasi Google Maps + QR Code.',
    demoTo: '/demo/contractor',
  },
  {
    id: 'katalog',
    need: 'Punya produk & butuh katalog bisa dicari',
    pkgId: 'PKG_KATALOG_PRODUK',
    pkgName: 'Website Katalog Produk',
    price: standardBundlePriceLabel(katalogBundle),
    dp: `DP 50% ${formatRupiah(katalogBundle.initialUpfrontTotal)} · Pelunasan ${formatRupiah(katalogBundle.finalPaymentAmount)}`,
    summary: 'Cocok untuk supplier, distributor, dan retail dengan maks. 20 produk berfoto, pencarian/filter kategori, dan pesan langsung per item ke WA.',
    limit: 'Bukan keranjang checkout pembayaran otomatis atau sinkronisasi stok gudang.',
    demoTo: '/demo/industrial-catalog',
  },
  {
    id: 'rental',
    need: 'Sewakan kendaraan, alat berat, kost, atau unit',
    pkgId: 'PKG_KOST_RENTAL',
    pkgName: 'Website Kost & Rental',
    price: standardBundlePriceLabel(rentalBundle),
    dp: `DP 50% ${formatRupiah(rentalBundle.initialUpfrontTotal)} · Pelunasan ${formatRupiah(rentalBundle.finalPaymentAmount)}`,
    summary: 'Cocok untuk rental alat berat, mobil, genset, atau kost hingga 20 unit dengan spesifikasi, tarif, syarat sewa, dan tombol tanya unit via WA.',
    limit: 'Tanpa kunci kalender/slot otomatis di database atau pembayaran online.',
    demoTo: '/demo/alat-berat',
  },
  {
    id: 'booking',
    need: 'Pelanggan ajukan jadwal lewat WhatsApp',
    pkgId: 'PKG_BOOKING_LITE',
    pkgName: 'Website Booking via WhatsApp',
    price: standardBundlePriceLabel(bookingBundle),
    dp: `DP 50% ${formatRupiah(bookingBundle.initialUpfrontTotal)} · Pelunasan ${formatRupiah(bookingBundle.finalPaymentAmount)}`,
    summary: 'Cocok untuk bengkel, klinik, salon, atau jasa servis (maks. 8 layanan) agar calon pelanggan memilih jadwal & layanan lalu kirim format WA terstruktur.',
    limit: 'Form WhatsApp statis tanpa kunci slot otomatis anti-bentrok di database.',
    demoTo: '/demo/booking',
  },
  {
    id: 'menu-qr',
    need: 'Butuh menu digital & akses QR meja',
    pkgId: 'PKG_MENU_DIGITAL',
    pkgName: 'Menu Digital + QR',
    price: standardBundlePriceLabel(menuBundle),
    dp: `DP 50% ${formatRupiah(menuBundle.initialUpfrontTotal)} · Pelunasan ${formatRupiah(menuBundle.finalPaymentAmount)}`,
    summary: 'Cocok untuk kafe, restoran, & katering (maks. 25 menu dengan filter kategori dan QR Code siap cetak di meja).',
    limit: 'Bukan aplikasi kasir (POS), kitchen display, atau pembayaran QRIS otomatis.',
    demoTo: '/demo/menu-qr',
  },
  {
    id: 'lengkap',
    need: 'Website bisnis lebih luas + galeri proyek',
    pkgId: 'PKG_DIGITAL_LENGKAP',
    pkgName: 'Website Profil & Galeri Proyek',
    price: standardBundlePriceLabel(lengkapBundle),
    dp: `DP 50% ${formatRupiah(lengkapBundle.initialUpfrontTotal)} · Pelunasan ${formatRupiah(lengkapBundle.finalPaymentAmount)}`,
    summary: 'Cocok untuk bisnis mapan yang butuh struktur multi-bagian, galeri maks. 15 proyek, Pin Lokasi Google Maps + QR Code, Favicon/OG, Logo Pro Rp0, & 4x revisi minor.',
    limit: 'Belum termasuk Optimasi SEO On-Page Lanjutan (+Rp149.999) atau Form Pengajuan Jadwal via WhatsApp (+Rp199.999).',
    demoTo: '/demo/lengkap',
  },
  {
    id: 'custom',
    need: 'Butuh database, login, atau sistem khusus',
    pkgId: 'PKG_CUSTOM_APP',
    pkgName: 'Aplikasi Web Custom',
    price: `${standardBundlePriceLabel(customBundle)} Thn-1`,
    dp: `DP mulai ${formatRupiah(customBundle.initialUpfrontTotal)} · Pelunasan ${formatRupiah(customBundle.finalPaymentAmount)} (SOW)`,
    summary: 'Cocok untuk sistem login staf/pelanggan, database SQL, booking anti-bentrok, atau portal operasional (termasuk Server Pro cPanel Rp400.000/thn).',
    limit: 'Wajib diskusi kebutuhan dan rincian tertulis (SOW) sebelum penawaran final.',
    demoTo: '/demo/custom-app',
  },
] as const;

export function Home() {
  const [selectedGuideId, setSelectedGuideId] = useState<string>(idPackageGuides[0].id);
  const activeGuide = idPackageGuides.find((g) => g.id === selectedGuideId) ?? idPackageGuides[0];

  return (
    <div className="bg-paper text-ink">
      {/* 1. HERO: COMMERCIAL KEYWORD + BUSINESS PROBLEM SOLVER + ONE TAP TO CONTACT */}
      <Hero
        eyebrow="Web by Aga · Jasa Pembuatan Web & Website Bisnis Profesional"
        titleLead="Jasa Pembuatan Website untuk Usaha dan Bisnis"
        titleAccent="di Indonesia."
        subtitle={`Profil usaha, website UMKM, company profile, katalog produk, landing page, hingga aplikasi web custom yang jelas, tepercaya, dan mudah dihubungi via WhatsApp. Paket siap online mulai ${standardBundlePriceLabel(miniBundle)} (skema 50/50).`}
        primaryAction={
          <WhatsAppLink
            message={waMessages.general}
            trackLabel="ID Hero Konsultasi WhatsApp"
            trackLocation="id-hero"
            className="inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#e7c37e] px-7 text-sm font-bold text-[#06181e] transition-base hover:bg-white active:scale-[0.98]"
          >
            <WhatsappLogo size={18} weight="fill" aria-hidden="true" className="shrink-0" />
            Konsultasi via WhatsApp
          </WhatsAppLink>
        }
        secondaryCta={
          <Link
            to="/id#harga"
            onClick={() =>
              trackEvent('pricing_cta_click', {
                label: 'ID Hero Lihat Harga Paket',
                location: 'id-hero',
              })
            }
            className="inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-full border border-[#82c9d6]/45 bg-[#071e26]/85 px-7 text-sm font-semibold text-white transition-base hover:border-[#e7c37e]/75 hover:bg-[#0c2d38] active:scale-[0.98]"
          >
            Lihat Harga Paket
          </Link>
        }
        marketNotice={
          <Link
            to="/"
            hrefLang="en"
            className="inline-flex min-h-11 items-center gap-1 underline decoration-white/35 transition-base hover:text-[#e7c37e]"
          >
            Looking for our international English website? Visit Web by Aga English
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </Link>
        }
      />

      {/* 2. NAMES THE PROBLEM — MASALAH NYATA BERDASARKAN KATEGORI USAHA */}
      <section id="kendala" className="border-b border-line bg-mist py-12 sm:py-16">
        <Container>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-forest/20 bg-white px-4 py-3 text-xs shadow-soft">
            <span className="inline-flex items-center gap-2 font-semibold text-ink">
              <MapPin size={16} weight="fill" className="shrink-0 text-accent" aria-hidden="true" />
              <span>Melayani Seluruh Indonesia &amp; Global (Remote · UTC+7)</span>
            </span>
            <a
              href={siteConfig.googleBusinessUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-forest/25 bg-mist px-3.5 font-bold text-forest transition-base hover:border-forest hover:bg-forest hover:text-white"
            >
              <span>Buka Pin Google Bisnis &amp; Maps</span>
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          </div>
          <div className="max-w-2xl">
            <h2 className="font-display text-balance text-2xl font-bold leading-[1.1] tracking-[-0.025em] text-ink sm:text-4xl">
              Masalah nyata yang sering menghambat calon pelanggan menghubungi usaha Anda.
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              Web by Aga merancang website sebagai pemecah masalah komunikasi bisnis — bukan sekadar pajangan online. Bidang usaha lain di luar 4 contoh utama ini juga tetap dilayani.
            </p>
          </div>

          <Reveal className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {problemCards.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.category}
                  className="flex flex-col justify-between rounded-2xl border border-line bg-white p-5 shadow-soft"
                >
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-mist text-forest">
                        <Icon size={20} weight="bold" aria-hidden="true" />
                      </span>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-accent">
                        {item.category}
                      </p>
                    </div>
                    <h3 className="font-display mt-3.5 text-base font-bold leading-snug text-ink">
                      &ldquo;{item.question}&rdquo;
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-ink-muted sm:text-[13px]">
                      {item.solution}
                    </p>
                  </div>
                  <Link
                    to={item.to}
                    className="mt-4 inline-flex min-h-11 items-center gap-1 border-t border-line pt-3 text-xs font-bold text-forest underline decoration-forest/35 hover:text-accent"
                  >
                    {item.cta}
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </article>
              );
            })}
          </Reveal>
        </Container>
      </section>

      {/* 3. SOLUSI WEBSITE BERDASARKAN KEBUTUHAN */}
      <section id="solusi" className="border-b border-line bg-paper py-12 sm:py-16">
        <Container>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-accent">
                Solusi Website Berdasarkan Kebutuhan
              </p>
              <h2 className="font-display mt-1.5 text-balance text-2xl font-bold leading-[1.1] tracking-[-0.025em] text-ink sm:text-4xl">
                Pilih format website yang paling cocok untuk alur usaha Anda.
              </h2>
            </div>
            <Link
              to="/harga-pembuatan-website"
              className="inline-flex min-h-10 shrink-0 items-center gap-1 text-xs font-bold text-forest underline decoration-forest/35 hover:text-accent sm:text-sm"
            >
              Lihat semua 9 paket lengkap
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {coreSolutions.map((sol) => {
              const SolIcon = sol.icon;
              return (
                <Link
                  key={sol.name}
                  to={sol.to}
                  className="group flex flex-col justify-between rounded-2xl border border-ink/12 bg-white p-5 shadow-soft transition-base hover:border-forest/45"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-mist text-forest">
                          <SolIcon className="size-4.5" aria-hidden="true" />
                        </span>
                        <h3 className="font-display text-lg font-bold text-ink group-hover:text-forest">
                          {sol.name}
                        </h3>
                      </div>
                      <ArrowUpRight className="mt-1 size-4 shrink-0 text-forest" aria-hidden="true" />
                    </div>
                    <p className="mt-2.5 text-xs leading-relaxed text-ink-muted sm:text-sm">{sol.detail}</p>
                  </div>
                  <p className="mt-4 border-t border-line pt-3 text-xs font-bold text-accent">{sol.priceHint}</p>
                </Link>
              );
            })}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2 rounded-xl border border-line bg-mist/60 px-4 py-3 text-xs text-ink-muted">
            <span className="font-bold text-ink">Bidang usaha lain tetap dilayani:</span>
            {supportedSecondaryNiches.map((niche) => (
              <span key={niche} className="rounded-full border border-line bg-white px-2.5 py-0.5 font-medium text-ink">
                {niche}
              </span>
            ))}
            <Link to="/demo" className="ml-auto inline-flex min-h-11 items-center font-bold text-forest underline decoration-forest/35 hover:text-accent">
              Jelajahi 21 Demo per Bidang
            </Link>
          </div>
        </Container>
      </section>

      {/* BEFORE & AFTER: PERUBAHAN ALUR INFORMASI BISNIS */}
      <BeforeAfterComparison lang="id" />

      {/* 4. BUKTI PROYEK KLIEN KOMERSIAL & INSTITUSI */}
      <RealProjects />

      {/* 5. PAKET DAN HARGA RESMI */}
      <section id="harga" className="border-b border-line bg-mist py-12 sm:py-16">
        <Container>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-accent">
                Paket &amp; Harga Resmi
              </p>
              <h2 className="font-display mt-1.5 text-balance text-2xl font-bold leading-[1.1] tracking-[-0.025em] text-ink sm:text-4xl">
                Investasi tahun pertama transparan, tanpa biaya bulanan wajib.
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-ink-muted sm:text-sm">
                Sudah termasuk jasa pembuatan, domain <strong>.my.id Rp40.000</strong> tahun pertama, serta hosting <strong>Cloudflare Static Rp0</strong>. Pembayaran <strong>DP 50% dari total paket di awal</strong> dan pelunasan 50% sebelum online.
              </p>
            </div>
            <Link
              to="/harga-pembuatan-website#kalkulator"
              className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-forest px-5 text-xs font-bold text-white transition-base hover:bg-forest-soft"
            >
              Buka 9 Paket &amp; Kalkulator
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <ul className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {paymentSummaryCards.map((item) => (
              <li key={item.title} className="rounded-xl border border-forest/14 bg-white px-4 py-3 text-xs">
                <p className="font-bold text-forest">{item.title}</p>
                <p className="mt-1 leading-snug text-ink-muted">{item.detail}</p>
              </li>
            ))}
          </ul>

          {/* Problem-oriented recommendation helper */}
          <div className="mt-7 rounded-2xl border border-forest/18 bg-white p-5 shadow-soft sm:p-6">
            <h3 className="font-display text-lg font-bold text-ink sm:text-xl">
              Bingung pilih paket? Mulai dari kebutuhan usaha Anda
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-ink-muted sm:text-sm">
              Pilih kondisi usaha yang paling dekat di bawah untuk melihat paket rekomendasi dan estimasi DP 50%.
            </p>
            <div role="tablist" aria-label="Pilih kebutuhan usaha" className="mt-4 flex flex-wrap gap-2">
              {idPackageGuides.map((g) => {
                const active = g.id === activeGuide.id;
                return (
                  <button
                    key={g.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedGuideId(g.id)}
                    className={`min-h-10 rounded-xl px-3.5 text-left text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest ${
                      active ? 'bg-forest text-white' : 'border border-line bg-mist/70 text-ink hover:border-forest'
                    }`}
                  >
                    {g.need}
                  </button>
                );
              })}
            </div>
            <div className="mt-4 grid gap-4 rounded-xl border border-line bg-mist/55 p-4 lg:grid-cols-12 lg:items-center">
              <div className="space-y-1.5 lg:col-span-8">
                <div className="flex flex-wrap items-baseline gap-2.5">
                  <p className="font-display text-lg font-bold text-ink">{activeGuide.pkgName}</p>
                  <span className="font-display text-base font-bold text-forest tabular-nums">{activeGuide.price}</span>
                  <span className="text-xs font-medium text-ink-muted">({activeGuide.dp})</span>
                </div>
                <p className="text-xs leading-relaxed text-ink sm:text-sm">{activeGuide.summary}</p>
                <p className="text-xs text-accent">
                  <strong>Batasan:</strong> {activeGuide.limit}
                </p>
              </div>
              <div className="flex flex-col gap-2 sm:flex-row lg:col-span-4 lg:flex-col">
                <WhatsAppLink
                  message={waMessages.package(activeGuide.pkgName, activeGuide.price)}
                  trackLabel={`ID Home Guide WA: ${activeGuide.pkgName}`}
                  trackLocation="id-home-guide-helper"
                  packageName={activeGuide.pkgName}
                  eventName="whatsapp_package_click"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-forest px-4 text-xs font-bold text-white transition-colors hover:bg-forest-soft"
                >
                  <WhatsappLogo size={16} weight="fill" aria-hidden="true" className="shrink-0" />
                  Konsultasi via WhatsApp
                </WhatsAppLink>
                <div className="flex gap-2">
                  <Link
                    to={`/id/inquiry?paket=${activeGuide.pkgId}`}
                    className="inline-flex min-h-10 flex-1 items-center justify-center gap-1 rounded-xl border border-forest/25 bg-white px-3 text-xs font-semibold text-forest transition-colors hover:border-forest"
                  >
                    Susun Brief
                  </Link>
                  <Link
                    to={activeGuide.demoTo}
                    className="inline-flex min-h-10 flex-1 items-center justify-center gap-1 rounded-xl border border-forest/25 bg-white px-3 text-xs font-semibold text-forest transition-colors hover:border-forest"
                  >
                    Demo
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {homePackages.map((pkg) => {
              const bundle = getStandardBundle(pkg.id);
              const isFeatured = pkg.id === 'PKG_DIGITAL_LENGKAP';
              return (
                <article
                  key={pkg.id}
                  className={`flex flex-col justify-between rounded-2xl border p-5 shadow-soft ${
                    isFeatured
                      ? 'border-forest bg-forest text-white'
                      : 'border-ink/12 bg-white text-ink'
                  }`}
                >
                  <div>
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                        isFeatured ? 'bg-white/15 text-[#e7c37e]' : 'bg-mist text-forest'
                      }`}
                    >
                      {pkg.tierLabel}
                    </span>
                    <h3 className="font-display mt-3 text-xl font-bold">{pkg.name}</h3>
                    <p className={`mt-2 font-display text-3xl font-bold tabular-nums ${isFeatured ? 'text-[#e7c37e]' : 'text-forest'}`}>
                      {standardBundlePriceLabel(bundle)}
                    </p>
                    <p className={`mt-1 text-xs font-medium tabular-nums ${isFeatured ? 'text-white/80' : 'text-ink-muted'}`}>
                      DP 50%: {formatRupiah(bundle.initialUpfrontTotal)} + Pelunasan {formatRupiah(bundle.finalPaymentAmount)}
                    </p>
                    <p className={`mt-2.5 text-xs leading-relaxed ${isFeatured ? 'text-white/85' : 'text-ink-muted'}`}>
                      <strong className={isFeatured ? 'text-[#e7c37e]' : 'text-ink'}>Cocok untuk:</strong> {pkg.targetNiche}
                    </p>
                    {isFeatured && (
                      <p className="mt-2 rounded-xl border border-[#e7c37e]/30 bg-white/10 px-2.5 py-1.5 text-[11px] leading-snug text-white/95">
                        <strong className="text-[#e7c37e]">+Rp210rb vs Profil Usaha:</strong> Multi-bagian + galeri 15 proyek, Maps/QR, Favicon/OG, Logo Pro Rp0 &amp; 4x revisi.
                      </p>
                    )}
                    <ul className={`mt-3.5 space-y-1.5 border-t pt-3 text-xs ${isFeatured ? 'border-white/15 text-white/90' : 'border-line text-ink'}`}>
                      {pkg.scope.slice(0, 3).map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <Check className={`mt-0.5 size-3.5 shrink-0 ${isFeatured ? 'text-[#e7c37e]' : 'text-forest'}`} aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <p className={`mt-2.5 text-[11px] leading-snug ${isFeatured ? 'text-white/80' : 'text-ink-muted'}`}>
                      <strong className={isFeatured ? 'text-[#e7c37e]' : 'text-ink'}>Bukan termasuk:</strong> {pkg.limits}
                    </p>
                  </div>

                  <WhatsAppLink
                    message={waMessages.package(pkg.name, standardBundlePriceLabel(bundle))}
                    trackLabel={`ID Home Package: ${pkg.name}`}
                    trackLocation="id-home-pricing"
                    packageName={pkg.name}
                    eventName="whatsapp_package_click"
                    className={btn(isFeatured ? 'lime' : 'forest', 'mt-5 min-h-11 w-full text-xs font-bold')}
                  >
                    Konsultasi via WhatsApp
                  </WhatsAppLink>
                </article>
              );
            })}
          </div>

          <div className="mt-6">
            <StaticVsCustomDiagram lang="id" />
          </div>

          <div className="mt-5 grid gap-4 lg:grid-cols-2">
            <div className="flex flex-col justify-between gap-3 rounded-2xl border border-line bg-white p-5 sm:flex-row sm:items-center">
              <p className="text-xs leading-relaxed text-ink-muted sm:text-sm">
                <strong className="text-ink">Butuh login, database, atau booking anti-bentrok?</strong> Tersedia{' '}
                <strong className="text-forest">Aplikasi Web Custom</strong> mulai {formatRupiah(customBundle.firstYearTotal)} tahun pertama (jasa mulai Rp1.499.999 + Server Pro cPanel Rp400.000/thn + .my.id Rp40.000).
              </p>
              <Link
                to="/harga-pembuatan-website"
                className="inline-flex min-h-10 shrink-0 items-center gap-1 text-xs font-bold text-forest underline decoration-forest/35 hover:text-accent"
              >
                Bandingkan 9 paket
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </div>

            <div id="google-business" className="flex flex-col justify-between gap-3 rounded-2xl border border-forest/15 bg-white p-5 sm:flex-row sm:items-center">
              <p className="text-xs leading-relaxed text-ink-muted sm:text-sm">
                <span className="inline-flex items-center gap-1 font-bold text-ink">
                  <MapPin className="size-3.5 text-forest" weight="bold" aria-hidden="true" />
                  Penyiapan Profil Bisnis Google (Rp149.999 · sekali bayar):
                </span>{' '}
                bantuan setup profil Google Search/Maps + tautan &amp; QR ulasan Google.
              </p>
              <Link
                to="/harga-pembuatan-website#google-business-profile"
                onClick={() =>
                  trackEvent('google_business_cta_click', {
                    label: 'Lihat Layanan Google Business Profile',
                    location: 'id-home-gbp',
                  })
                }
                className="inline-flex min-h-10 shrink-0 items-center gap-1 text-xs font-bold text-forest underline decoration-forest/35 hover:text-accent"
              >
                Lihat rincian
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* 6. DEMO UNGGULAN BERDASARKAN KATEGORI (6 PILIHAN + KATALOG LENGKAP DI /demo) */}
      <section id="contoh" className="overflow-x-clip border-b border-white/10 bg-[#071920] py-12 text-white sm:py-16">
        <Container>
          <div className="flex flex-col gap-4 border-b border-white/12 pb-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#e7c37e]">
                Demo Unggulan per Kategori · Data Contoh
              </p>
              <h2 className="font-display mt-1.5 text-balance text-2xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-4xl">
                Contoh struktur website sesuai sektor bisnis Anda.
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-white/78 sm:text-sm">
                Enam demo pilihan dari segmen jasa panggilan, supplier B2B, kontraktor, rental alat berat, website mini, dan company profile. Semua demo bersifat contoh konsep, terpisah dari{' '}
                <a href="#proyek" className="font-semibold text-[#e7c37e] underline hover:text-white">
                  proyek klien nyata
                </a>
                .
              </p>
            </div>

            <Link
              to="/demo"
              className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#e7c37e] px-5 text-xs font-bold text-[#06181e] transition-base hover:bg-[#f0d195]"
            >
              Lihat Semua {portfolioItems.length} Demo Konsep
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredDemos.map((item, idx) => {
              const pkg = packageById.get(item.packageId);
              const bundle = pkg ? getStandardBundle(pkg.id) : null;
              return (
                <article
                  key={item.slug}
                  className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/14 transition-transform duration-300 hover:-translate-y-0.5 ${item.tone}`}
                >
                  <div className="flex flex-col gap-2 p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center rounded-md border border-current/30 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider opacity-95">
                            DEMO KONSEP
                          </span>
                          <span className="text-[11px] font-medium opacity-80">{item.category}</span>
                        </div>
                        <h3 className="font-display mt-2 text-lg font-bold tracking-[-0.02em]">{item.name}</h3>
                        {pkg && bundle && (
                          <p className="mt-0.5 text-xs font-medium opacity-85">
                            {pkg.name} · <span className="font-semibold tabular-nums">{standardBundlePriceLabel(bundle)}</span>
                          </p>
                        )}
                      </div>
                      <Link
                        to={item.previewUrl}
                        className="inline-flex min-h-10 shrink-0 items-center gap-1 whitespace-nowrap rounded-lg bg-white px-3.5 text-xs font-semibold text-[#06181e] transition-colors after:absolute after:inset-0 hover:bg-[#e7c37e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e7c37e]"
                      >
                        Buka Demo
                        <ArrowUpRight className="size-3.5" aria-hidden="true" />
                        <span className="sr-only">{item.name}</span>
                      </Link>
                    </div>
                    <p className="line-clamp-2 text-xs leading-relaxed opacity-90">{item.summary}</p>
                  </div>

                  <div className="relative mt-auto px-5 pt-1">
                    <div className="relative mx-auto max-w-[360px] pb-4 transition-transform duration-300 group-hover:-translate-y-1">
                      <div className="w-[82%]">
                        <BrowserFrame src={item.desktopImage} alt={`Tampilan desktop demo ${item.brand}`} eager={idx < 3} />
                      </div>
                      <div className="absolute bottom-2.5 right-0 w-[22%]">
                        <PhoneFrame src={item.mobileImage} alt={`Tampilan mobile demo ${item.brand}`} eager={idx < 3} />
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-7 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-5 sm:flex-row sm:items-center">
            <p className="text-xs leading-relaxed text-white/75">
              Cari demo katering, klinik, bengkel, laundry, salon, interior, cargo, atau aplikasi custom? Seluruh {portfolioItems.length} demo tersedia lengkap dengan pencarian dan filter sektor.
            </p>
            <Link
              to="/demo"
              className="inline-flex min-h-10 shrink-0 items-center gap-1.5 text-xs font-bold text-[#e7c37e] underline decoration-[#e7c37e]/45 hover:text-white"
            >
              Buka Katalog Lengkap {portfolioItems.length} Demo
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>
        </Container>
      </section>

      {/* 7. PROSES PENGERJAAN & PERLINDUNGAN KLIEN */}
      <Process />

      {/* 8. FAQ RINGKAS */}
      <section id="faq" className="border-b border-line bg-paper py-12 sm:py-14">
        <Container className="max-w-4xl">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
                Pertanyaan yang sering ditanyakan
              </h2>
              <p className="mt-1 text-xs text-ink-muted sm:text-sm">
                Jawaban ringkas soal biaya, DP 50% total paket, domain, revisi, dan kepemilikan kode.
              </p>
            </div>
            <Link
              to="/panduan"
              className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-forest underline decoration-forest/35 hover:text-accent"
            >
              Baca Panduan Lengkap
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-5 border-t border-line">
            {conciseHomeFaqs.map((f) => (
              <details key={f.q} name="id-home-faq" className="group border-b border-line">
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 py-3 text-left text-sm font-semibold text-ink hover:text-forest [&::-webkit-details-marker]:hidden">
                  <span>{f.q}</span>
                  <span className="grid size-7 shrink-0 place-items-center rounded-full text-forest transition-base group-open:rotate-45 group-open:bg-forest group-open:text-lime">
                    <Plus className="size-4" aria-hidden="true" />
                  </span>
                </summary>
                <p className="pb-4 pr-8 text-xs leading-relaxed text-ink-muted sm:text-sm">{f.a}</p>
              </details>
            ))}
          </div>

          <div className="mt-6 rounded-2xl border border-line bg-mist/60 p-4 sm:p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-accent">
              Panduan &amp; Layanan Terkait
            </p>
            <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-2 text-xs font-semibold text-forest">
              <Link to="/jasa-website-umkm" className="inline-flex min-h-10 items-center underline decoration-forest/35 hover:text-accent">
                Jasa Website UMKM
              </Link>
              <Link to="/jasa-website-company-profile" className="inline-flex min-h-10 items-center underline decoration-forest/35 hover:text-accent">
                Jasa Website Company Profile
              </Link>
              <Link to="/jasa-website-katalog-produk" className="inline-flex min-h-10 items-center underline decoration-forest/35 hover:text-accent">
                Jasa Website Katalog Produk
              </Link>
              <Link to="/jasa-landing-page" className="inline-flex min-h-10 items-center underline decoration-forest/35 hover:text-accent">
                Jasa Landing Page Bisnis
              </Link>
              <Link to="/jasa-website-custom" className="inline-flex min-h-10 items-center underline decoration-forest/35 hover:text-accent">
                Jasa Website Custom
              </Link>
              <Link to="/harga-pembuatan-website" className="inline-flex min-h-10 items-center underline decoration-forest/35 hover:text-accent">
                Harga Jasa Pembuatan Website
              </Link>
              <Link to="/panduan/biaya-pembuatan-website-umkm" className="inline-flex min-h-10 items-center underline decoration-forest/35 hover:text-accent">
                Panduan Biaya Website Usaha
              </Link>
              <Link to="/panduan/website-mini-vs-company-profile" className="inline-flex min-h-10 items-center underline decoration-forest/35 hover:text-accent">
                Website Mini vs Company Profile
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* 9. CTA WHATSAPP */}
      <FinalCta />
    </div>
  );
}
