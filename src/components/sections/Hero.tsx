import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useIsMobile, useReducedMotionPref, useScrollFrame } from '../../hooks/useScroll';
import { EASE, reveal } from '../../lib/motion';

const PHOTO =
  'https://images.unsplash.com/photo-1535341000823-01aa350a4fbb?fm=jpg&q=70&w=1000&auto=format&fit=crop';
const PHOTO_CREDIT = {
  name: 'Kevin Bhagat',
  href: 'https://unsplash.com/@kevnbhagat?utm_source=hv_consultancy&utm_medium=referral',
  site: 'https://unsplash.com/?utm_source=hv_consultancy&utm_medium=referral',
};

const EXPERTISE = ['Licences & registrations', 'Tax & audit', 'Payroll & staffing'];

export function Hero() {
  const mobile = useIsMobile();
  const reduced = useReducedMotionPref();
  const img = useRef<HTMLImageElement>(null);

  // The card drifts up faster than the photo as you scroll, which gives the pair some depth.
  const { scrollY } = useScroll();
  const lift = useTransform(scrollY, [0, 700], [0, -64]);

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
          <motion.span
            className="eyebrow__dash"
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: EASE }}
          />
          Compliance consultancy in Hyderabad
        </motion.p>

        <h1 className="hero__h1" aria-label="Compliance handled. Your business, moving forward.">
          {/* The first line never fades, so it can paint as the LCP straight away. */}
          <motion.span
            aria-hidden="true"
            className="hero__h1-main"
            initial={{ y: 28 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
          >
            Compliance handled.
          </motion.span>
          <span aria-hidden="true" className="hero__hand-wrap">
            <motion.span className="hero__hand" {...reveal('write', 450)}>
              Your business, moving forward.
            </motion.span>
            <svg viewBox="0 0 400 24" preserveAspectRatio="none" aria-hidden="true" className="hero__swash">
              <motion.path
                d="M0 12 L400 12"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.1, delay: 1.2, ease: EASE }}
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
        {/* Likely the largest paint at desktop: it never fades, so LCP isn't held back. */}
        <figure className="pinned">
          <motion.span
            aria-hidden="true"
            className="pinned__rule"
            initial={{ x: 0, y: 0, opacity: 0 }}
            animate={{ x: 18, y: 18, opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.7, ease: EASE }}
          />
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
        </figure>

        <motion.div className="index-card" style={mobile || reduced ? undefined : { y: lift }}>
          <motion.div className="index-card__paper" {...reveal('file', 800)}>
            <p className="index-card__title">Our expertise</p>
            <ul>
              {EXPERTISE.map((x, i) => (
                <motion.li key={x} {...reveal('file', 1000 + i * 130)}>
                  {x}
                </motion.li>
              ))}
            </ul>
            <a href="#services" className="index-card__link">
              See all services <span aria-hidden="true">→</span>
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
