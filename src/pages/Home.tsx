import { useEffect, useRef } from 'react';
import { ArrowUpRight, Building2, Check, Code2, Compass, Layers, MessageSquare, Plus, ShieldCheck, ShoppingBag, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FinalCta } from '../components/sections/FinalCta';
import { Hero } from '../components/sections/Hero';
import { Process } from '../components/sections/Process';
import { RealProjects } from '../components/sections/RealProjects';
import { BrowserFrame, PhoneFrame } from '../components/ui/DeviceFrames';
import { Container } from '../components/ui/Container';
import { WhatsAppLink } from '../components/ui/WhatsAppLink';
import { btn } from '../components/ui/button';
import { waMessages } from '../config/site';
import { faqs } from '../data/content';
import { portfolioItems } from '../data/portfolio';
import { formatRupiah, pricingPackages } from '../data/pricing';
import { getStandardBundle, standardBundlePriceLabel } from '../lib/calculator';
import { loadGsap, onFirstInteraction } from '../lib/gsap';

const directBenefits = [
  {
    icon: MessageSquare,
    title: 'Komunikasi Langsung dengan Pengembang',
    detail: 'Anda berkomunikasi langsung dengan saya sejak pembahasan awal, pembuatan website, hingga serah terima selesai.',
  },
  {
    icon: ShieldCheck,
    title: 'Lingkup & Biaya Disepakati Tertulis',
    detail: 'Semua daftar halaman, batas produk/unit, revisi, dan harga paket dijelaskan sejak awal sebelum proyek berjalan.',
  },
  {
    icon: Layers,
    title: 'Informasi Usaha Tersusun Rapi',
    detail: 'Calon pelanggan dapat memahami layanan, produk, wilayah kerja, dan cara menghubungi usaha Anda dalam satu tautan.',
  },
  {
    icon: Code2,
    title: 'Domain & Source Code Diserahkan Penuh',
    detail: 'Setelah pelunasan selesai, domain terdaftar untuk usaha Anda dan file website diserahkan beserta garansi bug 14 hari.',
  },
] as const;

const coreSolutions = [
  {
    icon: Building2,
    name: 'Website Profil Usaha',
    detail: 'Profil perusahaan, bidang layanan, area pengerjaan, dan tombol kontak WhatsApp.',
    priceHint: 'Profil Usaha Rp490.000 Thn-1',
    to: '/jasa-website-company-profile',
  },
  {
    icon: Compass,
    name: 'Website Jasa & Layanan Lokal',
    detail: 'Penawaran ringkas untuk teknisi, klinik, perbaikan, dan layanan lokal agar cepat dipahami.',
    priceHint: 'Mini Rp200.000 / Digital Lengkap Rp700.000',
    to: '/jasa-landing-page',
  },
  {
    icon: ShoppingBag,
    name: 'Website Katalog Produk',
    detail: 'Etalase kategori barang, spesifikasi produk, dan tombol permintaan harga ke WhatsApp.',
    priceHint: 'Katalog Produk Rp540.000 Thn-1',
    to: '/jasa-website-katalog-produk',
  },
  {
    icon: Truck,
    name: 'Website Rental & Portofolio',
    detail: 'Menampilkan daftar armada, kapasitas unit, galeri proyek selesai, dan form cek unit WA.',
    priceHint: 'Kost & Rental / Portofolio Rp490.000 Thn-1',
    to: '/jasa-website-umkm',
  },
  {
    icon: Code2,
    name: 'Aplikasi Web Custom',
    detail: 'Sistem login admin, database, booking anti-bentrok, atau dashboard internal operasional.',
    priceHint: 'Mulai Rp1.940.000 Thn-1 (Server Pro)',
    to: '/panduan/kapan-bisnis-butuh-aplikasi-web-custom',
  },
] as const;

const featuredEnSectorDemos = [
  {
    title: 'Saffron & Hearth Bistro',
    category: 'Kuliner & Menu Restoran',
    badge: 'Demo Konsep · Bahasa Inggris',
    summary: 'Contoh menu digital berfoto dengan filter kategori, catatan diet, pilihan Dine-In/Takeaway, dan kirim pesanan ke WhatsApp.',
    image: '/images/demos/menu-qr/croissant-matcha.webp',
    to: '/en/demos/restaurant-bistro',
  },
  {
    title: 'Soraia Artisan Goods',
    category: 'Retail & Fashion',
    badge: 'Demo Konsep · Bahasa Inggris',
    summary: 'Contoh etalase lookbook produk retail, pencarian SKU, pilih varian ukuran/warna, dan rekap pesan manual via WhatsApp.',
    image: '/images/demos/catalog/hero.webp',
    to: '/en/demos/retail-catalog',
  },
] as const;

const relevantDemoSlugs = ['industrial-catalog', 'contractor', 'cargo'] as const;
const curatedDemos = relevantDemoSlugs
  .map((slug) => portfolioItems.find((item) => item.slug === slug))
  .filter((item): item is NonNullable<typeof item> => Boolean(item));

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

export function Home() {
  const homeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let alive = true;
    let revert: (() => void) | null = null;

    const cancelInteract = onFirstInteraction(() => {
      void loadGsap().then(({ gsap }) => {
        if (!alive || !homeRef.current) return;
        const mm = gsap.matchMedia();
        mm.add('(prefers-reduced-motion: no-preference)', () => {
          const ctx = gsap.context(() => {
            gsap.utils.toArray<HTMLElement>('.id-fade-in').forEach((el) => {
              gsap.fromTo(
                el,
                { opacity: 0, y: 16 },
                {
                  opacity: 1,
                  y: 0,
                  duration: 0.5,
                  ease: 'power2.out',
                  scrollTrigger: {
                    trigger: el,
                    start: 'top 90%',
                    once: true,
                  },
                }
              );
            });
          }, homeRef);
          return () => ctx.revert();
        });
        revert = () => mm.revert();
      });
    });

    return () => {
      alive = false;
      cancelInteract();
      revert?.();
    };
  }, []);

  return (
    <div ref={homeRef} className="bg-paper text-ink">
      {/* 1. CLEAR INDONESIAN HERO */}
      <Hero
        eyebrow="Web by Aga · Studio Web Independen — Muhammad Aga Putra"
        titleLead="Website yang membuat usaha Anda"
        titleAccent="lebih mudah dipahami dan dihubungi."
        subtitle="Saya Muhammad Aga Putra. Saya membantu pemilik usaha menampilkan profil, layanan, produk, dan informasi kontak melalui website yang dirancang sesuai kebutuhan usaha. Anda berkomunikasi langsung dengan saya, dari pembahasan awal hingga serah terima website."
        primaryCta={{ label: 'Lihat Harga Paket', to: '/id#harga' }}
        highlights={[
          'Dikerjakan langsung oleh pengembang',
          'Paket siap online mulai Rp200.000',
          'Skema bayar 50/50 · Cloudflare Rp0',
        ]}
      />

      {/* 2. STUDIO DIFFERENTIATORS & DIRECT BENEFITS */}
      <section id="kendala" className="border-b border-line bg-mist py-12 sm:py-16">
        <Container>
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-accent">
              Keunggulan Bekerja Langsung dengan Pengembang
            </p>
            <h2 className="font-display mt-2 text-balance text-2xl font-bold leading-[1.1] tracking-[-0.025em] text-ink sm:text-4xl">
              Informasi usaha tersusun jelas dengan rincian kerja yang terbuka.
            </h2>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {directBenefits.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="id-fade-in rounded-2xl border border-line bg-white p-5 shadow-soft"
                >
                  <span className="grid size-10 place-items-center rounded-xl bg-mist text-forest">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-display mt-3.5 text-base font-bold text-ink">{item.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-muted sm:text-[13px]">{item.detail}</p>
                </article>
              );
            })}
          </div>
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

          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {coreSolutions.map((sol) => {
              const SolIcon = sol.icon;
              return (
                <Link
                  key={sol.name}
                  to={sol.to}
                  className="id-fade-in group flex flex-col justify-between rounded-2xl border border-ink/12 bg-white p-5 shadow-soft transition-base hover:border-forest/45"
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
        </Container>
      </section>

      {/* 4. THREE RELEVANT DEMO PREVIEWS */}
      <section id="contoh" className="border-b border-white/10 bg-[#071920] py-12 text-white sm:py-16">
        <Container>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#e7c37e]">
                Demo Konsep Interaktif
              </p>
              <h2 className="font-display mt-1.5 text-balance text-2xl font-bold leading-[1.1] tracking-[-0.025em] text-white sm:text-4xl">
                Contoh struktur halaman siap coba sesuai sektor usaha.
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-white/80 sm:text-sm">
                Ketiga contoh di bawah adalah <strong>Demo Konsep · Contoh Data</strong> yang dibuat internal studio untuk memperlihatkan tampilan di HP &amp; desktop, bukan hasil klien berbayar.
              </p>
            </div>
            <Link
              to="/jasa-website-umkm"
              className="inline-flex min-h-10 shrink-0 items-center gap-1 text-xs font-bold text-[#e7c37e] underline decoration-[#e7c37e]/40 hover:text-white sm:text-sm"
            >
              Lihat detail paket &amp; contoh UMKM
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {curatedDemos.map((demo) => (
              <article
                key={demo.id}
                className="flex flex-col justify-between overflow-hidden rounded-2xl border border-white/14 bg-[#0a252e]/85 p-5"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                    <span className="rounded-full border border-[#e7c37e]/40 px-2.5 py-0.5 font-bold uppercase tracking-wider text-[#e7c37e]">
                      {demo.status}
                    </span>
                    <span className="text-white/75">{demo.category}</span>
                  </div>
                  <h3 className="font-display mt-3 text-xl font-bold text-white">{demo.name}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/80">{demo.summary}</p>
                </div>

                <div className="relative mx-auto my-5 w-full max-w-[300px] pb-3">
                  <div className="w-[82%]">
                    <BrowserFrame src={demo.desktopImage} alt={`Tampilan desktop demo ${demo.brand}`} />
                  </div>
                  <div className="absolute bottom-1 right-0 w-[23%]">
                    <PhoneFrame src={demo.mobileImage} alt={`Tampilan mobile demo ${demo.brand}`} />
                  </div>
                </div>

                <Link
                  to={demo.previewUrl}
                  className="inline-flex min-h-11 w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-white px-5 text-xs font-bold text-[#06181e] transition-base hover:bg-[#e7c37e]"
                >
                  Buka Demo Interaktif
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>

          <div className="mt-8 border-t border-white/12 pt-6">
            <p className="text-xs font-semibold text-white/80">
              Contoh tambahan untuk usaha F&amp;B Restoran &amp; Retail Fashion (antarmuka berbahasa Inggris):
            </p>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {featuredEnSectorDemos.map((demo) => (
                <article
                  key={demo.to}
                  className="flex flex-col gap-4 rounded-2xl border border-white/14 bg-[#0a252e]/75 p-4 sm:flex-row sm:items-center"
                >
                  <img
                    src={demo.image}
                    alt={`${demo.title} (${demo.badge})`}
                    width={320}
                    height={200}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[16/10] w-full rounded-xl object-cover sm:w-40 sm:shrink-0"
                  />
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <span className="inline-flex rounded-full border border-[#e7c37e]/45 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#e7c37e]">
                        {demo.badge}
                      </span>
                      <h3 className="font-display mt-1.5 text-lg font-bold text-white">{demo.title}</h3>
                      <p className="text-[11px] font-medium text-white/75">{demo.category}</p>
                      <p className="mt-1 text-xs leading-relaxed text-white/80">{demo.summary}</p>
                    </div>
                    <Link
                      to={demo.to}
                      className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#e7c37e] underline decoration-[#e7c37e]/45 hover:text-white"
                    >
                      Buka Demo (Bahasa Inggris)
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 5. SELECTED REAL CLIENT PROJECTS */}
      <RealProjects />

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
                    <p className={`mt-3 text-xs leading-relaxed ${isFeatured ? 'text-white/85' : 'text-ink-muted'}`}>
                      {pkg.benefit}
                    </p>
                    <ul className={`mt-4 space-y-1.5 border-t pt-3 text-xs ${isFeatured ? 'border-white/15 text-white/90' : 'border-line text-ink'}`}>
                      {pkg.scope.slice(0, 3).map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <Check className={`mt-0.5 size-3.5 shrink-0 ${isFeatured ? 'text-[#e7c37e]' : 'text-forest'}`} aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <WhatsAppLink
                    message={waMessages.package(pkg.name, standardBundlePriceLabel(bundle))}
                    trackLabel={`ID Home Package: ${pkg.name}`}
                    className={btn(isFeatured ? 'lime' : 'forest', 'mt-5 min-h-11 w-full text-xs font-bold')}
                  >
                    Konsultasi via WhatsApp
                  </WhatsAppLink>
                </article>
              );
            })}
          </div>

          <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-line bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs leading-relaxed text-ink-muted sm:text-sm">
              <strong className="text-ink">Butuh login, database, atau sistem booking anti-bentrok?</strong> Tersedia{' '}
              <strong className="text-forest">Custom Web Application</strong> mulai Rp1.940.000 tahun pertama (jasa mulai Rp1.500.000 + Server Pro cPanel Rp400.000/thn + .my.id Rp40.000).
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

      {/* 8. PAYMENT, REVISIONS & HANDOVER SUMMARY */}
      <section className="border-b border-line bg-mist py-12 sm:py-14">
        <Container>
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-accent">
              Aturan Transparan
            </p>
            <h2 className="font-display mt-1.5 text-balance text-2xl font-bold leading-[1.1] tracking-[-0.025em] text-ink sm:text-3xl">
              Ringkasan pembayaran, revisi, kepemilikan &amp; garansi.
            </h2>
          </div>

          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {paymentSummaryCards.map((card) => (
              <article key={card.title} className="rounded-2xl border border-line bg-white p-5">
                <h3 className="font-display text-base font-bold text-ink">{card.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-ink-muted sm:text-[13px]">{card.detail}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* 9. SHORT FAQ */}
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
