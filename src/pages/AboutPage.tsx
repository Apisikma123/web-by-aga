import {
  ArrowUpRight,
  Check,
  Code,
  Compass,
  Handshake,
  Layout,
  Receipt,
  ShieldCheck,
  WhatsappLogo,
} from '@phosphor-icons/react';
import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Container } from '../components/ui/Container';
import { Icon3DBadge } from '../components/ui/Icon3DBadge';
import { WhatsAppLink } from '../components/ui/WhatsAppLink';
import { btn } from '../components/ui/button';
import { siteConfig, waMessages } from '../config/site';
import { realProjects } from '../data/portfolio';
import { getRouteSeo } from '../data/seo';

const publicProjects = realProjects.filter(
  (p) => p.projectType === 'CLIENT_PROJECT' && p.publicationStatus === 'PUBLIC' && Boolean(p.liveUrl)
);
const commercialProjects = publicProjects.filter((p) => p.id !== 'wilmarbuku');
const institutionalProjects = publicProjects.filter((p) => p.id === 'wilmarbuku');

export default function AboutPage() {
  const meta = getRouteSeo('/tentang');

  return (
    <div className="bg-paper text-ink">
      <section className="border-b border-white/10 bg-[#06181e] pb-12 pt-24 text-white sm:pb-16 sm:pt-32">
        <Container>
          <Breadcrumbs items={meta.breadcrumbs} dark />
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[#e7c37e]">
            <Compass className="size-4 shrink-0" weight="duotone" aria-hidden="true" />
            <span>Tentang Web by Aga</span>
          </div>
          <h1 className="font-display mt-2.5 max-w-4xl text-balance text-3xl font-bold leading-[1.1] tracking-[-0.025em] text-white sm:text-5xl">
            Studio Web Independen untuk Berbagai Jenis Usaha oleh {siteConfig.owner}.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
            Studio pengembangan website independen yang dikelola langsung oleh {siteConfig.owner} di Indonesia. Anda berkomunikasi langsung dengan developer dari pembahasan kebutuhan hingga serah terima file website.
          </p>

          <div className="mt-6 max-w-3xl rounded-2xl border border-[#e7c37e]/35 bg-white/[0.05] p-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#e7c37e]">Siapa Web by Aga?</p>
            <p className="mt-1.5 text-sm leading-relaxed text-white/90">
              Web by Aga adalah layanan pembuatan website independen yang dikelola langsung oleh {siteConfig.owner} (developer di{' '}
              <a
                href={siteConfig.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#e7c37e] underline decoration-[#e7c37e]/45 hover:text-white"
              >
                porto-aga.vercel.app
              </a>
              ). Paket siap online mulai Rp199.999 dengan biaya jasa sekali bayar, kepemilikan domain atas nama usaha klien, serta serah terima file website setelah pelunasan.
            </p>
          </div>
        </Container>
      </section>

      <section className="border-b border-line bg-paper py-10 sm:py-14">
        <Container className="grid gap-8 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
              Prinsip Kerja &amp; Jangkauan Layanan Indonesia
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              Saya mengerjakan proyek langsung dari diskusi awal hingga website aktif, dengan rincian pekerjaan dan biaya yang disepakati tertulis sebelumnya. Studio ini melayani pemilik usaha di seluruh Indonesia secara jarak jauh dengan komunikasi langsung:
            </p>
            <ul className="mt-5 space-y-3">
              {[
                {
                  icon: Handshake,
                  text: 'Dikerjakan langsung oleh Muhammad Aga Putra dari diskusi kebutuhan hingga serah terima file website.',
                },
                {
                  icon: Receipt,
                  text: 'Harga jasa, domain, hosting, dan batasan tiap paket tertulis terbuka sebelum pembayaran DP 50%.',
                },
                {
                  icon: ShieldCheck,
                  text: 'Tidak menjanjikan klaim palsu seperti jaminan kenaikan omzet pasti, cabang fiktif, atau jaminan peringkat #1 Google.',
                },
                {
                  icon: Layout,
                  text: 'Demo konsep (21 rute Indonesia + 5 rute English) selalu dipisahkan dengan jelas dari proyek klien aktif yang memiliki domain nyata.',
                },
              ].map((point) => {
                const PointIcon = point.icon;
                return (
                  <li key={point.text} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink">
                    <PointIcon className="mt-0.5 size-4 shrink-0 text-forest" weight="duotone" aria-hidden="true" />
                    <span>{point.text}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="min-w-0 space-y-5 lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-line bg-mist">
              <img
                src="/images/generated/studio-workspace.webp"
                srcSet="/images/generated/studio-workspace-sm.webp 640w, /images/generated/studio-workspace.webp 1200w"
                sizes="(max-width: 1023px) 100vw, 40vw"
                alt="Meja kerja developer Web by Aga dalam pencahayaan alami pagi hari"
                width={1200}
                height={900}
                decoding="async"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="rounded-2xl border border-forest/20 bg-mist p-6">
              <div className="flex items-center gap-3">
                <Icon3DBadge icon={Code} tone="champagne" size="sm" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-accent">
                    Profil Developer
                  </p>
                  <h3 className="font-display mt-0.5 text-xl font-bold text-ink">{siteConfig.owner}</h3>
                </div>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-ink-muted sm:text-sm">
                Software engineer dan pengembang web yang menangani website profil usaha, katalog produk, sistem reservasi, hingga aplikasi web untuk berbagai jenis bisnis di Indonesia.
              </p>
              <div className="mt-5 flex flex-col gap-2.5">
                <a
                  href={siteConfig.portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={btn('forest', 'min-h-11 w-full whitespace-normal text-center text-xs font-bold')}
                >
                  Portfolio Engineering (porto-aga.vercel.app)
                  <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
                </a>
                <WhatsAppLink
                  message={waMessages.general}
                  trackLabel="About Page WA"
                  className={btn('outline', 'min-h-11 w-full bg-white text-xs font-bold')}
                >
                  <WhatsappLogo className="size-4 shrink-0 text-forest" weight="fill" aria-hidden="true" />
                  Diskusikan Proyek via WhatsApp
                </WhatsAppLink>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-b border-line bg-mist py-10 sm:py-14">
        <Container>
          <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
            Studi Kasus Proyek Klien Komersial &amp; Institusi
          </h2>
          <p className="mt-1.5 text-xs text-ink-muted sm:text-sm">
            Proyek klien komersial ({commercialProjects.length}) dan proyek institusi/akademik ({institutionalProjects.length}) ditampilkan terpisah dengan tautan aktif yang dapat diperiksa langsung.
          </p>

          <h3 className="mt-6 text-xs font-bold uppercase tracking-wider text-forest">
            Proyek Komersial Nyata ({commercialProjects.length})
          </h3>
          <div className="mt-3 grid gap-6 md:grid-cols-2">
            {commercialProjects.map((proj) => (
              <article key={proj.id} className="flex flex-col justify-between rounded-2xl border border-line bg-white p-5 shadow-soft">
                <div>
                  <div className="overflow-hidden rounded-xl border border-line bg-mist">
                    <img
                      src={proj.image}
                      alt={`Tampilan proyek ${proj.title}`}
                      width={1200}
                      height={750}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[16/10] w-full object-cover object-top"
                    />
                  </div>
                  <p className="mt-4 text-[11px] font-bold uppercase tracking-wider text-accent">
                    {proj.category} · {proj.status}
                    {proj.location ? ` · ${proj.location}` : ''}
                  </p>
                  <h4 className="font-display mt-1 text-xl font-bold text-ink">{proj.title}</h4>
                  {proj.businessContext && (
                    <p className="mt-1 text-xs font-semibold text-ink">{proj.businessContext}</p>
                  )}
                  {proj.initialNeed && (
                    <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                      <strong className="text-ink">Kebutuhan awal:</strong> {proj.initialNeed}
                    </p>
                  )}
                  {proj.challenge && (
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                      <strong className="text-ink">Tantangan:</strong> {proj.challenge}
                    </p>
                  )}
                  {proj.solution && (
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                      <strong className="text-ink">Solusi:</strong> {proj.solution}
                    </p>
                  )}
                  {proj.technicalConsideration && (
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                      <strong className="text-ink">Pertimbangan teknis:</strong> {proj.technicalConsideration}
                    </p>
                  )}
                  {proj.outcome && (
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                      <strong className="text-ink">Hasil pengerjaan:</strong> {proj.outcome}
                    </p>
                  )}
                  {proj.techStack && proj.techStack.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {proj.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-line bg-mist px-2.5 py-0.5 text-[11px] font-semibold text-forest"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                  <ul className="mt-3 space-y-1 border-t border-line pt-3 text-xs text-ink">
                    {proj.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-2">
                        <Check className="size-3.5 shrink-0 text-forest" aria-hidden="true" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {proj.liveUrl && (
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3">
                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-1.5 text-xs font-bold text-forest underline decoration-forest/35 hover:text-accent"
                    >
                      Buka Website Aktif ({proj.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')})
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </a>
                    <Link
                      to={
                        proj.id === 'waja-mulia-indah'
                          ? '/jasa-website-katalog-produk'
                          : proj.id === 'bkj'
                            ? '/jasa-website-company-profile'
                            : proj.id === 'alisha-travel'
                              ? '/jasa-landing-page'
                              : '/jasa-website-umkm'
                      }
                      className="inline-flex min-h-11 items-center gap-1 text-xs font-semibold text-ink-muted hover:text-forest"
                    >
                      Layanan Serupa →
                    </Link>
                  </div>
                )}
              </article>
            ))}
          </div>

          {institutionalProjects.length > 0 && (
            <div className="mt-8 border-t border-line pt-6">
              <h3 className="text-xs font-bold uppercase tracking-wider text-accent">
                Proyek Institusi / Akademik Terpisah ({institutionalProjects.length})
              </h3>
              <p className="mt-1 text-xs text-ink-muted">
                Non-komersial (.ac.id) — dipisahkan dari proyek klien komersial berbayar.
              </p>
              <div className="mt-3 grid gap-6">
                {institutionalProjects.map((proj) => (
                  <article key={proj.id} className="grid gap-5 rounded-2xl border border-forest/20 bg-white p-5 shadow-soft md:grid-cols-12">
                    <div className="overflow-hidden rounded-xl border border-line bg-mist md:col-span-5">
                      <img
                        src={proj.image}
                        alt={`Tampilan proyek institusi ${proj.title}`}
                        width={1200}
                        height={750}
                        loading="lazy"
                        decoding="async"
                        className="aspect-[16/10] h-full w-full object-cover object-top"
                      />
                    </div>
                    <div className="flex flex-col justify-between md:col-span-7">
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-accent">
                          {proj.category} · {proj.status}
                          {proj.location ? ` · ${proj.location}` : ''}
                        </p>
                        <h4 className="font-display mt-1 text-xl font-bold text-ink">{proj.title}</h4>
                        {proj.businessContext && (
                          <p className="mt-1 text-xs font-semibold text-ink">{proj.businessContext}</p>
                        )}
                        {proj.challenge && (
                          <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                            <strong className="text-ink">Tantangan:</strong> {proj.challenge}
                          </p>
                        )}
                        {proj.solution && (
                          <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                            <strong className="text-ink">Solusi:</strong> {proj.solution}
                          </p>
                        )}
                        {proj.outcome && (
                          <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                            <strong className="text-ink">Hasil terverifikasi:</strong> {proj.outcome}
                          </p>
                        )}
                        {proj.techStack && proj.techStack.length > 0 && (
                          <div className="mt-3 flex flex-wrap gap-1.5">
                            {proj.techStack.map((tech) => (
                              <span
                                key={tech}
                                className="rounded-full border border-line bg-mist px-2.5 py-0.5 text-[11px] font-semibold text-forest"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                      {proj.liveUrl && (
                        <a
                          href={proj.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-4 inline-flex min-h-11 items-center gap-1.5 text-xs font-bold text-forest underline decoration-forest/35 hover:text-accent"
                        >
                          Buka Portal Institusi ({proj.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')})
                          <ArrowUpRight className="size-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </Container>
      </section>

      <section className="border-b border-line bg-paper py-10 sm:py-14">
        <Container>
          <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
            Pengalaman Teknis dari Proyek Nyata di Lapangan
          </h2>
          <p className="mt-1.5 max-w-2xl text-xs text-ink-muted sm:text-sm">
            Pengerjaan klien lintas kota memberi standar praktis mengenai struktur website yang paling dibutuhkan usaha Indonesia.
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <article className="rounded-2xl border border-line bg-mist p-5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-accent">Jasa Lokal &amp; Teknisi (Semarang &amp; Jakarta)</p>
              <h3 className="font-display mt-1.5 text-lg font-bold text-ink">Kecepatan Akses &amp; Rute WhatsApp</h3>
              <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                Dari pengerjaan Fastclean Cleaning Service dan Pratama Tehnik Service, pelanggan jasa lokal menilai kejelasan daftar layanan, area kerja kota, dan tombol WhatsApp langsung lebih penting daripada efek visual berat. Hosting statis Cloudflare menjaga halaman cepat dibuka di jaringan seluler dengan biaya server Rp0.
              </p>
            </article>
            <article className="rounded-2xl border border-line bg-mist p-5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-accent">Supplier &amp; Industri B2B</p>
              <h3 className="font-display mt-1.5 text-lg font-bold text-ink">Katalog Spesifikasi &amp; Kredibilitas Domain</h3>
              <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                Pada PT. Waja Mulia Indah, tim pengadaan dan kontraktor membutuhkan profil badan usaha, katalog material yang rapi, serta domain resmi .com untuk memverifikasi keabsahan vendor sebelum mengajukan permintaan harga.
              </p>
            </article>
            <article className="rounded-2xl border border-line bg-mist p-5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-accent">Portal &amp; Aplikasi Khusus (.ac.id)</p>
              <h3 className="font-display mt-1.5 text-lg font-bold text-ink">Pemisahan Statis vs Sistem Database</h3>
              <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                Pengerjaan sistem terstruktur seperti portal donasi buku Wilmar Bisnis Indonesia (WBI) menegaskan perlunya memisahkan paket website statis (mulai Rp199.999) dari sistem berdatabase dan login admin (Aplikasi Web Custom di Server Pro cPanel).
              </p>
            </article>
          </div>

          <div className="mt-6 rounded-2xl border border-line bg-white p-5">
            <h3 className="font-display text-base font-bold text-ink">Pemisahan Brand Web by Aga vs Portfolio Personal Founder</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-ink-muted sm:text-sm">
              Web by Aga (
              <a href="https://web-by-aga.vercel.app/id" className="font-semibold text-forest underline decoration-forest/35">
                web-by-aga.vercel.app/id
              </a>
              ) menyediakan pengembangan website dan aplikasi web bisnis dengan total biaya siap online tahun pertama mulai Rp199.999 untuk Website Mini, Website Profil Usaha Rp489.999, Website Katalog Produk Rp489.999, hingga Website Profil &amp; Galeri Proyek Rp699.999 (serta Aplikasi Web Custom mulai Rp1.939.999). Sementara{' '}
              <a
                href={siteConfig.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-forest underline decoration-forest/35"
              >
                porto-aga.vercel.app
              </a>{' '}
              dan{' '}
              <a
                href="https://github.com/Apisikma123"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-forest underline decoration-forest/35"
              >
                github.com/Apisikma123
              </a>{' '}
              merupakan portofolio personal {siteConfig.owner} sebagai Software Engineer untuk kebutuhan karier dan kontrak engineering khusus, bukan daftar harga paket UMKM Web by Aga.
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-paper py-10 sm:py-12">
        <Container className="flex flex-col items-start justify-between gap-4 rounded-2xl bg-forest p-6 text-white sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="font-display text-2xl font-bold text-white">Ingin Melihat Pilihan Paket Layanan?</h2>
            <p className="mt-1 text-xs text-white/80 sm:text-sm">
              Bandingkan paket Website Mini Rp199.999, Profil Usaha Rp489.999, Katalog Rp489.999, hingga Paket Digital Lengkap Rp699.999.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/harga-pembuatan-website" className={btn('lime', 'min-h-11 px-6 text-xs font-bold sm:text-sm')}>
              Lihat Daftar Harga
            </Link>
            <Link
              to="/panduan/cara-memilih-jasa-website"
              className="inline-flex min-h-11 items-center rounded-full border border-white/25 px-5 text-xs font-semibold text-white hover:border-[#e7c37e]"
            >
              Cara Memilih Jasa Website
            </Link>
            <Link
              to="/panduan/persiapan-materi-revisi-update-website"
              className="inline-flex min-h-11 items-center rounded-full border border-white/25 px-5 text-xs font-semibold text-white hover:border-[#e7c37e]"
            >
              Persiapan Materi &amp; Alur Update
            </Link>
          </div>
        </Container>
      </section>
    </div>
  );
}
