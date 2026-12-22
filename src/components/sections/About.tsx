import { motion } from 'motion/react';
import { VALUES } from '../../data/content';
import { reveal } from '../../lib/motion';
import { DrawnTick } from '../common/Icons';
import { SplitHeading } from '../common/SplitHeading';

export function About() {
  return (
    <section id="about" className="about section" data-screen-label="§02 About">
      <div className="about__grid">
        <div className="about__copy">
          <motion.p className="eyebrow" {...reveal('fade')}>
            <span className="eyebrow__dash" aria-hidden="true" />
            About HV Consultancy
          </motion.p>
          <SplitHeading className="h2 about__h2" text="We keep your file in order, so you can run the business." />
          <motion.p className="about__p" {...reveal('file', 120)}>
            HV Consultancy is a small HR and compliance practice in Hyderabad. We help business owners with licences,
            GST, PF, ESI, TDS, professional tax, payroll and manpower.
          </motion.p>
          <motion.p className="about__quote" {...reveal('file', 220)}>
            If you know a form is due but not which one, or what it needs, call us. We explain it in plain words, ask
            only for what is missing, and prepare it properly.
          </motion.p>
        </div>

        <motion.div className="checklist" {...reveal('file', 120)}>
          <p className="checklist__head">What you get</p>
          <ul>
            {VALUES.map((t, i) => (
              <motion.li key={t} {...reveal('file', 220 + i * 110)}>
                <DrawnTick delay={520 + i * 110} size={22} width={2.4} className="checklist__tick" />
                <span>{t}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
