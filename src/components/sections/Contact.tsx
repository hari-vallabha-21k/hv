import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { motion } from 'motion/react';
import { useSite } from '../../context/SiteContext';
import { SERVICE_OPTIONS } from '../../data/services';
import {
  EMPTY_ENQUIRY,
  FIELD_ORDER,
  openWhatsApp,
  postEnquiry,
  sendMode,
  validateEnquiry,
  whatsappText,
  type EnquiryErrors,
  type EnquiryValues,
} from '../../lib/enquiry';
import { EASE_CSS, prefersReducedMotion, reveal } from '../../lib/motion';
import { SITE, WA_GENERAL, mailHref, telHref, waLink } from '../../lib/site';
import { WhatsAppIcon } from '../common/Icons';
import { SplitHeading } from '../common/SplitHeading';

type Status = 'idle' | 'loading' | 'received' | 'success';
type Field = keyof EnquiryValues;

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
  const map = useRef<HTMLDivElement>(null);
  const [mapLoaded, setMapLoaded] = useState(false);

  // The map placeholder only "loads" once it's in view, like a lazy embed would.
  useEffect(() => {
    const m = map.current;
    if (!m) return;
    let t = 0;
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting)) {
          io.disconnect();
          t = window.setTimeout(() => setMapLoaded(true), 600);
        }
      },
      { threshold: 0.2 },
    );
    io.observe(m);
    return () => {
      io.disconnect();
      clearTimeout(t);
    };
  }, []);

  const rows = [
    { k: 'PHONE', v: SITE.phoneDisplay, href: telHref, ext: false },
    { k: 'WHATSAPP', v: 'Message us on WhatsApp', href: WA_GENERAL, ext: true },
    { k: 'EMAIL', v: SITE.email, href: mailHref, ext: false },
  ];

  return (
    <div className="contact__side ink">
      <motion.p className="eyebrow eyebrow--ink" {...reveal('fade')}>
        <span className="eyebrow__dash" aria-hidden="true" />
        Contact
      </motion.p>
      <SplitHeading className="h2 contact__h2" text="Tell us what" accent="you need." />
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
          <div className="contact__office-top">
            <span>
              <span className="contact__k">OFFICE</span>
              <span className="contact__v">{SITE.address}</span>
            </span>
            <span className="contact__hours">{SITE.hours}</span>
          </div>
          <div ref={map} className="map">
            {!mapLoaded ? (
              <div className="map__loading">MAP LOADS WHEN IN VIEW</div>
            ) : (
              <div className="map__ph">
                <span className="map__road" style={{ top: '38%' }} />
                <span className="map__road map__road--faint" style={{ top: '72%' }} />
                <span className="map__road map__road--v" style={{ left: '30%' }} />
                <span className="map__road map__road--v map__road--faint" style={{ left: '66%' }} />
                <span className="map__pin" />
                <span className="map__note">MAP PLACEHOLDER · EMBED TO CONFIRM</span>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

const LABELS: Record<Field, string> = {
  name: 'NAME *',
  phone: 'PHONE *',
  email: 'EMAIL (OPTIONAL)',
  service: 'SERVICE *',
  message: 'MESSAGE (OPTIONAL)',
};

function EnquiryForm() {
  const { announce, formBridge } = useSite();
  const [vals, setVals] = useState<EnquiryValues>(EMPTY_ENQUIRY);
  const [errs, setErrs] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [focused, setFocused] = useState<Field | null>(null);
  const [flash, setFlash] = useState(false);
  const [sendError, setSendError] = useState('');
  const [honeypot, setHoneypot] = useState('');

  const wrap = useRef<HTMLDivElement>(null);
  const formEl = useRef<HTMLFormElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const select = useRef<HTMLSelectElement>(null);
  const nameIn = useRef<HTMLInputElement>(null);
  const stamp = useRef<HTMLDivElement>(null);
  const state = useRef({ vals, status });
  state.current = { vals, status };

  const reset = () => {
    setVals(EMPTY_ENQUIRY);
    setErrs({});
    setSendError('');
    setStatus('idle');
  };

  // Let service cards hand a service over to this form.
  useEffect(() => {
    formBridge.current = {
      formEl: () => wrap.current,
      selectEl: () => select.current,
      isDone: () => state.current.status === 'success',
      reset,
      applyService: (name) => {
        setVals((v) => ({ ...v, service: name }));
        setErrs((e) => {
          const next = { ...e };
          delete next.service;
          return next;
        });
        announce(`${name} added to the enquiry form.`);
        const reduced = prefersReducedMotion();
        ring.current?.animate(
          reduced
            ? [{ opacity: 0 }, { opacity: 1, offset: 0.3 }, { opacity: 0 }]
            : [
                { opacity: 0, transform: 'scale(.99)' },
                { opacity: 1, offset: 0.3 },
                { opacity: 0, transform: 'scale(1.01)' },
              ],
          { duration: 760, easing: EASE_CSS },
        );
        setFlash(true);
        setTimeout(() => setFlash(false), 900);
        if (!state.current.vals.name) nameIn.current?.focus({ preventScroll: true });
      },
    };
    return () => {
      formBridge.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [announce, formBridge]);

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const k = e.target.name as Field;
    const v = e.target.value;
    setVals((p) => ({ ...p, [k]: v }));
    if (errs[k]) {
      setErrs((p) => {
        const n = { ...p };
        delete n[k];
        return n;
      });
    }
  };

  const onBlur = (k: Field) => {
    setFocused(null);
    if ((k === 'phone' || k === 'email') && vals[k].trim()) {
      const er = validateEnquiry(vals)[k];
      if (er) setErrs((p) => ({ ...p, [k]: er }));
    }
  };

  const showReceived = () => {
    setStatus('received');
    announce('Enquiry received.');
    requestAnimationFrame(() => {
      const reduced = prefersReducedMotion();
      stamp.current?.animate(
        reduced
          ? [{ opacity: 0 }, { opacity: 1 }]
          : [
              { opacity: 0, transform: 'rotate(-8deg) scale(1.4)' },
              { opacity: 1, transform: 'rotate(-8deg) scale(1)' },
            ],
        { duration: reduced ? 300 : 180, easing: EASE_CSS },
      );
      if (!reduced) wrap.current?.animate([{ translate: '0 0' }, { translate: '0 2px' }, { translate: '0 0' }], { duration: 200, delay: 140 });
    });
    setTimeout(() => setStatus('success'), 900);
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (status !== 'idle') return;
    setSendError('');
    const found = validateEnquiry(vals);
    const keys = FIELD_ORDER.filter((k) => found[k]);
    if (keys.length) {
      setErrs(found);
      announce(`Please check ${keys.length} field${keys.length > 1 ? 's' : ''}.`);
      requestAnimationFrame(() => {
        const f = formEl.current;
        if (!f) return;
        if (!prefersReducedMotion()) {
          keys.forEach((k) =>
            f.querySelector(`[data-field="${k}"]`)?.animate(
              [
                { transform: 'translateX(0)' },
                { transform: 'translateX(-6px)' },
                { transform: 'translateX(5px)' },
                { transform: 'translateX(-3px)' },
                { transform: 'translateX(0)' },
              ],
              { duration: 320, easing: 'ease-out' },
            ),
          );
        }
        f.querySelector<HTMLElement>(`[name="${keys[0]}"]`)?.focus();
      });
      return;
    }

    setErrs({});
    setStatus('loading');
    announce('Sending your enquiry.');

    if (sendMode === 'whatsapp') {
      // No form service configured yet: hand the enquiry to WhatsApp, prefilled.
      openWhatsApp(vals);
      setTimeout(showReceived, 600);
      return;
    }

    try {
      await postEnquiry(vals, honeypot);
      showReceived();
    } catch {
      setStatus('idle');
      const msg = 'We could not send your enquiry. Please try again, or message us on WhatsApp.';
      setSendError(msg);
      announce(msg);
    }
  };

  const isFloat = (k: Field) => focused === k || !!vals[k];
  const describedBy = (k: Field, hint?: string) => (errs[k] ? `enq-${k}-e` : hint);

  const waText = whatsappText(vals);
  const loading = status === 'loading';

  const input = (k: Exclude<Field, 'service' | 'message'>, extra: Record<string, unknown>) => (
    <div>
      <div data-field={k} className="field" data-float={isFloat(k) ? '1' : '0'} data-active={focused === k ? '1' : '0'}>
        <label htmlFor={`enq-${k}`} className="field__label">
          {LABELS[k]}
        </label>
        <input
          ref={k === 'name' ? nameIn : undefined}
          id={`enq-${k}`}
          name={k}
          value={vals[k]}
          onChange={onChange}
          onFocus={() => setFocused(k)}
          onBlur={() => onBlur(k)}
          aria-invalid={errs[k] ? true : undefined}
          aria-describedby={describedBy(k, k === 'phone' ? 'enq-phone-h' : undefined)}
          className="field__control"
          {...extra}
        />
        <span className="field__underline" aria-hidden="true" />
      </div>
      {errs[k] && (
        <p id={`enq-${k}-e`} className="field__error">
          {errs[k]}
        </p>
      )}
      {k === 'phone' && !errs.phone && (
        <p id="enq-phone-h" className="field__hint">
          10-digit mobile number
        </p>
      )}
    </div>
  );

  return (
    <>
      <div ref={wrap} className="enquiry">
        <div ref={ring} className="enquiry__ring" aria-hidden="true" />
        <div className="enquiry__head">
          <span className="enquiry__title">Send an enquiry</span>
          <span className="enquiry__req">* REQUIRED</span>
        </div>

        {status !== 'success' ? (
          <form ref={formEl} noValidate onSubmit={submit} className="enquiry__form">
            {input('name', { autoComplete: 'name' })}
            {input('phone', { type: 'tel', inputMode: 'numeric', autoComplete: 'tel-national' })}
            {input('email', { type: 'email', autoComplete: 'email' })}

            <div>
              <div data-field="service" className="field field--select" data-active={focused === 'service' || flash ? '1' : '0'}>
                <label htmlFor="enq-service" className="field__label field__label--fixed">
                  {LABELS.service}
                </label>
                <select
                  ref={select}
                  id="enq-service"
                  name="service"
                  value={vals.service}
                  onChange={onChange}
                  onFocus={() => setFocused('service')}
                  onBlur={() => onBlur('service')}
                  aria-invalid={errs.service ? true : undefined}
                  aria-describedby={describedBy('service')}
                  className="field__control"
                >
                  <option value="">Choose a service</option>
                  {SERVICE_OPTIONS.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
                <span aria-hidden="true" className="field__chev">
                  ▾
                </span>
                <span className="field__underline" aria-hidden="true" />
              </div>
              {errs.service && (
                <p id="enq-service-e" className="field__error">
                  {errs.service}
                </p>
              )}
            </div>

            <div>
              <div data-field="message" className="field" data-float={isFloat('message') ? '1' : '0'} data-active={focused === 'message' ? '1' : '0'}>
                <label htmlFor="enq-message" className="field__label">
                  {LABELS.message}
                </label>
                <textarea
                  id="enq-message"
                  name="message"
                  rows={3}
                  value={vals.message}
                  onChange={onChange}
                  onFocus={() => setFocused('message')}
                  onBlur={() => onBlur('message')}
                  className="field__control field__control--area"
                />
                <span className="field__underline" aria-hidden="true" />
              </div>
            </div>

            {/* Spam trap: hidden from people, filled in by bots. */}
            <div className="hp" aria-hidden="true">
              <label htmlFor="enq-company">Company</label>
              <input
                id="enq-company"
                name="company"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>

            {sendError && (
              <p role="alert" className="enquiry__send-error">
                {sendError}
              </p>
            )}

            <div className="enquiry__submit-row">
              <button
                type="submit"
                className="submit"
                data-state={loading || status === 'received' ? 'loading' : 'idle'}
                disabled={loading}
                aria-busy={loading || undefined}
              >
                <span className="submit__label">
                  {sendMode === 'whatsapp' ? 'Send on WhatsApp' : 'Send enquiry'} <span className="nudge">→</span>
                </span>
                <span className="submit__spin" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="24" height="24">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 3a9 9 0 0 1 9 9" />
                  </svg>
                </span>
              </button>
              <span className="enquiry__promise">We'll call you within 1 business day.</span>
            </div>
          </form>
        ) : (
          <div role="status" className="thanks">
            <p className="thanks__k">ENQUIRY RECEIVED</p>
            <h3 className="thanks__h3">Thank you.</h3>
            <p className="thanks__p">
              {sendMode === 'whatsapp'
                ? 'WhatsApp has opened with your enquiry. Press send there, and we will call you within 1 business day.'
                : "We'll call you within 1 business day."}
            </p>
            <div className="thanks__ctas">
              <a href={waLink(waText)} target="_blank" rel="noopener" className="btn-wa">
                <span className="btn-wa__dot">
                  <WhatsAppIcon size={20} stroke={1.8} />
                </span>
                {sendMode === 'whatsapp' ? 'Open WhatsApp again' : 'Also message us on WhatsApp'}
              </a>
              <button type="button" className="btn-outline" onClick={() => { reset(); announce('Form cleared.'); }}>
                Send another enquiry
              </button>
            </div>
          </div>
        )}

        {(status === 'received' || status === 'success') && (
          <div ref={stamp} className="received" aria-hidden="true">
            <div>RECEIVED</div>
          </div>
        )}
      </div>

      <div className="wa-preview">
        <p className="wa-preview__k">YOUR WHATSAPP MESSAGE · UPDATES AS YOU TYPE</p>
        <a
          href={waLink(waText)}
          target="_blank"
          rel="noopener"
          aria-label={`Open WhatsApp with this message: ${waText}`}
          className="wa-preview__link"
        >
          <span className="wa-preview__dot">
            <WhatsAppIcon size={22} />
          </span>
          <span className="wa-preview__bubble">
            <span>Hello HV Consultancy. My name is </span>
            <span className="wa-preview__fill">{vals.name.trim() || '[your name]'}</span>
            <span>. I'd like help with </span>
            <span className="wa-preview__fill">{vals.service || '[a service]'}</span>
            <span>.</span>
            <span>{vals.message.trim() ? ' ' + vals.message.trim() : ''}</span>
            <span className="wa-preview__cta">
              TAP TO OPEN WHATSAPP <span className="nudge">→</span>
            </span>
          </span>
        </a>
      </div>
    </>
  );
}
