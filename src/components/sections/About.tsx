import { motion } from 'motion/react';
import { VALUES } from '../../data/content';
import { reveal } from '../../lib/motion';
import { DrawnTick } from '../common/Icons';

export function About() {
  return (
    <section id="about" className="about section" data-screen-label="§02 About">
      <div className="folder">
        <div className="folder__tab" aria-hidden="true">
          CLIENT FILE · ABOUT US
        </div>
        <div className="folder__body">
          <div className="about__copy">
            <motion.p className="mono-label about__eyebrow" {...reveal('fade')}>
              ABOUT HV CONSULTANCY
            </motion.p>
            <motion.h2 className="h2 about__h2" {...reveal('file')}>
              We keep your file in order, so you can run the business.
            </motion.h2>
            <motion.p className="about__p" {...reveal('file', 80)}>
              HV Consultancy is a small HR and compliance practice in Hyderabad. We help business owners with licences,
              GST, PF, ESI, TDS, professional tax, payroll and manpower.
            </motion.p>
            <motion.div className="sticky-note" {...reveal('file', 160, -1.2)}>
              <span aria-hidden="true" className="sticky-note__tape" />
              <p>
                If you know a form is due but not which one, or what it needs, call us. We explain it in plain words,
                ask only for what is missing, and prepare it properly.
              </p>
            </motion.div>
          </div>

          <motion.div className="checklist" {...reveal('land', 120, 1.4)}>
            <span aria-hidden="true" className="checklist__clip" />
            <div className="checklist__head">
              <span>WHAT YOU GET</span>
              <span>04 ITEMS</span>
            </div>
            <ul>
              {VALUES.map((t, i) => (
                <li key={t}>
                  <span aria-hidden="true" className="checkbox">
                    <DrawnTick delay={200 + i * 100} size={30} width={2.8} className="checkbox__tick" />
                  </span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            <p className="checklist__sig">Checked by HV Consultancy</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
