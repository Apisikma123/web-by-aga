import { ArrowUpRight, Award, Compass, ShieldCheck } from 'lucide-react';
import { siteConfig, waMessages } from '../../config/site';
import { Container } from '../ui/Container';
import { WhatsAppLink } from '../ui/WhatsAppLink';

const pillars = [
  {
    icon: Compass,
    title: 'Ruang Tamu Digital yang Jelas',
    text: 'Merangkum layanan, rincian pekerjaan, dan portofolio di satu alamat resmi sehingga calon klien paham kapasitas usaha Anda sebelum menghubungi.',
  },
  {
    icon: ShieldCheck,
    title: 'Dikerjakan Langsung Tanpa Perantara',
    text: `Setiap proyek ditangani langsung oleh ${siteConfig.owner} dari konsultasi awal hingga serah terima—komunikasi ringkas dan hasil konsisten.`,
  },
  {
    icon: Award,
    title: 'Aset Resmi Milik Usaha Anda',
    text: 'Domain didaftarkan untuk bisnis Anda dengan biaya jasa sekali bayar di awal, tanpa ikatan langganan bulanan wajib.',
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
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#e7c37e]">
              Web by Aga — Digital Studio
            </p>
            <h2
              id="story-title"
              className="font-display mt-3 text-balance text-2xl font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-4xl"
            >
              Bisnis yang bekerja dengan serius layak memiliki website yang menampilkan kualitasnya.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-white/80 sm:text-[15px]">
              Web by Aga merancang website yang menyatukan identitas, layanan, produk, dan portofolio ke dalam
              pengalaman digital yang jelas dan profesional.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-[15px]">
              Setiap proyek dimulai dengan memahami bisnis, menyusun struktur informasi, dan mengembangkan website
              sesuai kebutuhan—dikomunikasikan langsung oleh {siteConfig.owner} tanpa perantara.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <WhatsAppLink
                message={waMessages.general}
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#e7c37e] px-6 text-xs font-bold text-[#06181e] transition-base hover:bg-white sm:text-sm"
              >
                Diskusikan Proyek
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </WhatsAppLink>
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
