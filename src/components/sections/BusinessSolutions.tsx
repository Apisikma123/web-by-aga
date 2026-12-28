import { ArrowUpRight, Package, Briefcase, Buildings, TrafficCone, HardHat, Stack, ShieldCheck, Storefront, Truck, Wrench } from '@phosphor-icons/react';
import { Link } from 'react-router-dom';
import { waMessages } from '../../config/site';
import { Container } from '../ui/Container';
import { WhatsAppLink } from '../ui/WhatsAppLink';

const targetIndustries = [
  {
    icon: HardHat,
    title: 'Kontraktor & Engineering',
    useCase: 'Profil PT/CV, rekam jejak proyek sipil/MEP/baja, & form survei.',
    demoPath: '/demo/contractor',
    ctaLabel: 'Konsultasi Website Profil',
    waMsg: waMessages.contractor,
  },
  {
    icon: Wrench,
    title: 'Jasa Teknis & Maintenance',
    useCase: 'Daftar servis (AC, listrik, CCTV, pompa), cakupan area, & tombol WA.',
    demoPath: '/demo/servis',
    ctaLabel: 'Konsultasi Website Jasa',
    waMsg: waMessages.technical,
  },
  {
    icon: Package,
    title: 'Supplier & Distributor B2B',
    useCase: 'Katalog kategori SKU, spesifikasi material, MOQ, & tombol RFQ.',
    demoPath: '/demo/industrial-catalog',
    ctaLabel: 'Konsultasi Katalog B2B',
    waMsg: waMessages.supplier,
  },
  {
    icon: ShieldCheck,
    title: 'Cleaning & Facility Services',
    useCase: 'Cakupan layanan komersial/hunian, area pengerjaan, & order WA.',
    demoPath: '/demo/laundry',
    ctaLabel: 'Konsultasi Website Layanan',
    waMsg: waMessages.general,
  },
  {
    icon: Truck,
    title: 'Rental & Logistik',
    useCase: 'Daftar armada/alat berat, tonase, rute kirim, & cek unit via WA.',
    demoPath: '/demo/cargo',
    ctaLabel: 'Konsultasi Website Armada',
    waMsg: waMessages.logistics,
  },
  {
    icon: Stack,
    title: 'Interior & Manufacturing',
    useCase: 'Galeri proyek custom furniture/interior, bahan, & konsultasi WA.',
    demoPath: '/demo/interior',
    ctaLabel: 'Konsultasi Website Portofolio',
    waMsg: waMessages.general,
  },
  {
    icon: Briefcase,
    title: 'Perusahaan Jasa Profesional',
    useCase: 'Profil resmi badan usaha, bidang keahlian, & jadwal temu klien.',
    demoPath: '/demo/lengkap',
    ctaLabel: 'Konsultasi Profil Usaha',
    waMsg: waMessages.general,
  },
  {
    icon: Storefront,
    title: 'UMKM & Bisnis Layanan Lokal',
    useCase: 'Etalase produk ringkas, menu QR, reservasi, & order langsung ke WA.',
    demoPath: '/demo/percetakan',
    ctaLabel: 'Konsultasi Website UMKM',
    waMsg: waMessages.pricing,
  },
] as const;

const websiteSolutions = [
  {
    name: 'Website Profil Perusahaan',
    problem: 'Kredibilitas PT/CV & portofolio vendor.',
    desc: 'Profil resmi, layanan utama, dokumentasi proyek, dan kontak WA bisnis.',
    pkgHint: 'Company Profile · Website Profil Usaha (Rp489.999 Thn-1)',
    to: '/jasa-website-company-profile',
  },
  {
    name: 'Website Jasa / Landing Page',
    problem: 'Admin lelah jawab pertanyaan berulang.',
    desc: 'Penawaran ringkas, layanan esensial, dan tombol chat WA langsung.',
    pkgHint: '1 Halaman · Mini (Rp199.999) / Profil & Galeri Proyek (Rp699.999)',
    to: '/jasa-landing-page',
  },
  {
    name: 'Website Portofolio Proyek',
    problem: 'Hasil proyek tercecer di chat atau IG.',
    desc: 'Galeri proyek rapi untuk kontraktor, interior, foto/video, dan EO.',
    pkgHint: 'Galeri Proyek · Website Portofolio (Rp489.999 Thn-1)',
    to: '/jasa-website-company-profile',
  },
  {
    name: 'Website Katalog Produk',
    problem: 'Kirim katalog masih pakai PDF berat.',
    desc: 'Etalase kategori, spek SKU, dan tombol permintaan harga (RFQ) ke WA.',
    pkgHint: 'Hingga 20 Produk · Website Katalog Produk (Rp489.999 Thn-1)',
    to: '/jasa-website-katalog-produk',
  },
  {
    name: 'Menu Digital + QR',
    problem: 'Kendala daftar menu/paket sering berubah & sulit dibaca di HP.',
    desc: 'Daftar menu atau paket katering berfoto per kategori lengkap dengan QR meja siap cetak dan order WhatsApp.',
    pkgHint: 'Menu QR · Menu Digital + QR (Jasa Rp249.999 / Thn-1 Rp289.999)',
    to: '/jasa-website-umkm',
  },
  {
    name: 'Aplikasi Web Custom',
    problem: 'Kendala operasional: butuh login, dashboard, atau booking anti-bentrok.',
    desc: 'Sistem operasional berdatabase & API khusus di Server Pro cPanel di luar paket website statis.',
    pkgHint: 'Aplikasi Web Custom (Jasa mulai Rp1.499.999)',
    to: '/panduan/kapan-bisnis-butuh-aplikasi-web-custom',
  },
] as const;

export function BusinessSolutions() {
  return (
    <section id="solusi" className="section-stage overflow-x-clip border-b border-line bg-paper py-10 sm:py-12">
      <Container>
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-accent">
            <Buildings className="size-3.5" aria-hidden="true" />
            Fokus Industri
          </p>
          <h2 className="font-display mt-1.5 text-balance text-2xl font-bold leading-[1.1] tracking-[-0.025em] text-ink sm:text-4xl">
            Dibangun sesuai kendala &amp; bidang usaha Anda.
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-ink-muted sm:text-sm">
            Pilih contoh sesuai industri usaha Anda atau langsung konsultasi kebutuhan spesifik.
          </p>
        </div>

        <div className="mt-7 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {targetIndustries.map((ind) => {
            const Icon = ind.icon;
            return (
              <article
                key={ind.title}
                className="flex flex-col justify-between rounded-2xl border border-line bg-white p-5 transition-base hover:border-forest/35"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="grid size-9 place-items-center rounded-xl bg-mist text-forest">
                      <Icon className="size-4.5" aria-hidden="true" />
                    </span>
                    <Link
                      to={ind.demoPath}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-forest hover:text-accent"
                    >
                      Lihat Demo
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                  <h3 className="font-display mt-3.5 text-base font-bold text-ink">{ind.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-muted sm:text-[13px]">{ind.useCase}</p>
                </div>

                <div className="mt-4 border-t border-line pt-3">
                  <WhatsAppLink
                    message={ind.waMsg}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-forest underline decoration-forest/35 transition-base hover:text-accent"
                  >
                    {ind.ctaLabel}
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </WhatsAppLink>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-10 rounded-2xl border border-line bg-mist p-6 sm:p-7">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h3 className="font-display flex items-center gap-2 text-lg font-bold text-ink sm:text-xl">
                <TrafficCone className="size-5 text-forest" aria-hidden="true" />
                Jenis Website yang Dapat Dibuat
              </h3>
              <p className="mt-1 text-xs text-ink-muted sm:text-sm">
                Pilih format yang tepat untuk usaha Anda; kebutuhan di luar paket esensial dapat dibahas terpisah.
              </p>
            </div>
            <Link
              to="/id#harga"
              className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-forest underline decoration-forest/40 hover:text-accent"
            >
              Bandingkan Harga Paket
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {websiteSolutions.map((sol) => (
              <Link
                key={sol.name}
                to={sol.to}
                className="group rounded-xl border border-line bg-white p-4 transition-base hover:border-forest/45"
              >
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-display text-sm font-bold text-ink group-hover:text-forest">{sol.name}</h4>
                  <ArrowUpRight className="size-3.5 shrink-0 text-forest" aria-hidden="true" />
                </div>
                <p className="mt-1 text-[11px] font-semibold text-accent">{sol.problem}</p>
                <p className="mt-1 text-xs leading-relaxed text-ink-muted">{sol.desc}</p>
                <p className="mt-2 text-[11px] font-semibold text-forest">{sol.pkgHint}</p>
              </Link>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-4 text-xs font-semibold text-forest">
            <Link to="/panduan/kenapa-website-belum-menghasilkan-pelanggan" className="underline decoration-forest/35 hover:text-accent">
              Kenapa Website Belum Menghasilkan Pelanggan?
            </Link>
            <Link to="/panduan/perbedaan-landing-page-vs-company-profile" className="underline decoration-forest/35 hover:text-accent">
              Landing Page vs Company Profile &amp; Web Lama
            </Link>
            <Link to="/harga-pembuatan-website" className="underline decoration-forest/35 hover:text-accent">
              Semua 9 Paket &amp; Ketentuan
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
