import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import ScrollReveal from './ui/scroll-reveal';
import ScrollTextReveal from './ui/scroll-text-reveal';
import { Em } from './ui/emphasis';
import SectionHeading from './ui/section-heading';
import { GRID, GUTTER } from '../lib/grid';
import { PROFILE_IMAGE, PROFILE_NAME, PORTRAIT_CROP } from '../constants/profile';

/* Plain-spoken, humble copy — the person, not the tooling. */
const INTRO_LEFT =
  'I’m Dinesh, an AI engineer from Puducherry, India. I finished my B.Tech in IT in 2026, and for the last two years I’ve been building AI agents and the backends behind them.';

const MANIFESTO =
   'A model that sounds right isn’t enough. I test what it does, log what it did, and build the checks that stop it when it’s wrong.';

/* Self-contained grain texture (monochrome, no asset request). */
const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

const ProfileHeader: React.FC = () => {
  // Intro portrait parallax
  const introRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: introProgress } = useScroll({
    target: introRef,
    offset: ['start end', 'end start'],
  });
  // Gentle parallax — kept small so the travel handoff lands cleanly on the card.
  const imgY = useTransform(introProgress, [0, 1], [-16, 16]);

  // Pinned manifesto reveal
  const pinRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: pinProgress } = useScroll({
    target: pinRef,
    offset: ['start start', 'end end'],
  });
  const barScaleX = useTransform(pinProgress, [0, 0.62], [0, 1]);

  return (
    <section id="about" className="relative w-full text-black transition-colors duration-500 dark:text-white">
      {/* grain texture across the whole identity block */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.035] mix-blend-multiply dark:opacity-[0.06] dark:mix-blend-screen"
        style={{ backgroundImage: GRAIN }}
      />

      {/* ───────── ACT 1 — the intro (face + plain bio), on the layout grid ─────────
          cols 1-4 bio · cols 5-8 photo (centred on the page) · cols 9-12 copy */}
      <div ref={introRef} className={`relative z-10 pb-24 pt-40 md:pb-32 md:pt-56 ${GUTTER}`}>
        <SectionHeading eyebrow="About">Hey.</SectionHeading>

        <div className={`${GRID} mt-12 items-center gap-y-12 md:mt-16`}>
          {/* Left copy */}
          <div className="col-span-full lg:col-span-4 lg:self-end">
            <ScrollReveal delay={0.1}>
              <p className="max-w-xs text-lg font-medium leading-relaxed md:text-xl lg:max-w-none">{INTRO_LEFT}</p>
            </ScrollReveal>
          </div>

          {/* Portrait — hidden on mobile (the hero already shows the face; a second
              copy here reads as a duplicate). Desktop keeps it as the travel target. */}
          <div className="hidden lg:col-span-4 lg:col-start-5 lg:block">
            <ScrollReveal blur={false}>
              <div
                id="about-portrait-slot"
                className="relative aspect-square w-full overflow-hidden"
              >
                {/* parallax on a wrapper: framer's inline transform would
                    otherwise override the crop's zoom on the image */}
                <motion.div className="absolute inset-0" style={{ y: imgY }}>
                  <img
                    id="about-portrait-img"
                    src={PROFILE_IMAGE}
                    alt={PROFILE_NAME}
                    className={`travel-hide ${PORTRAIT_CROP}`}
                  />
                </motion.div>
                <div
                  className="pointer-events-none absolute inset-0 opacity-[0.12] mix-blend-overlay"
                  style={{ backgroundImage: GRAIN }}
                />
              </div>
            </ScrollReveal>
          </div>

          {/* Right copy + CTA — right-aligned on mobile to balance the left intro
              paragraph; reverts to left-aligned from lg up. */}
          <div className="col-span-full lg:col-span-4 lg:col-start-9">
            <div className="flex flex-col items-end gap-6 text-right lg:items-start lg:text-left">
              <ScrollReveal delay={0.15}>
                <p className="text-base leading-relaxed text-neutral-500 dark:text-neutral-400 md:text-lg">
                  Most of my time goes into the <Em>unglamorous parts</Em> of AI work: edge cases,
                  retries, logging, and the checks that stop an agent when{' '}
                  <Em>something looks wrong</Em>.
                </p>
              </ScrollReveal>
              <ScrollReveal delay={0.25}>
                <p className="text-base leading-relaxed text-neutral-500 dark:text-neutral-400 md:text-lg">
                  I’ve built five AI products from start to finish, mostly on my own. The biggest,{' '}
                  <Em>AURA</Em>, is an open-source Android agent that people in{' '}
                  <Em>64 countries</Em> have installed.
                </p>
              </ScrollReveal>
              <ScrollReveal delay={0.35}>
                <a
                  href="mailto:dinesh210805@gmail.com"
                  className="group inline-flex w-fit items-center gap-3 pt-2 font-medium text-black transition-colors dark:text-white"
                >
                  <span className="border-b border-black/30 pb-0.5 transition-colors group-hover:border-black dark:border-white/30 dark:group-hover:border-white">
                    Get in touch
                  </span>
                  <span className="grid h-8 w-8 place-items-center rounded-full border border-black/20 transition-transform duration-300 group-hover:rotate-45 dark:border-white/20">
                    <ArrowUpRight size={15} />
                  </span>
                </a>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </div>

      {/* ───────── ACT 2 — pinned belief reveal ───────── */}
      <div ref={pinRef} className="relative z-10 h-[230vh]">
        <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
          <div className="absolute left-6 top-[20vh] flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.5em] text-neutral-600 dark:text-neutral-400 md:left-12">
            <span className="h-px w-8 bg-current" />
            What I believe
          </div>

          <div className={`w-full ${GUTTER}`}>
            {/* cols 2-11, centred */}
            <div className={GRID}><div className="col-span-full lg:col-span-10 lg:col-start-2">
            <ScrollTextReveal
              text={MANIFESTO}
              progress={pinProgress}
              range={[0.04, 0.62]}
              baseOpacity={0.1}
              className="text-center font-display text-[7.5vw] font-medium leading-[1.18] tracking-tight sm:text-4xl md:text-5xl lg:text-[3.6rem]"
            />
            </div></div>
          </div>

          <motion.div
            style={{ scaleX: barScaleX }}
            className="absolute bottom-[14vh] left-1/2 h-px w-40 -translate-x-1/2 origin-left bg-black/25 dark:bg-white/25"
          />
        </div>
      </div>
    </section>
  );
};

export default ProfileHeader;
