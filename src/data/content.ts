export const WHYS = [
  { n: '01', t: 'We fill in the forms with you', d: 'Someone who knows them goes through each line, so nothing is guessed.' },
  { n: '02', t: 'One list of documents', d: 'You see what is needed at the start. We ask for nothing extra.' },
  { n: '03', t: 'One person to call', d: 'Call or message when a notice or a due date comes up.' },
  { n: '04', t: 'Sized for a small business', d: "Practical advice for an owner who doesn't have a legal team." },
];

export const STEPS = [
  { n: '01', t: 'Choose a service', d: 'Pick one from the index, or tell us the problem if you are not sure.' },
  { n: '02', t: 'Share your details', d: 'Send the documents we ask for on WhatsApp, by email or in person.' },
  { n: '03', t: 'We prepare and file', d: 'We fill in the forms, check them with you, then submit them.' },
  { n: '04', t: 'Confirmation', d: 'You get the acknowledgement for your records.' },
];

export type SectionKey = 'about' | 'services' | 'why' | 'process' | 'contact';

export const NAV: { key: SectionKey; label: string; href: string; sec: string }[] = [
  { key: 'services', label: 'Services', href: '#services', sec: '§ 03' },
  { key: 'about', label: 'About', href: '#about', sec: '§ 02' },
  { key: 'process', label: 'Process', href: '#process', sec: '§ 05' },
  { key: 'contact', label: 'Contact', href: '#contact', sec: '§ 06' },
];

export const FOOTER_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'How it works', href: '#process' },
  { label: 'Contact', href: '#contact' },
];
