'use client';

import { animate, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { MONOGRAM_PATHS } from '@/components/ui/icons';

const EASE = [0.76, 0, 0.24, 1] as const;
const DRAW = { duration: 1.6, ease: [0.22, 1, 0.36, 1] as const };

/**
 * Cinematic intro: the "Cf" monogram draws itself, a frame counter runs to 100,
 * then the screen splits like a curtain to reveal the hero.
 */
export function Preloader({ onComplete }: { onComplete: () => void }) {
  const [count, setCount] = useState(0);
  const [phase, setPhase] = useState<'loading' | 'exit' | 'done'>('loading');

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const controls = animate(0, 100, {
      duration: reduced ? 0.01 : 2.1,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => setCount(Math.round(v)),
      onComplete: () => setPhase('exit'),
    });
    return () => controls.stop();
  }, []);

  useEffect(() => {
    if (phase !== 'exit') return;
    // Let the hero start animating as the curtain begins to part
    const intro = window.setTimeout(onComplete, 450);
    const done = window.setTimeout(() => setPhase('done'), 1300);
    return () => {
      window.clearTimeout(intro);
      window.clearTimeout(done);
    };
  }, [phase, onComplete]);

  if (phase === 'done') return null;
  const exiting = phase === 'exit';

  return (
    <div className="fixed inset-0 z-[100]" aria-hidden="true">
      {/* Curtain halves */}
      <motion.div
        className="absolute inset-x-0 top-0 h-1/2 bg-obsidian"
        animate={exiting ? { y: '-100%' } : { y: 0 }}
        transition={{ duration: 1.1, ease: EASE, delay: 0.15 }}
      />
      <motion.div
        className="absolute inset-x-0 bottom-0 h-1/2 bg-obsidian"
        animate={exiting ? { y: '100%' } : { y: 0 }}
        transition={{ duration: 1.1, ease: EASE, delay: 0.15 }}
      />
      {/* Gold seam that flashes open before the split */}
      <motion.div
        className="absolute top-1/2 left-0 h-px w-full origin-center bg-gradient-to-r from-transparent via-champagne to-transparent"
        initial={{ scaleX: 0, opacity: 0 }}
        animate={exiting ? { scaleX: 1, opacity: [0, 1, 0] } : { scaleX: 0, opacity: 0 }}
        transition={{ duration: 0.9, ease: EASE }}
      />

      <motion.div
        className="absolute inset-0 flex flex-col items-center justify-center"
        animate={
          exiting ? { opacity: 0, scale: 0.94, filter: 'blur(6px)' } : { opacity: 1 }
        }
        transition={{ duration: 0.5, ease: EASE }}
      >
        <svg width="132" height="122" viewBox="0 0 130 120" fill="none" className="mb-6">
          <motion.path
            d={MONOGRAM_PATHS.sparkle}
            fill="#D4AF37"
            initial={{ scale: 0, rotate: -90, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 220, damping: 14, delay: 0.6 }}
            style={{ transformOrigin: '28px 25px' }}
          />
          <motion.path
            d={MONOGRAM_PATHS.c}
            stroke="#F7F5F0"
            strokeWidth={3.2}
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={DRAW}
          />
          <motion.path
            d={MONOGRAM_PATHS.swoosh}
            stroke="#D4AF37"
            strokeWidth={2.4}
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ ...DRAW, delay: 0.35 }}
          />
          <motion.path
            d={MONOGRAM_PATHS.f}
            stroke="#F7F5F0"
            strokeWidth={3.2}
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ ...DRAW, delay: 0.2 }}
          />
          <motion.circle
            cx="96"
            cy="27"
            r="3"
            fill="#D4AF37"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 300, damping: 12, delay: 1.1 }}
          />
        </svg>

        <div className="overflow-hidden">
          <motion.p
            className="font-serif text-sm tracking-[0.42em] text-ivory uppercase sm:text-base"
            initial={{ y: '110%' }}
            animate={{ y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
          >
            Cineflora Film&apos;s
          </motion.p>
        </div>
        <motion.p
          className="mt-3 font-tamil text-sm text-champagne/80"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          வணக்கம்
        </motion.p>
      </motion.div>

      {/* Frame counter */}
      <motion.div
        className="absolute right-6 bottom-6 flex items-end gap-3 sm:right-10 sm:bottom-10"
        animate={exiting ? { opacity: 0, y: 20 } : { opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        <span className="mb-2 text-[10px] tracking-[0.3em] text-muted uppercase">
          Loading reel
        </span>
        <span className="font-serif text-6xl leading-none text-ivory tabular-nums sm:text-8xl">
          {String(count).padStart(3, '0')}
        </span>
      </motion.div>
      <motion.div
        className="absolute bottom-6 left-6 h-px w-32 overflow-hidden bg-white/10 sm:bottom-10 sm:left-10 sm:w-48"
        animate={exiting ? { opacity: 0 } : { opacity: 1 }}
      >
        <div
          className="h-full bg-champagne transition-[width] duration-100"
          style={{ width: `${count}%` }}
        />
      </motion.div>
    </div>
  );
}
