export function onFirstInteraction(cb: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  if (window.scrollY > 0) {
    cb();
    return () => {};
  }
  let fired = false;
  const events: (keyof WindowEventMap)[] = ['scroll', 'wheel', 'touchstart', 'pointerdown', 'keydown'];
  const trigger = () => {
    if (fired) return;
    fired = true;
    events.forEach((ev) => window.removeEventListener(ev, trigger));
    cb();
  };
  events.forEach((ev) => window.addEventListener(ev, trigger, { passive: true, once: true }));
  return () => {
    fired = true;
    events.forEach((ev) => window.removeEventListener(ev, trigger));
  };
}
