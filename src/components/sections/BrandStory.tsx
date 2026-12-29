import { ArrowUpRight, Trophy, Compass, ShieldCheck } from '@phosphor-icons/react';
import { Link } from 'react-router-dom';
import { siteConfig, waMessages } from '../../config/site';
import { Container } from '../ui/Container';
import { WhatsAppLink } from '../ui/WhatsAppLink';

const pillars = [
  {
    icon: Compass,
    title: 'Info Usaha Rapi di 1 Link',
    text: 'Layanan, harga, & portofolio jelas sebelum klien chat.',
  },
  {
    icon: ShieldCheck,
    title: 'Langsung Tanpa Perantara',
    text: `Ditangani ${siteConfig.owner} dari konsep hingga online.`,
  },
  {
    icon: Trophy,
    title: 'Milik Anda, Investasi 1x',
    text: 'Domain milik usaha Anda & source code diserahkan penuh.',
  },
] as const;

export function BrandStory() {
  return (
    <section
      aria-labelledby="story-title"
      className="section-stage overflow-x-clip border-b border-white/10 bg-[#06181e] py-12 text-white sm:py-16"
    >
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#e7c37e]">
              Studio Web Independen · Komunikasi Langsung
            </p>
            <h2
              id="story-title"
              className="font-display mt-3 text-balance text-2xl font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-4xl"
            >
              Website yang menjelaskan usaha Anda dengan jelas.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-white/80 sm:text-[15px]">
              Dikerjakan langsung oleh{' '}
              <a
                href={siteConfig.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#e7c37e] underline decoration-[#e7c37e]/45 hover:text-white"
              >
                {siteConfig.owner}
              </a>
              . Rincian pekerjaan disepakati tertulis sebelum proyek dimulai, dengan investasi 1x bayar mulai Rp200.000 tanpa langganan bulanan wajib.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <WhatsAppLink
                message={waMessages.general}
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#e7c37e] px-6 text-xs font-bold text-[#06181e] transition-base hover:bg-white sm:text-sm"
              >
                Konsultasi Slot Terbatas
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </WhatsAppLink>
              <Link
                to="/tentang"
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-white/25 px-5 text-xs font-semibold text-white transition-base hover:border-[#e7c37e] hover:text-[#e7c37e]"
              >
                Tentang Web by Aga
              </Link>
              <span className="text-xs font-medium text-white/65">
                {siteConfig.tagline}
              </span>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-6">
            {pillars.map((p) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.title}
                  className="flex items-start gap-4 rounded-2xl border border-white/12 bg-white/[0.04] p-5 transition-base hover:border-[#e7c37e]/40"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#0e3440] text-[#e7c37e]">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold text-white">{p.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-white/75 sm:text-[13px]">{p.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
