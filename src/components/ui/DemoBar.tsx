import { ArrowLeft } from 'lucide-react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { waMessages } from '../../config/site';
import { WhatsAppLink } from './WhatsAppLink';

const demoNav = [
  { label: 'Mini · Florist', path: '/demo/mini' },
  { label: 'Menu QR · Kopi', path: '/demo/menu-qr' },
  { label: 'Profil · Kontraktor', path: '/demo/contractor' },
  { label: 'Portofolio · Foto', path: '/demo/photography' },
  { label: 'Portofolio · Interior', path: '/demo/interior' },
  { label: 'Portofolio · WO', path: '/demo/wedding' },
  { label: 'Katalog · Rotan', path: '/demo/catalog' },
  { label: 'Kost & Rental', path: '/demo/rental' },
  { label: 'Booking · Klinik', path: '/demo/booking' },
  { label: 'Lengkap · PT. Gulali', path: '/demo/lengkap' },
  { label: 'Custom App · AgaOps', path: '/demo/custom-app' },
] as const;

interface DemoBarProps {
  title: string;
}

export function DemoBar({ title }: DemoBarProps) {
  const [searchParams] = useSearchParams();
  const { pathname } = useLocation();
  const navigate = useNavigate();

  if (searchParams.get('shot') === '1') {
    return null;
  }

  return (
    <aside
      aria-label="Navigasi konsep demo"
      className="sticky top-0 z-50 border-b border-white/10 bg-[#06181e] text-xs text-white sm:text-sm"
    >
      <div className="mx-auto flex h-12 max-w-7xl items-center justify-between gap-2 px-3 sm:gap-3 sm:px-8">
        <Link
          to="/#contoh"
          className="inline-flex min-h-9 shrink-0 items-center gap-1.5 font-medium text-white/85 transition-base hover:text-[#e7c37e]"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          <span className="hidden sm:inline">Kembali ke Web by Aga</span>
          <span className="sm:hidden">Kembali</span>
        </Link>

        <nav aria-label="Pindah demo jenis usaha" className="no-scrollbar hidden items-center gap-1 overflow-x-auto xl:flex">
          {demoNav.map((item) => {
            const active = pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                aria-current={active ? 'page' : undefined}
                className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-medium transition-base ${
                  active
                    ? 'bg-white/15 text-[#e7c37e]'
                    : 'text-white/70 hover:bg-white/8 hover:text-white'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <label htmlFor="demo-switcher" className="sr-only">
            Pilih demo usaha
          </label>
          <select
            id="demo-switcher"
            value={pathname}
            onChange={(e) => navigate(e.target.value)}
            className="h-8 max-w-[165px] rounded-full border border-white/20 bg-[#0a252e] px-2.5 text-xs font-medium text-white xl:hidden"
          >
            {demoNav.map((item) => (
              <option key={item.path} value={item.path}>
                {item.label}
              </option>
            ))}
          </select>

          <WhatsAppLink
            previewOnEmpty
            message={waMessages.demo(title)}
            className="inline-flex min-h-9 shrink-0 items-center whitespace-nowrap rounded-full bg-lime px-3 text-xs font-semibold text-navy transition-base hover:bg-[#f0d195] sm:px-3.5"
          >
            <span className="hidden sm:inline">Pesan Konsep Serupa</span>
            <span className="sm:hidden">Pesan</span>
          </WhatsAppLink>
        </div>
      </div>
    </aside>
  );
}
