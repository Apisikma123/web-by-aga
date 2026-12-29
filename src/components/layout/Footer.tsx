import { InstagramLogo, MapPin, WhatsappLogo } from '@phosphor-icons/react';
import { Link } from 'react-router-dom';
import { PUBLIC_LEGAL_PAGES_ENABLED, siteConfig, waMessages } from '../../config/site';
import { openConsentPreferences } from '../../lib/analytics';
import { guideArticles } from '../../data/guides';
import { GoogleReviewRequestCard } from '../ui/BusinessQrCard';
import { Container } from '../ui/Container';
import { LanguageSwitcher } from '../ui/LanguageSwitcher';
import { WhatsAppLink } from '../ui/WhatsAppLink';
import { Logo } from './Navbar';

const linkClass = 'text-white/75 transition-base hover:text-white';

const footerGuides = [
  guideArticles[0],
  guideArticles[5],
  guideArticles[1],
  guideArticles[2],
].filter((g): g is NonNullable<typeof g> => Boolean(g));

const serviceLinks = [
  { label: 'Beranda', to: '/id' },
  { label: 'Jasa Website UMKM', to: '/jasa-website-umkm' },
  { label: 'Jasa Website Company Profile', to: '/jasa-website-company-profile' },
  { label: 'Jasa Website Katalog Produk', to: '/jasa-website-katalog-produk' },
  { label: 'Jasa Landing Page Bisnis', to: '/jasa-landing-page' },
  { label: 'Harga Pembuatan Website', to: '/harga-pembuatan-website' },
  { label: 'Form Ringkasan Proyek', to: '/id/inquiry' },
  { label: 'Tentang Web by Aga', to: '/tentang' },
] as const;

export function Footer() {
  return (
    <footer className="bg-forest pb-[env(safe-area-inset-bottom)] text-white">
      <Container className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr_0.9fr]">
        <div className="space-y-4">
          <Logo light />
          <p className="max-w-xs text-[15px] leading-relaxed text-white/75">
            {siteConfig.brandMessage} Jasa pembuatan website UMKM dan bisnis di Indonesia oleh {siteConfig.owner}.
          </p>
          <p className="text-xs font-semibold tracking-wide text-lime/90">{siteConfig.tagline}</p>
          <div className="pt-1">
            <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-white/65">
              Pilih Pasar &amp; Mata Uang
            </p>
            <LanguageSwitcher dark />
          </div>
        </div>

        <nav aria-label="Layanan Web by Aga">
          <p className="text-sm font-semibold text-white">Layanan &amp; Halaman</p>
          <ul className="mt-4 space-y-2.5 text-[14px]">
            {serviceLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className={linkClass}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Panduan dan Demo Konsep">
          <p className="text-sm font-semibold text-white">Panduan &amp; Demo</p>
          <ul className="mt-4 space-y-2.5 text-[14px]">
            <li>
              <Link to="/panduan" className={linkClass}>
                Semua Panduan Website UMKM
              </Link>
            </li>
            {footerGuides.map((g) => (
              <li key={g.slug}>
                <Link to={`/panduan/${g.slug}`} className={linkClass}>
                  {g.title.split(':')[0]}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/id#contoh" className={linkClass}>
                21 Demo Konsep Usaha
              </Link>
            </li>
          </ul>
        </nav>

        <div id="kontak">
          <p className="text-sm font-semibold text-white">Kontak &amp; Ekosistem</p>
          <ul className="mt-4 space-y-2.5 text-[14px]">
            <li className="text-white/75">{siteConfig.owner}</li>
            <li>
              <WhatsAppLink
                message={waMessages.general}
                trackLabel="Footer Diskusikan Proyek"
                className={`inline-flex items-center gap-2 ${linkClass}`}
              >
                <WhatsappLogo size={16} weight="fill" aria-hidden="true" className="shrink-0 text-[#e7c37e]" />
                <span>Diskusikan Proyek (WhatsApp)</span>
              </WhatsAppLink>
            </li>
            <li>
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 ${linkClass}`}
              >
                <InstagramLogo className="size-4 shrink-0 text-[#e7c37e]" aria-hidden="true" />
                <span>Instagram (@website_by_aga)</span>
              </a>
            </li>
            <li>
              <a
                href={siteConfig.googleBusinessUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 ${linkClass}`}
              >
                <MapPin className="size-4 shrink-0 text-[#e7c37e]" aria-hidden="true" />
                <span>Google Bisnis</span>
              </a>
            </li>
            <li>
              <a
                href={siteConfig.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                Portfolio Developer (porto-aga)
              </a>
            </li>
            {PUBLIC_LEGAL_PAGES_ENABLED && (
              <>
                <li>
                  <Link to="/id/terms" className={linkClass}>
                    Syarat Layanan
                  </Link>
                </li>
                <li>
                  <Link to="/id/privacy" className={linkClass}>
                    Privacy Notice
                  </Link>
                </li>
                <li>
                  <button type="button" onClick={openConsentPreferences} className={`${linkClass} text-left`}>
                    Pilihan Privasi
                  </button>
                </li>
              </>
            )}
          </ul>
        </div>
      </Container>

      <Container className="pb-10">
        <GoogleReviewRequestCard
          businessName={siteConfig.name}
          reviewUrl={siteConfig.googleReviewUrl}
          lang="id"
          tone="dark"
          location="id-footer-review"
        />
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-2 py-6 text-sm text-white/75 sm:flex-row sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.name} · Jasa Website UMKM &amp; Bisnis Indonesia.
          </p>
          <p>Contoh demo terpisah dari proyek klien nyata; harga transparan mulai Rp199.999.</p>
        </Container>
      </div>
    </footer>
  );
}
