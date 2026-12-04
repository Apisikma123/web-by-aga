import type { ReactNode } from 'react';

interface FrameProps {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
}

export function BrowserFrame({ src, alt, className = '', eager = false }: FrameProps) {
  const smSrc = src.replace('-desktop.webp', '-desktop-sm.webp');

  return (
    <div
      className={`overflow-hidden rounded-2xl bg-white shadow-[0_20px_50px_-20px_rgba(6,24,30,0.38)] ring-1 ring-black/10 ${className}`}
    >
      <div
        className="flex h-7 items-center justify-between border-b border-black/6 bg-[#F3F4F6] px-3 sm:h-8"
        aria-hidden="true"
      >
        <div className="flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-[#FF5F56]" />
          <span className="size-2 rounded-full bg-[#FFBD2E]" />
          <span className="size-2 rounded-full bg-[#27C93F]" />
        </div>
        <span className="h-3.5 w-28 rounded-full bg-black/[0.06] sm:w-36" />
        <span className="w-8" />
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

/** Realistic iPhone 16 Pro Titanium miniature frame for portfolio previews. */
export function PhoneFrame({ src, alt, className = '', eager = false }: FrameProps) {
  return (
    <div
      className={`relative rounded-[1.55rem] bg-gradient-to-br from-[#686C73] via-[#1C1E22] to-[#4A4E55] p-[1.5px] shadow-[0_18px_40px_-12px_rgba(0,0,0,0.55)] sm:rounded-[1.9rem] ${className}`}
    >
      {/* Side Hardware Buttons */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-[2px] top-[18%] h-[7%] w-[2px] rounded-l-sm bg-[#4A4E55]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-[2px] top-[28%] h-[11%] w-[2px] rounded-l-sm bg-[#4A4E55]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-[2px] top-[25%] h-[13%] w-[2px] rounded-r-sm bg-[#4A4E55]"
      />

      {/* Inner Obsidian Bezel */}
      <div className="relative overflow-hidden rounded-[1.45rem] bg-[#090A0C] p-[3.5px] ring-1 ring-inset ring-white/12 sm:rounded-[1.78rem] sm:p-[5px]">
        <div className="relative overflow-hidden rounded-[1.2rem] bg-white sm:rounded-[1.48rem]">
          {/* Dynamic Island */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[5px] z-10 flex h-[9px] w-[30%] -translate-x-1/2 items-center justify-end rounded-full bg-[#090A0C] px-1 shadow-xs sm:top-[6px] sm:h-[11px]"
          >
            <span className="size-[3.5px] rounded-full bg-[#1C2434] ring-1 ring-[#3A4D6B]/60 sm:size-[4px]" />
          </div>

          <img
            src={src}
            alt={alt}
            width={320}
            height={692}
            loading={eager ? 'eager' : 'lazy'}
            decoding={eager ? 'sync' : 'async'}
            className="aspect-[390/844] w-full object-cover object-top"
          />

          {/* iOS Home Indicator */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[4px] left-1/2 z-10 h-[2.5px] w-[34%] -translate-x-1/2 rounded-full bg-black/45 mix-blend-difference sm:bottom-[5px]"
          />
        </div>
      </div>
    </div>
  );
}

/** Full-scale interactive iPhone 16 Pro Titanium shell (390x844 viewport) for live demo inspection. */
export function IPhoneDeviceShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative mx-auto w-[390px] max-w-full rounded-[52px] bg-gradient-to-br from-[#72767E] via-[#1C1E22] to-[#4E525A] p-[3px] shadow-[0_40px_90px_-20px_rgba(0,0,0,0.65)]">
      {/* Side Buttons */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-[3px] top-[128px] h-8 w-[3px] rounded-l-sm bg-[#595D65]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-[3px] top-[178px] h-14 w-[3px] rounded-l-sm bg-[#595D65]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-[3px] top-[244px] h-14 w-[3px] rounded-l-sm bg-[#595D65]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-[3px] top-[196px] h-20 w-[3px] rounded-r-sm bg-[#595D65]"
      />

      {/* Inner Bezel */}
      <div className="relative overflow-hidden rounded-[49px] bg-[#090A0C] p-[11px] ring-1 ring-inset ring-white/15">
        <div className="relative overflow-hidden rounded-[39px] bg-white">
          {/* iOS Status Bar + Dynamic Island */}
          <div
            aria-hidden="true"
            className="relative z-20 flex h-11 items-center justify-between bg-[#090A0C] px-7 text-[11px] font-semibold tracking-tight text-white"
          >
            <span>9:41</span>
            <div className="absolute left-1/2 top-2.5 flex h-[24px] w-[104px] -translate-x-1/2 items-center justify-end rounded-full bg-black px-2.5 ring-1 ring-white/10">
              <span className="size-2.5 rounded-full bg-[#152033] ring-1 ring-[#3B5998]/60" />
            </div>
            <div className="flex items-center gap-1.5">
              <span className="inline-flex items-end gap-[1.5px]">
                <span className="h-1.5 w-[2px] rounded-full bg-white" />
                <span className="h-2 w-[2px] rounded-full bg-white" />
                <span className="h-2.5 w-[2px] rounded-full bg-white" />
                <span className="h-3 w-[2px] rounded-full bg-white" />
              </span>
              <span className="inline-flex h-2.5 w-5 items-center rounded-[3px] border border-white/60 p-[1.5px]">
                <span className="h-full w-full rounded-[1px] bg-white" />
              </span>
            </div>
          </div>

          {/* Live Interactive Viewport */}
          <div className="h-[min(740px,calc(100dvh-160px))] w-full bg-white">{children}</div>

          {/* Bottom Home Indicator Bar */}
          <div aria-hidden="true" className="flex h-6 items-center justify-center bg-[#090A0C]">
            <span className="h-[4px] w-32 rounded-full bg-white/80" />
          </div>
        </div>
      </div>
    </div>
  );
}
