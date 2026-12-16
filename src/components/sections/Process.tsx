import { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { STEPS } from '../../data/content';
import { useMediaQuery, useReducedMotionPref, useScrollFrame } from '../../hooks/useScroll';
import { clamp, reveal } from '../../lib/motion';
import { TICK_D } from '../common/Icons';

interface FlightGeo {
  key: string;
  len: number;
  stops: number[];
}

/** Builds the paper plane's dotted flight path through the four step badges. */
function buildPath(pts: { x: number; y: number }[], mobile: boolean) {
  let prev = mobile ? { x: 28, y: -56 } : { x: -40, y: -128 };
  const start = `M ${prev.x} ${prev.y} `;
  const segs: string[] = [];
  const ends: number[] = [];
  pts.forEach((p, i) => {
    if (mobile) {
      const dy = p.y - prev.y;
      segs.push(`C ${prev.x + 44} ${prev.y + dy * 0.3} ${p.x + 44} ${p.y - dy * 0.55} ${p.x} ${p.y}`);
    } else if (i === 2) {
      // A little loop-the-loop before the third step.
      const m = { x: (prev.x + p.x) / 2, y: -96 };
      segs.push(`C ${prev.x + 40} ${prev.y - 100} ${m.x - 70} ${m.y + 10} ${m.x} ${m.y}`);
      segs.push(`C ${m.x + 90} ${m.y - 20} ${m.x + 30} ${m.y - 120} ${m.x - 10} ${m.y - 70}`);
      segs.push(`C ${m.x - 40} ${m.y - 30} ${m.x + 20} ${m.y + 10} ${p.x} ${p.y}`);
    } else {
      const dx = p.x - prev.x;
      segs.push(`C ${prev.x + dx * 0.45} ${Math.min(prev.y, p.y) - 110} ${p.x - dx * 0.3} ${p.y - 90} ${p.x} ${p.y}`);
    }
    ends[i] = segs.length;
    prev = p;
  });
  return { start, segs, ends };
}

export function Process() {
  // Steps stack vertically (and the plane flies down the side) on phones and tablets.
  const mobile = useMediaQuery('(max-width: 1024px)');
  const reduced = useReducedMotionPref();
  const [on, setOn] = useState<boolean[]>(() => STEPS.map(() => false));
  const onRef = useRef(on);
  const tape = useRef<HTMLDivElement>(null);
  const track = useRef<SVGPathElement>(null);
  const done = useRef<SVGPathElement>(null);
  const plane = useRef<SVGGElement>(null);
  const geo = useRef<FlightGeo | null>(null);

  const activate = (i: number) => {
    if (onRef.current[i]) return;
    const next = onRef.current.slice();
    next[i] = true;
    onRef.current = next;
    setOn(next);
  };

  useScrollFrame(() => {
    const t = tape.current, tr = track.current, dn = done.current, pl = plane.current;
    if (!t || !tr || !dn || !pl) return;
    const steps = [...t.querySelectorAll<HTMLElement>('[data-step]')];
    const key = `${t.clientWidth}|${mobile}|${steps.map((s) => `${s.offsetLeft},${s.offsetTop}`).join(';')}`;
    if (!geo.current || geo.current.key !== key) {
      const pts = steps.map((s) => ({ x: s.offsetLeft + 28, y: s.offsetTop - 2 }));
      const { start, segs, ends } = buildPath(pts, mobile);
      const stopsLen = ends.map((n) => {
        tr.setAttribute('d', start + segs.slice(0, n).join(' '));
        return tr.getTotalLength();
      });
      tr.setAttribute('d', start + segs.join(' '));
      dn.setAttribute('d', tr.getAttribute('d')!);
      const len = tr.getTotalLength() || 1;
      geo.current = {
        key,
        len,
        stops: stopsLen.map((l, i) => Math.min(0.995, Math.max(0.02, l / len - (i === stopsLen.length - 1 ? 0 : 0.01)))),
      };
    }
    const { len, stops } = geo.current;

    if (reduced) {
      dn.style.strokeDasharray = `${len} ${len + 20}`;
      pl.style.opacity = '0';
      stops.forEach((_, i) => activate(i));
      return;
    }

    const H = window.innerHeight;
    const top = t.getBoundingClientRect().top;
    const last = steps[steps.length - 1];
    const tp = mobile
      ? clamp((H * 0.7 - top + 56) / ((last?.offsetTop || 1) + 56))
      : clamp((H * 0.92 - top) / (H * 0.7));
    const at = tp * len;
    if (!isFinite(at)) return;
    const p1 = tr.getPointAtLength(at);
    const p2 = tr.getPointAtLength(Math.min(len, at + 2));
    const p0 = tr.getPointAtLength(Math.max(0, at - 2));
    const ang = (Math.atan2(p2.y - p0.y, p2.x - p0.x) * 180) / Math.PI;
    pl.setAttribute('transform', `translate(${p1.x.toFixed(1)} ${p1.y.toFixed(1)}) rotate(${ang.toFixed(1)})`);
    pl.style.opacity = tp >= 0.999 ? '0' : '1';
    dn.style.strokeDasharray = `${at.toFixed(1)} ${len + 20}`;
    stops.forEach((s, i) => {
      if (tp >= s) activate(i);
    });
  });

  return (
    <section id="process" className="process section" data-screen-label="§05 How it works">
      <div className="sec-num process__num" aria-hidden="true">
        § 05
      </div>
      <div className="grid12 process__head">
        <div className="process__title">
          <motion.p className="mono-label process__eyebrow" {...reveal('fade')}>
            HOW IT WORKS
          </motion.p>
          <motion.h2 className="h2" {...reveal('file')}>
            From a pile of papers to a filed form.
          </motion.h2>
        </div>
        <motion.p className="process__intro" {...reveal('file', 100)}>
          Four steps. You do the first two. We do the rest and keep you told.
        </motion.p>
      </div>

      <div ref={tape} className="tape-steps">
        <svg aria-hidden="true" className="flight">
          <path ref={track} className="flight__track" />
          <path ref={done} className="flight__done" />
          <g ref={plane}>
            <g transform="scale(1.25)">
              <path d="M10 0 L-14 -11 L-7 0 L-14 11 Z" className="flight__wing" />
              <path d="M10 0 L-7 0 L-11 6 Z" className="flight__fold" />
            </g>
          </g>
        </svg>
        <ol className="steps">
          {STEPS.map((p, i) => (
            <li key={p.n} data-step="1" data-on={on[i] ? '1' : '0'} className="step">
              <div className="step__badge">
                <span className="step__slot" />
                <span className="step__num">{p.n}</span>
              </div>
              <div className="step__text">
                <div className="step__title">
                  <h3>{p.t}</h3>
                  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                    <path d={TICK_D} pathLength={1} className="step__tick" />
                  </svg>
                </div>
                <p>{p.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <a href="#services" className="process__cta">
        Start with step 1: choose a service <span aria-hidden="true">→</span>
      </a>
    </section>
  );
}
