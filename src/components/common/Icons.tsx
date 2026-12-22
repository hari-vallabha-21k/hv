
export function WhatsAppIcon({ size = 20, stroke = 1.7 }: { size?: number; stroke?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      <path d="M3.6 20.4l1.2-4.3A8.4 8.4 0 1 1 8 19.3z" fill="none" stroke="#fff" strokeWidth={stroke} strokeLinejoin="round" />
      <path
        d="M9.2 7.9c-.4 0-.8.3-.9.8-.2 1 .1 2.4 1.5 4 1.5 1.6 3.1 2.4 4.3 2.4.6 0 1-.4 1.1-.9l.2-.7-1.9-.9-.8.9c-1-.4-2-1.4-2.5-2.5l.8-.8-.8-1.9z"
        fill="#fff"
      />
    </svg>
  );
}

export function PhoneIcon({ size = 16 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      <path
        d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z"
        fill="currentColor"
      />
    </svg>
  );
}
