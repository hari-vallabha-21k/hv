import { useEffect, useRef, useState } from 'react';
import { useReducedMotionPref } from '../../hooks/useScroll';

/**
 * The 3D compliance file beside the hero. three.js is loaded on demand so it
 * never delays the page; without WebGL the space is simply left out.
 */
export function FileStack3D() {
  const still = useReducedMotionPref();
  const canvas = useRef<HTMLCanvasElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let dispose: (() => void) | undefined;
    // Wait for the fonts so the text on the sheets is drawn in the right typeface.
    Promise.all([import('./fileScene'), document.fonts.ready])
      .then(([{ createFileScene }]) => {
        if (!cancelled && canvas.current) dispose = createFileScene(canvas.current, still);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
      dispose?.();
    };
  }, [still]);

  if (failed) return null;
  return (
    <div className="file3d" aria-hidden="true">
      <canvas ref={canvas} />
    </div>
  );
}
