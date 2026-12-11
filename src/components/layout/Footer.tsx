import { Link } from 'react-router-dom';
import { navLinks, siteConfig, waMessages } from '../../config/site';
import { portfolioItems } from '../../data/portfolio';
import { Container } from '../ui/Container';
import { WhatsAppLink } from '../ui/WhatsAppLink';
import { Logo } from './Navbar';

const linkClass = 'text-white/70 transition-base hover:text-white';

export function Footer() {
  return (
    <footer className="bg-forest pb-[env(safe-area-inset-bottom)] text-white">
      <Container className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="space-y-4">
          <Logo light />
          <p className="max-w-xs text-[15px] leading-relaxed text-white/75">
            {siteConfig.brandMessage} Studio pengembangan website bisnis oleh {siteConfig.owner}.
          </p>
          <p className="text-xs font-semibold tracking-wide text-lime/90">{siteConfig.tagline}</p>
        </div>

        <nav aria-label="Navigasi footer">
          <h2 className="text-sm font-semibold text-white">Navigasi</h2>
          <ul className="mt-4 space-y-3 text-[15px]">
            {navLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className={linkClass}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-semibold text-white">Contoh Website</h2>
          <ul className="mt-4 space-y-3 text-[15px]">
            {portfolioItems.map((p) => (
              <li key={p.slug}>
                <Link to={p.demoPath} className={linkClass}>
                  {p.category}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div id="kontak">
          <h2 className="text-sm font-semibold text-white">Kontak</h2>
          <ul className="mt-4 space-y-3 text-[15px]">
            <li className="text-white/70">{siteConfig.owner}</li>
            <li>
              <WhatsAppLink message={waMessages.general} className={`${linkClass} disabled:opacity-60`}>
                Chat WhatsApp Resmi
              </WhatsAppLink>
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-2 py-6 text-sm text-white/55 sm:flex-row sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.name} · Studio Pengembangan Website Bisnis.
          </p>
          <p>Contoh website adalah konsep demo; daftar proyek merupakan karya Muhammad Aga Putra.</p>
        </Container>
      </div>
    </footer>
  );
}
