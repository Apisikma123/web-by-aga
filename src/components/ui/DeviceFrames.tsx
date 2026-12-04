interface FrameProps {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
}

export function BrowserFrame({ src, alt, className = '', eager = false }: FrameProps) {
  const smSrc = src.replace('-desktop.webp', '-desktop-sm.webp');

  return (
    <div className={`overflow-hidden rounded-xl bg-white shadow-float ring-1 ring-navy/10 ${className}`}>
      <div className="flex h-7 items-center gap-1.5 border-b border-line bg-mist px-3 sm:h-8" aria-hidden="true">
        <span className="size-2 rounded-full bg-navy/15" />
        <span className="size-2 rounded-full bg-navy/15" />
        <span className="size-2 rounded-full bg-navy/15" />
      </div>
      <img
        src={src}
        srcSet={smSrc !== src ? `${smSrc} 560w, ${src} 1000w` : undefined}
        sizes={smSrc !== src ? '(max-width: 767px) 260px, 44vw' : undefined}
        alt={alt}
        width={1440}
        height={900}
        loading={eager ? 'eager' : 'lazy'}
        decoding={eager ? 'sync' : 'async'}
        className="aspect-[16/10] w-full object-cover object-top"
      />
    </div>
  );
}

export function PhoneFrame({ src, alt, className = '', eager = false }: FrameProps) {
  return (
    <div className={`rounded-[1.6rem] bg-navy p-1.5 shadow-float ${className}`}>
      <img
        src={src}
        alt={alt}
        width={320}
        height={692}
        loading={eager ? 'eager' : 'lazy'}
        decoding={eager ? 'sync' : 'async'}
        className="aspect-[390/844] w-full rounded-[1.25rem] object-cover object-top"
      />
    </div>
  );
}
