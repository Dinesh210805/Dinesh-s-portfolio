import { useSyncExternalStore } from 'react';

/* Intro handoff signals (Preloader -> Hero), kept outside React state in App
 * so that flipping them re-renders ONLY the Hero. A state change in App would
 * re-render the whole page mid-animation and drop frames.
 *
 * Whether the intro plays is decided before first paint by the inline script
 * in index.html (data-intro on <html>). */

export interface IntroState {
  handoff: boolean; // the loader flies its C into the hero's C
  play: boolean; // hero entrance may run
  landed: boolean; // loader's mark has landed; show the hero's C
}

const pending = typeof document !== 'undefined' && document.documentElement.hasAttribute('data-intro');
let state: IntroState = { handoff: pending, play: !pending, landed: !pending };
const subs = new Set<() => void>();

export const introPending = (): boolean => pending;

export const setIntro = (patch: Partial<IntroState>): void => {
  state = { ...state, ...patch };
  subs.forEach((f) => f());
};

const subscribe = (f: () => void) => {
  subs.add(f);
  return () => {
    subs.delete(f);
  };
};

export const useIntro = (): IntroState => useSyncExternalStore(subscribe, () => state);
