import { motion, useScroll } from 'motion/react';

/** Thin teal line across the top that tracks page scroll. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return <motion.div className="scroll-progress" aria-hidden="true" style={{ scaleX: scrollYProgress }} />;
}
