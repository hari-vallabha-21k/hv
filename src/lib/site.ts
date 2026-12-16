/**
 * Single source for HV Consultancy's contact details.
 *
 * TO CONFIRM before launch: every value marked `placeholder` below is a
 * stand-in copied from the design. Replace them with HV's real details.
 */
export const SITE = {
  name: 'HV Consultancy',
  city: 'Hyderabad',
  /** placeholder: display form of the office phone number */
  phoneDisplay: '+91 00000 00000',
  /** placeholder: phone number for tel: links (digits, with country code) */
  phoneTel: '+910000000000',
  /** placeholder: WhatsApp number for wa.me links (digits only, with country code) */
  whatsapp: '910000000000',
  /** placeholder */
  email: 'hello@example.com',
  /** placeholder */
  address: 'Office address, Hyderabad',
  /** placeholder */
  hours: 'Hours: to confirm',
  /** placeholder: social profile links, none confirmed yet */
  socialNote: 'Social links (to confirm)',
} as const;

export const telHref = `tel:${SITE.phoneTel}`;
export const mailHref = `mailto:${SITE.email}`;

export const waLink = (text: string) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

export const WA_GENERAL = waLink(
  'Hello HV Consultancy. I would like some help with compliance paperwork.',
);
