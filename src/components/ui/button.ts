const base =
  'inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 text-[15px] font-semibold transition-base active:scale-[0.98] disabled:cursor-not-allowed';

const variants = {
  blue: 'bg-forest text-white hover:bg-forest-soft',
  forest: 'bg-forest text-white hover:bg-forest-soft',
  navy: 'bg-forest text-white hover:bg-forest-soft',
  accent: 'bg-accent text-white hover:bg-[#7f5017]',
  lime: 'bg-lime text-forest hover:bg-[#f0d195]',
  white: 'bg-white text-forest hover:bg-mist',
  outline: 'border border-ink/18 text-ink hover:border-forest hover:bg-white',
  outlineLight: 'border border-white/35 text-white hover:border-white hover:bg-white/10',
} as const;

export type ButtonVariant = keyof typeof variants;

export function btn(variant: ButtonVariant, extra = ''): string {
  return `${base} ${variants[variant]} ${extra}`;
}
