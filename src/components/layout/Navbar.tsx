import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { List, X } from '@phosphor-icons/react';
import { Link, useLocation } from 'react-router-dom';
import { navLinks, siteConfig, waMessages } from '../../config/site';
import { useDisclosure } from '../../hooks/useDisclosure';
import { Container } from '../ui/Container';
import { LanguageSwitcher } from '../ui/LanguageSwitcher';
import { WhatsAppLink } from '../ui/WhatsAppLink';
import { btn } from '../ui/button';

export function BrandMark({ light = true, className = 'h-5 w-auto' }: { light?: boolean; className?: string }) {
  return (
    <svg viewBox="4 3 56 38" fill="none" aria-hidden="true" className={className}>
      <path
        d="M20.5 10.5L8.5 22L20.5 33.5"
        stroke={light ? '#faf9f6' : '#0a343f'}
        strokeWidth="4.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M43.5 10.5L55.5 22L43.5 33.5"
        stroke={light ? '#faf9f6' : '#0a343f'}
        strokeWidth="4.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M36 6.5L28 37.5"
        stroke={light ? '#e7c37e' : '#8d5818'}
        strokeWidth="4.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span
      className={`font-display inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-[17px] font-bold tracking-tight ${
        light ? 'text-white' : 'text-ink'
      }`}
    >
      <BrandMark light={light} className="h-[20px] w-auto" />
      <span>{siteConfig.name}</span>
    </span>
  );
}

export function Navbar() {
  const menu = useDisclosure();
  const location = useLocation();
  const ribbonRef = useRef<HTMLDivElement>(null);
  const [activeTo, setActiveTo] = useState<string>('/id');

  const handleNavClick = (to: string, e: MouseEvent<HTMLAnchorElement>) => {
    setActiveTo(to);
    menu.close();
    if (location.pathname !== '/id') return;
    if (to === '/id') {
      e.preventDefault();
      window.history.pushState(null, '', '/id');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const hashIdx = to.indexOf('#');
    if (hashIdx === -1) return;
    const id = to.slice(hashIdx + 1);
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    window.history.pushState(null, '', `/id#${id}`);
    window.requestAnimationFrame(() => {
      const header = document.querySelector('header');
      const offset = header ? header.getBoundingClientRect().height : window.innerWidth >= 1024 ? 72 : 64;
      const top = Math.max(0, Math.round(target.getBoundingClientRect().top + window.scrollY - offset));
      window.scrollTo({ top, behavior: 'smooth' });
    });
  };

  useEffect(() => {
    const el = ribbonRef.current;
    if (!el) return;
    let raf = 0;
    const sync = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      el.style.transform = `scaleX(${p})`;
      if (window.scrollY < 180) setActiveTo('/id');
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(sync);
    };
    sync();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    if (location.pathname !== '/id') {
      setActiveTo(location.pathname.startsWith('/panduan') ? '/panduan' : location.pathname);
    }
  }, [location.pathname]);

  useEffect(() => {
    const ids = navLinks
      .map((l) => (l.to.includes('#') ? l.to.split('#')[1] : undefined))
      .filter((id): id is string => Boolean(id));
    const targets = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (targets.length === 0 || typeof IntersectionObserver === 'undefined') return;

    const obs = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((e) => e.isIntersecting);
        if (hit?.target.id) {
          setActiveTo(`/id#${hit.target.id}`);
        }
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
    );
    targets.forEach((t) => obs.observe(t));
    return () => obs.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-[#79c2cf]/18 bg-[#06181e]/85 pt-[env(safe-area-inset-top)] text-white backdrop-blur-xl backdrop-saturate-150">
      <div
        ref={ribbonRef}
        className="scroll-progress-ribbon pointer-events-none absolute inset-x-0 top-0 h-[3px] origin-left bg-gradient-to-r from-[#166073] via-[#e7c37e] to-[#9a631f] will-change-transform"
        style={{ transform: 'scaleX(0)' }}
        aria-hidden="true"
      />

      <Container className="flex h-16 items-center justify-between gap-3 lg:h-[72px]">
        <Link to="/id" onClick={(e) => handleNavClick('/id', e)}>
          <Logo light />
        </Link>

        <nav aria-label="Navigasi utama" className="hidden lg:block">
          <ul className="flex items-center gap-0.5 whitespace-nowrap text-[10.5px] font-semibold uppercase tracking-[0.04em] text-white/80 xl:gap-1.5 xl:text-xs xl:tracking-[0.07em]">
            {navLinks.map((l) => {
              const isActive =
                location.pathname === '/id'
                  ? activeTo === l.to
                  : l.to === location.pathname || (l.to === '/panduan' && location.pathname.startsWith('/panduan'));
              return (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    onClick={(e) => handleNavClick(l.to, e)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`inline-flex min-h-8 items-center rounded-full px-2 transition-colors duration-150 xl:px-3 ${
                      isActive
                        ? 'bg-white/12 text-[#e7c37e]'
                        : 'hover:bg-white/6 hover:text-[#e7c37e]'
                    }`}
                  >
                    {l.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher dark compact />
          <div className="hidden sm:block">
            <WhatsAppLink
              message={waMessages.general}
              trackLabel="ID Navbar Konsultasi WA"
              className="inline-flex min-h-10 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-white px-3.5 text-xs font-semibold text-[#071b22] shadow-soft transition-base hover:bg-[#e7c37e] active:scale-[0.98] xl:px-4"
            >
              <img
                src="/icons/brands/whatsapp-dark.svg"
                alt=""
                width={15}
                height={15}
                aria-hidden="true"
                className="size-3.5"
              />
              <span className="xl:hidden">WhatsApp</span>
              <span className="hidden xl:inline">Konsultasi WhatsApp</span>
            </WhatsAppLink>
          </div>
          <button
            type="button"
            onClick={menu.toggle}
            aria-expanded={menu.open}
            aria-controls="mobile-menu"
            aria-label={menu.open ? 'Tutup menu' : 'Buka menu'}
            className="grid size-11 place-items-center rounded-full border border-[#79c2cf]/25 bg-[#0a252e]/70 text-white transition-base hover:bg-white/10 lg:hidden"
          >
            {menu.open ? <X className="size-5" /> : <List className="size-5" />}
          </button>
        </div>
      </Container>

      <div
        id="mobile-menu"
        hidden={!menu.open}
        className="absolute inset-x-0 top-full border-b border-[#79c2cf]/20 bg-[#06181e]/98 shadow-soft lg:hidden"
      >
        <Container className="pb-6 pt-2">
          <nav aria-label="Navigasi mobile">
            <ul className="divide-y divide-[#79c2cf]/15">
              {navLinks.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    onClick={(e) => handleNavClick(l.to, e)}
                    className={`flex min-h-11 items-center text-sm font-semibold transition-base ${
                      activeTo === l.to ? 'text-[#e7c37e]' : 'text-white/90 hover:text-[#e7c37e]'
                    }`}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#79c2cf]/15 pt-4">
            <span className="text-xs font-semibold text-white/75">Bahasa / Language</span>
            <LanguageSwitcher dark onSwitch={menu.close} />
          </div>
          <WhatsAppLink
            message={waMessages.general}
            trackLabel="ID Mobile Drawer Konsultasi WA"
            className={btn('lime', 'mt-4 min-h-12 w-full text-sm font-bold')}
          >
            <img
              src="/icons/brands/whatsapp-dark.svg"
              alt=""
              width={16}
              height={16}
              aria-hidden="true"
              className="size-4"
            />
            Konsultasi via WhatsApp
          </WhatsAppLink>
        </Container>
      </div>
    </header>
  );
}
