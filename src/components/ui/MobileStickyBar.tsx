import { ArrowRight, WhatsappLogo } from '@phosphor-icons/react';
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { hasWhatsAppConfigured, waMessages } from '../../config/site';
import { enWaMessages } from '../../data/en/site';
import { getAnalyticsConsentState, trackEvent } from '../../lib/analytics';
import { WhatsAppLink } from './WhatsAppLink';

interface MobileStickyBarProps {
  readonly lang: 'id' | 'en';
}

function resolveIdContextMessage(pathname: string): string {
  if (pathname.startsWith('/jasa-website-company-profile')) return waMessages.contractor;
  if (pathname.startsWith('/jasa-website-katalog-produk')) return waMessages.supplier;
  if (pathname.startsWith('/jasa-landing-page')) return waMessages.technical;
  if (pathname.startsWith('/harga-pembuatan-website')) return waMessages.pricing;
  return waMessages.general;
}

export function MobileStickyBar({ lang }: MobileStickyBarProps) {
  const { pathname } = useLocation();
  const cleanPath = pathname.replace(/\/+$/, '') || '/';
  const [consentOpen, setConsentOpen] = useState(false);

  useEffect(() => {
    const sync = () => setConsentOpen(getAnalyticsConsentState() === 'unset');
    const onOpen = () => setConsentOpen(true);
    sync();
    window.addEventListener('wba:consent-change', sync);
    window.addEventListener('wba:open-consent', onOpen);
    return () => {
      window.removeEventListener('wba:consent-change', sync);
      window.removeEventListener('wba:open-consent', onOpen);
    };
  }, []);

  // Hide on inquiry pages (form CTA anchors view) or while ConsentBanner is open on mobile
  if (cleanPath === '/id/inquiry' || cleanPath === '/en/inquiry' || consentOpen) {
    return null;
  }

  const waReady = hasWhatsAppConfigured();

  if (lang === 'en') {
    return (
      <div
        data-mobile-sticky-bar="en"
        role="region"
        aria-label="Quick contact actions"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-[#79c2cf]/25 bg-[#06181e]/96 px-3 pb-[calc(0.625rem+env(safe-area-inset-bottom))] pt-2.5 text-white shadow-float backdrop-blur-md lg:hidden"
      >
        <div className="mx-auto flex max-w-lg items-center gap-2.5">
          <Link
            to="/en/inquiry"
            onClick={() =>
              trackEvent('primary_cta_click', {
                label: 'Mobile Sticky Request Quote',
                location: 'en-mobile-sticky-bar',
              })
            }
            className="inline-flex min-h-12 flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[#e7c37e] px-4 text-xs font-bold text-[#06181e] transition-base active:scale-[0.98]"
          >
            <span>Request a Project Quote</span>
            <ArrowRight size={15} weight="bold" aria-hidden="true" />
          </Link>
          {waReady && (
            <WhatsAppLink
              message={enWaMessages.general}
              trackLabel="EN Mobile Sticky WhatsApp"
              trackLocation="en-mobile-sticky-bar"
              className="inline-flex min-h-12 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-white/25 bg-white/10 px-4 text-xs font-semibold text-white transition-base hover:border-[#e7c37e] active:scale-[0.98]"
            >
              <WhatsappLogo size={17} weight="fill" aria-hidden="true" className="shrink-0 text-[#e7c37e]" />
              <span>WhatsApp</span>
            </WhatsAppLink>
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      data-mobile-sticky-bar="id"
      role="region"
      aria-label="Aksi kontak cepat WhatsApp"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[#79c2cf]/25 bg-[#06181e]/96 px-3 pb-[calc(0.625rem+env(safe-area-inset-bottom))] pt-2.5 text-white shadow-float backdrop-blur-md lg:hidden"
    >
      <div className="mx-auto flex max-w-lg items-center gap-2.5">
        <WhatsAppLink
          message={resolveIdContextMessage(cleanPath)}
          trackLabel="ID Mobile Sticky WhatsApp"
          trackLocation="id-mobile-sticky-bar"
          className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#e7c37e] px-4 text-sm font-bold text-[#06181e] transition-base active:scale-[0.98]"
        >
          <WhatsappLogo size={18} weight="fill" aria-hidden="true" className="shrink-0" />
          <span>Konsultasi via WhatsApp</span>
        </WhatsAppLink>
        <Link
          to="/harga-pembuatan-website"
          onClick={() =>
            trackEvent('primary_cta_click', {
              label: 'Mobile Sticky Cek Harga',
              location: 'id-mobile-sticky-bar',
            })
          }
          className="inline-flex min-h-12 shrink-0 items-center justify-center whitespace-nowrap rounded-full border border-white/25 bg-white/10 px-4 text-xs font-semibold text-white transition-base hover:border-[#e7c37e] active:scale-[0.98]"
        >
          Harga
        </Link>
      </div>
    </div>
  );
}
