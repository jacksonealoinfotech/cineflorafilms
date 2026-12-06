'use client';

import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  type HTMLMotionProps,
} from 'motion/react';
import {
  useEffect,
  useRef,
  useState,
  type ElementType,
  type PointerEvent,
  type ReactNode,
} from 'react';
import { cn } from '@/lib/utils';

export const EASE_CINEMA = [0.16, 1, 0.3, 1] as const;

/* -------------------------------------------------------------------------- */
/*  SplitWords: each word rises out of a mask, staggered.                     */
/* -------------------------------------------------------------------------- */

interface SplitWordsProps {
  text: string;
  className?: string;
  wordClassName?: string;
  delay?: number;
  stagger?: number;
  /** Pass a boolean to control playback; omit to play when scrolled into view. */
  play?: boolean;
  as?: ElementType;
}

export function SplitWords({
  text,
  className,
  wordClassName,
  delay = 0,
  stagger = 0.06,
  play,
  as: Tag = 'span',
}: SplitWordsProps) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const active = play ?? inView;
  const words = text.split(' ');

  return (
    <Tag ref={ref} className={className} aria-label={text}>
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          aria-hidden="true"
          className="inline-block overflow-hidden pb-[0.12em] align-bottom"
        >
          <motion.span
            className={cn('inline-block will-change-transform', wordClassName)}
            initial={{ y: '115%', rotate: 4 }}
            animate={active ? { y: '0%', rotate: 0 } : { y: '115%', rotate: 4 }}
            transition={{ duration: 1.05, ease: EASE_CINEMA, delay: delay + i * stagger }}
          >
            {word}
            {i < words.length - 1 ? ' ' : ''}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/* -------------------------------------------------------------------------- */
/*  Reveal: soft rise + un-blur on scroll.                                    */
/* -------------------------------------------------------------------------- */

interface RevealProps extends HTMLMotionProps<'div'> {
  delay?: number;
  y?: number;
}

export function Reveal({ delay = 0, y = 40, className, children, ...rest }: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1, ease: EASE_CINEMA, delay }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Magnetic: element leans toward the pointer.                               */
/* -------------------------------------------------------------------------- */

export function Magnetic({
  children,
  strength = 0.35,
  className,
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 16, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 16, mass: 0.4 });

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== 'mouse' || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={cn('inline-flex', className)}
      style={{ x: sx, y: sy }}
      onPointerMove={onMove}
      onPointerLeave={reset}
    >
      {children}
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/*  CountUp: number ticks up when visible.                                    */
/* -------------------------------------------------------------------------- */

export function CountUp({ to, suffix = '' }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration: 2.2,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to]);

  return (
    <span ref={ref} className="tabular-nums">
      {value}
      {suffix}
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/*  SectionHeading                                                            */
/* -------------------------------------------------------------------------- */

export function SectionHeading({
  eyebrow,
  title,
  accent,
  tamil,
  align = 'left',
  className,
}: {
  eyebrow: string;
  title: string;
  accent: string;
  tamil?: string;
  align?: 'left' | 'center';
  className?: string;
}) {
  return (
    <div className={cn(align === 'center' && 'mx-auto text-center', className)}>
      <Reveal
        y={16}
        className={cn(
          'mb-4 flex items-center gap-3',
          align === 'center' && 'justify-center',
        )}
      >
        <span className="h-px w-10 bg-champagne/60" />
        <span className="eyebrow">{eyebrow}</span>
        {tamil && (
          <span className="hidden font-tamil text-xs text-champagne/60 sm:inline">
            · {tamil}
          </span>
        )}
      </Reveal>
      <h2 className="font-serif text-4xl leading-[1.02] font-medium text-ivory sm:text-5xl md:text-6xl lg:text-7xl">
        <SplitWords text={title} />{' '}
        <SplitWords text={accent} delay={0.15} wordClassName="italic text-gold" />
      </h2>
    </div>
  );
}
