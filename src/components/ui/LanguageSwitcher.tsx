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
    ? 'min-h-10 min-w-10 px-2.5 whitespace-nowrap rounded-full'
    : 'min-h-11 w-full justify-between px-3 py-1.5 rounded-lg text-left';

  const idText = compact ? 'ID' : 'Bahasa Indonesia (/id)';
  const enText = compact ? 'EN' : 'English — International (/en)';

  return (
    <div
      role="group"
      aria-label={
        current === 'en'
          ? 'Language switcher: English or Bahasa Indonesia'
          : 'Pilih bahasa: Bahasa Indonesia atau English'
      }
      className={containerClass}
    >
      {current === 'id' ? (
        <span
          aria-current="true"
          title="Bahasa Indonesia"
          className={`inline-flex items-center justify-center ${pillSize} ${activeClass}`}
        >
          {idText}
        </span>
      ) : (
        <Link
          to={idTarget}
          hrefLang="id"
          onClick={() => {
            trackEvent('language_switch', {
              label: 'Switch to ID',
              location: dark ? 'navbar' : 'footer',
              targetMarket: 'ID_IDR',
            });
            onSwitch?.();
          }}
          title="Bahasa Indonesia"
          aria-label="Bahasa Indonesia"
          className={`inline-flex items-center justify-center transition-base ${pillSize} ${inactiveClass}`}
        >
          {idText}
        </Link>
      )}

      {current === 'en' ? (
        <span
          aria-current="true"
          title="English (International)"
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
              label: 'Switch to EN',
              location: dark ? 'navbar' : 'footer',
              targetMarket: 'EN_USD',
            });
            onSwitch?.();
          }}
          title="English (International)"
          aria-label="English (International)"
          className={`inline-flex items-center justify-center transition-base ${pillSize} ${inactiveClass}`}
        >
          {enText}
        </Link>
      )}
    </div>
  );
}
