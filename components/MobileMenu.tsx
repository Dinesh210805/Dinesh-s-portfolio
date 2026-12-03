import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import { goToSection, NAV_LINKS } from '../lib/navigation';
import { GUTTER } from '../lib/grid';
import { PROFILE_NAME, RESUME_URL } from '../constants/profile';

/* Phone / tablet menu: a full-screen red sheet (ember) that drops from the
 * top, with the links huge in black Syne rising out of masks. The one place
 * red fills the screen on demand. Portalled to <body> because the navbar is
 * transformed, which would trap a fixed child inside it. */

const RED = '#DD3123';
const EASE = [0.76, 0, 0.24, 1] as const;

const MobileMenu: React.FC = () => {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const firstLink = useRef<HTMLAnchorElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    window.lenis?.stop();
    document.documentElement.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    firstLink.current?.focus();
    return () => {
      window.lenis?.start();
      document.documentElement.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      trigger.current?.focus();
    };
  }, [open]);

  const goTo = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    // let the sheet start closing and scrolling unlock before we move
    window.setTimeout(() => goToSection(id), 50);
  };

  const sheet = (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className={`fixed inset-0 z-[80] flex flex-col pb-8 pt-4 text-black ${GUTTER}`}
          style={{ backgroundColor: RED }}
          initial={reduce ? { opacity: 0 } : { clipPath: 'inset(0 0 100% 0)' }}
          animate={reduce ? { opacity: 1 } : { clipPath: 'inset(0 0 0% 0)' }}
          exit={reduce ? { opacity: 0 } : { clipPath: 'inset(0 0 100% 0)', transition: { duration: 0.6, ease: EASE, delay: 0.1 } }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <div className="flex items-center justify-between font-mono text-[13px] uppercase">
            <span className="py-2.5">{PROFILE_NAME}</span>
            <button type="button" onClick={() => setOpen(false)} className="py-2.5 uppercase">
              Close
            </button>
          </div>

          <nav aria-label="Main navigation" className="mt-auto flex flex-col">
            {NAV_LINKS.map((l, i) => (
              <span key={l.id} className="block overflow-hidden border-b border-black/20">
                <motion.a
                  ref={i === 0 ? firstLink : undefined}
                  href={`#${l.id}`}
                  onClick={goTo(l.id)}
                  className="flex items-baseline justify-between py-1 font-display text-[11.5vw] font-[565] uppercase leading-[0.95] tracking-[-0.04em] outline-none focus-visible:underline"
                  initial={reduce ? false : { y: '105%' }}
                  animate={{ y: '0%' }}
                  exit={reduce ? undefined : { y: '105%', transition: { duration: 0.35, ease: EASE } }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.25 + i * 0.06 }}
                >
                  {l.name}
                  <span className="font-mono text-[12px] font-normal tracking-normal">0{i + 1}</span>
                </motion.a>
              </span>
            ))}
          </nav>

          <div className="mt-8 flex items-center justify-between font-mono text-[13px] uppercase">
            <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 py-2.5">
              Resume <ArrowDown size={14} />
            </a>
            <ThemeToggle />
            <a
              href="#contact"
              onClick={goTo('contact')}
              className="flex items-center gap-2 rounded-[4px] bg-black px-3.5 py-2.5 text-white"
            >
              Connect <ArrowUpRight size={14} />
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <>
      <button
        ref={trigger}
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        className="py-2.5 font-mono text-[13px] uppercase"
      >
        Menu
      </button>
      {createPortal(sheet, document.body)}
    </>
  );
};

export default MobileMenu;
