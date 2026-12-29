import { ArrowUpRight, Buildings, Check, Code, MapPin, Stack, ChatText, Plus, ShieldCheck, ShoppingBag, Truck, WhatsappLogo } from '@phosphor-icons/react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FinalCta } from '../components/sections/FinalCta';
import { Hero } from '../components/sections/Hero';
import { Portfolio } from '../components/sections/Portfolio';
import { Process } from '../components/sections/Process';
import { RealProjects } from '../components/sections/RealProjects';
import { Container } from '../components/ui/Container';
import { Reveal } from '../components/ui/MotionPrimitives';
import { StaticVsCustomDiagram } from '../components/ui/VisualDiagrams';
import { WhatsAppLink } from '../components/ui/WhatsAppLink';
import { btn } from '../components/ui/button';
import { waMessages } from '../config/site';
import { trackEvent } from '../lib/analytics';
import { faqs } from '../data/content';
import { formatRupiah, pricingPackages } from '../data/pricing';
import { getStandardBundle, standardBundlePriceLabel } from '../lib/calculator';

const directBenefits = [
  {
    icon: ChatText,
    title: 'Admin Capek Jawab Pertanyaan Berulang',
    detail: 'Daftar layanan, area kerja, dan cara pesan dirangkum rapi di 1 tautan sebelum calon pelanggan chat WhatsApp.',
  },
  {
    icon: ShieldCheck,
    title: 'Takut Biaya Bulanan Tersembunyi',
    detail: 'Semua paket statis pakai Cloudflare Static Rp0 dengan skema 50/50 & rincian harga disepakati tertulis.',
  },
  {
    icon: Stack,
    title: 'Katalog PDF Berat atau Info Tercecer',
    detail: 'Ganti brosur PDF berat atau tautan bio seadanya dengan halaman produk & proyek yang nyaman dibuka di HP.',
  },
  {
    icon: Code,
    title: 'Komunikasi Langsung & Aset Milik Anda',
    detail: 'Dikerjakan langsung oleh developer dari awal hingga domain & source code diserahkan penuh (garansi bug 14 hari).',
  },
] as const;

const coreSolutions = [
  {
    icon: Buildings,
    name: 'Profil Usaha & Company Profile',
    detail: 'Profil resmi CV/PT, layanan utama, galeri proyek, & kontak WhatsApp B2B.',
    priceHint: 'Profil Usaha Rp489.999 · Digital Lengkap Rp699.999',
    to: '/jasa-website-company-profile',
  },
  {
    icon: ShoppingBag,
    name: 'Katalog Produk & Supplier',
    detail: 'Etalase kategori barang, pencarian SKU, spesifikasi, & order/RFQ ke WhatsApp.',
    priceHint: 'Katalog Produk Rp489.999 · Menu QR Rp289.999',
    to: '/jasa-website-katalog-produk',
  },
  {
    icon: Truck,
    name: 'Rental Armada & Jasa Lokal',
    detail: 'Halaman ringkas jasa panggilan, booking jadwal WA, atau katalog armada & kost.',
    priceHint: 'Mini Rp199.999 · Booking Rp389.999 · Rental Rp489.999',
    to: '/jasa-website-umkm',
  },
  {
    icon: Code,
    name: 'Aplikasi Web Custom',
    detail: 'Sistem login admin, database SQL, booking anti-bentrok, atau dashboard operasional.',
    priceHint: 'Mulai Rp1.939.999 Thn-1 (Server Pro cPanel)',
    to: '/panduan/kapan-bisnis-butuh-aplikasi-web-custom',
  },
] as const;

const supportedSecondaryNiches = [
  'Kontraktor & MEP',
  'Bengkel & Jasa Teknis',
  'Katering & Kuliner',
  'Klinik & Salon',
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

const paymentSummaryCards = [
  {
    title: 'DP 50% dari Total Paket',
    detail: 'Pembayaran awal 50% dihitung dari total investasi tahun pertama (termasuk domain & fitur wajib), pelunasan 50% setelah website selesai sebelum tayang.',
  },
  {
    title: 'Revisi Minor Gratis',
    detail: 'Termasuk 2 putaran revisi minor untuk paket standar (4 putaran untuk Digital Lengkap) agar isi halaman sesuai usaha Anda.',
  },
  {
    title: 'Domain & Source Code Milik Klien',
    detail: 'Domain terdaftar resmi dan seluruh source code diserahkan penuh setelah pelunasan 100% tanpa iuran bulanan wajib.',
  },
  {
    title: 'Garansi Bug Teknis 14 Hari',
    detail: 'Garansi perbaikan bug teknis gratis selama 14 hari kalender setelah serah terima untuk fitur yang disepakati.',
  },
] as const;

const conciseHomeFaqs = faqs.slice(0, 5);

const idPackageGuides = [
  {
    id: 'mini',
    need: 'Baru mulai info usaha ringkas + WA',
    pkgId: 'PKG_WEB_MINI',
    pkgName: 'Website Mini',
    price: 'Rp199.999',
    dp: 'DP 50% Rp100.000 · Lunas Rp99.999',
    summary: 'Cocok untuk usaha jasa lokal & UMKM pemula yang butuh 1 halaman ringkas (maks. 5 layanan teks), tombol WA, Pin Maps + QR Code, & .my.id thn-1.',
    limit: 'Tanpa galeri proyek, katalog filter, form booking, atau SEO lanjutan.',
    demoTo: '/demo/mini',
    demoLabel: 'Lihat Demo Mini',
  },
  {
    id: 'profil',
    need: 'Perkenalkan usaha & layanan (Website Profil Usaha)',
    pkgId: 'PKG_PROFIL_USAHA',
    pkgName: 'Website Profil Usaha',
    price: 'Rp489.999',
    dp: 'DP 50% Rp245.000 · Lunas Rp244.999',
    summary: 'Cocok untuk CV, PT, kontraktor, atau usaha jasa yang butuh 1 halaman profil profesional (maks. 6 layanan, keunggulan kerja, & kontak WA).',
    limit: 'Ketat 1 halaman profil usaha; tanpa galeri 15 proyek, form pengajuan jadwal, atau Pin Lokasi Google Maps + QR Code.',
    demoTo: '/demo/contractor',
    demoLabel: 'Lihat Demo Kontraktor',
  },
  {
    id: 'katalog',
    need: 'Punya produk & butuh katalog bisa dicari',
    pkgId: 'PKG_KATALOG_PRODUK',
    pkgName: 'Website Katalog Produk',
    price: 'Rp489.999',
    dp: 'DP 50% Rp245.000 · Lunas Rp244.999',
    summary: 'Cocok untuk supplier, distributor, dan retail dengan maks. 20 produk berfoto, pencarian/filter kategori, dan pesan langsung per item ke WA.',
    limit: 'Bukan keranjang checkout pembayaran otomatis atau sinkronisasi stok gudang.',
    demoTo: '/demo/industrial-catalog',
    demoLabel: 'Lihat Demo Katalog',
  },
  {
    id: 'rental',
    need: 'Sewakan kendaraan, alat, kost, atau unit',
    pkgId: 'PKG_KOST_RENTAL',
    pkgName: 'Website Kost & Rental',
    price: 'Rp489.999',
    dp: 'DP 50% Rp245.000 · Lunas Rp244.999',
    summary: 'Cocok untuk rental alat berat, mobil, genset, atau kost hingga 20 unit dengan status ketersediaan, syarat sewa, dan tombol tanya unit via WA.',
    limit: 'Tanpa kunci kalender/slot otomatis di database atau pembayaran online.',
    demoTo: '/demo/rental',
    demoLabel: 'Lihat Demo Rental',
  },
  {
    id: 'booking',
    need: 'Pelanggan ajukan booking lewat WhatsApp',
    pkgId: 'PKG_BOOKING_LITE',
    pkgName: 'Website Booking via WhatsApp',
    price: 'Rp389.999',
    dp: 'DP 50% Rp195.000 · Lunas Rp194.999',
    summary: 'Cocok untuk bengkel, klinik, salon, atau jasa servis (maks. 8 layanan) agar calon pelanggan memilih jadwal & layanan lalu kirim format WA terstruktur.',
    limit: 'Form WhatsApp statis tanpa kunci slot otomatis anti-bentrok di database.',
    demoTo: '/demo/booking',
    demoLabel: 'Lihat Demo Booking',
  },
  {
    id: 'menu-qr',
    need: 'Butuh menu digital & akses QR meja',
    pkgId: 'PKG_MENU_QR',
    pkgName: 'Menu Digital + QR',
    price: 'Rp289.999',
    dp: 'DP 50% Rp145.000 · Lunas Rp144.999',
    summary: 'Cocok untuk kafe, restoran, & katering (maks. 25 menu dengan filter kategori, label best-seller/habis, dan QR Code siap cetak di meja).',
    limit: 'Bukan aplikasi kasir (POS), kitchen display, atau pembayaran QRIS otomatis.',
    demoTo: '/demo/menu-qr',
    demoLabel: 'Lihat Demo Menu QR',
  },
  {
    id: 'lengkap',
    need: 'Website bisnis lebih luas + galeri proyek',
    pkgId: 'PKG_DIGITAL_LENGKAP',
    pkgName: 'Website Profil & Galeri Proyek',
    price: 'Rp699.999',
    dp: 'DP 50% Rp350.000 · Lunas Rp349.999',
    summary: 'Cocok untuk bisnis mapan yang butuh struktur multi-bagian, galeri maks. 15 proyek, Pin Lokasi Google Maps + QR Code, Favicon/OG, Logo Pro Rp0, & 4x revisi minor.',
    limit: 'Belum termasuk Optimasi SEO On-Page Lanjutan (+Rp150.000) atau Form Pengajuan Jadwal via WhatsApp (+Rp200.000).',
    demoTo: '/demo/lengkap',
    demoLabel: 'Lihat Demo Lengkap',
  },
  {
    id: 'custom',
    need: 'Butuh database, login, atau sistem khusus',
    pkgId: 'PKG_CUSTOM_APP',
    pkgName: 'Aplikasi Web Custom',
    price: 'Mulai Rp1.939.999 Thn-1',
    dp: 'DP mulai Rp970.000 · Lunas Rp969.999 (SOW)',
    summary: 'Cocok untuk sistem login staf/pelanggan, database SQL, booking anti-bentrok, atau portal operasional (termasuk Server Pro cPanel Rp400.000/thn).',
    limit: 'Wajib diskusi kebutuhan dan rincian tertulis (SOW) sebelum penawaran final.',
    demoTo: '/demo/custom-app',
    demoLabel: 'Lihat Demo Aplikasi Custom',
  },
] as const;

export function Home() {
  const [selectedGuideId, setSelectedGuideId] = useState<string>(idPackageGuides[0].id);
  const activeGuide = idPackageGuides.find((g) => g.id === selectedGuideId) ?? idPackageGuides[0];
  return (
    <div className="bg-paper text-ink">
      {/* 1. CLEAR INDONESIAN HERO */}
      <Hero
        eyebrow="Web by Aga"
        titleLead="Website yang membuat usaha Anda"
        titleAccent="lebih mudah dipahami dan dihubungi."
        subtitle="Ditangani langsung oleh pengembang dari diskusi awal sampai online. Paket siap pakai mulai Rp199.999 dengan skema 50/50."
        primaryCta={{ label: 'Lihat Harga Paket', to: '/id#harga' }}
        marketNotice={
          <Link
            to="/"
            className="inline-flex items-center gap-1 underline decoration-white/35 transition-base hover:text-[#e7c37e]"
          >
            Looking for English / USD international business quotes? View International Studio
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </Link>
        }
      />

      {/* 2. MASALAH BISNIS & SOLUSI WEB BY AGA */}
      <section id="kendala" className="border-b border-line bg-mist py-12 sm:py-16">
        <Container>
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-accent">
              Masalah Bisnis &amp; Solusi Web by Aga
            </p>
            <h2 className="font-display mt-2 text-balance text-2xl font-bold leading-[1.1] tracking-[-0.025em] text-ink sm:text-4xl">
              Kenapa usaha perlu website yang jelas, bukan sekadar brosur online.
            </h2>
          </div>

          <Reveal className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {directBenefits.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="rounded-2xl border border-line bg-white p-5 shadow-soft"
                >
                  <span className="grid size-10 place-items-center rounded-xl bg-mist text-forest">
                    <Icon size={20} weight="bold" aria-hidden="true" />
                  </span>
                  <h3 className="font-display mt-3.5 text-base font-bold text-ink">{item.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-muted sm:text-[13px]">{item.detail}</p>
                </article>
              );
            })}
          </Reveal>
        </Container>
      </section>

      {/* 3. MAIN WEBSITE SOLUTIONS */}
      <section id="solusi" className="border-b border-line bg-paper py-12 sm:py-16">
        <Container>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-accent">
                Solusi Website Utama
              </p>
              <h2 className="font-display mt-1.5 text-balance text-2xl font-bold leading-[1.1] tracking-[-0.025em] text-ink sm:text-4xl">
                Pilih format website yang paling sesuai dengan jenis usaha Anda.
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
            <span className="font-bold text-ink">Bidang lain tetap dilayani:</span>
            {supportedSecondaryNiches.map((niche) => (
              <span key={niche} className="rounded-full border border-line bg-white px-2.5 py-0.5 font-medium text-ink">
                {niche}
              </span>
            ))}
            <Link to="/#contoh" className="ml-auto font-bold text-forest underline decoration-forest/35 hover:text-accent">
              Lihat Demo per Bidang
            </Link>
          </div>
        </Container>
      </section>

      {/* GOOGLE BUSINESS PROFILE SECTION (RINGKAS) */}
      <section id="google-business" className="overflow-x-clip border-b border-line bg-mist py-10 sm:py-12">
        <Container>
          <div className="grid gap-6 rounded-2xl border border-forest/15 bg-white p-5 shadow-soft sm:p-6 lg:grid-cols-12 lg:items-center lg:p-8">
            <div className="min-w-0 lg:col-span-7">
              <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-accent">
                <MapPin className="size-3.5" weight="bold" aria-hidden="true" />
                Google Business Profile · Rp150.000 — sekali bayar
              </p>
              <h2 className="font-display mt-2 text-balance text-2xl font-bold leading-[1.12] tracking-[-0.025em] text-ink sm:text-3xl">
                Ingin Usaha Anda Lebih Mudah Ditemukan di Google?
              </h2>
              <p className="mt-2.5 max-w-[62ch] text-xs leading-relaxed text-ink-muted sm:text-sm">
                Lengkapi informasi usaha melalui Google Business Profile agar calon pelanggan lebih mudah menemukan nama bisnis, lokasi, jam operasional, dan informasi layanan Anda di Google Search dan Maps.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  to="/harga-pembuatan-website#google-business-profile"
                  onClick={() =>
                    trackEvent('google_business_cta_click', {
                      label: 'Lihat Layanan Google Business Profile',
                      location: 'id-home-gbp',
                    })
                  }
                  className={btn('forest', 'min-h-11 !whitespace-normal px-5 text-center text-xs font-bold')}
                >
                  Lihat Layanan Google Business Profile
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </Link>
                <WhatsAppLink
                  message={waMessages.googleBusiness}
                  trackLabel="Google Business Profile WA CTA"
                  trackLocation="id-home-gbp"
                  className={btn('outline', 'min-h-11 px-5 text-xs font-bold')}
                >
                  <WhatsappLogo className="size-4" weight="bold" aria-hidden="true" />
                  Konsultasi via WhatsApp
                </WhatsAppLink>
              </div>
            </div>

            <div className="min-w-0 rounded-xl border border-line bg-paper p-4 sm:p-5 lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-wider text-forest">Cakupan Penyiapan</p>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-ink">
                {[
                  'Penyiapan nama dan kategori bisnis.',
                  'Informasi alamat dan jam operasional.',
                  'Deskripsi usaha.',
                  'Bantuan proses penyiapan profil.',
                  'Tautan dan QR Code untuk meminta ulasan Google, jika tersedia dari akun pemilik bisnis.',
                ].map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2">
                    <Check className="mt-0.5 size-3.5 shrink-0 text-forest" weight="bold" aria-hidden="true" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 border-t border-line pt-2.5 text-[11px] leading-relaxed text-ink-muted">
                Biaya Rp150.000 adalah jasa pengerjaan sekali bayar (Google tidak mengenakan biaya pendaftaran). Verifikasi mengikuti ketentuan Google; tidak menjanjikan peringkat tertentu.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* 4. BUKTI PEKERJAAN NYATA (DIPRIORITASKAN) & DEMO KONSEP */}
      <RealProjects />
      <Portfolio />

      {/* 6. PACKAGE PRICE OVERVIEW (PRESERVING SINGLE SOURCE OF TRUTH) */}
      <section id="harga" className="border-b border-line bg-mist py-12 sm:py-16">
        <Container>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-accent">
                Ringkasan Harga Paket Resmi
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
              Lihat 9 Paket &amp; Kalkulator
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

          {/* Problem-oriented recommendation helper for non-technical UMKM owners */}
          <div className="mt-7 rounded-2xl border border-forest/18 bg-white p-5 shadow-soft sm:p-6">
            <h3 className="font-display text-lg font-bold text-ink sm:text-xl">
              Bingung pilih paket? Mulai dari kebutuhan usaha Anda
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-ink-muted sm:text-sm">
              Tidak perlu paham istilah teknis. Pilih kondisi usaha yang paling dekat di bawah untuk melihat paket rekomendasi dan estimasi DP 50%.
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
                      DP 50%: {formatRupiah(bundle.initialUpfrontTotal)} + Lunas {formatRupiah(bundle.finalPaymentAmount)}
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

          <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-line bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs leading-relaxed text-ink-muted sm:text-sm">
              <strong className="text-ink">Butuh login, database, atau sistem booking anti-bentrok?</strong> Tersedia{' '}
              <strong className="text-forest">Aplikasi Web Custom</strong> mulai Rp1.939.999 tahun pertama (jasa mulai Rp1.499.999 + Server Pro cPanel Rp400.000/thn + .my.id Rp40.000).
            </p>
            <Link
              to="/harga-pembuatan-website"
              className="inline-flex min-h-10 shrink-0 items-center gap-1 text-xs font-bold text-forest underline decoration-forest/35 hover:text-accent sm:text-sm"
            >
              Bandingkan semua paket
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </Container>
      </section>

      {/* 7. SIMPLE WORK PROCESS */}
      <Process />

      {/* 8. SHORT FAQ */}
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
        </Container>
      </section>

      {/* 10. WHATSAPP CTA */}
      <FinalCta />
    </div>
  );
}
