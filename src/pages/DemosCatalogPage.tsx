import { ArrowUpRight, WhatsappLogo } from '@phosphor-icons/react';
import { Link } from 'react-router-dom';
import { Portfolio } from '../components/sections/Portfolio';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Container } from '../components/ui/Container';
import { WhatsAppLink } from '../components/ui/WhatsAppLink';
import { btn } from '../components/ui/button';
import { waMessages } from '../config/site';
import { portfolioItems } from '../data/portfolio';
import { getRouteSeo } from '../data/seo';

export default function DemosCatalogPage() {
  const meta = getRouteSeo('/demo');

  return (
    <div className="overflow-x-clip bg-paper text-ink">
      <section className="border-b border-white/10 bg-[#06181e] pb-10 pt-24 text-white sm:pb-14 sm:pt-32">
        <Container>
          <Breadcrumbs items={meta.breadcrumbs} dark />
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#e7c37e]">
            Katalog Lengkap · {portfolioItems.length} Demo Konsep Interaktif
          </p>
          <h1 className="font-display mt-2.5 max-w-4xl text-balance text-3xl font-bold leading-[1.1] tracking-[-0.025em] text-white sm:text-5xl">
            Contoh Demo Website untuk Berbagai Bidang Usaha.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
            Jelajahi {portfolioItems.length} demo konsep dengan data simulasi untuk kontraktor, teknisi panggilan, supplier B2B, rental alat berat, katalog produk, klinik, kuliner, dan UMKM. Seluruh demo terpisah dari proyek klien nyata.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/harga-pembuatan-website" className={btn('lime', 'min-h-11 px-6 text-xs font-bold sm:text-sm')}>
              Lihat Harga Paket (Mulai Rp200.000)
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              to="/id#proyek"
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/25 px-5 text-xs font-semibold text-white transition-base hover:border-[#e7c37e] hover:text-[#e7c37e] sm:text-sm"
            >
              Lihat Proyek Klien Nyata
            </Link>
          </div>
        </Container>
      </section>

      <Portfolio />

      <section className="bg-paper py-10 sm:py-12">
        <Container className="flex flex-col items-start justify-between gap-4 rounded-2xl bg-forest p-6 text-white sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="font-display text-2xl font-bold text-white">
              Ingin konsep serupa disesuaikan untuk usaha Anda?
            </h2>
            <p className="mt-1 text-xs text-white/80 sm:text-sm">
              Kirim jenis usaha Anda lewat WhatsApp atau susun ringkasan kebutuhan untuk mendapatkan rekomendasi paket tertulis.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <WhatsAppLink
              message={waMessages.general}
              trackLabel="Demos Catalog Bottom WA"
              className={btn('lime', 'min-h-11 px-6 text-xs font-bold sm:text-sm')}
            >
              <WhatsappLogo size={16} weight="fill" aria-hidden="true" className="shrink-0" />
              Konsultasi via WhatsApp
            </WhatsAppLink>
            <Link
              to="/id/inquiry"
              className="inline-flex min-h-11 items-center rounded-full border border-white/25 px-5 text-xs font-semibold text-white hover:border-[#e7c37e]"
            >
              Susun Ringkasan Proyek
            </Link>
          </div>
        </Container>
      </section>
    </div>
  );
}
