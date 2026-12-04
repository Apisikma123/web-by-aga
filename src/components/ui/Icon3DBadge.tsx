import { useRef, type PointerEvent } from 'react';
import type { Icon as PhosphorIcon } from '@phosphor-icons/react/dist/lib/types';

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
    'bg-gradient-to-br from-[#16596A] via-[#0E3F4C] to-[#07242C] text-[#E7C37E] border-white/18 shadow-[2px_6px_12px_-3px_rgba(6,24,30,0.34),6px_14px_24px_-10px_rgba(10,52,63,0.38),inset_1px_1px_1px_rgba(255,255,255,0.36),inset_-1px_-2px_4px_rgba(4,16,20,0.48)]',
  champagne:
    'bg-gradient-to-br from-[#F3D79B] via-[#E7C37E] to-[#B98635] text-[#0A252E] border-white/40 shadow-[2px_6px_12px_-3px_rgba(141,88,24,0.28),6px_14px_24px_-10px_rgba(141,88,24,0.32),inset_1px_1px_1px_rgba(255,255,255,0.72),inset_-1px_-2px_4px_rgba(110,68,16,0.32)]',
  ivory:
    'bg-gradient-to-br from-white via-[#F5F7F8] to-[#DCE5E7] text-[#0A343F] border-white/80 shadow-[2px_5px_10px_-3px_rgba(11,30,36,0.14),6px_12px_22px_-10px_rgba(10,52,63,0.18),inset_1px_1px_1px_rgba(255,255,255,0.95),inset_-1px_-2px_4px_rgba(11,30,36,0.1)]',
  obsidian:
    'bg-gradient-to-br from-[#2B3038] via-[#17191E] to-[#0B0C0E] text-[#FAF9F6] border-white/15 shadow-[2px_6px_12px_-3px_rgba(0,0,0,0.42),6px_14px_24px_-10px_rgba(0,0,0,0.45),inset_1px_1px_1px_rgba(255,255,255,0.26),inset_-1px_-2px_4px_rgba(0,0,0,0.6)]',
};

const sizeClasses: Record<BadgeSize, { box: string; icon: number }> = {
  sm: { box: 'size-9 rounded-xl', icon: 19 },
  md: { box: 'size-12 rounded-2xl', icon: 24 },
  lg: { box: 'size-14 rounded-[18px]', icon: 28 },
};

/**
 * Tactile 2.5D Icon System powered by Phosphor Duotone icons: warm, human,
 * uniform top-left lighting, multi-layered shadow, and cursor-tracking sheen
 * without heavy 3D image assets or React state re-renders.
 */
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
    ref.current.style.setProperty('--ix', '20%');
    ref.current.style.setProperty('--iy', '15%');
  };

  const sz = sizeClasses[size];

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      aria-hidden="true"
      className={`group/icon3d relative inline-grid shrink-0 place-items-center overflow-hidden border backdrop-blur-md transition-transform duration-300 ease-out hover:-translate-y-0.5 ${sz.box} ${toneClasses[tone]} ${className}`}
    >
      <span
        style={{
          background:
            'radial-gradient(circle at var(--ix, 20%) var(--iy, 15%), rgba(255,255,255,0.42), transparent 60%)',
        }}
        className="pointer-events-none absolute inset-0 opacity-70 transition-opacity duration-300 group-hover/icon3d:opacity-100"
      />
      <Icon
        size={sz.icon}
        weight="duotone"
        className="relative z-10 drop-shadow-[1px_2px_2px_rgba(0,0,0,0.18)]"
      />
    </div>
  );
}
