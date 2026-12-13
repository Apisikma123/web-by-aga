import { ExternalLink } from 'lucide-react';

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

function BusinessQrSvg({ seed, color }: { seed: string; color: string }) {
  const hash = Array.from(seed).reduce((acc, ch, i) => acc + ch.charCodeAt(0) * (i + 7), 19);
  const cells: { x: number; y: number }[] = [];
  for (let r = 0; r < 11; r++) {
    for (let c = 0; c < 11; c++) {
      const inFinder = (r < 3 && c < 3) || (r < 3 && c > 7) || (r > 7 && c < 3);
      if (!inFinder && ((r * 13 + c * 7 + hash) % 5 === 0 || (r * 3 + c * 11 + hash) % 7 === 0)) {
        cells.push({ x: c * 8 + 6, y: r * 8 + 6 });
      }
    }
  }
  return (
    <svg
      viewBox="0 0 100 100"
      className="size-20 shrink-0 rounded-lg border border-black/10 bg-white p-1.5 sm:size-24"
      role="img"
      aria-label={`QR Code ${seed}`}
    >
      <rect x="6" y="6" width="22" height="22" rx="2" fill="none" stroke={color} strokeWidth="4" />
      <rect x="13" y="13" width="8" height="8" fill={color} />
      <rect x="72" y="6" width="22" height="22" rx="2" fill="none" stroke={color} strokeWidth="4" />
      <rect x="79" y="13" width="8" height="8" fill={color} />
      <rect x="6" y="72" width="22" height="22" rx="2" fill="none" stroke={color} strokeWidth="4" />
      <rect x="13" y="79" width="8" height="8" fill={color} />
      {cells.map((p) => (
        <rect key={`${p.x}-${p.y}`} x={p.x} y={p.y} width="6" height="6" rx="1" fill={color} />
      ))}
    </svg>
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
        <BusinessQrSvg seed={businessName} color={t.qr} />
        <div className="min-w-0 flex-1">
          <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${t.pill}`}>
            <span aria-hidden="true">📍</span> Pin Maps &amp; QR Usaha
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
          <ExternalLink className="size-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}

