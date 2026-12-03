import React from 'react';
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from 'framer-motion';

/* Hero easter eggs (hover, off with reduced motion). The other one is the
 * C mark's own spin (components/ui/c-mark.tsx). */

/* The age counts up from 00 like an odometer when hovered. */
export const AgeCounter: React.FC<{ age: number }> = ({ age }) => {
  const reduce = useReducedMotion();
  const n = useMotionValue(age);
  const text = useTransform(n, (v) => String(Math.round(v)).padStart(2, '0'));
  return (
    <span onPointerEnter={() => !reduce && animate(n, [0, age], { duration: 0.8, ease: [0.16, 1, 0.3, 1] })}>
      /<motion.span>{text}</motion.span>
    </span>
  );
};
