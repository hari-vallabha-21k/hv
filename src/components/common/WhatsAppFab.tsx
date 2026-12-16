import { useRef, useState } from 'react';
import { useScrollFrame } from '../../hooks/useScroll';
import { EASE_CSS, prefersReducedMotion } from '../../lib/motion';
import { WA_GENERAL } from '../../lib/site';
import { WhatsAppIcon } from './Icons';

/** Floating WhatsApp button. Appears once the hero is mostly scrolled past, pulses twice the first time. */
export function WhatsAppFab() {
  const [on, setOn] = useState(false);
  const ring = useRef<HTMLSpanElement>(null);
  const pulsed = useRef(false);

  useScrollFrame(() => {
    const hero = document.getElementById('hero');
    const contact = document.getElementById('contact');
    const pastHero = hero ? window.scrollY > hero.offsetHeight * 0.6 : false;
    // From the contact section down, the page has its own WhatsApp buttons and the
    // floating one would only cover form fields and footer links (worst on phones).
    const atContact = contact ? contact.getBoundingClientRect().top < window.innerHeight - 96 : false;
    const next = pastHero && !atContact;
    setOn((prev) => {
      if (next && !prev && !pulsed.current && !prefersReducedMotion()) {
        pulsed.current = true;
        ring.current?.animate(
          [
            { transform: 'scale(1)', opacity: 0.6 },
            { transform: 'scale(1.6)', opacity: 0 },
          ],
          { duration: 1200, iterations: 2, easing: EASE_CSS, delay: 350 },
        );
      }
      return next;
    });
  });

  return (
    <div className="fab" data-on={on ? '1' : '0'} inert={!on}>
      <span ref={ring} className="fab__ring" aria-hidden="true" />
      <span className="fab__tip" aria-hidden="true">
        Chat with us
      </span>
      <a className="fab__btn" href={WA_GENERAL} target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp">
        <WhatsAppIcon size={28} />
      </a>
    </div>
  );
}
