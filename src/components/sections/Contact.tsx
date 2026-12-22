import { motion } from 'motion/react';
import { reveal } from '../../lib/motion';
import { SITE, WA_GENERAL, mailHref, telHref } from '../../lib/site';
import { EnquiryForm } from './EnquiryForm';

export function Contact() {
  return (
    <section id="contact" className="contact section" data-screen-label="§06 Contact">
      <ContactSide />
      <div className="contact__form-col">
        <EnquiryForm />
      </div>
    </section>
  );
}

function ContactSide() {
  const rows = [
    { k: 'Phone', v: SITE.phoneDisplay, href: telHref, ext: false },
    { k: 'WhatsApp', v: 'Message us on WhatsApp', href: WA_GENERAL, ext: true },
    { k: 'Email', v: SITE.email, href: mailHref, ext: false },
  ];

  return (
    <div className="contact__side ink">
      <motion.p className="eyebrow eyebrow--ink" {...reveal('fade')}>
        <span className="eyebrow__dash" aria-hidden="true" />
        CONTACT
      </motion.p>
      <motion.h2 className="h2 contact__h2" {...reveal('file')}>
        Tell us what <em>you need.</em>
      </motion.h2>
      <motion.p className="contact__sub" {...reveal('file', 80)}>
        Call, message or fill in the form. We'll call you within 1 business day.
      </motion.p>
      <div className="contact__rows">
        {rows.map((r, i) => (
          <motion.a
            key={r.k}
            href={r.href}
            className="contact__row"
            {...(r.ext ? { target: '_blank', rel: 'noopener' } : {})}
            {...reveal('file', i * 80)}
          >
            <span>
              <span className="contact__k">{r.k}</span>
              <span className="contact__v">{r.v}</span>
            </span>
            <span aria-hidden="true">→</span>
          </motion.a>
        ))}
        <motion.div className="contact__office" {...reveal('file', 240)}>
          <span className="contact__k">Office</span>
          <span className="contact__v">{SITE.address}</span>
        </motion.div>
      </div>
    </div>
  );
}
