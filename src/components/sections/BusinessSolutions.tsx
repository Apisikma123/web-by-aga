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
    desc: 'Halaman resmi berisi profil PT/CV, layanan utama, lokasi kantor, dan kontak WhatsApp/email bisnis.',
    pkgHint: 'BUSINESS · Profil Usaha (Jasa Rp450.000 / Thn-1 Rp490.000)',
    to: '/jasa-website-company-profile',
  },
  {
    name: 'Website Jasa / Landing Page',
    desc: 'Fokus menjelaskan satu atau beberapa layanan secara ringkas agar calon klien cepat memahami penawaran.',
    pkgHint: 'ENTRY · Website Mini (Rp200.000) / RECOMMENDED · Digital Lengkap (Rp700.000)',
    to: '/jasa-landing-page',
  },
  {
    name: 'Website Portofolio Proyek',
    desc: 'Galeri proyek terdokumentasi rapi untuk kontraktor, interior studio, foto/video, dan vendor event.',
    pkgHint: 'BUSINESS · Website Portofolio (Jasa Rp450.000 / Thn-1 Rp490.000)',
    to: '/jasa-website-company-profile',
  },
  {
    name: 'Website Katalog Produk',
    desc: 'Etalase berfilter kategori dilengkapi spesifikasi teknis SKU dan tombol permintaan harga melalui WhatsApp.',
    pkgHint: 'BUSINESS · Katalog Produk (Jasa Rp500.000 / Thn-1 Rp540.000)',
    to: '/jasa-website-katalog-produk',
  },
  {
    name: 'Menu Digital + QR',
    desc: 'Daftar menu atau paket katering berfoto per kategori lengkap dengan QR meja siap cetak dan order WhatsApp.',
    pkgHint: 'SPECIALIST · Menu Digital + QR (Jasa Rp250.000 / Thn-1 Rp290.000)',
    to: '/jasa-website-umkm',
  },
  {
    name: 'Website Custom',
    desc: 'Sistem operasional khusus di luar template standar (kebutuhan teknis & biaya didiskusikan serta dihitung terpisah).',
    pkgHint: 'SPECIALIST · Custom Web Application (Jasa mulai Rp1.500.000)',
    to: '/harga-pembuatan-website',
  },
] as const;

const businessChallenges = [
  {
    area: 'Kredibilitas Perusahaan',
    problem: 'Layanan perusahaan sulit dipahami dan portofolio kerja belum tersaji secara resmi.',
    solution: 'Profil badan usaha PT/CV, daftar kapabilitas, dokumentasi proyek nyata, dan domain perusahaan resmi.',
    to: '/jasa-website-company-profile',
    linkLabel: 'Solusi Company Profile',
  },
  {
    area: 'Komunikasi Pelanggan',
    problem: 'Admin berulang kali menjelaskan tarif, jam buka, dan rincian dasar lewat chat manual.',
    solution: 'Halaman informasi terstruktur dengan cakupan wilayah dan tombol pesan terarah langsung ke WhatsApp.',
    to: '/jasa-website-umkm',
    linkLabel: 'Solusi Komunikasi Layanan',
  },
  {
    area: 'Katalog Produk & Supplier',
    problem: 'Puluhan SKU, spesifikasi teknis, dan MOQ masih tersebar di PDF berat atau foto galeri HP.',
    solution: 'Etalase katalog berfilter kategori, kolom pencarian, dan tombol permintaan penawaran (RFQ) WhatsApp.',
    to: '/jasa-website-katalog-produk',
    linkLabel: 'Solusi Katalog Produk',
  },
  {
    area: 'Konversi & Efektivitas Halaman',
    problem: 'Website sudah online namun pengunjung bingung harus melangkah ke mana saat membukanya di HP.',
    solution: 'Evaluasi alur masalah, struktur penawaran di layar pertama, dan CTA WhatsApp yang jelas.',
    to: '/panduan/kenapa-website-belum-menghasilkan-pelanggan',
    linkLabel: 'Diagnosa Masalah Konversi',
  },
  {
    area: 'Website Lama Terbengkalai',
    problem: 'Website lambat, tampilan tidak rapi di smartphone, atau terhenti pengerjaannya dari vendor lama.',
    solution: 'Audit akses domain & codebase terlebih dulu untuk memutuskan perbaikan aset atau migrasi statis.',
    to: '/panduan/perbedaan-landing-page-vs-company-profile',
    linkLabel: 'Panduan Perbaikan Web Lama',
  },
  {
    area: 'Digitalisasi Operasional',
    problem: 'Bisnis butuh dashboard admin, manajemen stok/inventaris, atau alur booking anti-bentrok.',
    solution: 'Arsitektur aplikasi web berdatabase dan API khusus pada Server Pro cPanel di luar paket statis.',
    to: '/panduan/kapan-bisnis-butuh-aplikasi-web-custom',
    linkLabel: 'Kapan Butuh Sistem Custom',
  },
] as const;

export function BusinessSolutions() {
  return (
    <section id="solusi" className="section-stage overflow-x-clip border-b border-line bg-paper py-10 sm:py-12">
      <Container>
        <div className="mb-10 rounded-2xl border border-forest/15 bg-mist p-6 sm:p-7">
          <div className="max-w-3xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-accent">
              Masalah Bisnis &amp; Solusi Digital
            </p>
            <h2 className="font-display mt-1.5 text-balance text-2xl font-bold leading-[1.1] tracking-[-0.025em] text-ink sm:text-3xl">
              Setiap website dimulai dari memetakan kendala bisnis Anda.
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-ink-muted sm:text-sm">
              Sebelum memilih paket atau teknologi, kenali lebih dulu masalah yang ingin diselesaikan oleh usaha Anda.
            </p>
          </div>
          <div className="mt-6 grid gap-3.5 md:grid-cols-2 lg:grid-cols-3">
            {businessChallenges.map((c) => (
              <article key={c.area} className="flex flex-col justify-between rounded-xl border border-line bg-white p-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-accent">{c.area}</p>
                  <p className="mt-1.5 text-xs font-semibold text-ink">{c.problem}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">{c.solution}</p>
                </div>
                <Link
                  to={c.to}
                  className="mt-3 inline-flex min-h-9 items-center gap-1 text-xs font-bold text-forest underline decoration-forest/35 hover:text-accent"
                >
                  {c.linkLabel}
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>

        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-accent">
            <Building2 className="size-3.5" aria-hidden="true" />
            Fokus Industri
          </p>
          <h2 className="font-display mt-1.5 text-balance text-2xl font-bold leading-[1.1] tracking-[-0.025em] text-ink sm:text-4xl">
            Solusi web yang disesuaikan dengan karakter industri Anda.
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
                <p className="mt-1 text-xs leading-relaxed text-ink-muted">{sol.desc}</p>
                <p className="mt-2 text-[11px] font-semibold text-forest">{sol.pkgHint}</p>
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
