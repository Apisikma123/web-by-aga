import { ArrowRight, ArrowUpRight, CheckCircle } from '@phosphor-icons/react';
import { Link } from 'react-router-dom';
import { EnContactBand } from '../../components/sections/EnContactBand';
import { Breadcrumbs } from '../../components/ui/Breadcrumbs';
import { Container } from '../../components/ui/Container';
import { enServices } from '../../data/en/services';
import { getRouteSeo } from '../../data/seo';

export default function EnServicesPage() {
  const meta = getRouteSeo('/en/services');

  return (
    <div className="bg-paper text-ink">
      <section className="border-b border-white/10 bg-[#06181e] pb-14 pt-24 text-white sm:pb-18 sm:pt-28">
        <Container>
          <Breadcrumbs items={meta.breadcrumbs} dark />
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#e7c37e]">
            International Web Development Services
          </p>
          <h1 className="font-display mt-3 max-w-4xl text-balance text-3xl font-bold leading-[1.08] tracking-[-0.025em] text-white sm:text-5xl">
            Four web architectures built for industrial and commercial businesses.
          </h1>
          <p className="mt-4 max-w-[60ch] text-sm leading-relaxed text-white/85 sm:text-base">
            Each service track matches a specific operational model so you get clean structure, fast field performance, and maintainable code without paying for unnecessary complexity.
          </p>
        </Container>
      </section>

      <section className="border-b border-line bg-paper py-14 sm:py-20">
        <Container className="space-y-10">
          {enServices.map((service, index) => {
            const reversed = index % 2 === 1;
            return (
              <article
                key={service.slug}
                className="grid gap-8 overflow-hidden rounded-2xl border border-ink/14 bg-white p-5 shadow-soft sm:p-8 lg:grid-cols-12 lg:items-center"
              >
                <div className={`lg:col-span-5 ${reversed ? 'lg:order-2' : ''}`}>
                  <div className="overflow-hidden rounded-xl border border-line bg-mist">
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      width={1200}
                      height={750}
                      loading={index === 0 ? 'eager' : 'lazy'}
                      decoding="async"
                      className="aspect-[16/10] w-full object-cover object-top"
                    />
                  </div>
                  <p className="mt-2.5 text-xs text-ink-muted">{service.imageCaption}</p>
                </div>

                <div className={`lg:col-span-7 ${reversed ? 'lg:order-1' : ''}`}>
                  <span className="font-mono text-xs font-bold text-accent">
                    Track {service.number}
                  </span>
                  <h2 className="font-display mt-2 text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-[15px]">
                    {service.lead}
                  </p>

                  <ul className="mt-5 grid gap-2.5 border-t border-line pt-4 sm:grid-cols-2">
                    {service.idealSectors.map((sector) => (
                      <li key={sector.name} className="flex items-start gap-2 text-xs font-semibold text-ink">
                        <CheckCircle size={15} weight="fill" className="mt-0.5 shrink-0 text-forest" aria-hidden="true" />
                        <span>{sector.name}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    <Link
                      to={service.path}
                      className="inline-flex min-h-11 items-center gap-2 rounded-full bg-forest px-6 text-xs font-bold text-white transition-base hover:bg-forest-soft sm:text-sm"
                    >
                      Explore {service.shortTitle}
                      <ArrowRight size={15} weight="bold" aria-hidden="true" />
                    </Link>
                    <Link
                      to={`/en/inquiry?service=${service.slug}`}
                      className="inline-flex min-h-11 items-center gap-1.5 text-xs font-bold text-forest underline decoration-forest/35 hover:text-accent sm:text-sm"
                    >
                      Request a Project Quote
                      <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </Container>
      </section>

      <EnContactBand
        heading="Unsure which service architecture fits your operations?"
        summary="Tell us what your team sells, rents, or manages. We will recommend the simplest architecture that handles your real workflow."
      />
    </div>
  );
}
