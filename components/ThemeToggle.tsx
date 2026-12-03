import React, { useEffect, useId, useState } from 'react';
import { flushSync } from 'react-dom';
import { motion } from 'framer-motion';
import { useTheme } from 'next-themes';

/* Theme toggle: "eclipse".
 *
 * Icon: one disc. A masking circle travels along an arc across it: on the
 * disc it bites out a crescent (dark), off it the full sun shows (light),
 * and short rays turn in around the sun.
 *
 * Switch: the new theme grows as a circle from this button over a frozen copy
 * of the old page (View Transitions API, CSS in index.html). Without the API,
 * or with reduced motion, the theme just switches.
 *
 * Lives inside the Navbar (desktop bar and mobile menu).
 */

const EASE = [0.76, 0, 0.24, 1] as const;
const RAYS = [0, 45, 90, 135, 180, 225, 270, 315];

type ViewTransitionDoc = Document & {
  startViewTransition?: (cb: () => void) => { ready: Promise<void>; finished: Promise<void> };
};

interface ThemeToggleProps {
  className?: string;
}

const ThemeToggle: React.FC<ThemeToggleProps> = ({ className = '' }) => {
  const { setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const maskId = useId();
  useEffect(() => setMounted(true), []);

  const isDark = resolvedTheme !== 'light';

  const toggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    const next = isDark ? 'light' : 'dark';
    const root = document.documentElement;
    const apply = () => {
      // switch the class right away so the "after" snapshot is the new theme
      root.classList.remove('light', 'dark');
      root.classList.add(next);
      root.style.colorScheme = next;
      flushSync(() => setTheme(next));
    };

    const doc = document as ViewTransitionDoc;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!doc.startViewTransition || reduce) {
      apply();
      return;
    }

    const b = e.currentTarget.getBoundingClientRect();
    const x = b.left + b.width / 2;
    const y = b.top + b.height / 2;
    const r = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

    // the site has many `transition-colors`; they would make the "after"
    // snapshot half old colours, so freeze them for the length of the wipe
    const freeze = document.createElement('style');
    freeze.textContent = '*,*::before,*::after{transition:none!important}';
    document.head.appendChild(freeze);

    const t = doc.startViewTransition(apply);
    t.ready
      .then(() => {
        root.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
          { duration: 750, easing: 'cubic-bezier(0.76, 0, 0.24, 1)', pseudoElement: '::view-transition-new(root)' },
        );
      })
      .catch(() => { /* transition skipped; theme is already applied */ });
    t.finished.finally(() => freeze.remove());
  };

  if (!mounted) return <span className={`inline-block h-9 w-9 ${className}`} />;

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      className={`grid h-9 w-9 cursor-none place-items-center rounded-full text-current transition-colors duration-300 hover:bg-black/[0.06] dark:hover:bg-white/10 ${className}`}
    >
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden>
        <defs>
          <mask id={maskId}>
            <rect width="24" height="24" fill="white" />
            {/* the "moon shadow": rides an arc from top-right onto the disc */}
            <motion.circle
              r="7"
              fill="black"
              initial={false}
              animate={isDark ? { cx: 17, cy: 8 } : { cx: 30, cy: -6 }}
              transition={{ duration: 0.7, ease: EASE }}
            />
          </mask>
        </defs>
        <motion.circle
          cx="12" cy="12"
          fill="currentColor"
          mask={`url(#${maskId})`}
          initial={false}
          animate={{ r: isDark ? 8 : 5 }}
          transition={{ duration: 0.7, ease: EASE }}
        />
        <motion.g
          initial={false}
          animate={{ opacity: isDark ? 0 : 1, rotate: isDark ? -90 : 0, scale: isDark ? 0.5 : 1 }}
          transition={{ duration: 0.7, ease: EASE }}
          style={{ originX: '12px', originY: '12px' }}
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        >
          {RAYS.map((deg) => (
            <line key={deg} x1="12" y1="2.5" x2="12" y2="4" transform={`rotate(${deg} 12 12)`} />
          ))}
        </motion.g>
      </svg>
    </button>
  );
};

export default ThemeToggle;
