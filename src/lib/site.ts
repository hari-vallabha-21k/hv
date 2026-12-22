/** Single source for HV Consultancy's contact details. */
export const SITE = {
  name: 'HV Consultancy',
  city: 'Hyderabad',
  /** Office phone number as shown on the page */
  phoneDisplay: '+91 63033 09299',
  /** For tel: links (digits, with country code) */
  phoneTel: '+916303309299',
  /** For wa.me links (digits only, with country code) */
  whatsapp: '916303309299',
  email: 'hvconsulant99@gmail.com',
  address: 'Dammaiguda, Hyderabad',
} as const;

export const telHref = `tel:${SITE.phoneTel}`;
export const mailHref = `mailto:${SITE.email}`;

export const waLink = (text: string) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

export const WA_GENERAL = waLink(
  'Hello HV Consultancy. I would like some help with compliance paperwork.',
);
