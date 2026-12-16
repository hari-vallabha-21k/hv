import type { CSSProperties } from 'react';
import { motion } from 'motion/react';
import { tickDraw } from '../../lib/motion';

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

export const TICK_D = 'M3.5 13.2c1.6 1.2 3.3 2.8 4.9 4.6C10.9 13 14.8 8.6 20.6 5.4';

/** A hand-drawn tick that draws itself when scrolled into view. */
export function DrawnTick({
  delay = 0,
  size = 22,
  width = 2.6,
  className,
  style,
}: {
  delay?: number;
  size?: number;
  width?: number;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      aria-hidden="true"
      className={className}
      style={{ overflow: 'visible', ...style }}
    >
      <motion.path
        d={TICK_D}
        fill="none"
        stroke="var(--green)"
        strokeWidth={width}
        strokeLinecap="round"
        strokeLinejoin="round"
        {...tickDraw(delay)}
      />
    </svg>
  );
}

/** A strip of masking tape. Position and rotation come from `style`. */
export function Tape({ style }: { style: CSSProperties }) {
  return <span aria-hidden="true" className="tape" style={style} />;
}
