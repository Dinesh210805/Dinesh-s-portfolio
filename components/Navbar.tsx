import React, { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import MobileMenu from './MobileMenu';
import { goToSection, NAV_LINKS } from '../lib/navigation';
import { GUTTER } from '../lib/grid';
import { PROFILE_NAME, RESUME_URL } from '../constants/profile';

/* Navbar, flat, Katerina-style mono, inside the page gutter:
 *
 *   left    the name, as the logo (on the col 1 line)
 *   centre  ABOUT / WORK / EXPERIENCE / STACK / CONTACT, centred on the page
 *           (the grid's middle line), active one in [ ]
 *   right   RESUME, theme toggle, CONNECT, ending on the right margin
 *
 * Centred links fit either hero layout (photo left or right).
 * Hides while scrolling down, comes back on scroll up, and stays out of the
 * way while the full-bleed Recognition card covers the screen.
 * Below lg it is just the name + MENU (see MobileMenu).
 */

export const go = (id: string) => (e: React.MouseEvent) => {
  e.preventDefault();
  goToSection(id);
};

/* ── the name, as the logo (Katerina-style mono) ── */
export const NameMark: React.FC = () => (
  <a href="#home" onClick={go('home')} aria-label="Dinesh Kumar C, back to top" className="group inline-block cursor-none py-2 font-mono text-[13px] uppercase">
    <RollText>{PROFILE_NAME}</RollText>
  </a>
);

/* ── a link whose text rolls up and is replaced by itself from below ── */
const RollText: React.FC<{ children: string }> = ({ children }) => (
  <span className="relative block overflow-hidden">
    <span className="block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">
      {children}
    </span>
    <span aria-hidden className="absolute inset-0 translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0">
      {children}
    </span>
  </span>
);

const useScrollState = () => {
  const [active, setActive] = useState('');
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    let raf = 0;
    let lastY = window.scrollY;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      const line = window.innerHeight * 0.4;
      let current = '';
      for (const { id } of NAV_LINKS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(current);
      setSolid(y > 24);

      const ach = document.getElementById('achievements')?.getBoundingClientRect();
      const coveredByCard = !!ach && ach.top <= 0 && ach.bottom >= window.innerHeight;
      const goingDown = y > lastY + 2;
      const goingUp = y < lastY - 2;
      if (coveredByCard || (goingDown && y > 160)) setHidden(true);
      else if (goingUp || y <= 160) setHidden(false);
      lastY = y;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return { active, hidden, solid };
};

const Navbar: React.FC = () => {
  const { active, hidden, solid } = useScrollState();

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 text-black transition-[transform,background-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] dark:text-white ${
        hidden ? '-translate-y-full' : 'translate-y-0'
      } ${solid ? 'bg-bone/90 backdrop-blur-sm dark:bg-background/90' : 'bg-transparent'}`}
    >
      <div className={`${GUTTER} py-4`}>
        {/* ── desktop ── */}
        <div className="hidden grid-cols-[1fr_auto_1fr] items-center gap-6 lg:grid">
          <div>
            <NameMark />
          </div>


          <nav aria-label="Main navigation" className="flex items-center font-mono text-[13px] uppercase">
            {NAV_LINKS.map((l, i) => {
              const on = active === l.id;
              return (
                <React.Fragment key={l.id}>
                  {i > 0 && <span aria-hidden className="px-3.5 text-black/30 dark:text-white/30">/</span>}
                  <a
                    href={`#${l.id}`}
                    onClick={go(l.id)}
                    aria-current={on ? 'true' : undefined}
                    className={`group relative cursor-none ${on ? '' : 'text-black/60 hover:text-black dark:text-white/60 dark:hover:text-white'}`}
                  >
                    {/* brackets sit outside the word so nothing shifts */}
                    <span aria-hidden className={`absolute -left-2.5 top-0 transition-all duration-300 ${on ? 'opacity-100' : '-translate-x-1 opacity-0'}`}>[</span>
                    <RollText>{l.name}</RollText>
                    <span aria-hidden className={`absolute -right-2.5 top-0 transition-all duration-300 ${on ? 'opacity-100' : 'translate-x-1 opacity-0'}`}>]</span>
                  </a>
                </React.Fragment>
              );
            })}
          </nav>

          <div className="flex items-center justify-end gap-3 font-mono text-[13px] uppercase">
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex cursor-none items-center gap-1.5 px-2 py-2"
            >
              <RollText>Resume</RollText>
              <ArrowDown size={14} className="transition-transform duration-500 group-hover:translate-y-0.5" />
            </a>
            <ThemeToggle />
            <a
              href="#contact"
              onClick={go('contact')}
              className="group flex cursor-none items-center gap-2 rounded-[4px] bg-black px-3.5 py-2.5 text-white dark:bg-white dark:text-black"
            >
              <RollText>Connect</RollText>
              <ArrowUpRight size={14} className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>

        {/* ── phone / tablet ── */}
        <div className="flex items-center justify-between lg:hidden">
          <NameMark />
          <MobileMenu />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
