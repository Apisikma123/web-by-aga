import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  getAnalyticsConsentState,
  setAnalyticsConsent,
  type AnalyticsConsentState,
} from '../../lib/analytics';

interface ConsentBannerProps {
  readonly lang: 'id' | 'en';
}

export function ConsentBanner({ lang }: ConsentBannerProps) {
  const [mounted, setMounted] = useState(false);
  const [consent, setConsent] = useState<AnalyticsConsentState>('unset');
  const [forceOpen, setForceOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
    setConsent(getAnalyticsConsentState());

    const onConsentChange = () => {
      setConsent(getAnalyticsConsentState());
      setForceOpen(false);
    };
    const onOpen = () => setForceOpen(true);

    window.addEventListener('wba:consent-change', onConsentChange);
    window.addEventListener('wba:open-consent', onOpen);
    return () => {
      window.removeEventListener('wba:consent-change', onConsentChange);
      window.removeEventListener('wba:open-consent', onOpen);
    };
  }, []);

  if (!mounted || (consent !== 'unset' && !forceOpen)) {
    return null;
  }

  const isEn = lang === 'en';
  const privacyPath = isEn ? '/en/privacy' : '/id/privacy';

  return (
    <aside
      aria-label={isEn ? 'Analytics privacy consent' : 'Persetujuan privasi analytics'}
      className="fixed bottom-3 left-3 right-3 z-50 mx-auto max-w-xl rounded-2xl border border-[#79c2cf]/30 bg-[#06181e]/96 p-4 text-white shadow-float backdrop-blur-md sm:bottom-4 sm:left-auto sm:right-4"
    >
      <p className="text-xs font-bold text-[#e7c37e]">
        {isEn ? 'Analytics Privacy Choice' : 'Pilihan Privasi Analytics'}
      </p>
      <p className="mt-1 text-xs leading-relaxed text-white/85">
        {isEn
          ? 'By default, optional analytics stay off. Accept Analytics to help measure page visits and button clicks (no names, emails, phone numbers, or brief text sent). '
          : 'Secara default, analytics opsional dalam kondisi nonaktif. Pilih Terima Analytics untuk membantu mengukur kunjungan dan klik tombol (tanpa nama, nomor HP, email, atau isi brief). '}
        <Link to={privacyPath} className="font-semibold text-[#e7c37e] underline hover:text-white">
          {isEn ? 'Privacy Notice' : 'Pemberitahuan Privasi'}
        </Link>
      </p>
      <div className="mt-3 flex flex-wrap items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => setAnalyticsConsent('rejected')}
          className="inline-flex min-h-9 items-center justify-center rounded-full border border-white/25 bg-white/6 px-3.5 text-xs font-semibold text-white transition-base hover:border-white/50 hover:bg-white/12"
        >
          {isEn ? 'Reject Analytics' : 'Tolak Analytics'}
        </button>
        <button
          type="button"
          onClick={() => setAnalyticsConsent('accepted')}
          className="inline-flex min-h-9 items-center justify-center rounded-full bg-[#e7c37e] px-4 text-xs font-bold text-[#06181e] transition-base hover:bg-white"
        >
          {isEn ? 'Accept Analytics' : 'Terima Analytics'}
        </button>
      </div>
    </aside>
  );
}
