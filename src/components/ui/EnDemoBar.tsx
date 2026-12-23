import { ArrowLeft, ArrowRight, Flask } from '@phosphor-icons/react';
import { Link } from 'react-router-dom';
import { CONCEPT_DEMO_LABEL } from '../../data/en/site';
import { Container } from './Container';

interface EnDemoBarProps {
  readonly title: string;
  readonly servicePath: string;
  readonly serviceSlug: string;
}

export function EnDemoBar({ title, servicePath, serviceSlug }: EnDemoBarProps) {
  return (
    <div className="sticky top-0 z-40 border-b border-[#79c2cf]/25 bg-[#06181e] text-white">
      <Container className="flex flex-wrap items-center justify-between gap-3 py-2.5">
        <div className="flex min-w-0 items-center gap-3">
          <Link
            to="/en/work"
            className="inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/20 px-3.5 text-xs font-semibold text-white transition-base hover:border-[#e7c37e] hover:text-[#e7c37e]"
          >
            <ArrowLeft size={14} weight="bold" aria-hidden="true" />
            Portfolio
          </Link>
          <div className="min-w-0">
            <p className="flex items-center gap-1.5 truncate text-[11px] font-bold uppercase tracking-wider text-[#e7c37e]">
              <Flask size={13} weight="fill" aria-hidden="true" />
              {CONCEPT_DEMO_LABEL}
            </p>
            <p className="truncate text-xs font-semibold text-white/85">{title}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Link
            to={servicePath}
            className="hidden min-h-11 items-center whitespace-nowrap rounded-full border border-white/20 px-3.5 text-xs font-semibold text-white/85 transition-base hover:border-[#e7c37e] hover:text-white sm:inline-flex"
          >
            Service Scope
          </Link>
          <Link
            to={`/en/inquiry?service=${serviceSlug}`}
            className="inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#e7c37e] px-4 text-xs font-bold text-[#06181e] transition-base hover:bg-[#f0d195]"
          >
            Request a Project Quote
            <ArrowRight size={14} weight="bold" aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </div>
  );
}
