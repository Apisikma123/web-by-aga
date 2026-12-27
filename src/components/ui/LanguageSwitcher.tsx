import { Link, useLocation } from 'react-router-dom';
import { getAlternatePath, getLocaleFromPath, type SiteLocale } from '../../data/i18n';
import { trackEvent } from '../../lib/analytics';

interface LanguageSwitcherProps {
  readonly dark?: boolean;
  readonly compact?: boolean;
  readonly onSwitch?: () => void;
}

export function LanguageSwitcher({ dark = true, compact = false, onSwitch }: LanguageSwitcherProps) {
  const { pathname } = useLocation();
  const current: SiteLocale = getLocaleFromPath(pathname);
  const idTarget = getAlternatePath(pathname, 'id');
  const enTarget = getAlternatePath(pathname, 'en');

  const containerClass = dark
    ? compact
      ? 'inline-flex items-center rounded-full border border-[#79c2cf]/28 bg-[#0a252e]/80 p-0.5 text-[11px] font-bold tracking-wide'
      : 'flex flex-col gap-1.5 rounded-xl border border-[#79c2cf]/25 bg-[#0a252e]/80 p-1.5 text-xs font-semibold'
    : compact
      ? 'inline-flex items-center rounded-full border border-ink/18 bg-white p-0.5 text-[11px] font-bold tracking-wide'
      : 'flex flex-col gap-1.5 rounded-xl border border-ink/16 bg-white p-1.5 text-xs font-semibold';

  const activeClass = dark
    ? 'bg-[#e7c37e] text-[#06181e]'
    : 'bg-forest text-white';

  const inactiveClass = dark
    ? 'text-white/85 hover:text-[#e7c37e]'
    : 'text-ink-muted hover:text-forest';

  const pillSize = compact
    ? 'min-h-9 px-2.5 whitespace-nowrap rounded-full'
    : 'min-h-10 w-full justify-between px-3 py-1.5 rounded-lg text-left';

  const idText = compact ? 'ID · IDR' : 'Indonesia — Paket UMKM (IDR)';
  const enText = compact ? 'EN · USD' : 'International — Business Websites (USD)';

  return (
    <div
      role="group"
      aria-label={
        current === 'en'
          ? 'Market & currency switcher: International (USD) or Indonesia (IDR)'
          : 'Pilih pasar & mata uang: Indonesia (IDR) atau International (USD)'
      }
      className={containerClass}
    >
      {current === 'id' ? (
        <span
          aria-current="true"
          title="Indonesia — Paket UMKM (IDR)"
          className={`inline-flex items-center justify-center ${pillSize} ${activeClass}`}
        >
          {idText}
        </span>
      ) : (
        <Link
          to={idTarget}
          hrefLang="id-ID"
          onClick={() => {
            trackEvent('language_switch', {
              label: 'Switch to ID · IDR',
              location: dark ? 'navbar' : 'footer',
              targetMarket: 'ID_IDR',
            });
            onSwitch?.();
          }}
          title="Indonesia — Paket UMKM (IDR)"
          aria-label="Indonesia — Paket UMKM (IDR)"
          className={`inline-flex items-center justify-center transition-base ${pillSize} ${inactiveClass}`}
        >
          {idText}
        </Link>
      )}

      {current === 'en' ? (
        <span
          aria-current="true"
          title="International — Business Websites (USD)"
          className={`inline-flex items-center justify-center ${pillSize} ${activeClass}`}
        >
          {enText}
        </span>
      ) : (
        <Link
          to={enTarget}
          hrefLang="en"
          onClick={() => {
            trackEvent('language_switch', {
              label: 'Switch to EN · USD',
              location: dark ? 'navbar' : 'footer',
              targetMarket: 'EN_USD',
            });
            onSwitch?.();
          }}
          title="International — Business Websites (USD)"
          aria-label="International — Business Websites (USD)"
          className={`inline-flex items-center justify-center transition-base ${pillSize} ${inactiveClass}`}
        >
          {enText}
        </Link>
      )}
    </div>
  );
}
