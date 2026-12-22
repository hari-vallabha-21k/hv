import { motion } from 'motion/react';
import { EASE, reveal } from '../../lib/motion';
import { FileStack3D } from '../three/FileStack3D';

export function Hero() {
  return (
    <section id="hero" className="hero" data-screen-label="§01 Hero">
      <div className="hero__copy">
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
          <motion.span aria-hidden="true" className="hero__hand" {...reveal('write', 450)}>
            Your business, moving forward.
          </motion.span>
        </h1>

        <motion.p className="hero__lead" {...reveal('file', 550)}>
          Licences, registrations, tax filings, audit, payroll and manpower for businesses in Hyderabad, from the first
          application to every renewal.
        </motion.p>

        <motion.div className="hero__ctas" {...reveal('file', 700)}>
          <a href="#services" className="btn-ink">
            Explore Our Services <span aria-hidden="true">→</span>
          </a>
          <a href="#contact" className="btn-outline">
            Talk to an Expert
          </a>
        </motion.div>
      </div>

      <FileStack3D />
    </section>
  );
}
