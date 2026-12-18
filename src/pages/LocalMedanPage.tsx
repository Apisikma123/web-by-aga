import { ArrowUpRight, Check, MapPin, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Container } from '../components/ui/Container';
import { WhatsAppLink } from '../components/ui/WhatsAppLink';
import { btn } from '../components/ui/button';
import { siteConfig, waMessages } from '../config/site';
import { realProjects } from '../data/portfolio';
import { downPaymentLabel, formatRupiah, priceLabel, pricingPackages } from '../data/pricing';
import { getStandardBundle, standardBundlePriceLabel } from '../lib/calculator';
import { getRouteSeo, localMedanFaqs } from '../data/seo';

const featuredPackageIds = ['PKG_WEB_MINI', 'PKG_PROFIL_USAHA', 'PKG_KATALOG_PRODUK', 'PKG_DIGITAL_LENGKAP'] as const;

const wajaProject = realProjects.find((p) => p.id === 'waja-mulia-indah');
const wilmarProject = realProjects.find((p) => p.id === 'wilmarbuku');

export default function LocalMedanPage() {
  const meta = getRouteSeo('/jasa-website-medan');
  const packages = featuredPackageIds
    .map((id) => pricingPackages.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="bg-paper text-ink">
      <section className="border-b border-white/10 bg-[#06181e] pb-12 pt-24 text-white sm:pb-16 sm:pt-32">
        <Container>
          <Breadcrumbs items={meta.breadcrumbs} dark />
          <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#e7c37e]">
            <MapPin className="size-3.5" aria-hidden="true" />
            Medan &amp; Sumatera Utara · Web Developer Lokal
          </p>
          <h1 className="font-display mt-2.5 max-w-4xl text-balance text-3xl font-bold leading-[1.1] tracking-[-0.025em] text-white sm:text-5xl">
            Jasa Pembuatan Website Medan &amp; Sumatera Utara Mulai Rp200.000.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
            Layanan pembuatan website UMKM, company profile PT/CV, katalog produk, dan landing page WhatsApp untuk pelaku usaha di Kota Medan, Deli Serdang, dan Sumatera Utara, dikelola langsung oleh web developer berbasis di Medan ({siteConfig.owner}).
          </p>

          <div className="mt-6 max-w-3xl rounded-2xl border border-[#e7c37e]/35 bg-white/[0.05] p-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#e7c37e]">Ringkasan Layanan Lokal Medan</p>
            <p className="mt-1.5 text-sm leading-relaxed text-white/90">
              Web by Aga menyediakan jasa pembuatan website bisnis dan UMKM di Medan dengan total biaya siap online tahun pertama mulai Rp200.000 untuk Website Mini, Profil Usaha Rp490.000, Katalog Produk Rp540.000, Paket Digital Lengkap Rp700.000, serta Custom Web Application mulai Rp1.940.000. Konsultasi dan pengerjaan dilakukan secara online dan terstruktur langsung bersama {siteConfig.owner}.
            </p>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <WhatsAppLink
              message={waMessages.general}
              trackLabel="Medan Hero CTA"
              className={btn('lime', 'min-h-12 px-7 text-sm font-bold')}
            >
              Diskusikan Proyek
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </WhatsAppLink>
            <Link
              to="/harga-pembuatan-website"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/25 px-6 text-sm font-semibold text-white transition-base hover:border-[#e7c37e] hover:text-[#e7c37e]"
            >
              Bandingkan Harga Paket
            </Link>
          </div>
        </Container>
      </section>

      {/* REAL MEDAN EXPERIENCE: COMMERCIAL CLIENT VS INSTITUTIONAL */}
      <section className="border-b border-line bg-paper py-10 sm:py-14">
        <Container>
          <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
            Rekam Jejak Nyata di Medan &amp; Deli Serdang
          </h2>
          <p className="mt-1.5 max-w-3xl text-xs text-ink-muted sm:text-sm">
            Web by Aga memisahkan secara jelas antara pekerjaan klien komersial perusahaan dan pengalaman pengembangan sistem pada institusi pendidikan / PKL di Sumatera Utara.
          </p>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {wajaProject && (
              <article className="flex flex-col justify-between rounded-2xl border border-forest/20 bg-white p-6 shadow-soft">
                <div>
                  <span className="inline-flex rounded-full bg-mist px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-forest">
                    Proyek Klien Komersial · Medan, Sumatera Utara
                  </span>
                  <h3 className="font-display mt-3 text-xl font-bold text-ink">{wajaProject.title}</h3>
                  <p className="mt-1 text-xs font-semibold text-accent">{wajaProject.businessContext}</p>
                  {wajaProject.challenge && (
                    <p className="mt-2.5 text-xs leading-relaxed text-ink-muted">
                      <strong className="text-ink">Situasi Awal:</strong> {wajaProject.challenge}
                    </p>
                  )}
                  {wajaProject.solution && (
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                      <strong className="text-ink">Pengerjaan:</strong> {wajaProject.solution}
                    </p>
                  )}
                  {wajaProject.outcome && (
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                      <strong className="text-ink">Status:</strong> {wajaProject.outcome}
                    </p>
                  )}
                </div>
                {wajaProject.liveUrl && (
                  <a
                    href={wajaProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex min-h-11 items-center gap-1.5 text-xs font-bold text-forest underline decoration-forest/35 hover:text-accent"
                  >
                    Kunjungi {wajaProject.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </a>
                )}
              </article>
            )}

            {wilmarProject && (
              <article className="flex flex-col justify-between rounded-2xl border border-line bg-mist p-6">
                <div>
                  <span className="inline-flex rounded-full border border-line bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-ink-muted">
                    Pengalaman Proyek Institusi / PKL Kampus · Medan &amp; Deli Serdang
                  </span>
                  <h3 className="font-display mt-3 text-xl font-bold text-ink">{wilmarProject.title}</h3>
                  <p className="mt-1 text-xs font-semibold text-accent">{wilmarProject.businessContext}</p>
                  <p className="mt-2.5 text-xs leading-relaxed text-ink-muted">
                    <strong className="text-ink">Konteks Institusi:</strong> Pengembangan portal donasi buku pada subdomain akademik Politeknik Wilmar Bisnis Indonesia (.ac.id) serta pengalaman sistem internal aset kampus (arsip internal), terpisah dari layanan paket komersial UMKM.
                  </p>
                  {wilmarProject.solution && (
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                      <strong className="text-ink">Teknologi:</strong> {wilmarProject.solution}
                    </p>
                  )}
                </div>
                {wilmarProject.liveUrl && (
                  <a
                    href={wilmarProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex min-h-11 items-center gap-1.5 text-xs font-bold text-forest underline decoration-forest/35 hover:text-accent"
                  >
                    Lihat Portal {wilmarProject.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </a>
                )}
              </article>
            )}
          </div>
        </Container>
      </section>

      {/* PACKAGES FOR MEDAN BUSINESSES */}
      <section className="border-b border-line bg-mist py-10 sm:py-14">
        <Container>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
                Pilihan Paket Website untuk Usaha di Medan
              </h2>
              <p className="mt-1.5 text-xs text-ink-muted sm:text-sm">
                Harga transparan sama untuk klien Medan, Sumatera Utara, maupun luar kota: jasa sekali bayar + domain .my.id tahun ke-1 Rp40.000 + Cloudflare Static Rp0.
              </p>
            </div>
            <Link
              to="/harga-pembuatan-website"
              className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-forest underline decoration-forest/35 hover:text-accent"
            >
              Lihat tabel lengkap 9 paket
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {packages.map((pkg) => {
              const bundle = getStandardBundle(pkg.id);
              return (
                <article key={pkg.id} className="flex flex-col justify-between rounded-2xl border border-forest/15 bg-white p-5 shadow-soft">
                  <div>
                    <span className="inline-flex rounded-full bg-mist px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-forest">
                      {pkg.tierLabel}
                    </span>
                    <h3 className="font-display mt-2 text-lg font-bold text-ink">{pkg.name}</h3>
                    <p className="font-display mt-1 text-2xl font-bold tabular-nums text-forest">
                      {standardBundlePriceLabel(bundle)}
                    </p>
                    <p className="mt-1 text-[11px] text-ink-muted">
                      Jasa {priceLabel(pkg)} (DP 50%: {downPaymentLabel(pkg)}) + .my.id {formatRupiah(bundle.domainFirstYear)}
                    </p>
                    <ul className="mt-3 space-y-1.5 border-t border-line pt-3 text-xs text-ink">
                      {pkg.scope.slice(0, 3).map((s) => (
                        <li key={s} className="flex items-start gap-2">
                          <Check className="mt-0.5 size-3.5 shrink-0 text-forest" aria-hidden="true" />
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <WhatsAppLink
                    message={`Halo Aga, saya pemilik usaha di Medan/Sumut ingin konsultasi paket ${pkg.name} (${standardBundlePriceLabel(bundle)}).`}
                    trackLabel={`Medan Package: ${pkg.name}`}
                    className={btn('forest', 'mt-4 min-h-11 w-full text-xs font-bold')}
                  >
                    Diskusikan Paket
                  </WhatsAppLink>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* MEDAN PROBLEM-SOLUTION & PREPARATION */}
      <section className="border-b border-line bg-paper py-10 sm:py-14">
        <Container>
          <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
            Masalah Umum Usaha di Medan &amp; Persiapan Awal
          </h2>
          <p className="mt-1.5 max-w-3xl text-xs text-ink-muted sm:text-sm">
            Banyak pelaku usaha di Medan menunda pembuatan website karena bingung memperbaiki website lama dari vendor sebelumnya atau khawatir harus menyiapkan materi yang rumit.
          </p>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <article className="rounded-2xl border border-line bg-mist p-5">
              <h3 className="font-display text-lg font-bold text-ink">
                1. Website Lama Lambat atau Terhenti dari Vendor Sebelumnya
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-ink-muted sm:text-[13px]">
                Sebagaimana penanganan PT. Waja Mulia Indah di Medan, perbaikan tidak selalu memaksa biaya bangun sistem baru yang mahal. Kami memeriksa apakah domain masih dipegang perusahaan, lalu memilih merapikan struktur &amp; kompresi gambar atau memindahkan halaman statis ke Cloudflare Static Rp0 agar lebih cepat diakses lewat HP.
              </p>
              <Link
                to="/panduan/perbedaan-landing-page-vs-company-profile"
                className="mt-3 inline-flex min-h-9 items-center gap-1 text-xs font-bold text-forest underline decoration-forest/35 hover:text-accent"
              >
                Baca Kapan Memperbaiki Website Lama vs Buat Ulang
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </Link>
            </article>
            <article className="rounded-2xl border border-line bg-mist p-5">
              <h3 className="font-display text-lg font-bold text-ink">
                2. Materi Sederhana Sebelum Mulai &amp; Kebebasan Update Konten
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-ink-muted sm:text-[13px]">
                Anda cukup mengirim poin layanan/produk, nomor WhatsApp aktif, lokasi atau cakupan area Medan/Sumut, dan foto asli dari HP tanpa harus menulis naskah sempurna. Setelah lunas, seluruh file source code diserahkan lengkap, jadi perubahan kecil di masa depan bisa diedit sendiri, lewat Revisi Ekstra Rp30.000, atau Website Care Lite Rp100.000/bulan bila dibutuhkan.
              </p>
              <Link
                to="/panduan/persiapan-materi-revisi-update-website"
                className="mt-3 inline-flex min-h-9 items-center gap-1 text-xs font-bold text-forest underline decoration-forest/35 hover:text-accent"
              >
                Buka Checklist Materi Awal &amp; Alur Update
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </Link>
            </article>
          </div>
        </Container>
      </section>

      {/* FAQ & INTERNAL LINKS */}
      <section className="bg-paper py-10 sm:py-14">
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
              Pertanyaan Seputar Jasa Website Medan
            </h2>
            <div className="mt-4 border-t border-line">
              {localMedanFaqs.map((f) => (
                <details key={f.q} className="group border-b border-line">
                  <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 py-3 text-left text-sm font-semibold text-ink hover:text-forest [&::-webkit-details-marker]:hidden">
                    <span>{f.q}</span>
                    <span className="grid size-7 shrink-0 place-items-center rounded-full text-forest group-open:rotate-45 group-open:bg-forest group-open:text-lime">
                      <Plus className="size-4" aria-hidden="true" />
                    </span>
                  </summary>
                  <p className="pb-4 pr-8 text-xs leading-relaxed text-ink-muted sm:text-sm">{f.a}</p>
                </details>
              ))}
            </div>
          </div>

          <div className="min-w-0 lg:col-span-5">
            <div className="rounded-2xl border border-line bg-mist p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-accent">Halaman &amp; Panduan Terkait</p>
              <ul className="mt-3 space-y-2 text-xs font-semibold text-forest sm:text-sm">
                <li>
                  <Link to="/jasa-website-umkm" className="inline-flex min-h-9 items-center gap-1 underline decoration-forest/35 hover:text-accent">
                    Jasa Pembuatan Website UMKM <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </li>
                <li>
                  <Link to="/jasa-website-company-profile" className="inline-flex min-h-9 items-center gap-1 underline decoration-forest/35 hover:text-accent">
                    Jasa Website Company Profile &amp; B2B <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </li>
                <li>
                  <Link to="/jasa-website-katalog-produk" className="inline-flex min-h-9 items-center gap-1 underline decoration-forest/35 hover:text-accent">
                    Jasa Website Katalog Produk <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </li>
                <li>
                  <Link to="/tentang" className="inline-flex min-h-9 items-center gap-1 underline decoration-forest/35 hover:text-accent">
                    Tentang Web by Aga &amp; Profil Founder <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </li>
                <li>
                  <Link to="/panduan/cara-memilih-jasa-website" className="inline-flex min-h-9 items-center gap-1 underline decoration-forest/35 hover:text-accent">
                    Cara Memilih Jasa Website Transparan <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </li>
                <li>
                  <Link to="/panduan/persiapan-materi-revisi-update-website" className="inline-flex min-h-9 items-center gap-1 underline decoration-forest/35 hover:text-accent">
                    Checklist Materi Awal, Revisi &amp; Update Konten <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </li>
                <li>
                  <Link to="/panduan/perbedaan-landing-page-vs-company-profile" className="inline-flex min-h-9 items-center gap-1 underline decoration-forest/35 hover:text-accent">
                    Beda Landing Page vs Company Profile <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
