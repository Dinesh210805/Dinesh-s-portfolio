import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Plus } from 'lucide-react';
import ScrollReveal from './ui/scroll-reveal';
import { Em } from './ui/emphasis';
import SectionHeading from './ui/section-heading';
import { GRID } from '../lib/grid';
import { PROJECTS } from '../constants/projects';

const projectSlug = (title: string): string | undefined =>
  PROJECTS.find((p) => p.title === title)?.slug;

/* ─────────────────────────────────────────────────────────────
 * Services — "the capability ledger".
 * Narrative beat after Identity: belief → what that produces.
 * A typography-led accordion; one row open at a time. Each row
 * reveals what it is + the real projects that prove it. Monochrome.
 * ───────────────────────────────────────────────────────────── */

const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

interface Service {
  n: string;
  title: string;
  desc: React.ReactNode;
  proof: string[];
}

const SERVICES: Service[] = [
  {
    n: '01',
    title: 'Generative AI Applications',
    desc: (
      <>
        Chatbots and AI tools that return <Em>structured answers you can check</Em>, with search
        over your own documents where it helps.
      </>
    ),
    proof: ['EcoBot', 'StayBot', 'LangLearn'],
  },
  {
    n: '02',
    title: 'AI Agents & Automation',
    desc: (
      <>
        Agents that <Em>carry out multi-step tasks</Em>, like searching, booking or filling in
        forms, with checks that stop them when something looks wrong.
      </>
    ),
    proof: ['AURA', 'StayBot'],
  },
  {
    n: '03',
    title: 'Web Development',
    desc: (
      <>
        Websites and web apps, <Em>front end and back end</Em>, deployed and working.
      </>
    ),
    proof: ['LangLearn', 'GravitycARgo', 'This site'],
  },
  {
    n: '04',
    title: 'Backend & API Development',
    desc: (
      <>
        APIs and backends with <Em>auth, rate limits and tests</Em>, built to keep running once
        people start using them.
      </>
    ),
    proof: ['StayBot', 'EcoBot', 'AURA'],
  },
  {
    n: '05',
    title: 'Mobile App Development',
    desc: (
      <>
        Android apps in Kotlin, including ones that <Em>read the screen and act on it</Em>.
      </>
    ),
    proof: ['AURA'],
  },
  {
    n: '06',
    title: 'UI/UX Design',
    desc: (
      <>
        Clean interfaces with <Em>clear hierarchy</Em> and motion that helps people find their
        way. This site is one example.
      </>
    ),
    proof: ['This site'],
  },
];

const Services: React.FC = () => {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();

  return (
    <section
      id="services"
      className="relative w-full overflow-hidden py-20 text-black transition-colors duration-500 dark:text-white md:py-28"
    >
      {/* grain */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.035] mix-blend-multiply dark:opacity-[0.06] dark:mix-blend-screen"
        style={{ backgroundImage: GRAIN }}
      />

      <div className="relative z-10 w-full px-6 md:px-12">
        {/* ── Header (narrative tie) ── */}
        <div className="mb-12 md:mb-16">
          <SectionHeading eyebrow="Work With Me">Services.</SectionHeading>
          <ScrollReveal delay={0.2}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-neutral-500 dark:text-neutral-400 md:text-lg">
              I’m open to <Em>freelance projects</Em>. These are the kinds of work I can take on,
              each backed by a project you can look at.
            </p>
          </ScrollReveal>
        </div>

        {/* ── Ledger ── */}
        <ScrollReveal delay={0.1} blur={false}>
          <div className="border-t border-black/12 dark:border-white/12">
            {SERVICES.map((s, i) => {
              const isActive = active === i;
              return (
                <div
                  key={s.n}
                  onMouseEnter={() => setActive(i)}
                  className={`group border-b border-black/12 transition-opacity duration-500 dark:border-white/12 ${
                    isActive ? 'opacity-100' : 'md:opacity-40 md:hover:opacity-100'
                  }`}
                >
                  {/* Row head: a real button so keyboards and screen readers can open it */}
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    aria-expanded={isActive}
                    aria-controls={`service-${s.n}`}
                    className={`${GRID} w-full cursor-pointer items-center py-6 text-left md:py-8`}
                  >
                    <div className="contents">
                      <span className="col-span-1 font-mono text-xs text-neutral-600 dark:text-neutral-400">
                        {s.n}
                      </span>
                      <span
                        className={`col-span-2 block font-display text-2xl md:col-span-6 lg:col-span-10 font-bold uppercase leading-none tracking-tight transition-transform duration-500 sm:text-4xl md:text-6xl ${
                          isActive ? 'md:translate-x-2' : ''
                        }`}
                      >
                        {s.title}
                      </span>
                    </div>
                    <span
                      className={`col-start-4 grid h-9 w-9 shrink-0 place-items-center justify-self-end rounded-full border transition-all duration-500 md:col-start-8 md:h-11 md:w-11 lg:col-start-12 ${
                        isActive
                          ? 'rotate-45 border-transparent bg-black text-white dark:bg-white dark:text-black'
                          : 'border-black/20 dark:border-white/20'
                      }`}
                    >
                      <Plus size={16} />
                    </span>
                  </button>

                  {/* Row detail */}
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        id={`service-${s.n}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: reduce ? 0 : 0.5, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className={`${GRID} gap-y-5 pb-8`}>
                          <p className="col-span-full text-base leading-relaxed text-neutral-500 dark:text-neutral-400 md:col-span-6 md:col-start-2 md:text-lg">
                            {s.desc}
                          </p>
                          <div className="col-span-full flex flex-wrap content-start items-start gap-2 md:col-span-2 md:col-start-8 lg:col-span-4 lg:col-start-9">
                            {s.proof.map((p) => {
                              const slug = projectSlug(p);
                              const className =
                                'rounded-full border border-black/15 px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-neutral-500 dark:border-white/15' +
                                (slug ? ' transition-colors duration-300 hover:border-black/40 hover:text-black dark:hover:border-white/40 dark:hover:text-white' : '');
                              return slug ? (
                                <a key={p} href={`#/work/${slug}`} className={className}>
                                  {p}
                                </a>
                              ) : (
                                <span key={p} className={className}>
                                  {p}
                                </span>
                              );
                            })}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default Services;
