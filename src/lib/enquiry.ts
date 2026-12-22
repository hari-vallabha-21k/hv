import { waLink } from './site';

export interface EnquiryValues {
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
}

export const EMPTY_ENQUIRY: EnquiryValues = { name: '', phone: '', email: '', service: '', message: '' };

export type EnquiryErrors = Partial<Record<keyof EnquiryValues, string>>;

export const FIELD_ORDER: (keyof EnquiryValues)[] = ['service', 'name', 'phone', 'email'];

/** Normalises an Indian mobile number to 10 digits, or returns null. */
export function normalisePhone(raw: string) {
  const d = raw.replace(/\D/g, '');
  const n = d.length === 12 && d.startsWith('91') ? d.slice(2) : d.length === 11 && d.startsWith('0') ? d.slice(1) : d;
  return /^[6-9]\d{9}$/.test(n) ? n : null;
}

export function validateEnquiry(v: EnquiryValues): EnquiryErrors {
  const e: EnquiryErrors = {};
  if (v.name.trim().length < 2) e.name = 'Please enter your name.';
  if (!normalisePhone(v.phone)) {
    e.phone = v.phone.trim()
      ? 'That number does not look right. Enter a 10-digit mobile number starting with 6, 7, 8 or 9.'
      : 'Please enter a 10-digit mobile number.';
  }
  if (v.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) {
    e.email = 'Check the email address, or leave it blank.';
  }
  if (!v.service) e.service = 'Choose a service, or pick "Not sure yet".';
  return e;
}

/** The WhatsApp message the form opens when no endpoint is set. */
export function whatsappText(v: EnquiryValues) {
  const need =
    v.service === 'Not sure yet' ? "I'm not sure which service I need." : `I'd like help with ${v.service}.`;
  const msg = v.message.trim() ? ' ' + v.message.trim() : '';
  const email = v.email.trim() ? `\nEmail: ${v.email.trim()}` : '';
  return `Hello HV Consultancy. My name is ${v.name.trim()}. ${need}${msg}\nPhone: ${v.phone.trim()}${email}`;
}

/**
 * Where the form posts. Set VITE_ENQUIRY_ENDPOINT to a form service URL that
 * accepts a JSON POST and emails the enquiry (Formspree, Web3Forms or similar).
 * When it's unset, the form opens WhatsApp with the enquiry prefilled instead.
 */
const ENDPOINT = (import.meta.env.VITE_ENQUIRY_ENDPOINT as string | undefined)?.trim() || '';

export type SendMode = 'endpoint' | 'whatsapp';
export const sendMode: SendMode = ENDPOINT ? 'endpoint' : 'whatsapp';

export async function postEnquiry(v: EnquiryValues, honeypot: string): Promise<void> {
  if (honeypot) return; // a bot filled the hidden field: pretend it worked, send nothing
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      name: v.name.trim(),
      phone: normalisePhone(v.phone),
      email: v.email.trim() || undefined,
      service: v.service,
      message: v.message.trim() || undefined,
      source: 'hv-consultancy-site',
    }),
  });
  if (!res.ok) throw new Error(`Enquiry endpoint answered ${res.status}`);
}

/** Opens WhatsApp in a new tab. Must run inside the submit event so it isn't blocked. */
export function openWhatsApp(v: EnquiryValues) {
  const w = window.open(waLink(whatsappText(v)), '_blank', 'noopener');
  return w !== null;
}
