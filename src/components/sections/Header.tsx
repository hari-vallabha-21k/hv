import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, type Variants } from 'motion/react';
import { NAV, type SectionKey } from '../../data/content';
import { useIsMobile, useScrollFrame } from '../../hooks/useScroll';
import { EASE } from '../../lib/motion';
import { SITE, WA_GENERAL, mailHref, telHref } from '../../lib/site';
import { PhoneIcon } from '../common/Icons';

const SECTIONS: SectionKey[] = ['about', 'services', 'why', 'process', 'contact'];

const menuList: Variants = {
  open: { transition: { staggerChildren: 0.06, delayChildren: 0.14 } },
  closed: {},
};
const menuItem: Variants = {
  open: { opacity: 1, y: 0, transition: { duration: 0.42, ease: EASE } },
  closed: { opacity: 0, y: 14, transition: { duration: 0 } },
};

export function Header() {
  const mobile = useIsMobile();
  const [active, setActive] = useState<SectionKey | ''>('');
  const [shrunk, setShrunk] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuVisible, setMenuVisible] = useState(false);
  const lastY = useRef(0);
  const burger = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const menuOpenRef = useRef(false);

  useScrollFrame(() => {
    const st = window.scrollY;
    const H = window.innerHeight;
    const dy = st - lastY.current;
    if (Math.abs(dy) > 4) {
      setHidden(st > 240 && dy > 0 && !menuOpenRef.current);
      lastY.current = st;
    }
    if (st < 40) setHidden(false);
    setShrunk(st > 40);
    let act: SectionKey | '' = '';
    for (const key of SECTIONS) {
      const el = document.getElementById(key);
      if (el && el.getBoundingClientRect().top <= H * 0.4) act = key;
    }
    setActive(act === 'why' ? '' : act);
  });

  const setMenu = useCallback((open: boolean) => {
    menuOpenRef.current = open;
    setMenuOpen(open);
    // Lock page scroll while the sheet is open; release synchronously so an in-page link can scroll.
    document.documentElement.style.overflow = open ? 'hidden' : '';
    if (open) {
      setHidden(false);
      setMenuVisible(true);
    }
  }, []);

  // Close the sheet if the viewport grows past the mobile breakpoint.
  useEffect(() => {
    if (!mobile && menuOpenRef.current) setMenu(false);
  }, [mobile, setMenu]);

  useEffect(() => {
    if (!menuOpen) return;
    const t = setTimeout(() => menu.current?.querySelector<HTMLElement>('nav a')?.focus({ preventScroll: true }), 200);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenu(false);
        burger.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(t);
      document.removeEventListener('keydown', onKey);
    };
  }, [menuOpen, setMenu]);

  const sh = mobile ? 8 : 16;

  return (
    <>
      <header
        className="hdr"
        style={{ transform: hidden ? 'translateY(-100%)' : `translateY(${shrunk ? -sh : 0}px)` }}
      >
        <div className="hdr__bg" style={{ opacity: shrunk || menuOpen ? 1 : 0 }} />
        <div className="hdr__inner" style={{ transform: `translateY(${shrunk ? sh / 2 : 0}px)` }}>
          <a href="#hero" className="hdr__brand" aria-label="HV Consultancy, back to top">
            <img src="/assets/hv-logo.png" alt="" width={120} height={83} />
            <span className="hdr__name">
              <strong>HV CONSULTANCY</strong>
              <small>Your Trusted Partner in Compliance &amp; Corporate Support.</small>
            </span>
          </a>

          <nav aria-label="Main" className="hdr__nav">
            {NAV.map((n) => (
              <a key={n.key} href={n.href} aria-current={active === n.key ? 'location' : undefined}>
                {n.label}
                {active === n.key && (
                  <motion.span
                    layoutId="nav-line"
                    className="hdr__line"
                    aria-hidden="true"
                    transition={{ duration: 0.42, ease: EASE }}
                  />
                )}
              </a>
            ))}
          </nav>

          <div className="hdr__ctas">
            <a href={telHref} className="btn-ghost hdr__call">
              <PhoneIcon />
              Call
            </a>
            <a href={WA_GENERAL} target="_blank" rel="noopener" className="btn-hl">
              WhatsApp Us
            </a>
          </div>

          <div className="hdr__mobile">
            <a href={telHref} aria-label={`Call ${SITE.phoneDisplay}`} className="hdr__icon">
              <PhoneIcon size={20} />
            </a>
            <button
              ref={burger}
              type="button"
              className="burger"
              data-open={menuOpen ? '1' : '0'}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMenu(!menuOpen)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <motion.div
        ref={menu}
        id="mobile-menu"
        className="mmenu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        initial={false}
        animate={menuOpen ? 'open' : 'closed'}
        variants={{
          open: { clipPath: 'inset(0 0 0% 0)', transition: { duration: 0.48, ease: EASE } },
          closed: { clipPath: 'inset(0 0 100% 0)', transition: { duration: 0.36, ease: EASE } },
        }}
        onAnimationComplete={() => {
          if (!menuOpenRef.current) setMenuVisible(false);
        }}
        style={{ visibility: menuVisible ? 'visible' : 'hidden' }}
        inert={!menuOpen}
      >
        <div className="mmenu__rule" aria-hidden="true" />
        <motion.div variants={menuList} className="mmenu__body">
          <motion.p variants={menuItem} className="mono-label">
            INDEX
          </motion.p>
          <nav aria-label="Mobile" className="mmenu__nav">
            {NAV.map((n) => (
              <motion.a key={n.key} variants={menuItem} href={n.href} onClick={() => setMenu(false)}>
                <span className="mmenu__sec">{n.sec}</span>
                <span className="mmenu__label">{n.label}</span>
              </motion.a>
            ))}
          </nav>
          <motion.div variants={menuItem} className="mmenu__ctas">
            <a href={WA_GENERAL} target="_blank" rel="noopener" className="btn-hl btn-block">
              WhatsApp Us
            </a>
            <a href={telHref} className="btn-ghost btn-block">
              Call {SITE.phoneDisplay}
            </a>
          </motion.div>
          <motion.p variants={menuItem} className="mmenu__foot">
            <a href={mailHref}>{SITE.email}</a> · {SITE.address}
          </motion.p>
        </motion.div>
      </motion.div>
    </>
  );
}
