import { Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { navLinks, siteConfig, waMessages } from '../../config/site';
import { useDisclosure } from '../../hooks/useDisclosure';
import { Container } from '../ui/Container';
import { WhatsAppLink } from '../ui/WhatsAppLink';
import { btn } from '../ui/button';

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span
      className={`font-display flex shrink-0 items-center whitespace-nowrap text-[17px] font-bold tracking-tight ${
        light ? 'text-white' : 'text-ink'
      }`}
    >
      {siteConfig.name}
    </span>
  );
}

export function Navbar() {
  const menu = useDisclosure();

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-[#79c2cf]/18 bg-[#06181e]/92 text-white backdrop-blur-md">
      <div
        className="scroll-progress-ribbon pointer-events-none absolute inset-x-0 top-0 h-[3px] origin-left bg-gradient-to-r from-[#166073] via-[#e7c37e] to-[#9a631f]"
        aria-hidden="true"
      />

      <Container className="flex h-16 items-center justify-between gap-4 lg:h-[72px]">
        <Link to="/" onClick={menu.close}>
          <Logo light />
        </Link>

        <nav aria-label="Navigasi utama" className="hidden lg:block">
          <ul className="flex items-center gap-6 whitespace-nowrap text-xs font-semibold uppercase tracking-[0.09em] text-white/85 xl:gap-8">
            {navLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="transition-base hover:text-[#e7c37e]">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <WhatsAppLink
              message={waMessages.general}
              className="inline-flex min-h-10 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-white px-4 text-xs font-semibold text-[#071b22] shadow-soft transition-base hover:bg-[#e7c37e] active:scale-[0.98]"
            >
              <img
                src="/icons/brands/whatsapp-dark.svg"
                alt=""
                width={15}
                height={15}
                aria-hidden="true"
                className="size-3.5"
              />
              Konsultasi WA
            </WhatsAppLink>
          </div>
          <button
            type="button"
            onClick={menu.toggle}
            aria-expanded={menu.open}
            aria-controls="mobile-menu"
            aria-label={menu.open ? 'Tutup menu' : 'Buka menu'}
            className="grid size-10 place-items-center rounded-full border border-[#79c2cf]/25 bg-[#0a252e]/70 text-white transition-base hover:bg-white/10 lg:hidden"
          >
            {menu.open ? <X className="size-5" /> : <Menu className="size-5" />}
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
                    onClick={menu.close}
                    className="flex min-h-13 items-center text-base font-semibold text-white/90 hover:text-[#e7c37e]"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <WhatsAppLink message={waMessages.general} className={btn('lime', 'mt-4 w-full text-sm font-bold')}>
            <img
              src="/icons/brands/whatsapp-dark.svg"
              alt=""
              width={16}
              height={16}
              aria-hidden="true"
              className="size-4"
            />
            Konsultasi WhatsApp
          </WhatsAppLink>
        </Container>
      </div>
    </header>
  );
}
