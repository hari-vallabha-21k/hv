import { useRef } from 'react';
import { motion } from 'motion/react';
import { FOOTER_LINKS } from '../../data/content';
import { SERVICES } from '../../data/services';
import { useScrollFrame } from '../../hooks/useScroll';
import { reveal, riseChild, riseMask } from '../../lib/motion';
import { scrollToY } from '../../lib/scroll';
import { SITE, WA_GENERAL, mailHref, telHref } from '../../lib/site';
import { PhoneIcon } from '../common/Icons';

const RING = 163.4; // circumference of the r=26 back-to-top ring

export function Footer() {
  const ring = useRef<SVGCircleElement>(null);

  useScrollFrame(() => {
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    ring.current?.style.setProperty('stroke-dashoffset', String(RING * (1 - window.scrollY / max)));
  });

  return (
    <footer id="footer" className="footer ink" data-screen-label="§07 Footer">
      <div className="footer__cta">
        <motion.h2 className="footer__cta-h2" {...reveal('file')}>
          Need help with compliance? Talk to us today.
        </motion.h2>
        <motion.div className="footer__cta-btns" {...reveal('file', 100)}>
          <a href={WA_GENERAL} target="_blank" rel="noopener" className="btn-navy">
            WhatsApp Us <span aria-hidden="true">→</span>
          </a>
          <a href={telHref} className="btn-white">
            <PhoneIcon size={18} />
            Call
          </a>
        </motion.div>
      </div>

      <div className="footer__main">
        <div className="grid12 footer__cols">
          <motion.div className="footer__brand" {...reveal('file')}>
            <div className="footer__logo">
              <span className="footer__logo-box">
                <img src="/assets/hv-logo.png" alt="HV" width={54} height={40} />
              </span>
              <span className="footer__logo-t">Consultancy</span>
            </div>
            <p>HR, payroll and statutory compliance for small businesses in Hyderabad.</p>
          </motion.div>
          <motion.div className="footer__col footer__col--a" {...reveal('file', 80)}>
            <p className="footer__k">SERVICES</p>
            {SERVICES.map((s) => (
              <a key={s.n} href="#services" className="footer__link">
                {s.name}
              </a>
            ))}
          </motion.div>
          <motion.div className="footer__col footer__col--b" {...reveal('file', 160)}>
            <p className="footer__k">COMPANY</p>
            {FOOTER_LINKS.map((l) => (
              <a key={l.label} href={l.href} className="footer__link">
                {l.label}
              </a>
            ))}
          </motion.div>
          <motion.div className="footer__col footer__col--c" {...reveal('file', 240)}>
            <p className="footer__k">CONTACT</p>
            <a href={telHref} className="footer__link">
              {SITE.phoneDisplay}
            </a>
            <a href={mailHref} className="footer__link">
              {SITE.email}
            </a>
            <p className="footer__addr">{SITE.address}</p>
            <p className="footer__social">{SITE.socialNote}</p>
          </motion.div>
        </div>

        <motion.div className="footer__word-mask" {...riseMask()}>
          <motion.div aria-hidden="true" className="footer__word" {...riseChild(200)}>
            HV Consultancy<span>.</span>
          </motion.div>
        </motion.div>

        <div className="footer__bar">
          <span>© 2026 HV Consultancy, Hyderabad</span>
          <span className="footer__privacy">
            Privacy: we use the details you send only to reply to your enquiry. We do not share them. (Placeholder note,
            to confirm.)
          </span>
          <button type="button" className="to-top" aria-label="Back to top" onClick={() => scrollToY(0, 900)}>
            <svg viewBox="0 0 56 56" width="56" height="56" aria-hidden="true">
              <circle cx="28" cy="28" r="26" className="to-top__track" />
              <circle ref={ring} cx="28" cy="28" r="26" className="to-top__ring" />
            </svg>
            <span aria-hidden="true">↑</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
