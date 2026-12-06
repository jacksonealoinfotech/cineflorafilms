'use client';

import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'motion/react';
import { useRef, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

const wrap = (min: number, max: number, v: number) => {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
};

function MarqueeRow({
  children,
  baseVelocity,
  className,
}: {
  children: ReactNode;
  baseVelocity: number;
  className?: string;
}) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smooth = useSpring(velocity, { damping: 50, stiffness: 400 });
  const factor = useTransform(smooth, [-1000, 0, 1000], [-4, 0, 4], { clamp: false });
  const skew = useTransform(smooth, [-2000, 0, 2000], [6, 0, -6]);
  const direction = useRef(1);

  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);

  useAnimationFrame((_, delta) => {
    let move = direction.current * baseVelocity * (delta / 1000);
    const f = factor.get();
    if (f < 0) direction.current = -1;
    else if (f > 0) direction.current = 1;
    move += direction.current * move * f;
    baseX.set(baseX.get() + move);
  });

  return (
    <div className="flex overflow-hidden whitespace-nowrap">
      <motion.div
        className={cn('flex w-max flex-nowrap', className)}
        style={{ x, skewX: skew }}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true">
          {children}
        </div>
      </motion.div>
    </div>
  );
}

const english = [
  'Tamil Wedding Cinema',
  'Kanjeevaram Bridal Portraits',
  'Model Portfolios',
  'Grand Functions',
  'Pre-Wedding Films',
  'Candid Storytelling',
];
const tamil = ['திருமணம்', 'நிச்சயதார்த்தம்', 'மாலை மாற்றல்', 'சீமந்தம்', 'வரவேற்பு', 'முகூர்த்தம்'];

export function VelocityMarquee() {
  return (
    <div
      className="relative overflow-hidden border-y border-white/10 bg-charcoal py-6 select-none"
      aria-label="Cineflora specialities"
    >
      <MarqueeRow baseVelocity={-2.2}>
        {english.map((word) => (
          <span key={word} className="flex items-center">
            <span className="px-6 font-serif text-3xl text-ivory/90 italic sm:text-5xl">
              {word}
            </span>
            <span className="text-lg text-champagne">✦</span>
          </span>
        ))}
      </MarqueeRow>
      <MarqueeRow baseVelocity={1.6} className="mt-3">
        {tamil.map((word) => (
          <span key={word} className="flex items-center">
            <span
              className="px-6 font-tamil text-2xl text-transparent sm:text-4xl"
              style={{ WebkitTextStroke: '1px rgb(212 175 55 / 0.55)' }}
            >
              {word}
            </span>
            <span className="text-xs text-ivory/30">◆</span>
          </span>
        ))}
      </MarqueeRow>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-charcoal to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-charcoal to-transparent" />
    </div>
  );
}
