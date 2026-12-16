import type { MotionProps, Transition } from 'motion/react';

/** The design's one ease: calm, no bounce. */
export const EASE = [0.22, 1, 0.36, 1] as const;
export const EASE_CSS = 'cubic-bezier(.22,1,.36,1)';

export const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const easeInOutCubic = (x: number) =>
  x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Reveal kinds, ported from the design:
 * - fade:  opacity only
 * - file:  slides up 18px as it fades in, like paper dropped on a pile
 * - land:  drops in from the left with a slight spin, like a sheet set down
 * - rise:  rises out of an overflow mask (parent must clip)
 * - write: wipes in left to right, like handwriting
 *
 * `rotate` is the element's resting tilt, kept at the end of the reveal.
 * Under reduced motion (MotionConfig reducedMotion="user") Motion drops the
 * movement and keeps the fade.
 */
export type RevealKind = 'fade' | 'file' | 'land' | 'rise' | 'write';

const DUR: Record<RevealKind, number> = { fade: 0.5, file: 0.56, land: 0.72, rise: 0.64, write: 0.95 };

export function reveal(kind: RevealKind, delayMs = 0, rotate = 0): MotionProps {
  const delay = delayMs / 1000;
  const duration = DUR[kind];
  const t: Transition = { duration, delay, ease: EASE };
  const hidden: Record<string, number | string> = { opacity: 0 };
  const shown: Record<string, number | string> = { opacity: 1 };

  if (kind === 'file') {
    hidden.y = 18;
    shown.y = 0;
  } else if (kind === 'rise') {
    hidden.y = '105%';
    shown.y = '0%';
  } else if (kind === 'land') {
    hidden.x = -40;
    hidden.y = 30;
    hidden.rotate = rotate - 5;
    shown.x = 0;
    shown.y = 0;
    shown.rotate = rotate;
  } else if (kind === 'write') {
    hidden.clipPath = 'inset(-10% 100% -20% 0%)';
    shown.clipPath = 'inset(-10% -5% -20% 0%)';
  }
  if (kind !== 'land' && rotate) {
    hidden.rotate = rotate;
    shown.rotate = rotate;
  }

  return {
    initial: hidden,
    whileInView: shown,
    viewport: { once: true, amount: 0 },
    transition:
      kind === 'write'
        ? { ...t, ease: [0.45, 0.05, 0.55, 0.95], opacity: { duration: 0.08, delay } }
        : t,
  };
}

/**
 * "rise" for text inside an overflow mask. The mask is what gets watched: a child
 * pushed fully below a clipping parent never intersects the viewport, so a
 * whileInView on the child alone may never fire.
 *   <motion.span className="mask" {...riseMask()}>
 *     <motion.span {...riseChild(120)}>…</motion.span>
 *   </motion.span>
 */
export function riseMask(): MotionProps {
  return { initial: 'hidden', whileInView: 'shown', viewport: { once: true, amount: 0 } };
}

export function riseChild(delayMs = 0): MotionProps {
  return {
    variants: {
      hidden: { y: '105%', opacity: 0 },
      shown: { y: '0%', opacity: 1, transition: { duration: DUR.rise, delay: delayMs / 1000, ease: EASE } },
    },
  };
}

/** A hand-drawn tick that draws itself when in view. */
export function tickDraw(delayMs = 0): MotionProps {
  return {
    initial: { pathLength: 0 },
    whileInView: { pathLength: 1 },
    viewport: { once: true, amount: 0 },
    transition: { duration: 0.52, delay: delayMs / 1000, ease: EASE },
  };
}
