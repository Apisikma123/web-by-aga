import { ArrowLeft, ArrowRight } from '@phosphor-icons/react';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { trackEvent } from '../../lib/analytics';

type DemoBarTone = 'prima' | 'apex' | 'pilar' | 'bistro' | 'soraia';

interface EnDemoBarProps {
  readonly title: string;
  readonly servicePath: string;
  readonly serviceSlug: string;
  readonly tone?: DemoBarTone;
}

const toneStyles: Record<
  DemoBarTone,
  {
    bar: string;
    muted: string;
    link: string;
    cta: string;
  }
> = {
  prima: {
    bar: 'border-b border-[#DCE2EA] bg-[#F3F5F8] text-[#111827]',
    muted: 'text-[#4B5563]',
    link: 'text-[#111827] hover:text-[#1D4ED8]',
    cta: 'bg-[#1D4ED8] text-white hover:bg-[#1E40AF]',
  },
  apex: {
    bar: 'border-b border-white/10 bg-[#0B0D10] text-white',
    muted: 'text-white/70',
    link: 'text-white/90 hover:text-[#F5B81D]',
    cta: 'bg-[#F5B81D] text-[#121417] hover:bg-[#E0A30B]',
  },
  pilar: {
    bar: 'border-b border-[#D5CFC3] bg-[#E5E0D5] text-[#181817]',
    muted: 'text-[#555049]',
    link: 'text-[#181817] hover:text-[#78654C]',
    cta: 'bg-[#181817] text-[#F7F5F0] hover:bg-[#33312E]',
  },
  bistro: {
    bar: 'border-b border-[#3F2A22] bg-[#1E130F] text-[#FAF5EE]',
    muted: 'text-[#D6C5B4]',
    link: 'text-[#FAF5EE] hover:text-[#E28A6D]',
    cta: 'bg-[#A14228] text-[#FAF5EE] hover:bg-[#8A3720]',
  },
  soraia: {
    bar: 'border-b border-[#DDD6C9] bg-[#F2EEE7] text-[#161614]',
    muted: 'text-[#57544D]',
    link: 'text-[#161614] hover:text-[#4B594B]',
    cta: 'bg-[#161614] text-[#FBFBF9] hover:bg-[#353A35]',
  },
};

export function EnDemoBar({ title, servicePath, serviceSlug, tone = 'prima' }: EnDemoBarProps) {
  const s = toneStyles[tone];

  useEffect(() => {
    trackEvent('demo_open', { label: title, service: serviceSlug });
  }, [title, serviceSlug]);

  const contextualCtaLabel =
    serviceSlug === 'industrial-product-catalogs'
      ? 'Discuss Your Product Catalog'
      : serviceSlug === 'equipment-rental-websites'
        ? 'Discuss Your Rental Website'
        : serviceSlug === 'custom-business-web-applications'
          ? 'Discuss Your Custom Web App'
          : 'Discuss Your Business Website';

  return (
    <div
      role="region"
      aria-label={`Concept demonstration bar for ${title}`}
      className={s.bar}
    >
      <div className="mx-auto flex max-w-[82rem] items-center justify-between gap-2 px-4 py-1 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-x-2.5 text-[11px] sm:text-xs">
          <Link
            to="/en/work"
            className={`inline-flex min-h-11 shrink-0 items-center gap-1 whitespace-nowrap font-semibold transition-base ${s.link}`}
          >
            <ArrowLeft size={14} weight="bold" aria-hidden="true" />
            <span>Web by Aga</span>
          </Link>
          <span aria-hidden="true" className={s.muted}>/</span>
          <p className={`truncate font-medium ${s.muted}`}>
            Concept Website · Illustrative Sample Data
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <Link
            to={servicePath}
            className={`hidden min-h-11 items-center whitespace-nowrap px-2.5 text-xs font-semibold transition-base md:inline-flex ${s.link}`}
          >
            Service Scope
          </Link>
          <Link
            to={`/en/inquiry?service=${serviceSlug}`}
            className={`inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap rounded-md px-3 text-xs font-bold transition-base ${s.cta}`}
          >
            <span className="sm:hidden">Discuss</span>
            <span className="hidden sm:inline">{contextualCtaLabel}</span>
            <ArrowRight size={14} weight="bold" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
