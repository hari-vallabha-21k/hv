import { useRef } from 'react';
import { motion } from 'motion/react';
import { useIsMobile, useReducedMotionPref, useScrollFrame } from '../../hooks/useScroll';
import { EASE, reveal } from '../../lib/motion';
import { DrawnTick, Tape } from '../common/Icons';

const PHOTO =
  'https://images.unsplash.com/photo-1535341000823-01aa350a4fbb?fm=jpg&q=70&w=1000&auto=format&fit=crop';
const PHOTO_CREDIT = {
  name: 'Kevin Bhagat',
  href: 'https://unsplash.com/@kevnbhagat?utm_source=hv_consultancy&utm_medium=referral',
  site: 'https://unsplash.com/?utm_source=hv_consultancy&utm_medium=referral',
};

const EXPERTISE = [
  { t: 'Licences & registrations', d: 1500 },
  { t: 'Tax & audit', d: 1750 },
  { t: 'Payroll & staffing', d: 2000 },
];

export function Hero() {
  const mobile = useIsMobile();
  const reduced = useReducedMotionPref();
  const img = useRef<HTMLImageElement>(null);

  // Gentle parallax on the pinned photo (desktop only).
  useScrollFrame(() => {
    if (!img.current) return;
    img.current.style.transform =
      mobile || reduced ? 'scale(1.04)' : `translateY(${(Math.min(window.scrollY, 900) * 0.06).toFixed(1)}px) scale(1.08)`;
  });

  return (
    <section id="hero" className="hero" data-screen-label="§01 Hero">
      <div className="hero__copy">
        <motion.p className="eyebrow" {...reveal('fade')}>
          <span className="eyebrow__dash" aria-hidden="true" />
          YOUR COMPLETE BUSINESS SOLUTIONS PARTNER
        </motion.p>

        <h1 className="hero__h1" aria-label="Compliance handled. Your business, moving forward.">
          {/* The first line never fades, so it can paint as the LCP straight away. */}
          <motion.span
            aria-hidden="true"
            className="hero__h1-main"
            initial={{ y: 18 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.56, delay: 0.12, ease: EASE }}
          >
            Compliance handled.
          </motion.span>
          <span aria-hidden="true" className="hero__hand-wrap">
            <motion.span className="hero__hand" {...reveal('write', 700)}>
              Your business, moving forward.
            </motion.span>
            <svg viewBox="0 0 400 24" preserveAspectRatio="none" aria-hidden="true" className="hero__swash">
              <motion.path
                d="M4 16 C 90 6, 190 4, 300 9 S 380 14, 396 8"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.52, delay: 1.8, ease: EASE }}
              />
            </svg>
          </span>
        </h1>

        <motion.p className="hero__lead" {...reveal('fade', 500)}>
          Labour licence, GST, PF, ESI, TDS, trade licence, professional tax, FSSAI, PSARA, statutory audit, payroll
          and manpower. From setup to maintenance.
        </motion.p>

        <motion.div className="hero__ctas" {...reveal('file', 620)}>
          <a href="#services" className="btn-ink">
            Explore Our Services <span aria-hidden="true">→</span>
          </a>
          <a href="#contact" className="btn-outline">
            Talk to an Expert
          </a>
        </motion.div>
      </div>

      <div className="hero__pins">
        {/* Likely the largest paint at desktop: it lands into place but never fades, so LCP isn't held back. */}
        <motion.figure
          className="pinned"
          initial={{ x: -40, y: 30, rotate: -5 }}
          animate={{ x: 0, y: 0, rotate: 0 }}
          transition={{ duration: 0.72, delay: 0.4, ease: EASE }}
        >
          <div className="pinned__paper">
            <span aria-hidden="true" className="pushpin">
              <span className="pushpin__shadow" />
              <span className="pushpin__head" />
              <span className="pushpin__shine" />
            </span>
            <div className="pinned__frame">
              <img
                ref={img}
                src={PHOTO}
                alt="An office desk with a computer monitor, photographed in black and white"
                width={720}
                height={900}
                fetchPriority="high"
                decoding="async"
              />
              <span className="photo-credit">
                Photo by{' '}
                <a href={PHOTO_CREDIT.href} target="_blank" rel="noopener">
                  {PHOTO_CREDIT.name}
                </a>{' '}
                on{' '}
                <a href={PHOTO_CREDIT.site} target="_blank" rel="noopener">
                  Unsplash
                </a>
              </span>
            </div>
            <figcaption className="pinned__caption">Our desk, Hyderabad</figcaption>
          </div>
        </motion.figure>

        <motion.div className="index-card" {...reveal('land', 900)}>
          <div className="index-card__paper">
            <Tape style={{ left: '50%', top: -18, width: 96, marginLeft: -48, transform: 'rotate(-3deg)' }} />
            <p className="index-card__title">Our expertise</p>
            <ul>
              {EXPERTISE.map((x) => (
                <li key={x.t}>
                  <DrawnTick delay={x.d} style={{ flex: 'none', marginBottom: 8 }} />
                  {x.t}
                </li>
              ))}
            </ul>
            <a href="#services" className="index-card__link">
              See all services <span aria-hidden="true">→</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
