'use client';

import { animate, motion, useInView, type HTMLMotionProps } from 'motion/react';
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
export const EASE_CURTAIN = [0.76, 0, 0.24, 1] as const;

/* -------------------------------------------------------------------------- */
/*  bloom: spread onto any `.btn-bloom` element so its fill grows from the    */
/*  exact point the pointer entered (and retreats to where it left).          */
/* -------------------------------------------------------------------------- */

const setBloomOrigin = (e: PointerEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--bx', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--by', `${e.clientY - r.top}px`);
};
export const bloom = { onPointerEnter: setBloomOrigin, onPointerLeave: setBloomOrigin };

/* -------------------------------------------------------------------------- */
/*  sheen: spread onto any `.glass-sheen` element for a light that tracks     */
/*  the pointer across the glass.                                             */
/* -------------------------------------------------------------------------- */

export const sheen = {
  onPointerMove: (e: PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
    e.currentTarget.style.setProperty('--sheen', '1');
  },
  onPointerLeave: (e: PointerEvent<HTMLElement>) => {
    e.currentTarget.style.setProperty('--sheen', '0');
  },
};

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
      // Clear the filter afterwards so nested glass keeps its backdrop blur
      whileInView={{
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        transitionEnd: { filter: 'none' },
      }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1, ease: EASE_CINEMA, delay }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/*  ImageReveal: two stacked shutters (ink, then accent) lift away while the  */
/*  image settles from an over-scaled crop. Children should fill the box.     */
/* -------------------------------------------------------------------------- */

export function ImageReveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={cn('relative overflow-hidden', className)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
    >
      <motion.div
        className="absolute inset-0"
        variants={{
          hidden: { scale: 1.35 },
          visible: { scale: 1, transition: { duration: 1.8, ease: EASE_CINEMA, delay } },
        }}
      >
        {children}
      </motion.div>
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 z-10 origin-top bg-accent"
        variants={{
          hidden: { scaleY: 1 },
          visible: {
            scaleY: 0,
            transition: { duration: 1, ease: EASE_CURTAIN, delay: delay + 0.18 },
          },
        }}
      />
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 z-10 origin-top bg-ink"
        variants={{
          hidden: { scaleY: 1 },
          visible: { scaleY: 0, transition: { duration: 1, ease: EASE_CURTAIN, delay } },
        }}
      />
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
  align = 'left',
  tone = 'light',
  className,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  align?: 'left' | 'center';
  /** Use "dark" on ink-coloured sections. */
  tone?: 'light' | 'dark';
  className?: string;
}) {
  const dark = tone === 'dark';
  return (
    <div className={cn(align === 'center' && 'mx-auto text-center', className)}>
      <Reveal
        y={12}
        className={cn(
          'mb-6 flex items-center gap-3 text-[11px] font-medium tracking-[0.3em] uppercase',
          dark ? 'text-paper/50' : 'text-mute',
          align === 'center' && 'justify-center',
        )}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
        {eyebrow}
      </Reveal>
      <h2
        className={cn(
          'font-serif text-4xl leading-[1.05] font-light tracking-tight sm:text-5xl lg:text-6xl',
          dark ? 'text-paper' : 'text-ink',
        )}
      >
        <SplitWords text={title} />
        {accent && (
          <>
            {' '}
            <SplitWords
              text={accent}
              delay={0.12}
              wordClassName={cn('italic', dark ? 'text-paper/45' : 'text-mute')}
            />
          </>
        )}
      </h2>
    </div>
  );
}
