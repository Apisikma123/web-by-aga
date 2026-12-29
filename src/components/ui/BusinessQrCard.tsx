import { useEffect, useState } from 'react';
import { ArrowSquareOut, QrCode } from '@phosphor-icons/react';
import QRCode from 'qrcode';
import { trackEvent } from '../../lib/analytics';

interface BusinessQrCardProps {
  readonly businessName: string;
  readonly address: string;
  readonly hours?: string;
  readonly mapUrl: string;
  readonly caption?: string;
  readonly accent?: 'rose' | 'emerald' | 'cobalt' | 'gold';
  readonly compact?: boolean;
}

const accents = {
  rose: {
    wrap: 'border-[#EAE2E4] bg-[#FAF8F6] text-[#1C161A]',
    muted: 'text-[#594B50]',
    qr: '#1C161A',
    btn: 'border-[#1C161A]/20 bg-white text-[#1C161A] hover:border-[#8F3523] hover:text-[#8F3523]',
    pill: 'bg-[#F3E7E4] text-[#7A3224]',
  },
  emerald: {
    wrap: 'border-[#D9E4DE] bg-white text-[#0E241E]',
    muted: 'text-[#3D524B]',
    qr: '#0E241E',
    btn: 'border-[#14533C]/25 bg-[#F6F8F6] text-[#14533C] hover:bg-[#14533C] hover:text-white',
    pill: 'bg-[#E8F2EE] text-[#14533C]',
  },
  cobalt: {
    wrap: 'border-[#D8E2F0] bg-white text-[#0D1B2A]',
    muted: 'text-[#405268]',
    qr: '#0D1B2A',
    btn: 'border-[#1B56C6]/25 bg-[#F5F8FC] text-[#1B56C6] hover:bg-[#1B56C6] hover:text-white',
    pill: 'bg-[#E9F1FF] text-[#1B56C6]',
  },
  gold: {
    wrap: 'border-[#E5DEC9] bg-white text-[#141A29]',
    muted: 'text-[#525D70]',
    qr: '#141A29',
    btn: 'border-[#141A29]/20 bg-[#FAF8F4] text-[#141A29] hover:bg-[#141A29] hover:text-white',
    pill: 'bg-[#F5EEDB] text-[#7A5212]',
  },
} as const;

function RealQrCode({ url, label, color }: { url: string; label: string; color: string }) {
  const [dataUrl, setDataUrl] = useState<string>('');

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(url, {
      width: 192,
      margin: 1,
      color: { dark: color, light: '#FFFFFF' },
    })
      .then((res) => {
        if (active) setDataUrl(res);
      })
      .catch(() => {
        if (active) setDataUrl('');
      });
    return () => {
      active = false;
    };
  }, [url, color]);

  if (!dataUrl) {
    return (
      <div
        className="grid size-20 shrink-0 place-items-center rounded-lg border border-black/10 bg-white text-black/40 sm:size-24"
        aria-label={`QR Code ${label}`}
      >
        <QrCode className="size-8" aria-hidden="true" />
      </div>
    );
  }

  return (
    <img
      src={dataUrl}
      alt={`QR Code ${label}`}
      width={96}
      height={96}
      className="size-20 shrink-0 rounded-lg border border-black/10 bg-white p-1 sm:size-24"
    />
  );
}

export function BusinessQrCard({
  businessName,
  address,
  hours,
  mapUrl,
  caption = 'Siap cetak untuk kartu nama, stiker loket & spanduk.',
  accent = 'emerald',
  compact = false,
}: BusinessQrCardProps) {
  const t = accents[accent];
  return (
    <div className={`min-w-0 rounded-2xl border ${compact ? 'p-4' : 'p-5'} ${t.wrap}`}>
      <div className="flex items-start gap-3.5 sm:gap-4">
        <RealQrCode url={mapUrl} label={businessName} color={t.qr} />
        <div className="min-w-0 flex-1">
          <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${t.pill}`}>
            Pin Maps &amp; QR Usaha
          </span>
          <p className="mt-1.5 text-sm font-bold leading-snug">{businessName}</p>
          <p className={`mt-0.5 text-xs leading-relaxed ${t.muted}`}>{address}</p>
          {hours && <p className={`mt-0.5 text-[11px] font-medium ${t.muted}`}>{hours}</p>}
        </div>
      </div>

      <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-black/8 pt-3">
        <p className={`min-w-0 text-[11px] leading-snug ${t.muted}`}>{caption}</p>
        <a
          href={mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex min-h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-3.5 text-xs font-semibold transition-base ${t.btn}`}
        >
          Buka Google Maps
          <ArrowSquareOut className="size-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}

interface GoogleReviewRequestCardProps {
  readonly businessName: string;
  readonly reviewUrl?: string;
  readonly isPreview?: boolean;
  readonly location?: string;
}

export function GoogleReviewRequestCard({
  businessName,
  reviewUrl,
  isPreview = false,
  location = 'google-review-card',
}: GoogleReviewRequestCardProps) {
  const [showQr, setShowQr] = useState(false);
  const validUrl = reviewUrl && /^https:\/\//i.test(reviewUrl.trim()) ? reviewUrl.trim() : '';

  if (!validUrl) {
    if (!isPreview) return null;
    return (
      <div className="rounded-xl border border-dashed border-ink/25 bg-paper p-3.5 text-xs text-ink-muted">
        <p className="font-semibold text-ink">Pratinjau Internal — Tautan Ulasan Google Belum Diisi</p>
        <p className="mt-1 leading-relaxed">
          Minta pemilik bisnis mengisi URL ulasan resmi dari akun Google Business Profile sebelum website dipublikasikan.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-forest/20 bg-paper p-4 text-xs text-ink">
      <p className="font-bold text-ink">Minta Ulasan Google ({businessName})</p>
      <p className="mt-1 leading-relaxed text-ink-muted">
        Pernah menggunakan layanan kami? Bagikan pengalaman jujur Anda melalui tautan ulasan Google resmi berikut.
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <a
          href={validUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackEvent('google_review_link_click', {
              label: businessName,
              location,
            })
          }
          className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-forest px-4 text-xs font-bold text-white transition-base hover:bg-forest-soft"
        >
          Tulis Ulasan di Google
          <ArrowSquareOut className="size-3.5" aria-hidden="true" />
        </a>
        <button
          type="button"
          onClick={() => {
            const next = !showQr;
            setShowQr(next);
            if (next) {
              trackEvent('google_review_qr_view', {
                label: businessName,
                location,
              });
            }
          }}
          className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-forest/25 bg-white px-3.5 text-xs font-semibold text-forest transition-base hover:border-forest"
        >
          <QrCode className="size-3.5" aria-hidden="true" />
          {showQr ? 'Tutup QR Ulasan' : 'QR Code Ulasan'}
        </button>
      </div>
      {showQr && (
        <div className="mt-3 flex items-center gap-3 rounded-xl border border-line bg-white p-3">
          <RealQrCode url={validUrl} label={`Ulasan Google ${businessName}`} color="#06181e" />
          <div className="min-w-0 text-[11px] leading-relaxed text-ink-muted">
            <p className="font-semibold text-ink">Pindai untuk membuka tautan ulasan Google resmi.</p>
            <p className="mt-0.5 truncate font-mono text-[10px]">{validUrl}</p>
          </div>
        </div>
      )}
    </div>
  );
}

