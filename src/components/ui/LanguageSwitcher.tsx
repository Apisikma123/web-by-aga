import { Link, useLocation } from 'react-router-dom';
import { getAlternatePath, getLocaleFromPath, type SiteLocale } from '../../data/i18n';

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
    ? 'inline-flex items-center rounded-full border border-[#79c2cf]/28 bg-[#0a252e]/80 p-0.5 text-[11px] font-bold tracking-wider'
    : 'inline-flex items-center rounded-full border border-ink/18 bg-white p-0.5 text-[11px] font-bold tracking-wider';

  const activeClass = dark
    ? 'bg-[#e7c37e] text-[#06181e]'
    : 'bg-forest text-white';

  const inactiveClass = dark
    ? 'text-white/80 hover:text-[#e7c37e]'
    : 'text-ink-muted hover:text-forest';

  const pillSize = compact
    ? 'min-h-10 min-w-10 px-2.5 sm:min-h-9 sm:min-w-9'
    : 'min-h-11 min-w-11 px-3.5';

  return (
    <div
      role="group"
      aria-label={current === 'en' ? 'Language selector' : 'Pilih bahasa'}
      className={containerClass}
    >
      {current === 'id' ? (
        <span
          aria-current="true"
          className={`inline-flex items-center justify-center rounded-full ${pillSize} ${activeClass}`}
        >
          ID
        </span>
      ) : (
        <Link
          to={idTarget}
          hrefLang="id-ID"
          onClick={onSwitch}
          aria-label="Switch to Indonesian"
          className={`inline-flex items-center justify-center rounded-full transition-base ${pillSize} ${inactiveClass}`}
        >
          ID
        </Link>
      )}

      {current === 'en' ? (
        <span
          aria-current="true"
          className={`inline-flex items-center justify-center rounded-full ${pillSize} ${activeClass}`}
        >
          EN
        </span>
      ) : (
        <Link
          to={enTarget}
          hrefLang="en"
          onClick={onSwitch}
          aria-label="Switch to English"
          className={`inline-flex items-center justify-center rounded-full transition-base ${pillSize} ${inactiveClass}`}
        >
          EN
        </Link>
      )}
    </div>
  );
}
