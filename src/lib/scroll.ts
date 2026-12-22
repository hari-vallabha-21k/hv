import { prefersReducedMotion } from './motion';

let anim = 0;

/** Eased window scroll (ease-out quint), as in the design. Jumps under reduced motion. */
export function scrollToY(y: number, dur = 800) {
  cancelAnimationFrame(anim);
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const target = Math.max(0, Math.min(max, y));
  if (prefersReducedMotion()) {
    window.scrollTo(0, target);
    return;
  }
  const s0 = window.scrollY;
  const d = target - s0;
  const t0 = performance.now();
  const step = (now: number) => {
    const t = Math.min(1, (now - t0) / dur);
    window.scrollTo(0, s0 + d * (1 - Math.pow(1 - t, 5)));
    if (t < 1) anim = requestAnimationFrame(step);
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
  scrollToY(docTop(el) - Math.max(mobile ? 8 : 0, header + 8 - pad), 900);
}
