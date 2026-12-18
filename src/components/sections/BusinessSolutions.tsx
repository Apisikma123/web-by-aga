import { ArrowUpRight, Boxes, Briefcase, Building2, Construction, HardHat, Layers, ShieldCheck, Store, Truck, Wrench } from 'lucide-react';
import { Link } from 'react-router-dom';
import { waMessages } from '../../config/site';
import { Container } from '../ui/Container';
import { WhatsAppLink } from '../ui/WhatsAppLink';

const targetIndustries = [
  {
    icon: HardHat,
    title: 'Kontraktor & Engineering',
    useCase: 'Menyajikan rekam jejak proyek, daftar keahlian sipil/MEP/baja, legalitas PT/CV, dan formulir ajukan survei.',
    demoPath: '/demo/contractor',
    ctaLabel: 'Diskusikan Website Profil Perusahaan',
    waMsg: waMessages.contractor,
  },
  {
    icon: Wrench,
    title: 'Jasa Teknis & Maintenance',
    useCase: 'Merangkum jenis pengerjaan (AC/HVAC, listrik, CCTV, pompa, fire protection), area panggilan, dan kontak WhatsApp.',
    demoPath: '/demo/servis',
    ctaLabel: 'Buat Website untuk Menampilkan Layanan Anda',
    waMsg: waMessages.technical,
  },
  {
    icon: Boxes,
    title: 'Supplier & Distributor B2B',
    useCase: 'Menampilkan katalog kategori SKU, spesifikasi teknis, minimum order, dan jalur permintaan penawaran (RFQ).',
    demoPath: '/demo/industrial-catalog',
    ctaLabel: 'Diskusikan Website Katalog Produk Anda',
    waMsg: waMessages.supplier,
  },
  {
    icon: ShieldCheck,
    title: 'Cleaning & Facility Services',
    useCase: 'Menjelaskan cakupan layanan kebersihan komersial/sanitasi, dokumentasi pekerjaan, area layanan, dan tombol order.',
    demoPath: '/demo/laundry',
    ctaLabel: 'Konsultasi Website Layanan Komersial',
    waMsg: waMessages.general,
  },
  {
    icon: Truck,
    title: 'Rental & Logistik',
    useCase: 'Menampilkan daftar armada/alat berat, kapasitas tonase, cakupan rute pengiriman domestik, serta form cek ketersediaan.',
    demoPath: '/demo/cargo',
    ctaLabel: 'Kembangkan Profil Digital Perusahaan Logistik Anda',
    waMsg: waMessages.logistics,
  },
  {
    icon: Layers,
    title: 'Interior & Manufacturing',
    useCase: 'Memamerkan galeri hasil proyek custom furniture/interior, spesifikasi bahan cetak/konveksi, dan alur konsultasi.',
    demoPath: '/demo/interior',
    ctaLabel: 'Diskusikan Website Portofolio Proyek Anda',
    waMsg: waMessages.general,
  },
  {
    icon: Briefcase,
    title: 'Perusahaan Jasa Profesional',
    useCase: 'Menampilkan profil resmi perusahaan, bidang keahlian, alur konsultasi, dan penjadwalan pertemuan klien.',
    demoPath: '/demo/lengkap',
    ctaLabel: 'Diskusikan Website Profil Profesional',
    waMsg: waMessages.general,
  },
  {
    icon: Store,
    title: 'UMKM & Bisnis Layanan Lokal',
    useCase: 'Menyajikan katalog ringkas, menu digital QR, jadwal reservasi, serta tombol pesan langsung ke WhatsApp.',
    demoPath: '/demo/percetakan',
    ctaLabel: 'Mulai Kehadiran Digital Bisnis Anda',
    waMsg: waMessages.pricing,
  },
] as const;

const websiteSolutions = [
  {
    name: 'Website Profil Perusahaan',
    problem: 'Kendala kredibilitas PT/CV & portofolio vendor.',
    desc: 'Halaman resmi berisi profil usaha, layanan utama, dokumentasi proyek, lokasi, dan kontak WhatsApp/email bisnis.',
    pkgHint: 'BUSINESS · Profil Usaha (Jasa Rp450.000 / Thn-1 Rp490.000)',
    to: '/jasa-website-company-profile',
  },
  {
    name: 'Website Jasa / Landing Page',
    problem: 'Kendala admin menjawab pertanyaan dasar berulang kali.',
    desc: 'Fokus menjelaskan penawaran, alur perbaikan website lama, dan tombol konsultasi langsung ke WhatsApp.',
    pkgHint: 'ENTRY · Website Mini (Rp200.000) / RECOMMENDED · Digital Lengkap (Rp700.000)',
    to: '/jasa-landing-page',
  },
  {
    name: 'Website Portofolio Proyek',
    problem: 'Kendala hasil proyek tercecer di chat atau media sosial.',
    desc: 'Galeri proyek terdokumentasi rapi untuk kontraktor, interior studio, foto/video, dan vendor event.',
    pkgHint: 'BUSINESS · Website Portofolio (Jasa Rp450.000 / Thn-1 Rp490.000)',
    to: '/jasa-website-company-profile',
  },
  {
    name: 'Website Katalog Produk',
    problem: 'Kendala puluhan SKU & spesifikasi masih dikirim via PDF berat.',
    desc: 'Etalase berfilter kategori dilengkapi spesifikasi teknis SKU dan tombol permintaan harga (RFQ) melalui WhatsApp.',
    pkgHint: 'BUSINESS · Katalog Produk (Jasa Rp500.000 / Thn-1 Rp540.000)',
    to: '/jasa-website-katalog-produk',
  },
  {
    name: 'Menu Digital + QR',
    problem: 'Kendala daftar menu/paket sering berubah & sulit dibaca di HP.',
    desc: 'Daftar menu atau paket katering berfoto per kategori lengkap dengan QR meja siap cetak dan order WhatsApp.',
    pkgHint: 'SPECIALIST · Menu Digital + QR (Jasa Rp250.000 / Thn-1 Rp290.000)',
    to: '/jasa-website-umkm',
  },
  {
    name: 'Aplikasi Web Custom',
    problem: 'Kendala operasional: butuh login, dashboard, atau booking anti-bentrok.',
    desc: 'Sistem operasional berdatabase & API khusus di Server Pro cPanel di luar paket website statis.',
    pkgHint: 'SPECIALIST · Custom Web Application (Jasa mulai Rp1.500.000)',
    to: '/panduan/kapan-bisnis-butuh-aplikasi-web-custom',
  },
] as const;

export function BusinessSolutions() {
  return (
    <section id="solusi" className="section-stage overflow-x-clip border-b border-line bg-paper py-10 sm:py-12">
      <Container>
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-accent">
            <Building2 className="size-3.5" aria-hidden="true" />
            Fokus Industri
          </p>
          <h2 className="font-display mt-1.5 text-balance text-2xl font-bold leading-[1.1] tracking-[-0.025em] text-ink sm:text-4xl">
            Solusi web yang disesuaikan dengan kendala &amp; industri usaha Anda.
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-ink-muted sm:text-sm">
            Selain UMKM lokal, struktur halaman disiapkan untuk kebutuhan perusahaan jasa, kontraktor, supplier, hingga distributor yang membutuhkan tampilan terpercaya.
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
                <Construction className="size-5 text-forest" aria-hidden="true" />
                Jenis Website yang Dapat Dibuat
              </h3>
              <p className="mt-1 text-xs text-ink-muted sm:text-sm">
                Pilih format yang tepat untuk usaha Anda; kebutuhan di luar paket dasar dapat dibahas terpisah.
              </p>
            </div>
            <Link
              to="/#harga"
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
