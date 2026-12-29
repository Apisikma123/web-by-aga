import { useEffect } from 'react';
import { InstagramLogo, MapPin, List, WhatsappLogo, X } from '@phosphor-icons/react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { hasWhatsAppConfigured, PUBLIC_LEGAL_PAGES_ENABLED } from '../../config/site';
import { enNavLinks, enSite, enWaMessages } from '../../data/en/site';
import { enServices } from '../../data/en/services';
import { useDisclosure } from '../../hooks/useDisclosure';
import { GoogleReviewRequestCard } from '../ui/BusinessQrCard';
import { Container } from '../ui/Container';
import { ConsentBanner } from '../ui/ConsentBanner';
import { LanguageSwitcher } from '../ui/LanguageSwitcher';
import { WhatsAppLink } from '../ui/WhatsAppLink';
import { openConsentPreferences } from '../../lib/analytics';
import { Logo } from './Navbar';

export function EnLayout() {
  const menu = useDisclosure();
  const { pathname } = useLocation();
  const cleanPath = pathname.replace(/\/+$/, '') || '/';

  useEffect(() => {
    menu.close();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return (
    <div className="relative flex min-h-[100dvh] flex-col bg-paper text-ink">
      <a
        href="#main-content"
        className="fixed left-4 top-3 z-50 -translate-y-20 rounded-full bg-forest px-4 py-2 text-sm font-semibold text-white focus:translate-y-0 focus:outline-2 focus:outline-offset-2 focus:outline-[#e7c37e]"
      >
        Skip to content
      </a>

      <header className="fixed inset-x-0 top-0 z-40 border-b border-[#79c2cf]/18 bg-[#06181e]/92 pt-[env(safe-area-inset-top)] text-white backdrop-blur-md">
        <Container className="flex h-16 items-center justify-between gap-3 lg:h-[72px]">
          <Link to="/" aria-label="Web by Aga international home">
            <Logo light />
          </Link>

          <nav aria-label="Primary navigation" className="hidden lg:block">
            <ul className="flex items-center gap-1 text-xs font-semibold tracking-wide text-white/85 xl:gap-1.5">
              {enNavLinks.map((item) => {
                const isActive =
                  item.to === '/'
                    ? cleanPath === '/'
                    : cleanPath === item.to || cleanPath.startsWith(`${item.to}/`);
                return (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      aria-current={isActive ? 'page' : undefined}
                      className={`inline-flex min-h-10 items-center whitespace-nowrap rounded-full px-3 transition-base xl:px-3.5 ${
                        isActive
                          ? 'bg-white/12 text-[#e7c37e]'
                          : 'hover:bg-white/8 hover:text-[#e7c37e]'
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2.5">
            <LanguageSwitcher dark compact />

            <Link
              to="/en/inquiry"
              className="hidden min-h-11 items-center justify-center whitespace-nowrap rounded-full bg-[#e7c37e] px-5 text-xs font-bold text-[#06181e] transition-base hover:bg-[#f0d195] active:scale-[0.98] sm:inline-flex"
            >
              Request a Project Quote
            </Link>

            <button
              type="button"
              onClick={menu.toggle}
              aria-expanded={menu.open}
              aria-controls="en-mobile-menu"
              aria-label={menu.open ? 'Close menu' : 'Open menu'}
              className="grid size-11 place-items-center rounded-full border border-[#79c2cf]/28 bg-[#0a252e]/80 text-white transition-base hover:bg-white/10 lg:hidden"
            >
              {menu.open ? <X size={20} weight="bold" aria-hidden="true" /> : <List size={20} weight="bold" aria-hidden="true" />}
            </button>
          </div>
        </Container>

        <div
          id="en-mobile-menu"
          hidden={!menu.open}
          className="absolute inset-x-0 top-full border-b border-[#79c2cf]/20 bg-[#06181e] shadow-float lg:hidden"
        >
          <Container className="pb-6 pt-3">
            <nav aria-label="Mobile navigation">
              <ul className="divide-y divide-[#79c2cf]/15">
                {enNavLinks.map((item) => {
                  const isActive =
                    item.to === '/'
                      ? cleanPath === '/'
                      : cleanPath === item.to || cleanPath.startsWith(`${item.to}/`);
                  return (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        onClick={menu.close}
                        aria-current={isActive ? 'page' : undefined}
                        className={`flex min-h-12 items-center text-sm font-semibold transition-base ${
                          isActive ? 'text-[#e7c37e]' : 'text-white/90 hover:text-[#e7c37e]'
                        }`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="mt-4 space-y-2 border-t border-[#79c2cf]/15 pt-4">
              <span className="block text-xs font-semibold text-white/75">Market &amp; Currency (Separate Offers)</span>
              <LanguageSwitcher dark onSwitch={menu.close} />
            </div>

            <div className="mt-4 flex flex-col gap-3">
              <Link
                to="/en/inquiry"
                onClick={menu.close}
                className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[#e7c37e] px-6 text-sm font-bold text-[#06181e] transition-base hover:bg-[#f0d195]"
              >
                Request a Project Quote
              </Link>
            </div>
          </Container>
        </div>
      </header>

      <main id="main-content" className="flex-1">
        <Outlet />
      </main>

      <footer className="bg-[#06181e] pb-[env(safe-area-inset-bottom)] text-white">
        <Container className="grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-4">
            <Logo light />
            <p className="max-w-sm text-sm leading-relaxed text-white/80">
              {enSite.positioning} I work directly with business owners remotely for regional and international builds.
            </p>
            <div className="pt-1">
              <LanguageSwitcher dark />
            </div>
          </div>

          <nav aria-label="Services" className="lg:col-span-3">
            <p className="text-sm font-semibold text-white">Services</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/en/services" className="text-white/75 transition-base hover:text-[#e7c37e]">
                  All 10 Solution Categories
                </Link>
              </li>
              {enServices.map((service) => (
                <li key={service.slug}>
                  <Link to={service.path} className="text-white/75 transition-base hover:text-[#e7c37e]">
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Trust and Conversion" className="lg:col-span-2">
            <p className="text-sm font-semibold text-white">Studio</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/en/work" className="text-white/75 transition-base hover:text-[#e7c37e]">
                  Portfolio &amp; Demos
                </Link>
              </li>
              <li>
                <Link to="/en/pricing" className="text-white/75 transition-base hover:text-[#e7c37e]">
                  Scope &amp; Pricing
                </Link>
              </li>
              <li>
                <Link to="/en/process" className="text-white/75 transition-base hover:text-[#e7c37e]">
                  Process &amp; Warranty
                </Link>
              </li>
              <li>
                <Link to="/en/about" className="text-white/75 transition-base hover:text-[#e7c37e]">
                  About Studio
                </Link>
              </li>
              <li>
                <Link to="/en/inquiry" className="text-white/75 transition-base hover:text-[#e7c37e]">
                  Request a Project Quote
                </Link>
              </li>
              {PUBLIC_LEGAL_PAGES_ENABLED && (
                <>
                  <li>
                    <Link to="/en/terms" className="text-white/75 transition-base hover:text-[#e7c37e]">
                      Terms of Service
                    </Link>
                  </li>
                  <li>
                    <Link to="/en/privacy" className="text-white/75 transition-base hover:text-[#e7c37e]">
                      Privacy Notice
                    </Link>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={openConsentPreferences}
                      className="text-left text-white/75 transition-base hover:text-[#e7c37e]"
                    >
                      Privacy Choices
                    </button>
                  </li>
                </>
              )}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <p className="text-sm font-semibold text-white">Verified Channels</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {hasWhatsAppConfigured() && (
                <li>
                  <WhatsAppLink
                    message={enWaMessages.general}
                    trackLabel="EN Footer WhatsApp"
                    className="inline-flex items-center gap-2 text-white/75 transition-base hover:text-[#e7c37e]"
                  >
                    <WhatsappLogo size={16} weight="fill" aria-hidden="true" className="shrink-0 text-[#e7c37e]" />
                    <span>WhatsApp Chat</span>
                  </WhatsAppLink>
                </li>
              )}
              <li>
                <a
                  href={enSite.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-white/75 transition-base hover:text-[#e7c37e]"
                >
                  <InstagramLogo size={16} weight="bold" className="shrink-0 text-[#e7c37e]" aria-hidden="true" />
                  <span>Instagram (@website_by_aga)</span>
                </a>
              </li>
              <li>
                <a
                  href={enSite.googleBusinessUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-white/75 transition-base hover:text-[#e7c37e]"
                >
                  <MapPin size={16} weight="bold" className="shrink-0 text-[#e7c37e]" aria-hidden="true" />
                  <span>Google Business Profile</span>
                </a>
              </li>
              <li>
                <a
                  href={enSite.portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/75 transition-base hover:text-[#e7c37e]"
                >
                  Developer Portfolio
                </a>
              </li>
              <li>
                <Link to="/id" hrefLang="id-ID" className="text-white/75 transition-base hover:text-[#e7c37e]">
                  Indonesia — Paket UMKM (IDR)
                </Link>
              </li>
            </ul>
          </div>
        </Container>

        <Container className="pb-10">
          <GoogleReviewRequestCard
            businessName={enSite.brand}
            reviewUrl={enSite.googleReviewUrl}
            lang="en"
            tone="dark"
            location="en-footer-review"
          />
        </Container>

        <div className="border-t border-white/10">
          <Container className="flex flex-col gap-3 py-6 text-xs text-white/70 sm:flex-row sm:items-center sm:justify-between">
            <p>
              &copy; {new Date().getFullYear()} {enSite.brand}. Independent web studio operated by {enSite.developer}.
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              {PUBLIC_LEGAL_PAGES_ENABLED && (
                <>
                  <Link to="/en/terms" className="font-semibold text-white/85 underline decoration-white/30 transition-base hover:text-[#e7c37e]">
                    Terms of Service
                  </Link>
                  <Link to="/en/privacy" className="font-semibold text-white/85 underline decoration-white/30 transition-base hover:text-[#e7c37e]">
                    Privacy Notice
                  </Link>
                  <button
                    type="button"
                    onClick={openConsentPreferences}
                    className="font-semibold text-white/85 underline decoration-white/30 transition-base hover:text-[#e7c37e]"
                  >
                    Privacy Choices
                  </button>
                </>
              )}
              <span>Commercial clients, institutional work &amp; concept demos separated.</span>
            </div>
          </Container>
        </div>
      </footer>
      <ConsentBanner lang="en" />
    </div>
  );
}
