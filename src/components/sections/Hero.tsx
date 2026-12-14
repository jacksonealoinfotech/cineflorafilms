'use client';

import { ArrowUpRight, Play, Star } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useScroll,
  useTransform,
} from 'motion/react';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { SlotImage } from '@/components/ui/SlotImage';
import type { ImageSlot } from '@/content/instagram-media';
import { bloom, EASE_CINEMA, SplitWords } from '@/components/ui/motion';
import { heroSlides } from '@/content';
import { useIntroComplete } from '../providers/Experience';

const SLIDE_MS = 6500;

/** Frame insets (top, right, bottom, left, in %) before the scroll expands it. */
const FRAME_DESKTOP = [16, 3, 6, 50] as const;
const FRAME_MOBILE = [50, 4, 3, 4] as const;

const DESKTOP_QUERY = '(min-width: 1024px)';
const subscribe = (cb: () => void) => {
  const mq = window.matchMedia(DESKTOP_QUERY);
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
};
const useIsDesktop = () =>
  useSyncExternalStore(
    subscribe,
    () => window.matchMedia(DESKTOP_QUERY).matches,
    () => true,
  );

const easeInOut = (v: number) =>
  v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2;

const avatarSlots: ImageSlot[] = ['hero-avatar-1', 'hero-avatar-2', 'hero-avatar-3'];

export function Hero() {
  const intro = useIntroComplete();
  const ref = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const isDesktop = useIsDesktop();
  const frame = isDesktop ? FRAME_DESKTOP : FRAME_MOBILE;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end end'],
  });

  // 0 → 1 as the frame grows to full-bleed
  const grow = useTransform(scrollYProgress, (v) => easeInOut(Math.min(1, v / 0.7)));
  const top = useTransform(grow, (g) => frame[0] * (1 - g));
  const right = useTransform(grow, (g) => frame[1] * (1 - g));
  const bottom = useTransform(grow, (g) => frame[2] * (1 - g));
  const left = useTransform(grow, (g) => frame[3] * (1 - g));
  const radius = useTransform(grow, [0, 1], [32, 0]);
  const clipPath = useMotionTemplate`inset(${top}% ${right}% ${bottom}% ${left}% round ${radius}px)`;
  const metaLeft = useMotionTemplate`calc(${left}% + 1.25rem)`;
  const metaRight = useMotionTemplate`calc(${right}% + 1.25rem)`;
  const metaBottom = useMotionTemplate`calc(${bottom}% + 1.25rem)`;
  const metaTop = useMotionTemplate`calc(${top}% + 1.25rem)`;
  const proofLeft = useMotionTemplate`calc(${left}% - 4rem)`;
  const proofBottom = useMotionTemplate`calc(${bottom}% + 6.25rem)`;

  const imageScale = useTransform(grow, [0, 1], [1.2, 1]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.25], [1, 0]);
  const copyY = useTransform(scrollYProgress, [0, 0.3], ['0%', '-12%']);

  useEffect(() => {
    if (!intro) return;
    const id = window.setTimeout(
      () => setIndex((i) => (i + 1) % heroSlides.length),
      SLIDE_MS,
    );
    return () => window.clearTimeout(id);
  }, [index, intro]);

  const slide = heroSlides[index] ?? heroSlides[0]!;
  const enter = (delay: number) => ({
    // Opacity/transform only: a filter here would cut the glass off from its backdrop
    initial: { opacity: 0, y: 20 },
    animate: intro ? { opacity: 1, y: 0 } : {},
    transition: { duration: 1.1, ease: EASE_CINEMA, delay },
  });

  return (
    <section
      id="home"
      ref={ref}
      className="relative h-[220svh] bg-paper"
      aria-label="Introduction"
    >
      <div className="sticky top-0 h-svh overflow-hidden">
        {/* Ambient colour fields behind the glass */}
        <div aria-hidden="true">
          <div className="orb top-[-10%] left-[-8%] h-[42vw] w-[42vw] bg-accent/[0.13]" />
          <div className="orb bottom-[-15%] left-[20%] h-[34vw] w-[34vw] bg-amber-300/25 [animation-delay:-6s]" />
        </div>

        {/* Expanding media frame */}
        <motion.div
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={intro ? { opacity: 1 } : {}}
          transition={{ duration: 1.4, ease: EASE_CINEMA, delay: 0.2 }}
        >
          <motion.div className="absolute inset-0 bg-ink" style={{ clipPath }}>
            <motion.div className="absolute inset-0" style={{ scale: imageScale }}>
              <AnimatePresence initial={false}>
                <motion.div
                  key={index}
                  className="absolute inset-0"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.6, ease: 'easeInOut' }}
                >
                  <SlotImage
                    slot={`hero-${index + 1}` as ImageSlot}
                    alt={slide.alt}
                    fill
                    sizes="100vw"
                    preload={index === 0}
                    className="animate-ken-burns object-cover object-center"
                  />
                </motion.div>
              </AnimatePresence>
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-ink/10" />
          </motion.div>

          {/* Glass "watch reels" button, top-right of the frame */}
          <motion.a
            href="#instagram"
            className="glass-dark group absolute z-10 flex items-center gap-3 rounded-full py-2 pr-5 pl-2 text-[10px] tracking-[0.25em] text-paper uppercase"
            style={{ top: metaTop, right: metaRight }}
            {...enter(1.1)}
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-paper text-ink transition-transform duration-500 group-hover:scale-110">
              <Play className="ml-0.5 h-3.5 w-3.5 fill-ink" />
            </span>
            Watch reels
          </motion.a>

          {/* Glass caption + progress, riding the frame's bottom edge */}
          <motion.div
            className="glass-dark absolute z-10 flex items-center justify-between gap-6 rounded-full py-2 pr-4 pl-2 text-paper"
            style={{ left: metaLeft, right: metaRight, bottom: metaBottom }}
          >
            <div className="flex items-center gap-3 overflow-hidden">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-paper/15 text-[10px] tabular-nums">
                0{index + 1}
              </span>
              <AnimatePresence mode="wait">
                <motion.p
                  key={slide.caption}
                  className="truncate text-[10px] tracking-[0.3em] uppercase"
                  initial={{ y: '120%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: '-120%', opacity: 0 }}
                  transition={{ duration: 0.5, ease: EASE_CINEMA }}
                >
                  {slide.caption}
                </motion.p>
              </AnimatePresence>
            </div>
            <div
              className="flex shrink-0 gap-1.5"
              role="tablist"
              aria-label="Hero slides"
            >
              {heroSlides.map((s, i) => (
                <button
                  key={s.caption}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Show ${s.caption}`}
                  onClick={() => setIndex(i)}
                  className="relative h-6 w-6 sm:w-9"
                >
                  <span className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 overflow-hidden rounded-full bg-white/25">
                    {i === index && intro && (
                      <motion.span
                        key={`bar-${index}`}
                        className="absolute inset-y-0 left-0 rounded-full bg-paper"
                        initial={{ width: '0%' }}
                        animate={{ width: '100%' }}
                        transition={{ duration: SLIDE_MS / 1000, ease: 'linear' }}
                      />
                    )}
                  </span>
                </button>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Social-proof glass card straddling the frame's left edge (desktop) */}
        <motion.div
          className="absolute z-20 hidden lg:block"
          style={{ left: proofLeft, bottom: proofBottom, opacity: copyOpacity }}
        >
          <motion.div
            className="glass flex items-center gap-4 rounded-2xl bg-white/80 py-3.5 pr-6 pl-3.5"
            {...enter(1.3)}
          >
            <div className="flex -space-x-3">
              {avatarSlots.map((slot, i) => (
                <span
                  key={i}
                  className="relative h-10 w-10 overflow-hidden rounded-full border-2 border-white"
                >
                  <SlotImage
                    slot={slot}
                    alt=""
                    fill
                    sizes="40px"
                    className="object-cover"
                  />
                </span>
              ))}
            </div>
            <div>
              <p className="flex items-center gap-1 text-sm text-ink">
                <Star className="h-3.5 w-3.5 fill-accent text-accent" />
                4.9
                <span className="text-mute">· 450+ families</span>
              </p>
              <p className="mt-0.5 text-[10px] tracking-[0.2em] text-mute uppercase">
                Now booking 2026–27
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* Copy */}
        <motion.div
          className="pointer-events-none absolute inset-0 z-20 mx-auto flex max-w-[90rem] flex-col px-6 pt-28 pb-10 sm:px-10 lg:justify-between lg:pt-[19svh] lg:pb-[7svh]"
          style={{ opacity: copyOpacity, y: copyY }}
        >
          <div>
            <motion.div
              className="glass mb-7 inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-[10px] tracking-[0.28em] text-ink/80 uppercase"
              {...enter(0.1)}
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inset-0 animate-ping rounded-full bg-accent/50" />
                <span className="relative h-2 w-2 rounded-full bg-accent" />
              </span>
              Tamil wedding cinema
            </motion.div>
            <h1 className="max-w-[40rem] font-serif text-[2.5rem] leading-[1.02] font-light tracking-tight text-ink sm:text-6xl lg:max-w-[42vw] lg:text-[clamp(3.4rem,5vw,5.6rem)]">
              <SplitWords text="Timeless stories," play={intro} delay={0.2} />{' '}
              <SplitWords
                text="in silk & light."
                play={intro}
                delay={0.35}
                wordClassName="italic text-mute"
              />
            </h1>
          </div>

          <motion.div
            className="pointer-events-auto mt-7 flex flex-col gap-8 lg:mt-0"
            {...enter(0.9)}
          >
            <p className="hidden max-w-xs text-sm leading-relaxed text-mute lg:block">
              Tamil wedding films and editorial portraits, made to be replayed for
              generations.
            </p>
            <div className="flex items-center gap-2">
              <a
                href="#portfolio"
                {...bloom}
                className="btn-bloom group inline-flex items-center gap-3 rounded-full bg-ink py-2 pr-2 pl-6 text-[11px] tracking-[0.25em] text-paper uppercase"
              >
                View the work
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-paper text-ink transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </a>
              <a
                href="#about"
                className="glass hidden rounded-full px-6 py-4 text-[11px] tracking-[0.25em] text-ink uppercase transition-transform duration-500 hover:-translate-y-0.5 sm:inline-flex"
              >
                Our story
              </a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
