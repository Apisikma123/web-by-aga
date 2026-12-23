import { CaretRight } from '@phosphor-icons/react';
import { Link } from 'react-router-dom';

export interface BreadcrumbItem {
  readonly name: string;
  readonly path: string;
}

export function Breadcrumbs({
  items,
  dark = false,
}: {
  readonly items: readonly BreadcrumbItem[];
  readonly dark?: boolean;
}) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <ol
        className={`flex flex-wrap items-center gap-1.5 text-xs ${
          dark ? 'text-white/75' : 'text-ink-muted'
        }`}
      >
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.path} className="inline-flex items-center gap-1.5">
              {idx > 0 && <CaretRight className="size-3.5 opacity-60" aria-hidden="true" />}
              {isLast ? (
                <span aria-current="page" className={`font-semibold ${dark ? 'text-[#e7c37e]' : 'text-ink'}`}>
                  {item.name}
                </span>
              ) : (
                <Link
                  to={item.path}
                  className={`underline-offset-4 hover:underline ${
                    dark ? 'hover:text-[#e7c37e]' : 'hover:text-forest'
                  }`}
                >
                  {item.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
