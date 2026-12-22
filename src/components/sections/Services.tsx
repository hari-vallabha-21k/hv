import { useRef, useState, type KeyboardEvent, type MouseEvent, type PointerEvent } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import { CATEGORIES, SERVICES, inCategory, type Category, type Service } from '../../data/services';
import { useSite } from '../../context/SiteContext';
import { useReducedMotionPref } from '../../hooks/useScroll';
import { EASE, prefersReducedMotion, reveal, riseChild, riseMask } from '../../lib/motion';
import { waLink } from '../../lib/site';
import { WhatsAppIcon } from '../common/Icons';

const count = (c: Category) => String(SERVICES.filter((s) => inCategory(s, c)).length).padStart(2, '0');

export function Services() {
  const { announce } = useSite();
  const [filter, setFilter] = useState<Category>('All');
  const tabs = useRef<HTMLDivElement>(null);
  const section = useRef<HTMLElement>(null);
  const reduced = useReducedMotionPref();
  // The dark panel opens out to the full width as it scrolls into view.
  const { scrollYProgress } = useScroll({ target: section, offset: ['start end', 'start 0.2'] });
  const clipPath = useTransform(scrollYProgress, [0, 1], ['inset(0% 4% 0% 4% round 32px)', 'inset(0% 0% 0% 0% round 0px)']);
  const visible = SERVICES.filter((s) => inCategory(s, filter));

  const pick = (c: Category) => {
    if (c === filter) return;
    setFilter(c);
    // On phones the tab strip scrolls sideways: bring the picked tab fully into view.
    const strip = tabs.current;
    const b = strip?.querySelector<HTMLElement>(`[data-tab="${CATEGORIES.indexOf(c)}"]`);
    if (strip && b) {
      const left = b.offsetLeft - (strip.clientWidth - b.offsetWidth) / 2;
      strip.scrollTo({ left: Math.max(0, left), behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    }
    const n = SERVICES.filter((s) => inCategory(s, c)).length;
    announce(`Showing ${n} ${n === 1 ? 'service' : 'services'}${c === 'All' ? '' : ' in ' + c}.`);
  };

  const onTabKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const keys = ['ArrowRight', 'ArrowLeft', 'Home', 'End'];
    if (!keys.includes(e.key)) return;
    e.preventDefault();
    const n = CATEGORIES.length;
    let i = CATEGORIES.indexOf(filter);
    i = e.key === 'ArrowRight' ? (i + 1) % n : e.key === 'ArrowLeft' ? (i - 1 + n) % n : e.key === 'Home' ? 0 : n - 1;
    pick(CATEGORIES[i]);
    requestAnimationFrame(() => {
      const b = tabs.current?.querySelector<HTMLButtonElement>(`[data-tab="${i}"]`);
      b?.focus();
      b?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    });
  };

  const activeIdx = CATEGORIES.indexOf(filter);

  return (
    <motion.section
      ref={section}
      id="services"
      className="services section ink"
      data-screen-label="§03 Services"
      style={reduced ? undefined : { clipPath }}
    >
      <div className="grid12 services__head">
        <div className="services__title">
          <h2 className="h2x">
            <motion.span className="mask" {...riseMask()}>
              <motion.span {...riseChild()}>What we can</motion.span>
            </motion.span>
            <motion.span className="mask" {...riseMask()}>
              <motion.span {...riseChild(120)}>
                <em>help</em> with.
              </motion.span>
            </motion.span>
          </h2>
        </div>
        <motion.p className="services__intro" {...reveal('file', 200)}>
          Open any service to see who needs it, the documents we ask for and how we handle it.
        </motion.p>
      </div>

      <div ref={tabs} role="tablist" aria-label="Filter services by category" className="tabs" onKeyDown={onTabKey}>
        {CATEGORIES.map((c, i) => (
          <button
            key={c}
            type="button"
            role="tab"
            id={`svc-tab-${i}`}
            data-tab={i}
            aria-selected={c === filter}
            aria-controls="svc-panel"
            tabIndex={c === filter ? 0 : -1}
            onClick={() => pick(c)}
          >
            {c}
            <span className="tabs__count">{count(c)}</span>
            {c === filter && (
              <motion.span
                layoutId="tab-ind"
                className="tabs__ind"
                aria-hidden="true"
                transition={{ duration: 0.38, ease: EASE }}
              />
            )}
          </button>
        ))}
      </div>

      <div id="svc-panel" role="tabpanel" aria-labelledby={`svc-tab-${activeIdx}`} className="svc-grid">
        <motion.div className="ask-tile" {...reveal('file')}>
          <span className="ask-tile__title">Not sure which one you need?</span>
          <span className="ask-tile__body">Describe the problem and we will tell you.</span>
          <a href="#contact" className="ask-tile__link">
            Ask us <span aria-hidden="true">→</span>
          </a>
        </motion.div>

        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((s, i) => (
            <ServiceCard key={s.n} s={s} index={i} />
          ))}
        </AnimatePresence>
      </div>
    </motion.section>
  );
}

function ServiceCard({ s, index }: { s: Service; index: number }) {
  const { openDrawer, enquire } = useSite();
  const detailsBtn = useRef<HTMLButtonElement>(null);

  const onCard = (e: MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('a,button')) return;
    openDrawer(s, detailsBtn.current);
  };

  // Feed the pointer position to CSS so the card can light up under the cursor.
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  return (
    <motion.div
      layout
      data-row="1"
      data-n={s.n}
      className="svc-card"
      onClick={onCard}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0, transition: { duration: 0.42, delay: 0.08 + index * 0.06, ease: EASE } }}
      exit={{ opacity: 0, transition: { duration: 0.18 } }}
      transition={{ layout: { duration: 0.46, ease: EASE } }}
    >
      {/* Separate wrapper so the scroll-in movement doesn't override the card's hover lift. */}
      <motion.div className="svc-card__reveal" {...reveal('file', (index % 3) * 90)}>
        <div className="svc-card__inner" onPointerMove={onMove}>
          <div className="svc-card__top">
              <span className="svc-card__cat">{s.cat}</span>
          </div>
          <h3 className="svc-card__h3">
            <span data-name="1" className="svc-card__name">
              <span className="svc-card__mark" aria-hidden="true" />
              <span className="svc-card__name-t">{s.name}</span>
            </span>
          </h3>
          <p className="svc-card__desc">{s.desc}</p>
          <div className="svc-card__actions">
            <button
              ref={detailsBtn}
              type="button"
              aria-haspopup="dialog"
              className="svc-card__details"
              onClick={(e) => openDrawer(s, e.currentTarget)}
            >
              Details <span aria-hidden="true">+</span>
            </button>
            <button
              type="button"
              data-enquire="1"
              aria-label={`Enquire about ${s.name}`}
              className="svc-card__enquire"
              onClick={(e) => enquire(s, e.currentTarget)}
            >
              Enquire <span aria-hidden="true">→</span>
            </button>
            <a
              href={waLink(`Hello HV Consultancy. I'd like help with ${s.name}.`)}
              target="_blank"
              rel="noopener"
              aria-label={`WhatsApp us about ${s.name}`}
              className="wa-round"
            >
              <WhatsAppIcon />
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
