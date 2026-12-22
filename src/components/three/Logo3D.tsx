import { useEffect, useRef, useState } from 'react';
import { useReducedMotionPref } from '../../hooks/useScroll';

/**
 * The HV logo in 3D. three.js is loaded on demand so it never delays the page.
 * If it can't load or WebGL is unavailable, the flat logo is shown instead.
 */
export function Logo3D() {
  const still = useReducedMotionPref();
  const canvas = useRef<HTMLCanvasElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let dispose: (() => void) | undefined;
    import('./logoScene')
      .then(({ createLogoScene }) => {
        if (!cancelled && canvas.current) dispose = createLogoScene(canvas.current, still);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
      dispose?.();
    };
  }, [still]);

  return (
    <div className="logo3d" role="img" aria-label="HV Consultancy logo">
      {failed ? (
        <img src="/assets/hv-logo.png" alt="" width={886} height={616} />
      ) : (
        <canvas ref={canvas} aria-hidden="true" />
      )}
    </div>
  );
}
