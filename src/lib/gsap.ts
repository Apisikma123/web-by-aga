type GsapBundle = {
  gsap: typeof import('gsap').default;
  ScrollTrigger: typeof import('gsap/ScrollTrigger').ScrollTrigger;
};

let cached: Promise<GsapBundle> | null = null;

export function loadGsap(): Promise<GsapBundle> {
  if (!cached) {
    cached = Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([g, st]) => {
      g.default.registerPlugin(st.ScrollTrigger);
      return { gsap: g.default, ScrollTrigger: st.ScrollTrigger };
    });
  }
  return cached;
}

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
