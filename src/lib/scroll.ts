import { prefersReducedMotion } from './motion';

let anim = 0;
const stop = () => cancelAnimationFrame(anim);

/**
 * Eased window scroll (ease-out quint), as in the design. Jumps under reduced motion.
 * Pass a function when the target can move: sections below the fold grow as they
 * open, so it is re-read every frame and followed briefly after the ease ends.
 */
export function scrollToY(to: number | (() => number), dur = 800) {
  stop();
  const target = () =>
    Math.max(0, Math.min(document.documentElement.scrollHeight - window.innerHeight, typeof to === 'function' ? to() : to));
  if (prefersReducedMotion()) {
    window.scrollTo(0, target());
    return;
  }
  const s0 = window.scrollY;
  const t0 = performance.now();
  const until = dur + (typeof to === 'function' ? 700 : 0);
  // The reader taking over ends the animation.
  window.addEventListener('wheel', stop, { once: true, passive: true });
  window.addEventListener('touchstart', stop, { once: true, passive: true });
  const step = (now: number) => {
    const t = Math.min(1, (now - t0) / dur);
    window.scrollTo(0, s0 + (target() - s0) * (1 - Math.pow(1 - t, 5)));
    if (now - t0 < until) anim = requestAnimationFrame(step);
  };
  anim = requestAnimationFrame(step);
}

export function docTop(el: Element) {
  return el.getBoundingClientRect().top + window.scrollY;
}

export function scrollToId(id: string) {
  if (id === 'hero' || id === 'top') return scrollToY(0, 900);
  const el = document.getElementById(id);
  if (!el) return;
  const mobile = window.matchMedia('(max-width: 760px)').matches;
  // Keep the heading clear of the fixed header where a section has little top padding.
  const header = document.querySelector<HTMLElement>('.hdr')?.offsetHeight ?? 0;
  const pad = parseFloat(getComputedStyle(el).paddingTop) || 0;
  scrollToY(() => docTop(el) - Math.max(mobile ? 8 : 0, header + 8 - pad), 900);
}
