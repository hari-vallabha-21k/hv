import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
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
import { EASE_CSS } from '../../lib/motion';
import { waLink } from '../../lib/site';
import { WhatsAppIcon } from '../common/Icons';
import './enquiry.css';

type Status = 'idle' | 'loading' | 'success';
type Field = keyof EnquiryValues;

const viaWhatsApp = sendMode === 'whatsapp';

export function EnquiryForm() {
  const { announce, formBridge } = useSite();
  const [vals, setVals] = useState<EnquiryValues>(EMPTY_ENQUIRY);
  const [errs, setErrs] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [flash, setFlash] = useState(false);
  const [sendError, setSendError] = useState('');
  const [honeypot, setHoneypot] = useState('');

  const wrap = useRef<HTMLDivElement>(null);
  const formEl = useRef<HTMLFormElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const select = useRef<HTMLSelectElement>(null);
  const nameIn = useRef<HTMLInputElement>(null);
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
        setErrs((e) => ({ ...e, service: undefined }));
        announce(`${name} added to the enquiry form.`);
        ring.current?.animate([{ opacity: 0 }, { opacity: 1, offset: 0.3 }, { opacity: 0 }], {
          duration: 760,
          easing: EASE_CSS,
        });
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
    if (errs[k]) setErrs((p) => ({ ...p, [k]: undefined }));
  };

  const checkOnBlur = (k: 'phone' | 'email') => {
    if (!vals[k].trim()) return;
    const found = validateEnquiry(vals)[k];
    if (found) setErrs((p) => ({ ...p, [k]: found }));
  };

  const done = () => {
    setStatus('success');
    announce(viaWhatsApp ? 'WhatsApp opened. Press send there to finish.' : 'Enquiry sent.');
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
      requestAnimationFrame(() => formEl.current?.querySelector<HTMLElement>(`[name="${keys[0]}"]`)?.focus());
      return;
    }
    setErrs({});

    if (viaWhatsApp) {
      // No form service configured yet: hand the enquiry to WhatsApp, prefilled.
      openWhatsApp(vals);
      done();
      return;
    }

    setStatus('loading');
    announce('Sending your enquiry.');
    try {
      await postEnquiry(vals, honeypot);
      done();
    } catch {
      setStatus('idle');
      const msg = 'We could not send your enquiry. Please try again, or message us on WhatsApp.';
      setSendError(msg);
      announce(msg);
    }
  };

  /** Props shared by every control: value, change handler and error wiring. */
  const control = (k: Field) => ({
    id: `enq-${k}`,
    name: k,
    value: vals[k],
    onChange,
    'aria-invalid': errs[k] ? true : undefined,
    'aria-describedby': errs[k] ? `enq-${k}-e` : undefined,
  });

  const error = (k: Field) =>
    errs[k] && (
      <p id={`enq-${k}-e`} className="enq__error">
        {errs[k]}
      </p>
    );

  return (
    <div ref={wrap} className="enq">
      <div ref={ring} className="enq__ring" aria-hidden="true" />

      {status !== 'success' ? (
        <>
          <h3 className="enq__title">Send an enquiry</h3>
          <form ref={formEl} noValidate onSubmit={submit} className="enq__form">
            <div className="enq__field enq__field--wide">
              <label htmlFor="enq-service">What do you need help with?</label>
              <select ref={select} {...control('service')} required data-flash={flash ? '1' : undefined}>
                <option value="">Choose a service</option>
                {SERVICE_OPTIONS.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
              {error('service')}
            </div>

            <div className="enq__field">
              <label htmlFor="enq-name">Your name</label>
              <input ref={nameIn} {...control('name')} required autoComplete="name" />
              {error('name')}
            </div>

            <div className="enq__field">
              <label htmlFor="enq-phone">Mobile number</label>
              <div className="enq__phone">
                <span aria-hidden="true">+91</span>
                <input
                  {...control('phone')}
                  required
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  placeholder="10 digits"
                  onBlur={() => checkOnBlur('phone')}
                />
              </div>
              {error('phone')}
            </div>

            <div className="enq__field enq__field--wide">
              <label htmlFor="enq-email">
                Email <small>(optional)</small>
              </label>
              <input {...control('email')} type="email" autoComplete="email" onBlur={() => checkOnBlur('email')} />
              {error('email')}
            </div>

            <div className="enq__field enq__field--wide">
              <label htmlFor="enq-message">
                Anything we should know? <small>(optional)</small>
              </label>
              <textarea {...control('message')} rows={3} />
            </div>

            {/* Spam trap: hidden from people, filled in by bots. */}
            <div className="enq__trap" aria-hidden="true">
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
              <p role="alert" className="enq__error enq__field--wide">
                {sendError}
              </p>
            )}

            <div className="enq__send enq__field--wide">
              <button type="submit" className="enq__button" disabled={status === 'loading'}>
                {viaWhatsApp && <WhatsAppIcon size={20} />}
                {status === 'loading' ? 'Sending…' : viaWhatsApp ? 'Send on WhatsApp' : 'Send enquiry'}
              </button>
              {viaWhatsApp && <p>WhatsApp opens with your details filled in. Press send there.</p>}
            </div>
          </form>
        </>
      ) : (
        <div role="status" className="enq__done">
          <h3 className="enq__title">{viaWhatsApp ? 'One more step' : 'Enquiry sent'}</h3>
          <p>
            {viaWhatsApp
              ? 'WhatsApp should have opened with your details. Press send there and we will call you within 1 business day.'
              : "Thank you. We'll call you within 1 business day."}
          </p>
          <div className="enq__done-actions">
            {viaWhatsApp && (
              <a href={waLink(whatsappText(vals))} target="_blank" rel="noopener" className="enq__button">
                <WhatsAppIcon size={20} />
                Open WhatsApp
              </a>
            )}
            {viaWhatsApp && (
              <button type="button" className="enq__link" onClick={() => setStatus('idle')}>
                Change my details
              </button>
            )}
            <button type="button" className="enq__link" onClick={reset}>
              Start a new enquiry
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
