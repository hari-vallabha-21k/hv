import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from 'react';
import type { Service } from '../data/services';
import { EASE_CSS, clamp, prefersReducedMotion } from '../lib/motion';
import { docTop, scrollToY } from '../lib/scroll';

/** What the enquiry form exposes so a service card can hand a service over to it. */
export interface FormBridge {
  formEl: () => HTMLElement | null;
  selectEl: () => HTMLSelectElement | null;
  applyService: (name: string) => void;
  /** True when the thank-you panel is showing. */
  isDone: () => boolean;
  reset: () => void;
}

interface SiteApi {
  announce: (msg: string) => void;
  drawer: Service | null;
  openDrawer: (s: Service, from: HTMLElement | null) => void;
  closeDrawer: () => void;
  enquire: (s: Service, origin: HTMLElement) => void;
  formBridge: RefObject<FormBridge | null>;
}

const SiteContext = createContext<SiteApi | null>(null);

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error('useSite must be used inside <SiteProvider>');
  return ctx;
}

const isMobile = () => window.matchMedia('(max-width: 760px)').matches;

export function SiteProvider({ children }: { children: ReactNode }) {
  const [live, setLive] = useState('');
  const [drawer, setDrawer] = useState<Service | null>(null);
  const [chipText, setChipText] = useState('');
  const drawerFrom = useRef<HTMLElement | null>(null);
  const chipRef = useRef<HTMLDivElement>(null);
  const formBridge = useRef<FormBridge | null>(null);

  const announce = useCallback((msg: string) => {
    // Clear first so the same message is announced again if repeated.
    setLive('');
    requestAnimationFrame(() => setLive(msg));
  }, []);

  const openDrawer = useCallback((s: Service, from: HTMLElement | null) => {
    drawerFrom.current = from;
    setDrawer(s);
  }, []);

  const closeDrawer = useCallback(() => {
    setDrawer(null);
    const f = drawerFrom.current;
    if (f) setTimeout(() => f.focus(), 0);
  }, []);

  /** Flies a "SERVICE" chip from the card to the form, scrolls there and preselects the service. */
  const enquire = useCallback((svc: Service, origin: HTMLElement) => {
    const go = () => {
      const f = formBridge.current;
      const form = f?.formEl();
      const field = f?.selectEl();
      if (!f || !form || !field) return;
      const mobile = isMobile();
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const target = clamp(docTop(form) - (mobile ? 84 : 110), 0, max);
      const delta = target - window.scrollY;

      if (prefersReducedMotion()) {
        window.scrollTo(0, target);
        f.applyService(svc.name);
        return;
      }

      const row = origin.closest('[data-row]');
      const nameEl = (row?.querySelector('[data-name]') as HTMLElement | null) ?? origin;
      const nr = nameEl.getBoundingClientRect();
      const fr = field.getBoundingClientRect();
      const sx = nr.left, sy = nr.top;
      const ex = fr.left, ey = fr.top - delta + 14;

      setChipText(svc.name);
      requestAnimationFrame(() => {
        chipRef.current?.animate(
          [
            { transform: `translate(${sx}px, ${sy}px)`, opacity: 0, easing: EASE_CSS },
            { transform: `translate(${sx}px, ${sy - 6}px) rotate(-2deg)`, opacity: 1, offset: 0.18, easing: EASE_CSS },
            { transform: `translate(${ex}px, ${ey}px) rotate(0deg)`, opacity: 1, offset: 0.9 },
            { transform: `translate(${ex}px, ${ey}px)`, opacity: 0 },
          ],
          { duration: 1080 },
        );
      });
      setTimeout(() => scrollToY(target, 780), 190);
      setTimeout(() => f.applyService(svc.name), 980);
    };

    if (formBridge.current?.isDone()) {
      formBridge.current.reset();
      setTimeout(go, 60);
    } else go();
  }, []);

  const api = useMemo<SiteApi>(
    () => ({ announce, drawer, openDrawer, closeDrawer, enquire, formBridge }),
    [announce, drawer, openDrawer, closeDrawer, enquire],
  );

  return (
    <SiteContext.Provider value={api}>
      {children}
      <div ref={chipRef} className="enquire-chip" aria-hidden="true">
        <span className="enquire-chip__k">SERVICE</span>
        <span className="enquire-chip__v">{chipText}</span>
      </div>
      <div aria-live="polite" className="sr-only">
        {live}
      </div>
    </SiteContext.Provider>
  );
}
