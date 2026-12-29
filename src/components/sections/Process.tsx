import { CheckCircle, ChatText, Coins, FileText, PaintBrush, RocketLaunch, type Icon as PhosphorIcon } from '@phosphor-icons/react';
import { useMotionValueEvent, useReducedMotion, useScroll } from 'motion/react';
import { useCallback, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { processSteps, terms } from '../../data/content';
import { Container } from '../ui/Container';
import { Icon3DBadge } from '../ui/Icon3DBadge';

const stepIcons: readonly PhosphorIcon[] = [
  ChatText,
  FileText,
  Coins,
  PaintBrush,
  RocketLaunch,
];

export function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const railFillRef = useRef<HTMLDivElement>(null);
  const miniBarRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const stepRefs = useRef<(HTMLLIElement | null)[]>([]);
  const reducedMotion = useReducedMotion();

  const applyProgress = useCallback((progress: number) => {
    const fillEl = railFillRef.current;
    if (!fillEl) return;
    const total = processSteps.length;
    const clamped = Math.min(1, Math.max(0, progress));
    fillEl.style.transform = `scaleY(${clamped})`;
    if (miniBarRef.current) {
      miniBarRef.current.style.transform = `scaleX(${Math.max(0.2, clamped)})`;
    }
    const reachedCount = Math.min(total, Math.max(1, Math.round(clamped * (total - 1)) + 1));
    if (counterRef.current) {
      counterRef.current.textContent = `Tahap ${String(reachedCount).padStart(2, '0')} dari ${String(total).padStart(2, '0')}`;
    }
    stepRefs.current.forEach((node, idx) => {
      if (!node) return;
      const threshold = total > 1 ? idx / (total - 1) : 0;
      node.dataset.reached = clamped >= threshold - 0.04 ? 'true' : 'false';
    });
  }, []);

  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ['start 0.65', 'end 0.58'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (!reducedMotion) applyProgress(latest);
  });

  useEffect(() => {
    if (reducedMotion) applyProgress(1);
  }, [reducedMotion, applyProgress]);

  return (
    <section
      ref={sectionRef}
      id="proses"
      className="scroll-mt-16 overflow-x-clip bg-forest py-12 text-white sm:py-16 lg:scroll-mt-[72px]"
    >
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Kolom Kiri Sticky: Tipografi Bersih + Garis Progres + Ketentuan Terbuka */}
          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-lime/90">
              Alur Pengerjaan Website
            </p>
            <h2 className="font-display mt-2 text-balance text-2xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-4xl">
              Alur pengerjaan 5 tahap dari konsultasi hingga serah terima.
            </h2>

            <div className="mt-4 flex items-center justify-between text-xs font-semibold text-lime tabular-nums">
              <span ref={counterRef}>Tahap 01 dari 05</span>
              <span className="text-white/60">Gulir untuk mengikuti alur</span>
            </div>
            <div className="mt-2 h-[2px] w-full overflow-hidden bg-white/15" aria-hidden="true">
              <div
                ref={miniBarRef}
                className="h-full w-full origin-left bg-lime will-change-transform"
                style={{ transform: 'scaleX(0.2)' }}
              />
            </div>

            <div className="mt-6 rounded-2xl border border-white/15 bg-white/[0.05] p-4 space-y-3">
              <div>
                <h3 className="font-display text-sm font-bold text-lime">Estimasi Waktu &amp; Ketentuan Jadwal</h3>
                <p className="mt-1 text-xs leading-relaxed text-white/85">
                  Jadwal pengerjaan website disepakati tertulis sebelum DP 50% dibayar, menyesuaikan paket yang dipilih serta kelengkapan materi dari Anda. Untuk perubahan isi setelah live: Update Konten Tambahan est. <strong>2–3 hari kerja</strong>, Perawatan Website <strong>maks. 1x24 jam kerja</strong>, dan Perawatan Website Prioritas <strong>prioritas hari yang sama</strong>.
                </p>
              </div>
              <div className="border-t border-white/12 pt-3">
                <h3 className="font-display text-sm font-bold text-lime">Materi yang Perlu Anda Siapkan</h3>
                <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs text-white/85">
                  <li>Nama usaha, kota/area layanan, dan nomor WhatsApp aktif.</li>
                  <li>Daftar layanan atau produk beserta harga/keterangan singkat.</li>
                  <li>Foto asli usaha/produk dari HP dan logo (jika sudah punya).</li>
                </ul>
              </div>
              <div className="border-t border-white/12 pt-3">
                <h3 className="font-display text-sm font-bold text-lime">Belum Punya Materi Lengkap?</h3>
                <p className="mt-1 text-xs leading-relaxed text-white/85">
                  Tidak harus menyiapkan naskah sempurna: kirim poin singkat lewat WhatsApp agar susunan kalimat dirapikan, foto HP dioptimasi, dan file logo sederhana dirapikan ke PNG transparan gratis selama memungkinkan.{' '}
                  <Link to="/panduan/persiapan-materi-revisi-update-website" className="font-semibold text-lime underline hover:text-white">
                    Baca panduan persiapan materi
                  </Link>
                  .
                </p>
              </div>
            </div>

            <details className="mt-5 rounded-2xl border border-white/15 bg-white/[0.04] p-4">
              <summary className="cursor-pointer font-display text-sm font-bold text-lime">
                Yang Anda Terima Sebelum Membayar DP 50%
              </summary>
              <div className="mt-3 space-y-3 border-t border-white/12 pt-3 text-xs leading-relaxed text-white/85">
                <p>
                  Sebelum transfer uang muka (DP 50%), Anda menerima ringkasan penawaran &amp; scope tertulis yang memuat:
                </p>
                <ul className="grid gap-1.5 sm:grid-cols-2">
                  {[
                    'Paket yang dipilih & tujuan proyek',
                    'Jumlah halaman & fitur termasuk',
                    'Batas produk, jasa, atau unit',
                    'Hal yang tidak termasuk (eksklusi)',
                    'Biaya domain, hosting & tambahan (jika ada)',
                    'Batas putaran revisi minor',
                    'Estimasi jadwal pengerjaan tertulis',
                    'Nominal DP 50%, pelunasan 50%, & alur serah terima',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-1.5">
                      <CheckCircle className="mt-0.5 size-3.5 shrink-0 text-lime" weight="bold" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <details className="rounded-xl border border-white/15 bg-[#041217]/75 p-3">
                  <summary className="cursor-pointer font-semibold text-lime">
                    Lihat Contoh Ringkasan Penawaran (Sampel Placeholder)
                  </summary>
                  <div className="mt-2 space-y-1 border-t border-white/10 pt-2 text-[11px] text-white/80">
                    <p className="font-bold text-[#e7c37e]">CONTOH SAMPEL · BUKAN PERJANJIAN KLIEN NYATA</p>
                    <p><strong>Klien:</strong> [Nama Usaha Anda] · <strong>Kota:</strong> [Wilayah Layanan]</p>
                    <p><strong>Paket:</strong> Website Profil Usaha (1 halaman, maks. 6 layanan teks, tombol WA, Logo Simple Rp0)</p>
                    <p><strong>Tidak termasuk:</strong> Galeri proyek, form pengajuan jadwal, Optimasi SEO On-Page Lanjutan, login/database</p>
                    <p><strong>Investasi Thn-1:</strong> Rp489.999 (Jasa Rp449.999 + .my.id Rp40.000 + Cloudflare Static Rp0)</p>
                    <p><strong>Pembayaran:</strong> DP 50% Rp245.000 sebelum mulai · pelunasan Rp244.999 sebelum live (2x revisi minor)</p>
                    <p><strong>Jadwal &amp; Serah Terima:</strong> Disepakati tertulis setelah materi diterima; preview staging -&gt; lunas -&gt; domain &amp; source code diserahkan + garansi bug 14 hari.</p>
                  </div>
                </details>
              </div>
            </details>

            <details className="mt-3 rounded-2xl border border-white/15 bg-white/[0.04] p-4">
              <summary className="cursor-pointer font-display text-sm font-bold text-lime">
                Ketentuan Pembayaran, Revisi &amp; Serah Terima
              </summary>
              <ul className="mt-3 space-y-2.5 border-t border-white/12 pt-3">
                {terms.map((t) => (
                  <li key={t} className="flex gap-2.5 text-xs leading-relaxed text-white/85">
                    <CheckCircle className="mt-0.5 size-4 shrink-0 text-lime" weight="bold" aria-hidden="true" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </details>
          </div>

          {/* Kolom Kanan: Timeline 5 Langkah */}
          <ol ref={listRef} className="relative pl-11 sm:pl-14 lg:col-span-7">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-6 left-[17px] top-6 w-[2px] bg-white/15 sm:left-[21px]"
            />
            <div
              ref={railFillRef}
              data-testid="process-progress-line"
              aria-hidden="true"
              className="pointer-events-none absolute bottom-6 left-[17px] top-6 w-[2px] origin-top bg-lime will-change-transform sm:left-[21px]"
              style={{ transform: 'scaleY(0)' }}
            />

            {processSteps.map((s, i) => {
              const StepIcon = stepIcons[i] ?? RocketLaunch;
              return (
                <li
                  key={s.title}
                  ref={(el) => {
                    stepRefs.current[i] = el;
                  }}
                  data-reached={i === 0 ? 'true' : 'false'}
                  className="scroll-process-step group relative border-b border-white/12 py-5 first:pt-2 last:border-b-0"
                >
                  <span
                    aria-hidden="true"
                    className="font-display absolute -left-11 top-4 grid size-9 place-items-center rounded-full border border-white/25 bg-forest text-xs font-bold text-white/60 transition-base duration-300 group-data-[reached=true]:border-lime group-data-[reached=true]:bg-lime group-data-[reached=true]:text-forest sm:-left-14 sm:size-11 sm:text-sm"
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>

                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-display text-base font-bold leading-snug text-white/75 transition-base group-data-[reached=true]:text-white sm:text-lg">
                        {s.title}
                      </h3>
                      <p className="mt-1 max-w-[54ch] text-xs leading-relaxed text-white/72 sm:text-sm">{s.text}</p>
                    </div>
                    <Icon3DBadge
                      icon={StepIcon}
                      tone={i === processSteps.length - 1 ? 'champagne' : 'petrol'}
                      size="sm"
                    />
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </Container>
    </section>
  );
}
