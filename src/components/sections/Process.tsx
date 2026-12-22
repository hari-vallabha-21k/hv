import { useRef, useState } from 'react';
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform, type MotionValue } from 'motion/react';
import { STEPS } from '../../data/content';
import { useMediaQuery, useReducedMotionPref } from '../../hooks/useScroll';
import { reveal } from '../../lib/motion';
import { SplitHeading } from '../common/SplitHeading';

const LAST = STEPS.length - 1;

/** One step, plus the hairline to the next one, which fills as you scroll. */
function Step({ i, on, progress, vertical }: { i: number; on: boolean; progress: MotionValue<number>; vertical: boolean }) {
  const fill = useTransform(progress, [i / LAST, (i + 1) / LAST], [0, 1]);
  const p = STEPS[i];

  return (
    <li className="step" data-on={on ? '1' : '0'}>
      {i < LAST && (
        <span className="step__line" aria-hidden="true">
          <motion.span style={vertical ? { scaleY: fill } : { scaleX: fill }} />
        </span>
      )}
      <div className="step__badge">{p.n}</div>
      <div className="step__text">
        <h3>{p.t}</h3>
        <p>{p.d}</p>
      </div>
    </li>
  );
}

export function Process() {
  // Steps stack vertically on phones and tablets.
  const vertical = useMediaQuery('(max-width: 1024px)');
  const reduced = useReducedMotionPref();
  const list = useRef<HTMLOListElement>(null);
  const [reached, setReached] = useState(-1);

  const { scrollYProgress } = useScroll({
    target: list,
    offset: vertical ? ['start 0.75', 'end 0.65'] : ['start 0.9', 'start 0.35'],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 110, damping: 28, restDelta: 0.001 });
  const full = useTransform(progress, () => 1);

  // A step lights when the line reaches it, and stays lit.
  useMotionValueEvent(progress, 'change', (v) => {
    const i = v > 0.02 ? Math.min(LAST, Math.floor(v * LAST + 0.04)) : -1;
    setReached((prev) => Math.max(prev, i));
  });

  return (
    <section id="process" className="process section" data-screen-label="§05 How it works">
      <div className="grid12 process__head">
        <div className="process__title">
          <motion.p className="eyebrow" {...reveal('fade')}>
            <span className="eyebrow__dash" aria-hidden="true" />
            How it works
          </motion.p>
          <SplitHeading className="h2 process__h2" text="From a pile of papers to a filed form." />
        </div>
        <motion.p className="process__intro" {...reveal('file', 150)}>
          Four steps. You do the first two. We do the rest and keep you told.
        </motion.p>
      </div>

      <ol ref={list} className="steps">
        {STEPS.map((p, i) => (
          <Step key={p.n} i={i} vertical={vertical} on={reduced || i <= reached} progress={reduced ? full : progress} />
        ))}
      </ol>

      <a href="#services" className="process__cta">
        Start with step 1: choose a service <span aria-hidden="true">→</span>
      </a>
    </section>
  );
}
