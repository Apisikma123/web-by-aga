import { useRef, type PointerEvent } from 'react';
import type { Icon as PhosphorIcon } from '@phosphor-icons/react';

type BadgeTone = 'petrol' | 'champagne' | 'ivory' | 'obsidian';
type BadgeSize = 'sm' | 'md' | 'lg';

interface Icon3DBadgeProps {
  icon: PhosphorIcon;
  tone?: BadgeTone;
  size?: BadgeSize;
  className?: string;
}

const toneClasses: Record<BadgeTone, string> = {
  petrol:
    'bg-gradient-to-b from-[#175D6E] via-[#0F4350] to-[#082932] text-[#E7C37E] border-t border-x border-[#2B7A8D]/45 border-b-[3px] border-b-[#04181F] shadow-[0_6px_14px_-4px_rgba(6,24,30,0.42),inset_0_1px_0_rgba(255,255,255,0.28),inset_0_-1px_2px_rgba(0,0,0,0.35)]',
  champagne:
    'bg-gradient-to-b from-[#F5DC9F] via-[#E5BE74] to-[#C2903A] text-[#0A252E] border-t border-x border-[#FFF0C7]/75 border-b-[3px] border-b-[#8B611B] shadow-[0_6px_14px_-4px_rgba(120,76,18,0.32),inset_0_1px_0_rgba(255,255,255,0.68),inset_0_-1px_2px_rgba(110,68,16,0.28)]',
  ivory:
    'bg-gradient-to-b from-[#FFFFFF] via-[#F4F6F6] to-[#DDE5E6] text-[#0A343F] border-t border-x border-white border-b-[3px] border-b-[#B6C3C6] shadow-[0_5px_12px_-4px_rgba(11,30,36,0.18),inset_0_1px_0_rgba(255,255,255,0.95),inset_0_-1px_2px_rgba(11,30,36,0.08)]',
  obsidian:
    'bg-gradient-to-b from-[#2F353E] via-[#1C2026] to-[#0E1014] text-[#FAF9F6] border-t border-x border-white/20 border-b-[3px] border-b-[#050608] shadow-[0_6px_14px_-4px_rgba(0,0,0,0.48),inset_0_1px_0_rgba(255,255,255,0.22),inset_0_-1px_2px_rgba(0,0,0,0.5)]',
};

const sizeClasses: Record<BadgeSize, { box: string; icon: number }> = {
  sm: { box: 'size-10 rounded-xl', icon: 20 },
  md: { box: 'size-12 rounded-2xl', icon: 24 },
  lg: { box: 'size-14 rounded-[18px]', icon: 28 },
};

/** Tactile 3D studio plaque badge powered by @phosphor-icons/react. */
export function Icon3DBadge({ icon: Icon, tone = 'petrol', size = 'md', className = '' }: Icon3DBadgeProps) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = Math.round(((e.clientX - rect.left) / rect.width) * 100);
    const y = Math.round(((e.clientY - rect.top) / rect.height) * 100);
    ref.current.style.setProperty('--ix', `${x}%`);
    ref.current.style.setProperty('--iy', `${y}%`);
  };

  const onLeave = () => {
    if (!ref.current) return;
    ref.current.style.setProperty('--ix', '24%');
    ref.current.style.setProperty('--iy', '16%');
  };

  const sz = sizeClasses[size];

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      aria-hidden="true"
      className={`group/icon3d relative inline-grid shrink-0 place-items-center overflow-hidden transition-transform duration-200 ease-out hover:-translate-y-0.5 active:translate-y-0.5 ${sz.box} ${toneClasses[tone]} ${className}`}
    >
      <span
        style={{
          background:
            'radial-gradient(circle at var(--ix, 24%) var(--iy, 16%), rgba(255,255,255,0.34), transparent 58%)',
        }}
        className="pointer-events-none absolute inset-0 opacity-65 transition-opacity duration-200 group-hover/icon3d:opacity-95"
      />
      <Icon
        size={sz.icon}
        weight="duotone"
        className="relative z-10 drop-shadow-[0_1px_1px_rgba(0,0,0,0.22)]"
      />
    </div>
  );
}
