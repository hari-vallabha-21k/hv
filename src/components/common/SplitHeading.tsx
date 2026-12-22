import { motion, type Variants } from 'motion/react';
import { EASE, IN_VIEW } from '../../lib/motion';

const line: Variants = { hidden: {}, shown: { transition: { staggerChildren: 0.055 } } };
const word: Variants = {
  hidden: { y: '110%' },
  shown: { y: '0%', transition: { duration: 0.9, ease: EASE } },
};

/** An h2 whose words rise out of a mask one after another. `accent` is set in the accent colour after `text`. */
export function SplitHeading({ text, accent, className }: { text: string; accent?: string; className: string }) {
  const words = [
    ...text.split(' ').map((w) => ({ w, em: false })),
    ...(accent ? accent.split(' ').map((w) => ({ w, em: true })) : []),
  ];

  return (
    <motion.h2
      className={className}
      aria-label={words.map((x) => x.w).join(' ')}
      variants={line}
      initial="hidden"
      whileInView="shown"
      viewport={IN_VIEW}
    >
      {words.map(({ w, em }, i) => (
        <span key={i} aria-hidden="true">
          <span className="word">
            <motion.span variants={word}>{em ? <em>{w}</em> : w}</motion.span>
          </span>{' '}
        </span>
      ))}
    </motion.h2>
  );
}
