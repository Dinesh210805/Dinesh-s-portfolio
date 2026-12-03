import React, { useLayoutEffect, useRef } from 'react';
import ScrollReveal from './scroll-reveal';

/* Shared section heading.
 *
 * Uses the SAME display scale as the hero name ("Dinesh") so every section
 * title reads at the same monumental size. Left-aligned by default so the
 * heading's left edge lines up with the hero "D" (sections share the hero's
 * `px-6 md:px-12` gutter); `align="center"` is used only by Recognition.
 *
 * Same weight and tracking as the hero name. Every letter has some empty
 * space before its ink (0.02em for W, 0.07em for H), so a left-aligned
 * heading measures its first letter once the font is loaded and pulls itself
 * left by that much: the ink then sits exactly on the column 1 line.
 */

const useInkOnLine = (enabled: boolean) => {
  const ref = useRef<HTMLHeadingElement>(null);
  useLayoutEffect(() => {
    const h = ref.current;
    if (!enabled || !h) return;
    let alive = true;
    const align = () => {
      if (!alive) return;
      const cs = getComputedStyle(h);
      const size = parseFloat(cs.fontSize);
      const ctx = document.createElement('canvas').getContext('2d');
      const first = (h.textContent ?? '').trim().charAt(0);
      if (!ctx || !first || !size) return;
      ctx.font = `${cs.fontWeight} ${size}px ${cs.fontFamily}`;
      const bearing = -ctx.measureText(first).actualBoundingBoxLeft / size;
      h.style.marginLeft = `${-bearing}em`;
    };
    document.fonts.ready.then(align);
    window.addEventListener('resize', align);
    return () => {
      alive = false;
      window.removeEventListener('resize', align);
    };
  }, [enabled]);
  return ref;
};

interface SectionHeadingProps {
  eyebrow?: string;
  align?: 'left' | 'center';
  className?: string;
  children: React.ReactNode;
}

const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  align = 'left',
  className = '',
  children,
}) => {
  const ref = useInkOnLine(align === 'left');
  return (
  <div className={`${align === 'center' ? 'text-center' : 'text-left'} ${className}`}>
    {eyebrow && (
      <ScrollReveal>
        <div
          className={`flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.5em] text-neutral-600 dark:text-neutral-400 ${
            align === 'center' ? 'justify-center' : ''
          }`}
        >
          <span className="h-px w-8 bg-current" />
          {eyebrow}
          {align === 'center' && <span className="h-px w-8 bg-current" />}
        </div>
      </ScrollReveal>
    )}
    <ScrollReveal delay={0.1} blur={false}>
      <h2 ref={ref} className="mt-5 font-display font-[565] leading-[0.95] tracking-[-0.05em] text-[15vw] sm:text-[16vw] sm:leading-[0.88] md:text-[14vw] md:leading-[0.82] lg:text-[12.5vw]">
        {children}
      </h2>
    </ScrollReveal>
  </div>
  );
};

export default SectionHeading;
