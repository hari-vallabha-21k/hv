import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { WHYS } from '../../data/content';
import { useMediaQuery, useReducedMotionPref } from '../../hooks/useScroll';
import { reveal } from '../../lib/motion';
import { Folder } from '../common/Folder';
import { SplitHeading } from '../common/SplitHeading';
import type { FolderItem } from '../common/Folder.types';

const ITEMS: FolderItem[] = WHYS.map((w) => ({
  id: w.n,
  title: w.t,
  description: w.d,
  icon: <span className="font-mono text-[12px] tracking-[0.06em] text-ink2">{w.n}</span>,
}));

/**
 * "What you can expect from us": the four promises sit in a manila folder.
 * Tap the flap to open or close it. It also opens by itself the first time it
 * scrolls into view, so nobody misses the promises; with reduced motion it
 * starts open.
 */
export function WhyUs() {
  const reduced = useReducedMotionPref();
  // Below 1024px the side-by-side card text wraps under the next card, so use the stacked layout.
  const compact = useMediaQuery('(max-width: 1024px)');
  const folderRef = useRef<HTMLDivElement>(null);
  const seen = useInView(folderRef, { once: true, amount: 0.6 });
  const [open, setOpen] = useState(reduced);

  useEffect(() => {
    if (seen) setOpen(true);
  }, [seen]);

  return (
    <section id="why" className="why ink" data-screen-label="§04 Why choose us">
      <motion.div className="why__head" {...reveal('fade')}>
        <div className="why__title">
          <p className="eyebrow eyebrow--ink why__eyebrow">
            <span className="eyebrow__dash" aria-hidden="true" />
            Why work with us
          </p>
          <SplitHeading className="h2 why__h2" text="What you can expect from us." />
        </div>
        <p className="why__sub">Four plain promises about how we handle your file.</p>
      </motion.div>

      <div ref={folderRef} className="why__folder">
        <Folder
          title={'Sorted. Checked.\nFiled.'}
          subtitle="Everything we do for your business, done the same careful way."
          hint={open ? 'tap to close' : 'tap the folder'}
          items={ITEMS}
          isOpen={open}
          onToggle={setOpen}
          compact={compact}
        />
      </div>
    </section>
  );
}
