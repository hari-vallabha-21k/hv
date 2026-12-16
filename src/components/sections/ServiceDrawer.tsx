import { useEffect, useRef, useState } from 'react';
import { useSite } from '../../context/SiteContext';
import { SERVICES, type Service } from '../../data/services';
import { waLink } from '../../lib/site';

/** Slide-in "service file" with what's included and how HV handles it. */
export function ServiceDrawer() {
  const { drawer, closeDrawer, enquire } = useSite();
  const panel = useRef<HTMLDivElement>(null);
  // Keep showing the last service while the drawer slides out.
  const [shown, setShown] = useState<Service>(SERVICES[0]);
  const open = drawer !== null;

  useEffect(() => {
    if (!drawer) return;
    setShown(drawer);
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    const t = setTimeout(() => panel.current?.focus(), 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeDrawer();
    };
    document.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(t);
      document.removeEventListener('keydown', onKey);
      document.documentElement.style.overflow = prev;
    };
  }, [drawer, closeDrawer]);

  const s = drawer ?? shown;

  const onEnquire = () => {
    const btn = document.querySelector<HTMLElement>(`[data-n="${s.n}"] [data-enquire]`);
    closeDrawer();
    setTimeout(() => enquire(s, btn ?? document.getElementById('services')!), 300);
  };

  return (
    <div className="drawer" data-open={open ? '1' : '0'} aria-hidden={!open} inert={!open}>
      <div className="drawer__scrim" onClick={closeDrawer} />
      <div
        ref={panel}
        className="drawer__panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-title"
        tabIndex={-1}
      >
        <div className="drawer__top">
          <span className="drawer__tab">
            FILE {s.n} · {s.cat.toUpperCase()}
          </span>
          <button type="button" className="drawer__close" onClick={closeDrawer} aria-label="Close service details">
            ×
          </button>
        </div>
        <div className="drawer__scroll">
          <div className="drawer__sheet">
            <h3 id="drawer-title" className="drawer__h3">
              {s.name}
            </h3>
            <p className="drawer__what">{s.what}</p>
            <p className="drawer__label">ABOUT THIS SERVICE</p>
            <div className="drawer__about">
              {s.about.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
            <div className="drawer__who">
              <p className="mono-label">WHO NEEDS IT</p>
              <p className="drawer__who-t">{s.who}</p>
            </div>
            <p className="drawer__label">WHAT'S INCLUDED</p>
            <ul className="drawer__docs">
              {s.included.map((d) => (
                <li key={d}>
                  <span aria-hidden="true" className="drawer__box" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
            <p className="drawer__label">HOW WE HANDLE IT</p>
            <ol className="drawer__steps">
              {s.steps.map((t, k) => (
                <li key={t}>
                  <span className="drawer__step-n">0{k + 1}</span>
                  <span>{t}</span>
                </li>
              ))}
            </ol>
            <p className="drawer__note">
              Rules and limits change. We confirm what applies to your business before anything is filed.
            </p>
            <div className="drawer__ctas">
              <button type="button" className="btn-ink" onClick={onEnquire}>
                Enquire about this <span aria-hidden="true">→</span>
              </button>
              <a
                href={waLink(`Hello HV Consultancy. I would like help with ${s.name}.`)}
                target="_blank"
                rel="noopener"
                className="btn-outline"
              >
                Ask on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
