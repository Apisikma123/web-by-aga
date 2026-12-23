import { ArrowRight, ArrowUpRight, InstagramLogo, WhatsappLogo } from '@phosphor-icons/react';
import { Link } from 'react-router-dom';
import { hasWhatsAppConfigured } from '../../config/site';
import { enSite, enWaMessages } from '../../data/en/site';
import { Container } from '../ui/Container';
import { WhatsAppLink } from '../ui/WhatsAppLink';
import { btn } from '../ui/button';

interface EnContactBandProps {
  readonly id?: string;
  readonly heading?: string;
  readonly summary?: string;
  readonly serviceSlug?: string;
  readonly waMessage?: string;
}

export function EnContactBand({
  id = 'contact',
  heading = 'Start a project inquiry with the developer.',
  summary = 'Prepare a structured brief via our Project Brief Builder, or reach out through Instagram DM or optional WhatsApp to discuss technical scope.',
  serviceSlug,
  waMessage = enWaMessages.general,
}: EnContactBandProps) {
  const inquiryTo = serviceSlug ? `/en/inquiry?service=${serviceSlug}` : '/en/inquiry';
  const waReady = hasWhatsAppConfigured();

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
              Direct work with {enSite.founder}. Based in {enSite.baseLocation}. WhatsApp is optional alongside the local Project Brief Builder and Instagram DM.
            </p>
          </div>

          <div className="flex flex-col gap-3 lg:col-span-5">
            <Link
              to={inquiryTo}
              className={btn('lime', 'min-h-12 w-full justify-between px-6 text-sm font-bold')}
            >
              <span>Request a Project Quote</span>
              <ArrowRight size={16} weight="bold" aria-hidden="true" />
            </Link>

            <a
              href={enSite.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={btn('outlineLight', 'min-h-12 w-full justify-between px-6 text-sm font-semibold')}
            >
              <span className="inline-flex items-center gap-2.5">
                <InstagramLogo size={18} weight="bold" aria-hidden="true" />
                Message on Instagram
              </span>
              <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
            </a>

            {waReady && (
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
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
