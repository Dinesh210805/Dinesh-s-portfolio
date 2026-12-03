
import React, { useCallback, useEffect, useState } from 'react';
import Lenis from '@studio-freight/lenis';
import { Analytics } from '@vercel/analytics/react';
import './types'; // Ensure global types are loaded
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import HeroPortraitTravel from './components/HeroPortraitTravel';
import AlignGuides from './components/AlignGuides';
import Marquee from './components/Marquee';
import ProfileHeader from './components/ProfileHeader';
import Services from './components/Services';
import Skills from './components/Skills';
import Works from './components/Works';
import Experience from './components/Experience';
import Achievements from './components/Achievements';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Cursor from './components/Cursor';
import Preloader from './components/Preloader';
import ScrollToTop from './components/ScrollToTop';
import AllWorks from './components/AllWorks';
import ProjectPage from './components/ProjectPage';
import AuraPage from './components/AuraPage';
import useDynamicFavicon from './hooks/useDynamicFavicon';
import { useHashRoute } from './hooks/useHashRoute';
import { consumePendingSection, navState } from './lib/navigation';
import { introPending, setIntro } from './lib/intro';

declare global {
  interface Window {
    lenis: Lenis | undefined;
  }
}

const INTRO_KEY = 'intro-seen';
const SETTLE_MS = 1000; // hero letters finish ~1s after the loader ends
const startHero = () => setIntro({ play: true });
const landC = () => setIntro({ landed: true });

const App: React.FC = () => {
  const route = useHashRoute();
  // Intro loader: once per session, home only, never with reduced motion
  // (decided in index.html). Hero signals go through lib/intro.ts, not App
  // state, so the page is not re-rendered mid-animation.
  const [isLoading, setIsLoading] = useState(introPending);
  // Scroll (and Lenis, whose setup forces a full layout) is held back until
  // the hero letters have finished rising, so that work can't stutter them.
  const [scrollLocked, setScrollLocked] = useState(introPending);
  const finishIntro = useCallback(() => {
    try { sessionStorage.setItem(INTRO_KEY, '1'); } catch { /* private mode */ }
    document.documentElement.removeAttribute('data-intro');
    setIntro({ play: true, landed: true }); // in case the loader ended early
    setIsLoading(false);
    window.setTimeout(() => setScrollLocked(false), SETTLE_MS);
  }, []);

  useEffect(() => {
    if (!scrollLocked) return;
    document.documentElement.style.overflow = 'hidden';
    return () => { document.documentElement.style.overflow = ''; };
  }, [scrollLocked]);
  const routeKey = route.name + (route.name === 'project' ? `:${route.slug}` : '');

  // Set favicon dynamically based on profile image
  useDynamicFavicon();

  // On route change: reset scroll, then honor any pending in-page target.
  useEffect(() => {
    requestAnimationFrame(() => {
      if (window.lenis) {
        window.lenis.resize();
        window.lenis.scrollTo(0, { immediate: true, force: true } as any);
      }
      window.scrollTo(0, 0);
      if (route.name === 'home') consumePendingSection();
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [routeKey]);

  useEffect(() => {
    if (scrollLocked) return;

    const lenis = new Lenis({
      lerp: 0.1, // Default responsive lerp
      smoothWheel: true,
      infinite: false,
    });

    window.lenis = lenis;

    // Ensure smooth scroll container is positioned
    document.documentElement.style.position = 'relative';

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
      cancelAnimationFrame(rafId);
      window.lenis = undefined;
    };
  }, [scrollLocked]);

  return (
    <>
      <div className="bg-noise" />
      <Cursor />
      
      {isLoading && <Preloader onStart={startHero} onLand={landC} onDone={finishIntro} />}

      <Page name={route.name} slug={route.name === 'project' ? route.slug : ''} />
    </>
  );
};

/* The page itself, memoised: App's own state (the loader) changing must not
 * re-render every section. */
const Page = React.memo(function Page({ name, slug }: { name: string; slug: string }) {
  return (
      <div className="w-full bg-bone dark:bg-background selection:bg-accent selection:text-black">
        <Navbar />
        <AlignGuides />

        {name === 'home' && (
          <main className="relative z-20 bg-bone dark:bg-background shadow-[0_50px_100px_rgba(0,0,0,0.9)]">
            <Hero />
            <HeroPortraitTravel />
            {/* <Marquee /> */}
            <ProfileHeader />
            <Works />
            <Achievements />
            <Skills />
            <Services />
            <Experience />
            <Certifications />
            <Contact />
          </main>
        )}

        {name === 'all' && <AllWorks />}
        {/* AURA has a bespoke case study; every other project renders
            through the generic data-driven ProjectPage. Same #/work/<slug>
            URL either way, so existing cards and links keep working. */}
        {name === 'project' &&
          (slug === 'aura' ? <AuraPage /> : <ProjectPage slug={slug} />)}

        <Footer />
        <ScrollToTop />
        <Analytics />
      </div>
  );
});

export default App;
