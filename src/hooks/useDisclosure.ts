import { useEffect, useState } from 'react';

/** State buka/tutup untuk menu mobile: tutup dengan Escape dan saat layar melebar. */
export function useDisclosure(closeAbove = 1024) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    const mq = window.matchMedia(`(min-width: ${closeAbove}px)`);
    const onWide = () => mq.matches && setOpen(false);
    window.addEventListener('keydown', onKey);
    mq.addEventListener('change', onWide);
    return () => {
      window.removeEventListener('keydown', onKey);
      mq.removeEventListener('change', onWide);
    };
  }, [open, closeAbove]);

  return { open, toggle: () => setOpen((v) => !v), close: () => setOpen(false) };
}
