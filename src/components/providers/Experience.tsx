'use client';

import { ReactLenis, useLenis } from 'lenis/react';
import { MotionConfig, motion, useScroll, useSpring } from 'motion/react';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { LensCursor } from './LensCursor';
import { Preloader } from './Preloader';

/* -------------------------------------------------------------------------- */
/*  Intro state: lets the hero wait for the preloader curtain to lift.        */
/* -------------------------------------------------------------------------- */

const IntroContext = createContext(true);
export const useIntroComplete = () => useContext(IntroContext);

function ScrollLock({ locked }: { locked: boolean }) {
  const lenis = useLenis();
  useEffect(() => {
    if (!lenis) return;
    if (locked) lenis.stop();
    else lenis.start();
  }, [lenis, locked]);
  return null;
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 });
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-gradient-to-r from-gold-deep via-champagne to-gold-light"
    />
  );
}

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function Experience({ children }: { children: ReactNode }) {
  const [introDone, setIntroDone] = useState(false);
  const finishIntro = useCallback(() => setIntroDone(true), []);

  return (
    <MotionConfig reducedMotion="user">
      <ReactLenis
        root
        options={{
          lerp: 0.085,
          smoothWheel: !prefersReducedMotion(),
          anchors: { offset: -84 },
        }}
      >
        <IntroContext.Provider value={introDone}>
          <ScrollLock locked={!introDone} />
          <Preloader onComplete={finishIntro} />
          <ScrollProgress />
          <LensCursor />
          <div className="film-grain" aria-hidden="true" />
          {children}
        </IntroContext.Provider>
      </ReactLenis>
    </MotionConfig>
  );
}
