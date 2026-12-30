import { ArrowRight, CheckCircle, PhoneCall, Star, WhatsappLogo } from '@phosphor-icons/react';
import { buildWhatsAppUrl } from '../../config/site';
import { WhatsAppLink } from './WhatsAppLink';

export interface DemoJobProof {
  readonly image: string;
  readonly alt: string;
  readonly title: string;
  readonly location: string;
  readonly detail: string;
}

export interface DemoBeforeAfter {
  readonly title: string;
  readonly before: string;
  readonly after: string;
  readonly result: string;
}

export interface DemoNamedReview {
  readonly quote: string;
  readonly name: string;
  readonly role: string;
}

export interface DemoConversionConfig {
  readonly theme: 'dark' | 'light';
  readonly radius: 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full';
  readonly stripSurface: string;
  readonly sectionSurface: string;
  readonly cardSurface: string;
  readonly primaryBtn: string;
  readonly secondaryBtn: string;
  readonly accentText: string;
  readonly problemLine: string;
  readonly waMessage: string;
  readonly proofHeading: string;
  readonly compact?: boolean;
  readonly jobs: readonly DemoJobProof[];
  readonly beforeAfter: DemoBeforeAfter;
  readonly reviews: readonly DemoNamedReview[];
}

const radiusMap: Record<DemoConversionConfig['radius'], { btn: string; card: string }> = {
  none: { btn: 'rounded-none', card: 'rounded-none' },
  sm: { btn: 'rounded-sm', card: 'rounded-sm' },
  md: { btn: 'rounded-md', card: 'rounded-md' },
  lg: { btn: 'rounded-lg', card: 'rounded-xl' },
  xl: { btn: 'rounded-xl', card: 'rounded-2xl' },
  full: { btn: 'rounded-full', card: 'rounded-2xl' },
};

function resolveDemoTelHref(): string {
  const waUrl = buildWhatsAppUrl('halo');
  const match = waUrl?.match(/wa\.me\/(\d+)/);
  return match ? `tel:+${match[1]}` : 'tel:+62';
}

export function DemoTopCallStrip({ config }: { readonly config: DemoConversionConfig }) {
  const r = radiusMap[config.radius];
  const telHref = resolveDemoTelHref();

  return (
    <div
      data-demo-top-call="true"
      className={`border-b ${config.stripSurface}`}
    >
      <div className="mx-auto flex max-w-[1440px] flex-col gap-2.5 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-8">
        <p className="text-[15px] font-semibold leading-snug sm:text-base">
          {config.problemLine}
        </p>

        <div className="grid shrink-0 grid-cols-2 gap-2.5 sm:flex sm:items-center">
          <a
            href={telHref}
            className={`inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap px-4 text-[15px] font-bold transition-base active:scale-[0.98] sm:px-5 ${r.btn} ${config.primaryBtn}`}
          >
            <PhoneCall size={19} weight="fill" aria-hidden="true" className="shrink-0" />
            <span>Telepon</span>
          </a>

          <WhatsAppLink
            previewOnEmpty
            message={config.waMessage}
            className={`inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap px-4 text-[15px] font-bold transition-base active:scale-[0.98] sm:px-5 ${r.btn} ${config.secondaryBtn}`}
          >
            <WhatsappLogo size={19} weight="fill" aria-hidden="true" className="shrink-0" />
            <span>WhatsApp</span>
          </WhatsAppLink>
        </div>
      </div>
    </div>
  );
}

export function DemoProofSection({ config }: { readonly config: DemoConversionConfig }) {
  const r = radiusMap[config.radius];
  const telHref = resolveDemoTelHref();
  const isDark = config.theme === 'dark';
  const mutedText = isDark ? 'text-white/75' : 'text-[#475569]';
  const subtleBorder = isDark ? 'border-white/12' : 'border-black/10';
  const beforeBg = isDark ? 'bg-white/[0.04]' : 'bg-black/[0.03]';
  const afterBg = isDark ? 'bg-white/[0.08]' : 'bg-black/[0.05]';

  const visibleJobs = config.compact ? config.jobs.slice(0, 1) : config.jobs;
  const visibleReviews = config.compact ? config.reviews.slice(0, 1) : config.reviews;

  return (
    <section
      id="bukti-kerja"
      aria-labelledby="demo-proof-heading"
      className={`border-t ${config.sectionSurface} py-14 sm:py-16`}
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        <div className="max-w-2xl">
          <h2
            id="demo-proof-heading"
            className="text-balance text-2xl font-bold leading-tight tracking-tight sm:text-4xl"
          >
            {config.proofHeading}
          </h2>
          <p className={`mt-2.5 text-[15px] leading-relaxed sm:text-base ${mutedText}`}>
            Contoh struktur bukti kerja nyata, perbandingan sebelum &amp; sesudah, serta ulasan pelanggan bernama (data simulasi demo).
          </p>
        </div>

        {/* 1. Foto Pekerjaan Nyata */}
        <div
          className={`mt-8 grid gap-5 ${
            config.compact
              ? 'grid-cols-1 lg:grid-cols-12'
              : visibleJobs.length === 2
                ? 'grid-cols-1 md:grid-cols-2'
                : 'grid-cols-1 md:grid-cols-3'
          }`}
        >
          {visibleJobs.map((job) => (
            <article
              key={job.title}
              className={`overflow-hidden border ${r.card} ${config.cardSurface} ${
                config.compact ? 'lg:col-span-7' : ''
              }`}
            >
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src={job.image}
                  alt={job.alt}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-5">
                <p className={`text-xs font-bold ${config.accentText}`}>{job.location}</p>
                <h3 className="mt-1 text-lg font-bold leading-snug">{job.title}</h3>
                <p className={`mt-2 text-[15px] leading-relaxed ${mutedText}`}>{job.detail}</p>
              </div>
            </article>
          ))}

          {config.compact && (
            <div className={`flex flex-col justify-between gap-5 border p-5 sm:p-6 lg:col-span-5 ${r.card} ${config.cardSurface}`}>
              <div>
                <h3 className="text-lg font-bold leading-snug">{config.beforeAfter.title}</h3>
                <div className="mt-4 space-y-3">
                  <div className={`border p-3.5 ${r.card} ${subtleBorder} ${beforeBg}`}>
                    <p className={`text-xs font-bold uppercase tracking-wider ${mutedText}`}>Sebelum</p>
                    <p className="mt-1 text-[15px] leading-relaxed">{config.beforeAfter.before}</p>
                  </div>
                  <div className={`border p-3.5 ${r.card} ${subtleBorder} ${afterBg}`}>
                    <p className={`flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider ${config.accentText}`}>
                      <CheckCircle size={15} weight="fill" aria-hidden="true" />
                      Sesudah
                    </p>
                    <p className="mt-1 text-[15px] leading-relaxed">{config.beforeAfter.after}</p>
                  </div>
                </div>
                <p className={`mt-3 text-sm font-semibold ${config.accentText}`}>{config.beforeAfter.result}</p>
              </div>

              {visibleReviews[0] && (
                <figure className={`border-t pt-4 ${subtleBorder}`}>
                  <div className={`flex items-center gap-1 ${config.accentText}`} aria-label="Rating 5 dari 5">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star key={idx} size={16} weight="fill" aria-hidden="true" />
                    ))}
                  </div>
                  <blockquote className="mt-2 text-[15px] leading-relaxed">
                    “{visibleReviews[0].quote}”
                  </blockquote>
                  <figcaption className={`mt-2 text-sm font-semibold ${mutedText}`}>
                    {visibleReviews[0].name}, {visibleReviews[0].role}
                  </figcaption>
                </figure>
              )}
            </div>
          )}
        </div>

        {/* 2. Before & After + 3. Ulasan Bernama (Full mode) */}
        {!config.compact && (
          <div className="mt-6 grid gap-5 lg:grid-cols-12">
            <div className={`border p-5 sm:p-6 lg:col-span-6 ${r.card} ${config.cardSurface}`}>
              <h3 className="text-xl font-bold leading-snug">{config.beforeAfter.title}</h3>
              <div className="mt-4 grid gap-3.5 sm:grid-cols-2">
                <div className={`border p-4 ${r.card} ${subtleBorder} ${beforeBg}`}>
                  <p className={`text-xs font-bold uppercase tracking-wider ${mutedText}`}>Sebelum</p>
                  <p className="mt-1.5 text-[15px] leading-relaxed">{config.beforeAfter.before}</p>
                </div>
                <div className={`border p-4 ${r.card} ${subtleBorder} ${afterBg}`}>
                  <p className={`flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider ${config.accentText}`}>
                    <CheckCircle size={16} weight="fill" aria-hidden="true" />
                    Sesudah
                  </p>
                  <p className="mt-1.5 text-[15px] leading-relaxed">{config.beforeAfter.after}</p>
                </div>
              </div>
              <p className={`mt-4 flex items-center gap-2 text-[15px] font-semibold ${config.accentText}`}>
                <ArrowRight size={16} weight="bold" aria-hidden="true" className="shrink-0" />
                <span>{config.beforeAfter.result}</span>
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
              {visibleReviews.map((review) => (
                <figure
                  key={review.name}
                  className={`flex flex-col justify-between border p-5 ${r.card} ${config.cardSurface}`}
                >
                  <div>
                    <div className={`flex items-center gap-1 ${config.accentText}`} aria-label="Rating 5 dari 5">
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star key={idx} size={16} weight="fill" aria-hidden="true" />
                      ))}
                    </div>
                    <blockquote className="mt-3 text-[15px] leading-relaxed">
                      “{review.quote}”
                    </blockquote>
                  </div>
                  <figcaption className={`mt-4 border-t pt-3 text-sm ${subtleBorder}`}>
                    <span className="block font-bold">{review.name}</span>
                    <span className={mutedText}>{review.role}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}

        {/* Thumb-Ready Action Bar */}
        <div className="mt-7 grid grid-cols-1 gap-3 sm:flex sm:flex-wrap sm:items-center">
          <a
            href={telHref}
            className={`inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap px-6 text-base font-bold transition-base active:scale-[0.98] ${r.btn} ${config.primaryBtn}`}
          >
            <PhoneCall size={20} weight="fill" aria-hidden="true" />
            <span>Telepon Langsung Sekarang</span>
          </a>
          <WhatsAppLink
            previewOnEmpty
            message={config.waMessage}
            className={`inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap px-6 text-base font-bold transition-base active:scale-[0.98] ${r.btn} ${config.secondaryBtn}`}
          >
            <WhatsappLogo size={20} weight="fill" aria-hidden="true" />
            <span>Tanya &amp; Kirim Detail via WhatsApp</span>
          </WhatsAppLink>
        </div>
      </div>
    </section>
  );
}
