import { ArrowUpRight, InstagramLogo, WhatsappLogo } from '@phosphor-icons/react';
import { enSite, enWaMessages } from '../../data/en/site';
import { Container } from '../ui/Container';
import { WhatsAppLink } from '../ui/WhatsAppLink';
import { btn } from '../ui/button';

interface EnContactBandProps {
  readonly id?: string;
  readonly heading?: string;
  readonly summary?: string;
  readonly waMessage?: string;
}

export function EnContactBand({
  id = 'contact',
  heading = 'Start a conversation with the developer.',
  summary = 'Reach out through your preferred channel to discuss scope, timeline, or technical fit. A dedicated web inquiry form for structured project briefs is planned for our next release.',
  waMessage = enWaMessages.general,
}: EnContactBandProps) {
  return (
    <section id={id} className="scroll-mt-20 border-t border-line bg-paper py-14 sm:py-20">
      <Container>
        <div className="grid gap-8 rounded-2xl border border-forest/15 bg-forest p-6 text-white sm:p-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 className="font-display text-balance text-2xl font-bold leading-[1.1] tracking-[-0.025em] text-white sm:text-4xl">
              {heading}
            </h2>
            <p className="mt-3 max-w-[58ch] text-sm leading-relaxed text-white/85 sm:text-[15px]">
              {summary}
            </p>
            <p className="mt-4 text-xs leading-relaxed text-white/75">
              Direct work with {enSite.founder}. Based in {enSite.baseLocation}. WhatsApp is optional; Instagram DM and developer profile links are equally available.
            </p>
          </div>

          <div className="flex flex-col gap-3 lg:col-span-5">
            <a
              href={enSite.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={btn('lime', 'min-h-12 w-full justify-between px-6 text-sm font-bold')}
            >
              <span className="inline-flex items-center gap-2.5">
                <InstagramLogo size={18} weight="bold" aria-hidden="true" />
                Message on Instagram
              </span>
              <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
            </a>

            <WhatsAppLink
              message={waMessage}
              trackLabel="EN Optional WhatsApp"
              className={btn('outlineLight', 'min-h-12 w-full justify-between px-6 text-sm font-semibold')}
            >
              <span className="inline-flex items-center gap-2.5">
                <WhatsappLogo size={18} weight="bold" aria-hidden="true" />
                Message on WhatsApp (Optional)
              </span>
              <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
            </WhatsAppLink>

            <a
              href={enSite.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-1.5 text-xs font-semibold text-[#e7c37e] underline decoration-[#e7c37e]/45 underline-offset-4 transition-base hover:text-white"
            >
              View Developer Portfolio (porto-aga.vercel.app)
              <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
