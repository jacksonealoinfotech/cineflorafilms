'use client';

import {
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
  useMotionValueEvent,
  useTransform,
  type MotionValue,
} from 'motion/react';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { heroSlides } from '@/content';

const EASE_OUT = [0.22, 1, 0.36, 1] as const;
const EASE_IN_OUT = [0.65, 0, 0.35, 1] as const;
const BRAND = "CINEFLORA FILM'S";

type Phase = 'focus' | 'locked' | 'closing' | 'opening' | 'done';

/* -------------------------------------------------------------------------- */
/*  Aperture iris                                                             */
/*  Seven shaded blades, each a large leaf whose inner edge is tangent to the */
/*  opening. Offsetting every leaf along its edge gives the pinwheel. The     */
/*  geometry is written straight to the DOM on each frame (no React renders), */
/*  so the motion stays perfectly smooth.                                     */
/* -------------------------------------------------------------------------- */

const BLADES = 7;
/** Smallest opening (viewBox units) that clears the screen's corners, so no travel is wasted off-screen. */
const openRadius = () => {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const aspect = Math.max(w, h) / Math.min(w, h);
  return 100 * Math.sqrt(1 + aspect * aspect) + 6;
};
const TAN = Math.tan(Math.PI / BLADES);
const TWIST = 38; // degrees the blades swing between open and shut

function Iris({ aperture }: { aperture: MotionValue<number> }) {
  const groups = useRef<(SVGGElement | null)[]>([]);
  const leaves = useRef<(SVGRectElement | null)[]>([]);
  const edges = useRef<(SVGLineElement | null)[]>([]);

  const radius = useRef(0);

  const draw = (a: number) => {
    if (!radius.current) radius.current = openRadius();
    const r = radius.current * a;
    const t = r * TAN;
    const twist = (1 - a) * TWIST;
    for (let i = 0; i < BLADES; i++) {
      const angle = (i * 360) / BLADES + twist;
      groups.current[i]?.setAttribute('transform', `rotate(${angle.toFixed(3)})`);
      const leaf = leaves.current[i];
      if (leaf) {
        leaf.setAttribute('x', (-t).toFixed(3));
        leaf.setAttribute('y', r.toFixed(3));
      }
      const edge = edges.current[i];
      if (edge) {
        edge.setAttribute('x1', (-t).toFixed(3));
        edge.setAttribute('x2', (-t + 900).toFixed(3));
        edge.setAttribute('y1', r.toFixed(3));
        edge.setAttribute('y2', r.toFixed(3));
      }
    }
  };

  useMotionValueEvent(aperture, 'change', draw);
  useEffect(() => draw(aperture.get()));

  return (
    <svg
      className="pointer-events-none absolute inset-0 z-30 h-full w-full"
      viewBox="-100 -100 200 200"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        {/* Sheen runs from the lit inner edge into the dark body of each leaf */}
        <linearGradient id="leaf" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3a3a3a" />
          <stop offset="0.035" stopColor="#1c1c1c" />
          <stop offset="0.25" stopColor="#0d0d0d" />
          <stop offset="1" stopColor="#070707" />
        </linearGradient>
      </defs>
      {Array.from({ length: BLADES }, (_, i) => (
        <g key={i} ref={(el) => void (groups.current[i] = el)}>
          <rect
            ref={(el) => void (leaves.current[i] = el)}
            width={900}
            height={900}
            fill="url(#leaf)"
          />
          <line
            ref={(el) => void (edges.current[i] = el)}
            stroke="rgba(255,255,255,0.22)"
            strokeWidth={0.35}
          />
        </g>
      ))}
    </svg>
  );
}

function Corner({ className }: { className: string }) {
  return (
    <span className={`absolute h-5 w-5 border-current sm:h-6 sm:w-6 ${className}`} />
  );
}

/**
 * Studio intro, staged like a camera:
 *  1. focus   — inside a frosted viewfinder the frame pulls from soft to sharp
 *  2. locked  — the AF brackets settle and turn accent
 *  3. closing — the aperture glides shut while the view dims and settles
 *  4. opening — the iris unwinds onto the live site underneath
 */
export function Preloader({ onComplete }: { onComplete: () => void }) {
  const [phase, setPhase] = useState<Phase>('focus');
  const counterRef = useRef<HTMLSpanElement>(null);

  const progress = useMotionValue(0);
  const aperture = useMotionValue(1);
  const blur = useTransform(progress, [0, 0.85, 1], [22, 1.5, 0]);
  const saturate = useTransform(progress, [0, 1], [0.5, 1.05]);
  const filter = useMotionTemplate`blur(${blur}px) saturate(${saturate})`;
  const photoScale = useTransform(progress, [0, 1], [1.14, 1]);
  const barWidth = useTransform(progress, (v) => `${v * 100}%`);
  // The view sinks and dims in lock-step with the closing blades
  const stageScale = useTransform(aperture, [0, 1], [0.94, 1]);
  const stageDim = useTransform(aperture, [0, 1], [0.35, 1]);

  useMotionValueEvent(progress, 'change', (v) => {
    if (counterRef.current) {
      counterRef.current.textContent = String(Math.round(v * 100)).padStart(3, '0');
    }
  });

  useEffect(() => {
    let cancelled = false;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const wait = (ms: number) => new Promise((r) => window.setTimeout(r, ms));

    (async () => {
      if (reduced) {
        await wait(0);
        if (cancelled) return;
        onComplete();
        setPhase('done');
        return;
      }
      await animate(progress, 1, { duration: 2.3, ease: EASE_IN_OUT });
      if (cancelled) return;
      setPhase('locked');
      await wait(550);
      if (cancelled) return;
      setPhase('closing');
      await animate(aperture, 0, { duration: 0.95, ease: EASE_IN_OUT });
      if (cancelled) return;
      setPhase('opening');
      onComplete();
      await wait(260);
      if (cancelled) return;
      // Slow first crack of light, then a long settle: reads as a real diaphragm
      await animate(aperture, 1, { duration: 1.7, ease: [0.55, 0, 0.15, 1] });
      if (!cancelled) setPhase('done');
    })();

    return () => {
      cancelled = true;
    };
  }, [progress, aperture, onComplete]);

  if (phase === 'done') return null;

  const locked = phase !== 'focus';
  const slide = heroSlides[0]!;

  return (
    <div
      className="fixed inset-0 z-[100] select-none"
      aria-hidden="true"
      style={{ pointerEvents: phase === 'opening' ? 'none' : 'auto' }}
    >
      {phase !== 'opening' && (
        <div className="absolute inset-0 overflow-hidden bg-ink">
          <motion.div
            className="absolute inset-0 overflow-hidden bg-paper"
            style={{ scale: stageScale, opacity: stageDim }}
          >
            {/* Ambient backdrop: the same frame, heavily diffused */}
            <motion.div
              className="absolute inset-0 scale-125"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              transition={{ duration: 1.6, ease: EASE_OUT }}
            >
              <Image
                src={slide.image}
                alt=""
                fill
                sizes="40vw"
                placeholder="blur"
                className="object-cover blur-[70px] saturate-150"
              />
            </motion.div>
            <div className="absolute inset-0 bg-paper/70" />

            <div className="relative flex h-full flex-col items-center justify-center px-6">
              {/* Frosted viewfinder */}
              <motion.div
                className="glass relative rounded-[28px] p-3 sm:p-4"
                initial={{ opacity: 0, y: 30, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 1.2, ease: EASE_OUT }}
              >
                <div className="relative w-[min(70vw,38svh)] sm:w-[min(40vw,520px,56svh)]">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[18px] bg-bone sm:aspect-[3/2]">
                    <motion.div
                      className="absolute inset-0"
                      style={{ filter, scale: photoScale }}
                    >
                      <Image
                        src={slide.image}
                        alt=""
                        fill
                        preload
                        placeholder="blur"
                        sizes="(min-width: 640px) 520px, 70vw"
                        className="object-cover"
                      />
                    </motion.div>

                    {/* AF brackets: breathe while focusing, settle in accent on lock */}
                    <motion.div
                      className="absolute inset-5 text-paper sm:inset-7"
                      animate={
                        locked
                          ? { scale: 0.92, color: '#d92d20' }
                          : { scale: [1, 0.96, 1], color: '#ffffff' }
                      }
                      transition={
                        locked
                          ? { duration: 0.6, ease: EASE_OUT }
                          : { duration: 1.6, ease: 'easeInOut', repeat: Infinity }
                      }
                    >
                      <Corner className="top-0 left-0 rounded-tl-md border-t-[1.5px] border-l-[1.5px]" />
                      <Corner className="top-0 right-0 rounded-tr-md border-t-[1.5px] border-r-[1.5px]" />
                      <Corner className="bottom-0 left-0 rounded-bl-md border-b-[1.5px] border-l-[1.5px]" />
                      <Corner className="right-0 bottom-0 rounded-br-md border-r-[1.5px] border-b-[1.5px]" />
                    </motion.div>

                    {/* Status chip */}
                    <div className="glass-dark absolute top-3 left-3 flex items-center gap-2 rounded-full px-3 py-1.5 text-[9px] font-medium tracking-[0.25em] text-paper uppercase">
                      <motion.span
                        className="h-1.5 w-1.5 rounded-full bg-accent"
                        animate={locked ? { opacity: 1 } : { opacity: [1, 0.25, 1] }}
                        transition={locked ? {} : { duration: 1.2, repeat: Infinity }}
                      />
                      {locked ? 'Focus locked' : 'Focusing'}
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Wordmark */}
              <div className="mt-10 flex overflow-hidden" aria-label={BRAND}>
                {BRAND.split('').map((ch, i) => (
                  <motion.span
                    key={i}
                    className="font-serif text-base font-light tracking-[0.5em] text-ink sm:text-lg"
                    initial={{ y: '110%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 1, ease: EASE_OUT, delay: 0.5 + i * 0.03 }}
                  >
                    {ch === ' ' ? ' ' : ch}
                  </motion.span>
                ))}
              </div>

              {/* Progress */}
              <div className="glass absolute bottom-8 flex items-center gap-4 rounded-full px-5 py-2.5 text-[10px] tracking-[0.3em] text-ink/60 tabular-nums">
                <span className="relative h-px w-24 overflow-hidden rounded-full bg-ink/10">
                  <motion.span
                    className="absolute inset-y-0 left-0 bg-ink"
                    style={{ width: barWidth }}
                  />
                </span>
                <span ref={counterRef}>000</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      <Iris aperture={aperture} />
    </div>
  );
}
