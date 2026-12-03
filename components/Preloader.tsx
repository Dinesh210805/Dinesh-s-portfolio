import React, { useEffect, useLayoutEffect, useRef } from 'react';
import { useAnimate, useMotionValue } from 'framer-motion';
import CMark from './ui/c-mark';
import { PROFILE_IMAGE } from '../constants/profile';

/* Intro: the C mark is drawn, then an iris closes onto the hero's C.
 *
 * One continuous timeline, compositor-only motion (transform / opacity):
 *   0.00  ring draws from 12 o'clock, the C arc follows a beat later
 *   ~0.85 drawing done (and fonts + portrait loaded, MAX_MS at most)
 *         -> flight: the mark flies + shrinks onto #hero-c while the red,
 *            a huge circle centred on #hero-c, scales down to the C's size.
 *            Same duration and curve, so they arrive together.
 *   land  the C is filled red for a beat, then the red dot shrinks away and
 *         the loader mark hands over to the hero's identical CMark.
 *
 * No React state changes while it runs (they cost frames); everything is
 * driven through motion values and useAnimate.
 */

const RED = '#DD3123';
const INK = '#0A0A0A';
const MARK = 132; // loader mark size, px
const MIN_MS = 850;
const MAX_MS = 2500;
const DRAW = [0.65, 0, 0.35, 1] as const;
const FLIGHT = [0.83, 0, 0.17, 1] as const; // expo in-out: slow start, fast middle, soft landing
const FLIGHT_S = 1.0;

interface PreloaderProps {
  onStart: () => void; // hero entrance may begin
  onLand: () => void; // mark has landed: show the hero's C
  onDone: () => void; // loader finished, unmount it
}

const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

const assetsReady = (): Promise<unknown> =>
  Promise.race([
    Promise.all([
      document.fonts?.ready,
      new Promise<void>((r) => {
        const img = new Image();
        img.onload = img.onerror = () => r();
        img.src = PROFILE_IMAGE;
      }),
      wait(MIN_MS),
    ]),
    wait(MAX_MS),
  ]);

interface Target {
  cx: number;
  cy: number;
  size: number;
  color: string;
}

const measure = (): Target | null => {
  const c = document.getElementById('hero-c');
  if (!c) return null;
  const r = c.getBoundingClientRect();
  return { cx: r.left + r.width / 2, cy: r.top + r.height / 2, size: r.width, color: getComputedStyle(c).color };
};

/* place the red circle centred on (cx, cy), big enough to cover the screen */
const placeIris = (el: HTMLElement, cx: number, cy: number): number => {
  const R = Math.hypot(Math.max(cx, window.innerWidth - cx), Math.max(cy, window.innerHeight - cy)) + 2;
  el.style.width = el.style.height = `${R * 2}px`;
  el.style.left = `${cx - R}px`;
  el.style.top = `${cy - R}px`;
  return R;
};

const Preloader: React.FC<PreloaderProps> = ({ onStart, onLand, onDone }) => {
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const iris = useRef<HTMLDivElement>(null);
  const mark = useRef<HTMLDivElement>(null);
  const ring = useMotionValue(0);
  const arc = useMotionValue(0);
  const cb = useRef({ onStart, onLand, onDone });
  cb.current = { onStart, onLand, onDone };

  // before first paint: red covers everything, centred on the screen
  useLayoutEffect(() => {
    if (iris.current) placeIris(iris.current, window.innerWidth / 2, window.innerHeight / 2);
  }, []);

  useEffect(() => {
    let alive = true;
    const run = async () => {
      const ready = assetsReady();
      animate(ring, 1, { duration: 0.8, ease: DRAW });
      await animate(arc, 1, { duration: 0.6, delay: 0.25, ease: DRAW });
      await ready;
      if (!alive || !iris.current || !mark.current) return;

      const t = measure(); // after fonts load, so the name has its final width
      if (!t) {
        // no hero on this route: fade out
        cb.current.onStart();
        await animate(scope.current, { opacity: 0 }, { duration: 0.4 });
        cb.current.onLand();
        cb.current.onDone();
        return;
      }

      // re-centre the (still screen-covering) red on the hero C, invisibly
      const R = placeIris(iris.current, t.cx, t.cy);
      const flight = { duration: FLIGHT_S, ease: FLIGHT };
      window.setTimeout(() => alive && cb.current.onStart(), FLIGHT_S * 350);
      await Promise.all([
        animate(iris.current, { scale: t.size / 2 / R }, flight),
        animate(
          mark.current,
          { x: t.cx - window.innerWidth / 2, y: t.cy - window.innerHeight / 2, scale: t.size / MARK, color: t.color },
          flight,
        ),
      ]);
      if (!alive) return;

      cb.current.onLand();
      await Promise.all([
        animate(mark.current, { opacity: 0 }, { duration: 0.35 }),
        animate(iris.current, { scale: 0 }, { duration: 0.4, ease: [0.5, 0, 0.75, 0] }),
      ]);
      if (alive) cb.current.onDone();
    };
    run();
    return () => {
      alive = false;
    };
  }, [animate, arc, ring, scope]);

  return (
    <div ref={scope} className="pointer-events-none fixed inset-0 z-[9999]" aria-hidden>
      <div ref={iris} className="absolute rounded-full will-change-transform" style={{ backgroundColor: RED }} />
      <div
        ref={mark}
        className="absolute left-1/2 top-1/2 will-change-transform"
        style={{ width: MARK, height: MARK, marginLeft: -MARK / 2, marginTop: -MARK / 2, color: INK }}
      >
        <CMark className="h-full w-full" ring={ring} arc={arc} spinOnHover={false} />
      </div>
    </div>
  );
};

export default Preloader;
