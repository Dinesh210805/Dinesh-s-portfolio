import React from 'react';
import { motion, useReducedMotion, type Variants } from 'framer-motion';
import { PROFILE_IMAGE, PROFILE_NAME, PORTRAIT_CROP } from '../constants/profile';
import { age } from '../lib/age';
import { GRID, GUTTER } from '../lib/grid';
import { Em } from './ui/emphasis';
import CMark from './ui/c-mark';
import { AgeCounter } from './ui/hero-eggs';
import { useIntro } from '../lib/intro';

/* Editorial hero on the 12-column grid (lib/grid.ts, Ctrl/Cmd+G to see it).
 * Proportions follow the Katerina reference, mapped onto our 12 columns:
 *
 *   cols 1-6  : name + C mark. Its size is DERIVED from the grid so the C's
 *               right edge lands exactly on the col 6 line (half the page).
 *   col  3    : [Intro] label     } one row under the name, hanging inside
 *   cols 4-6  : intro paragraph   } the name's width, ending on the same line
 *   col  1    : "Scroll down", on the photo's bottom line
 *   cols 8.5-12: portrait, square (like the reference): right edge on the
 *               margin, left edge on the middle of col 8.
 *   The name + intro block (cap top -> last intro line) is centred vertically
 *   against the photo, like the reference; it is not pinned to the photo top.
 *
 * The portrait is the travel SOURCE (#hero-portrait-slot): it must keep the
 * same aspect ratio as the About slot (both square).
 *
 * Easter eggs (hover): the C spins, the age counts up.
 *
 * Intro signals come from lib/intro.ts (set by the Preloader):
 *   play     - start the entrance animations
 *   handoff  - the loader flies its C into ours, so keep ours hidden until
 *   landed   - the loader's mark has landed on our C
 */

const NAME = 'Dinesh';
const EASE = [0.16, 1, 0.3, 1] as const;

// Syne at weight 565, leading-[0.82], tracking -0.05em, in em of the name
// size. Measured in the browser with canvas measureText.
// CAP_OFFSET: line-box top -> cap top. Pulls the name up so the cap top sits
//   on the photo's top line, and pushes the C down onto the cap top.
// D_BEARING: empty space left of the D's ink; pulls the D's stem onto col 1.
// NAME_WIDTH: D ink left -> C right edge. Used to size the name from the grid:
//   (col 1 left -> col 6 right) = 50vw - 60px with 48px margins, 24px gutters.
// INTRO_GAP: name baseline -> intro top, as in the reference (~0.24em).
const CAP_OFFSET = 0.0843;
const D_BEARING = 0.0743;
const NAME_WIDTH = 3.5803;
const BASELINE_TO_ROW = 0.165; // row 2 starts this far below the baseline
const INTRO_GAP = 0.24;

const Hero: React.FC = () => {
  const reduce = useReducedMotion();
  const { play, handoff, landed } = useIntro();

  const group: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
  };
  const rise: Variants = {
    hidden: { y: '110%' },
    show: { y: '0%', transition: { duration: 1.1, ease: EASE } },
  };
  const fade: Variants = {
    hidden: { opacity: 0, y: 14 },
    show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
  };
  const state = reduce || play ? 'show' : 'hidden';
  const introTop = { '--intro-gap': `calc(${INTRO_GAP - BASELINE_TO_ROW} * var(--name))` } as React.CSSProperties;

  return (
    <section
      id="home"
      className={`relative w-full overflow-hidden text-black transition-colors duration-500 dark:text-white lg:h-[100svh]
        [--name:18vw] sm:[--name:16vw] md:[--name:14vw] lg:[--name:calc((50vw_-_60px)/${NAME_WIDTH})]`}
    >
      <div className={`flex min-h-[100svh] flex-col justify-end pb-12 pt-28 lg:h-full ${GUTTER}`}>
        <motion.div
          variants={group}
          initial={reduce ? 'show' : 'hidden'}
          animate={state}
          className={`${GRID} gap-y-8 lg:grid-rows-[auto_1fr_auto] lg:gap-y-0`}
        >
          {/* NAME + INTRO: one block, vertically centred against the photo
              (as in the reference). Its own 6-col grid repeats cols 1-6. */}
          <div className={`col-span-full grid grid-cols-4 gap-x-4 gap-y-8 md:col-span-8 md:grid-cols-8 md:gap-x-6 lg:col-span-6 lg:col-start-1 lg:row-span-3 lg:row-start-1 lg:grid-cols-6 lg:gap-y-0 lg:self-center`}>
          <h1
            className="col-span-full font-display font-[565] leading-[0.82] tracking-[-0.05em] lg:row-start-1"
            aria-label={PROFILE_NAME}
          >
            <span
              className="flex flex-nowrap items-start whitespace-nowrap"
              style={{
                fontSize: 'var(--name)',
                marginTop: `${-CAP_OFFSET}em`,
                marginLeft: `${-D_BEARING}em`,
              }}
            >
              {NAME.split('').map((ch, i) => (
                <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.08em]">
                  <motion.span variants={rise} className="inline-block">
                    {ch}
                  </motion.span>
                </span>
              ))}
              {/* the C mark, raised like an exponent: top on the cap top */}
              <span
                id="hero-c"
                className="ml-[0.05em] grid h-[0.27em] w-[0.27em] shrink-0 transition-opacity duration-300 lg:h-[0.22em] lg:w-[0.22em]"
                style={{ marginTop: `${CAP_OFFSET}em`, opacity: handoff && !landed ? 0 : 1 }}
              >
                <CMark className="h-full w-full" />
              </span>
            </span>
          </h1>

          {/* INTRO: label on col 3, text on cols 4-6, hanging under the name */}
          <motion.p
            variants={fade}
            style={introTop}
            className="col-span-full font-mono text-[13px] uppercase leading-[1.35] text-black/60 dark:text-white/60 lg:col-span-1 lg:col-start-3 lg:row-start-2 lg:mt-[var(--intro-gap)] lg:pt-[3px]"
          >
            [Intro]
          </motion.p>
          <motion.p
            variants={fade}
            style={introTop}
            className="col-span-full -mt-4 max-w-md text-[17px] font-medium leading-[1.35] tracking-[-0.02em] text-black/45 dark:text-white/45 lg:col-span-3 lg:col-start-4 lg:row-start-2 lg:mt-[var(--intro-gap)] lg:max-w-none"
          >
            <Em>Curious by default.</Em> When something works, I want to know why,{' '}
            <span className="text-black/70 dark:text-white/70">and then I build my own.</span> These
            days that means <Em>AI agents that use apps on their own</Em>. Recently graduated, looking
            for my <Em>first full-time role</Em>.
          </motion.p>

          </div>

          {/* PORTRAIT (travel source) */}
          <div className="col-span-full mt-8 lg:col-span-5 lg:col-start-8 lg:row-span-3 lg:row-start-1 lg:mt-0 lg:self-start">
          {/* 4.5 columns wide: right edge on the margin, left edge on the col 8 midline */}
          <div className="relative lg:ml-auto lg:w-[calc(100%_-_(100%_-_96px)/10)]">
            <motion.span
              variants={fade}
              className="absolute bottom-full left-0 mb-3 font-mono text-2xl leading-none tracking-tight text-black/70 dark:text-white/70 md:text-[28px]"
            >
              {/* easter egg: counts up from 00 */}
              <AgeCounter age={age()} />
            </motion.span>
            <div
              id="hero-portrait-slot"
              className="relative ml-auto aspect-square w-full overflow-hidden lg:max-w-[calc(100svh-11rem)]"
            >
              <motion.img
                id="hero-portrait-img"
                src={PROFILE_IMAGE}
                alt={PROFILE_NAME}
                className={`travel-hide ${PORTRAIT_CROP}`}
                initial={reduce ? false : { clipPath: 'inset(0 0 100% 0)' }}
                animate={play ? { clipPath: 'inset(0 0 0% 0)' } : undefined}
                transition={{ duration: 1.2, ease: EASE, delay: 0.3 }}
              />
            </div>
          </div>
          </div>

          {/* SCROLL DOWN, on the photo's bottom line */}
          <motion.span
            variants={fade}
            className={`col-span-full inline-flex items-center gap-2 text-[17px] font-medium tracking-[-0.02em] lg:col-span-3 lg:col-start-1 lg:row-start-3 lg:self-end`}
          >
            Scroll down
            <svg
              width="14" height="14" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
              className="motion-safe:animate-bounce"
            >
              <path d="M12 5v14" /><path d="m19 12-7 7-7-7" />
            </svg>
          </motion.span>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
