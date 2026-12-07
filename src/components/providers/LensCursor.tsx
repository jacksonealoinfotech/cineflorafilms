'use client';

import { AnimatePresence, motion, useMotionValue, useSpring } from 'motion/react';
import { useEffect, useState, useSyncExternalStore } from 'react';

const QUERY = '(pointer: fine) and (prefers-reduced-motion: no-preference)';
const subscribe = (cb: () => void) => {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
};
const useLensEnabled = () =>
  useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false,
  );

type CursorMode = 'default' | 'link' | 'view' | 'play' | 'drag';

const LABELS: Partial<Record<CursorMode, string>> = {
  view: 'View',
  play: 'Play',
  drag: 'Drag',
};

/**
 * Trailing camera-lens cursor for precise pointers.
 * Add data-cursor="view" | "play" | "drag" to any element to morph the lens.
 */
export function LensCursor() {
  const enabled = useLensEnabled();
  const [mode, setMode] = useState<CursorMode>('default');
  const [hidden, setHidden] = useState(true);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 420, damping: 36, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 420, damping: 36, mass: 0.6 });

  useEffect(() => {
    if (!enabled) return;
    document.documentElement.classList.add('has-lens-cursor');

    const onMove = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setHidden(false);
    };
    const onOver = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      const tagged = target?.closest<HTMLElement>('[data-cursor]');
      if (tagged) {
        setMode((tagged.dataset.cursor as CursorMode) || 'view');
        return;
      }
      setMode(
        target?.closest('a, button, input, select, textarea, label') ? 'link' : 'default',
      );
    };
    const onLeave = () => setHidden(true);

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerover', onOver, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      document.documentElement.classList.remove('has-lens-cursor');
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerover', onOver);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  const label = LABELS[mode];
  const size = label ? 92 : mode === 'link' ? 56 : 26;

  return (
    <>
      {/* Precise accent dot */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[200] h-1.5 w-1.5 rounded-full bg-accent"
        style={{ x, y, translateX: '-50%', translateY: '-50%' }}
        animate={{ opacity: hidden || label ? 0 : 1, scale: mode === 'link' ? 0 : 1 }}
      />
      {/* Trailing lens: difference-blended so it inverts over white and photos alike */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[199] rounded-full border border-white mix-blend-difference"
        style={{ x: sx, y: sy, translateX: '-50%', translateY: '-50%' }}
        animate={{
          width: label ? 0 : size,
          height: label ? 0 : size,
          opacity: hidden || label ? 0 : 1,
          backgroundColor:
            mode === 'link' ? 'rgba(255,255,255,1)' : 'rgba(255,255,255,0)',
        }}
        transition={{ type: 'spring', stiffness: 380, damping: 28 }}
      />
      {/* Labelled disc for view / play / drag */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[199] flex items-center justify-center rounded-full bg-accent shadow-xl shadow-accent/30"
        style={{ x: sx, y: sy, translateX: '-50%', translateY: '-50%' }}
        animate={{
          width: label ? size : 0,
          height: label ? size : 0,
          opacity: hidden || !label ? 0 : 1,
        }}
        transition={{ type: 'spring', stiffness: 380, damping: 28 }}
      >
        <AnimatePresence mode="wait">
          {label && (
            <motion.span
              key={label}
              className="text-[10px] font-bold tracking-[0.2em] text-paper uppercase"
              initial={{ opacity: 0, scale: 0.6, rotate: -20 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.6 }}
              transition={{ duration: 0.2 }}
            >
              {label}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
