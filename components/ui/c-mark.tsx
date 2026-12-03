import React from 'react';
import { motion, useReducedMotion, type MotionValue } from 'framer-motion';

/* The C mark: Dinesh Kumar C's one logo. Used by the loader, the navbar, the
 * hero (raised after the name) and the favicon (public/c-mark.svg, keep the
 * geometry in sync).
 *
 * Pure vector, monoline: a ring and an inner C arc with the same stroke, round
 * caps. Stroke is 8 in a 0-100 box, so the weight scales with the size and the
 * loader's big mark shrinks onto the hero's small one without any mismatch.
 *
 * Optional motion values let a parent drive it:
 *   ring / arc  0..1 how much of the ring / C is drawn (loader)
 *   turn        degrees the C is turned inside the ring (navbar: scroll)
 * Hover (the site's one easter egg): the C spins a full turn inside the ring.
 */

export const MARK_STROKE = 8;
// C arc: radius 21, opening facing right, from 45deg round the left to -45deg
const ARC = 'M64.85 35.15 A21 21 0 1 0 64.85 64.85';

interface CMarkProps {
  className?: string;
  ring?: MotionValue<number>;
  arc?: MotionValue<number>;
  turn?: MotionValue<number>;
  spinOnHover?: boolean;
}

const CMark: React.FC<CMarkProps> = ({ className = '', ring, arc, turn, spinOnHover = true }) => {
  const reduce = useReducedMotion();
  const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: MARK_STROKE, strokeLinecap: 'round' as const };
  return (
    <motion.span
      aria-hidden
      className={`relative inline-block aspect-square ${className}`}
      initial="rest"
      whileHover={spinOnHover && !reduce ? 'spin' : undefined}
    >
      {/* ring, drawn from 12 o'clock */}
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full -rotate-90 overflow-visible">
        <motion.circle cx="50" cy="50" r="46" {...stroke} style={ring ? { pathLength: ring } : undefined} />
      </svg>
      {/* the C: hover spin wrapper > scroll turn > arc (html boxes, so they turn about the centre) */}
      <motion.span
        className="absolute inset-0"
        variants={{ rest: { rotate: 0 }, spin: { rotate: 360 } }}
        transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
      >
        <motion.svg viewBox="0 0 100 100" className="h-full w-full overflow-visible" style={turn ? { rotate: turn } : undefined}>
          <motion.path d={ARC} {...stroke} style={arc ? { pathLength: arc } : undefined} />
        </motion.svg>
      </motion.span>
    </motion.span>
  );
};

export default CMark;
