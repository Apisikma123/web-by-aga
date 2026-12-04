import { useRef, type PointerEvent, type ReactNode } from 'react';

interface IPhoneShowcaseProps {
  children: ReactNode;
  /** Ambient glow color behind the chassis, tuned to Web by Aga palette. */
  glow?: 'petrol' | 'champagne' | 'vermilion';
  /** Show subtle iOS 9:41 status strip behind Dynamic Island. */
  showStatusBar?: boolean;
  /** Width class; keeps strict 9:19.5 aspect ratio. */
  className?: string;
}

const glowMap = {
  petrol: 'from-[#166073]/35 via-[#0a343f]/20 to-[#e7c37e]/25',
  champagne: 'from-[#e7c37e]/35 via-[#166073]/18 to-[#0a343f]/25',
  vermilion: 'from-[#ef5a29]/30 via-[#e7c37e]/18 to-[#16171a]/20',
} as const;

/**
 * Interactive 9:19.5 iPhone 16 Pro showcase frame with hardware-accelerated
 * pointer 3D tilt (zero React re-renders), uniform top-left lighting,
 * proportional Dynamic Island, and theme-matched ambient glow.
 */
export function IPhoneShowcase({
  children,
  glow = 'petrol',
  showStatusBar = true,
  className = 'w-[292px] sm:w-[316px]',
}: IPhoneShowcaseProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - ny) * 9; // subtle max +/-4.5deg
    const ry = (nx - 0.5) * 10; // subtle max +/-5deg
    const gx = Math.round(nx * 100);
    const gy = Math.round(ny * 100);

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      el.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
      el.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
      el.style.setProperty('--gx', `${gx}%`);
      el.style.setProperty('--gy', `${gy}%`);
    });
  };

  const handlePointerLeave = () => {
    const el = frameRef.current;
    if (!el) return;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
    el.style.setProperty('--gx', '22%');
    el.style.setProperty('--gy', '14%');
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`group/iphone relative mx-auto select-none ${className}`}
    >
      {/* Ambient Theme Glow */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -inset-6 -z-10 rounded-[64px] bg-gradient-to-br opacity-80 blur-3xl transition-opacity duration-500 group-hover/iphone:opacity-100 ${glowMap[glow]}`}
      />

      {/* 3D Hardware-Accelerated Chassis (Top-Left Directional Light) */}
      <div
        ref={frameRef}
        style={{
          transform: 'perspective(1100px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)) translateZ(0)',
          transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        className="relative aspect-[9/19.5] w-full rounded-[46px] bg-gradient-to-br from-[#8A8F99] via-[#26292E] to-[#111215] p-[2.5px] shadow-[14px_28px_56px_-18px_rgba(6,24,30,0.48),4px_10px_22px_-8px_rgba(6,24,30,0.28)] will-change-transform"
      >
        {/* Hardware Side Buttons */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -left-[2.5px] top-[15%] h-[5%] w-[2.5px] rounded-l-sm bg-gradient-to-b from-[#7B808A] to-[#2C3037]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -left-[2.5px] top-[23%] h-[8.5%] w-[2.5px] rounded-l-sm bg-gradient-to-b from-[#7B808A] to-[#2C3037]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -left-[2.5px] top-[33.5%] h-[8.5%] w-[2.5px] rounded-l-sm bg-gradient-to-b from-[#7B808A] to-[#2C3037]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-[2.5px] top-[26%] h-[12%] w-[2.5px] rounded-r-sm bg-gradient-to-b from-[#4B5058] to-[#1B1D21]"
        />

        {/* Inner Obsidian Bezel */}
        <div className="relative h-full w-full overflow-hidden rounded-[43.5px] bg-[#08090B] p-[9px] shadow-[inset_1px_1px_1px_rgba(255,255,255,0.24),inset_-1px_-1px_2px_rgba(0,0,0,0.85)]">
          {/* Interactive Screen Surface */}
          <div className="relative flex h-full w-full flex-col overflow-hidden rounded-[35px] bg-[#FAF9F6]">
            {/* Top-Left Specular Glass Reflection (cursor-reactive) */}
            <div
              aria-hidden="true"
              style={{
                background:
                  'radial-gradient(circle at var(--gx, 22%) var(--gy, 14%), rgba(255,255,255,0.22), transparent 52%)',
              }}
              className="pointer-events-none absolute inset-0 z-30 opacity-75 transition-opacity duration-300 group-hover/iphone:opacity-100"
            />

            {/* Status Strip + Proportional Dynamic Island */}
            {showStatusBar ? (
              <div
                aria-hidden="true"
                className="relative z-20 flex h-10 shrink-0 items-center justify-between px-6 pt-1 text-[10px] font-bold tracking-tight text-ink"
              >
                <span>9:41</span>
                <div className="absolute left-1/2 top-2.5 flex h-[21px] w-[86px] -translate-x-1/2 items-center justify-end rounded-full bg-[#090A0C] px-2 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]">
                  <span className="size-2 rounded-full bg-[#18263C] ring-1 ring-[#3D5C88]/60" />
                </div>
                <div className="flex items-center gap-1">
                  <span className="inline-flex items-end gap-[1.5px]">
                    <span className="h-1 w-[2px] rounded-full bg-current" />
                    <span className="h-1.5 w-[2px] rounded-full bg-current" />
                    <span className="h-2 w-[2px] rounded-full bg-current" />
                    <span className="h-2.5 w-[2px] rounded-full bg-current" />
                  </span>
                  <span className="inline-flex h-2.5 w-4.5 items-center rounded-[3px] border border-current/60 p-[1px]">
                    <span className="h-full w-full rounded-[1px] bg-current" />
                  </span>
                </div>
              </div>
            ) : (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-2.5 z-20 flex h-[21px] w-[86px] -translate-x-1/2 items-center justify-end rounded-full bg-[#090A0C] px-2 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]"
              >
                <span className="size-2 rounded-full bg-[#18263C] ring-1 ring-[#3D5C88]/60" />
              </div>
            )}

            {/* Live Children Content (Interactive UI, WebP, or Video) */}
            <div className="relative z-10 min-h-0 flex-1 overflow-hidden">{children}</div>

            {/* Bottom Home Indicator */}
            <div aria-hidden="true" className="pointer-events-none relative z-20 flex h-5 shrink-0 items-center justify-center bg-transparent">
              <span className="h-[3.5px] w-24 rounded-full bg-ink/35" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
