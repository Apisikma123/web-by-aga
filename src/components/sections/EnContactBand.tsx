import { ArrowRight, ArrowUpRight, InstagramLogo, WhatsappLogo } from '@phosphor-icons/react';
import { Link } from 'react-router-dom';
import { hasWhatsAppConfigured } from '../../config/site';
import { enSite, enWaMessages } from '../../data/en/site';
import { Container } from '../ui/Container';
import { Icon3DBadge } from '../ui/Icon3DBadge';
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
  heading = 'Start a project inquiry on WhatsApp.',
  summary = 'Prepare a structured scope brief tailored for WhatsApp handoff, or open a direct WhatsApp or Instagram chat with the developer.',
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
            <Icon3DBadge icon={WhatsappLogo} tone="champagne" size="md" className="mb-4" />
            <h2 className="font-display text-balance text-2xl font-bold leading-[1.1] tracking-[-0.025em] text-white sm:text-4xl">
              {heading}
            </h2>
            <p className="mt-3 max-w-[58ch] text-sm leading-relaxed text-white/85 sm:text-[15px]">
              {summary}
            </p>
            <p className="mt-4 text-xs leading-relaxed text-white/75">
              Direct communication with {enSite.developer} · {enSite.baseLocation}.
            </p>
          </div>

          <div className="flex flex-col gap-3 lg:col-span-5">
            <Link
              to={inquiryTo}
              className={btn('lime', 'min-h-12 w-full justify-between px-6 text-sm font-bold')}
            >
              <span>Prepare WhatsApp Brief</span>
              <ArrowRight size={16} weight="bold" aria-hidden="true" />
            </Link>

            {waReady && (
              <WhatsAppLink
                message={waMessage}
                trackLabel="EN Contact Band Direct WhatsApp"
                className={btn('outlineLight', 'min-h-12 w-full justify-between px-6 text-sm font-semibold')}
              >
                <span className="inline-flex items-center gap-2.5">
                  <img
                    src="/icons/brands/whatsapp-white.svg"
                    alt=""
                    width={18}
                    height={18}
                    aria-hidden="true"
                    className="size-[18px] shrink-0"
                  />
                  Continue to WhatsApp
                </span>
                <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
              </WhatsAppLink>
            )}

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
          </div>
        </div>
      </Container>
    </section>
  );
}
