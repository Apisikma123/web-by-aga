import { ArrowLeft, CaretLeft, CaretRight, DeviceMobile, Monitor, X } from '@phosphor-icons/react';
import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { waMessages } from '../../config/site';
import { trackEvent } from '../../lib/analytics';
import { IPhoneDeviceShell } from './DeviceFrames';
import { WhatsAppLink } from './WhatsAppLink';

const demoNav = [
  { label: 'Katering · Nusantara', path: '/demo/catering', cta: 'Diskusikan Website Katalog Produk Anda' },
  { label: 'Menu QR · Kopi', path: '/demo/menu-qr', cta: 'Diskusikan Menu Digital QR Anda' },
  { label: 'Kargo & Logistik', path: '/demo/cargo', cta: 'Diskusikan Website Profil Usaha Anda' },
  { label: 'Rental Alat Berat', path: '/demo/alat-berat', cta: 'Diskusikan Website Rental Anda' },
  { label: 'Katalog Teknik B2B', path: '/demo/industrial-catalog', cta: 'Diskusikan Website Katalog Produk Anda' },
  { label: 'Teknik · LokaServis', path: '/demo/servis', cta: 'Diskusikan Website Jasa Anda' },
  { label: 'Laundry · BersihKilo', path: '/demo/laundry', cta: 'Diskusikan Website Jasa Anda' },
  { label: 'Bengkel · Garasi', path: '/demo/bengkel', cta: 'Diskusikan Website Jasa Anda' },
  { label: 'Barber & Salon', path: '/demo/salon', cta: 'Diskusikan Website Jasa Anda' },
  { label: 'Pet Care · Paw', path: '/demo/petcare', cta: 'Diskusikan Website Jasa Anda' },
  { label: 'Cetak & Jahit', path: '/demo/percetakan', cta: 'Diskusikan Website Katalog Produk Anda' },
  { label: 'Mini · Florist', path: '/demo/mini', cta: 'Diskusikan Website Profil Usaha Anda' },
  { label: 'Kontraktor', path: '/demo/contractor', cta: 'Diskusikan Website Profil Usaha Anda' },
  { label: 'Klinik Gigi', path: '/demo/booking', cta: 'Diskusikan Website Jasa Anda' },
  { label: 'Katalog · Rotan', path: '/demo/catalog', cta: 'Diskusikan Website Katalog Produk Anda' },
  { label: 'Kost & Rental', path: '/demo/rental', cta: 'Diskusikan Website Rental Anda' },
  { label: 'Foto · Kala', path: '/demo/photography', cta: 'Diskusikan Website Profil Usaha Anda' },
  { label: 'Interior · Teduh', path: '/demo/interior', cta: 'Diskusikan Website Profil Usaha Anda' },
  { label: 'WO · Sekar', path: '/demo/wedding', cta: 'Diskusikan Website Profil Usaha Anda' },
  { label: 'B2B · PT. Gulali', path: '/demo/lengkap', cta: 'Diskusikan Website Profil Usaha Anda' },
  { label: 'App · AgaOps', path: '/demo/custom-app', cta: 'Diskusikan Aplikasi Web Custom Anda' },
] as const;

interface DemoBarProps {
  title: string;
}

export function DemoBar({ title }: DemoBarProps) {
  const [searchParams] = useSearchParams();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [iphoneMode, setIphoneMode] = useState(false);

  useEffect(() => {
    trackEvent('demo_open', { label: title, location: pathname });
  }, [pathname, title]);

  const isShotMode = searchParams.get('shot') === '1';
  const currentIdx = demoNav.findIndex((item) => item.path === pathname);
  const currentDemo = currentIdx >= 0 ? demoNav[currentIdx] : undefined;
  const contextualCta = currentDemo?.cta ?? 'Diskusikan Website Usaha Anda';
  const prevDemo = demoNav[currentIdx >= 0 ? (currentIdx - 1 + demoNav.length) % demoNav.length : demoNav.length - 1] ?? demoNav[0];
  const nextDemo = demoNav[currentIdx >= 0 ? (currentIdx + 1) % demoNav.length : 0] ?? demoNav[0];

  useEffect(() => {
    if (!isShotMode) return;
    document.documentElement.classList.add('ios-preview-frame');
    return () => document.documentElement.classList.remove('ios-preview-frame');
  }, [isShotMode]);

  useEffect(() => {
    setIphoneMode(false);
  }, [pathname]);

  useEffect(() => {
    if (!iphoneMode) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIphoneMode(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [iphoneMode]);

  if (isShotMode) {
    return null;
  }

  return (
    <>
      <aside
        aria-label="Navigasi konsep demo"
        className="sticky top-0 z-50 border-b border-white/12 bg-[#06181e]/95 pt-[env(safe-area-inset-top)] text-xs text-white backdrop-blur-md sm:text-sm"
      >
        <div className="mx-auto flex h-12 max-w-[1440px] items-center justify-between gap-2 px-2.5 sm:gap-3 sm:px-8">
          <Link
            to="/id#contoh"
            className="inline-flex min-h-9 shrink-0 items-center gap-1 rounded-md px-1 text-xs font-medium text-white/90 transition-colors hover:text-[#e7c37e] focus-visible:outline-2 focus-visible:outline-[#e7c37e] sm:gap-1.5 sm:text-sm"
          >
            <ArrowLeft className="size-3.5 shrink-0 sm:size-4" aria-hidden="true" />
            <span className="hidden sm:inline">Semua 21 Demo</span>
            <span className="sm:hidden">Kembali</span>
          </Link>

          <div className="flex min-w-0 flex-1 items-center justify-center gap-1.5">
            <Link
              to={prevDemo.path}
              aria-label={`Demo sebelumnya: ${prevDemo.label}`}
              title={`Sebelumnya: ${prevDemo.label}`}
              className="hidden size-8 shrink-0 items-center justify-center rounded-md border border-white/18 bg-white/6 text-white/85 transition-colors hover:border-[#e7c37e] hover:text-[#e7c37e] focus-visible:outline-2 focus-visible:outline-[#e7c37e] sm:inline-flex"
            >
              <CaretLeft size={14} weight="bold" aria-hidden="true" />
            </Link>

            <label htmlFor="demo-switcher" className="sr-only">
              Pilih demo usaha ({demoNav.length} demo konsep)
            </label>
            <select
              id="demo-switcher"
              value={pathname}
              onChange={(e) => navigate(e.target.value)}
              className="h-8 w-full min-w-0 max-w-[165px] truncate rounded-lg border border-white/22 bg-[#0a252e] px-2.5 text-[11px] font-medium text-white focus-visible:border-[#e7c37e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e7c37e]/45 sm:max-w-[230px] sm:text-xs"
            >
              {demoNav.map((item, idx) => (
                <option key={item.path} value={item.path}>
                  {String(idx + 1).padStart(2, '0')}. {item.label}
                </option>
              ))}
            </select>

            <Link
              to={nextDemo.path}
              aria-label={`Demo berikutnya: ${nextDemo.label}`}
              title={`Berikutnya: ${nextDemo.label}`}
              className="hidden size-8 shrink-0 items-center justify-center rounded-md border border-white/18 bg-white/6 text-white/85 transition-colors hover:border-[#e7c37e] hover:text-[#e7c37e] focus-visible:outline-2 focus-visible:outline-[#e7c37e] sm:inline-flex"
            >
              <CaretRight size={14} weight="bold" aria-hidden="true" />
            </Link>
          </div>

          <div className="flex shrink-0 items-center justify-end gap-1.5 sm:gap-2">
            <div
              role="group"
              aria-label="Mode tampilan layar"
              className="hidden items-center rounded-lg border border-white/15 bg-white/8 p-0.5 md:inline-flex"
            >
              <button
                type="button"
                onClick={() => setIphoneMode(false)}
                aria-pressed={!iphoneMode}
                title="Tampilan Desktop"
                className={`inline-flex h-7 items-center gap-1 rounded-md px-2.5 text-[11px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[#e7c37e] ${
                  !iphoneMode ? 'bg-white text-[#06181e]' : 'text-white/75 hover:text-white'
                }`}
              >
                <Monitor className="size-3.5" aria-hidden="true" />
                <span className="hidden lg:inline">Desktop</span>
              </button>
              <button
                type="button"
                onClick={() => setIphoneMode(true)}
                aria-pressed={iphoneMode}
                title="Pratinjau HP (390px)"
                className={`inline-flex h-7 items-center gap-1 rounded-md px-2.5 text-[11px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[#e7c37e] ${
                  iphoneMode ? 'bg-[#e7c37e] text-[#06181e]' : 'text-white/75 hover:text-white'
                }`}
              >
                <DeviceMobile className="size-3.5" aria-hidden="true" />
                <span>HP</span>
              </button>
            </div>

            <WhatsAppLink
              previewOnEmpty
              message={waMessages.demo(title, currentDemo?.label)}
              trackLabel={`Demo CTA: ${contextualCta}`}
              trackLocation={pathname}
              className="inline-flex min-h-8 shrink-0 items-center whitespace-nowrap rounded-lg bg-[#e7c37e] px-2.5 text-[11px] font-semibold text-[#06181e] transition-colors hover:bg-[#f0d195] focus-visible:outline-2 focus-visible:outline-white sm:min-h-9 sm:px-3.5 sm:text-xs"
            >
              <span className="hidden sm:inline">{contextualCta}</span>
              <span className="sm:hidden">Diskusikan</span>
            </WhatsAppLink>
          </div>
        </div>
        <div className="border-t border-white/10 bg-[#041217]/95 px-2.5 py-1.5 text-[11px] text-white/80 sm:px-8">
          <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-2">
            <p className="leading-snug">
              <strong className="text-[#e7c37e]">Demo Konsep · Data Contoh:</strong> Nama usaha, layanan, dan angka tarif di halaman ini bersifat simulasi (bukan paket Web by Aga).
            </p>
            <div className="flex shrink-0 items-center gap-3 font-semibold text-[#e7c37e]">
              <Link to="/harga-pembuatan-website" className="underline decoration-[#e7c37e]/45 hover:text-white">
                Harga Resmi (Mulai Rp199.999)
              </Link>
              <Link to="/jasa-website-umkm" className="underline decoration-[#e7c37e]/45 hover:text-white">
                Jasa Website UMKM
              </Link>
            </div>
          </div>
        </div>
      </aside>

      {iphoneMode && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Pratinjau HP untuk ${title}`}
          className="fixed inset-x-0 bottom-0 top-12 z-40 flex flex-col items-center overflow-y-auto bg-[#071419]/92 px-4 py-6 backdrop-blur-xl"
        >
          <div className="my-auto flex w-full flex-col items-center">
            <div className="mb-3 flex w-full max-w-[390px] items-center justify-between gap-2 text-xs text-white/80">
              <span className="truncate font-semibold text-white">Pratinjau Interaktif HP (390 x 844)</span>
              <button
                type="button"
                onClick={() => setIphoneMode(false)}
                className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-white/20 bg-white/10 px-3 py-1 font-semibold text-white hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-[#e7c37e]"
              >
                <X className="size-3.5" aria-hidden="true" />
                Tutup
              </button>
            </div>

            <IPhoneDeviceShell>
              <iframe
                src={`${pathname}?shot=1`}
                title={`Simulasi HP ${title}`}
                className="h-full w-full border-0 bg-white"
              />
            </IPhoneDeviceShell>
          </div>
        </div>
      )}
    </>
  );
}
