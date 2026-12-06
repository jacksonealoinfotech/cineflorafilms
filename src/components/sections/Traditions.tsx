'use client';

import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import Image from 'next/image';
import { useLayoutEffect, useRef, useState } from 'react';
import { SplitWords } from '@/components/ui/motion';
import { rituals } from '@/content';

/**
 * Pinned horizontal journey through the Tamil wedding day.
 * Vertical scroll drives the track sideways while the section stays pinned.
 */
export function Traditions() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const [viewportH, setViewportH] = useState(0);

  useLayoutEffect(() => {
    const measure = () => {
      if (!trackRef.current) return;
      setDistance(Math.max(0, trackRef.current.scrollWidth - window.innerWidth));
      setViewportH(window.innerHeight);
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener('resize', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });
  const x = useTransform(smooth, [0, 1], [0, -distance]);
  const progressWidth = useTransform(smooth, [0, 1], ['0%', '100%']);
  const titleX = useTransform(smooth, [0, 1], ['0%', '-25%']);

  return (
    <section
      id="traditions"
      ref={sectionRef}
      className="relative bg-charcoal"
      style={{ height: distance ? distance + viewportH : '500vh' }}
    >
      <div className="sticky top-0 flex h-svh flex-col justify-center overflow-hidden">
        {/* Ghost title drifting behind */}
        <motion.p
          aria-hidden="true"
          style={{ x: titleX }}
          className="pointer-events-none absolute top-[8%] left-0 font-tamil text-[22vw] leading-none whitespace-nowrap text-white/[0.025] lg:text-[16vw]"
        >
          திருமண மரபுகள்
        </motion.p>

        <motion.div
          ref={trackRef}
          style={{ x }}
          className="relative flex w-max items-center gap-6 px-5 sm:gap-10 sm:px-10"
        >
          {/* Intro card */}
          <div className="flex w-[82vw] shrink-0 flex-col justify-center sm:w-[30rem] lg:w-[36rem]">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-champagne/60" />
              <span className="eyebrow">Tamil Traditions</span>
            </div>
            <h2 className="font-serif text-5xl leading-[1] text-ivory sm:text-6xl lg:text-7xl">
              <SplitWords text="Every ritual," />
              <br />
              <SplitWords
                text="beautifully kept."
                delay={0.15}
                wordClassName="italic text-gold"
              />
            </h2>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-ivory/65 sm:text-base">
              We know the order of the muhurtham and when the akshathai is about to fall.
              Our crew has filmed hundreds of Tamil weddings across every community and
              custom, so we are already in position when it matters.
            </p>
            <p className="mt-8 flex items-center gap-3 text-[11px] tracking-[0.3em] text-champagne uppercase">
              Scroll to walk the day
              <span className="h-px w-16 bg-gradient-to-r from-champagne to-transparent" />
            </p>
          </div>

          {rituals.map((ritual, i) => (
            <article
              key={ritual.name}
              data-cursor="view"
              className="group relative h-[68svh] w-[78vw] shrink-0 overflow-hidden rounded-[1.75rem] border border-white/10 bg-surface sm:w-[26rem] lg:h-[72svh] lg:w-[30rem]"
              style={{ marginTop: i % 2 === 0 ? '0' : '6svh' }}
            >
              <Image
                src={ritual.image}
                alt={ritual.alt}
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 30rem, 80vw"
                className="object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/30 to-transparent" />
              <div className="absolute inset-x-0 top-0 flex items-start justify-between p-6">
                <span
                  className="font-serif text-6xl leading-none text-transparent"
                  style={{ WebkitTextStroke: '1px rgb(212 175 55 / 0.7)' }}
                >
                  {ritual.index}
                </span>
                <span className="glass rounded-full px-3 py-1 font-tamil text-xs text-gold-light">
                  {ritual.tamil}
                </span>
              </div>
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                <h3 className="font-serif text-3xl text-ivory sm:text-4xl">
                  {ritual.name}
                </h3>
                <p className="mt-3 max-h-0 overflow-hidden text-sm leading-relaxed text-ivory/75 opacity-0 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:max-h-40 group-hover:opacity-100 max-lg:max-h-40 max-lg:opacity-100">
                  {ritual.description}
                </p>
              </div>
            </article>
          ))}

          {/* Outro card */}
          <div className="flex w-[80vw] shrink-0 flex-col items-start justify-center sm:w-[26rem]">
            <p className="font-tamil text-3xl leading-snug text-gold-light sm:text-4xl">
              நீங்கள் வாழ்ந்து மகிழுங்கள்,
              <br />
              நாங்கள் படம் பிடிக்கிறோம்.
            </p>
            <p className="mt-4 text-sm text-ivory/60">
              You live the day. We&apos;ll keep it forever.
            </p>
            <a
              href="#booking"
              className="mt-8 inline-flex items-center gap-3 rounded-xl border border-champagne/40 px-6 py-3.5 text-xs font-semibold tracking-[0.2em] text-champagne uppercase transition-colors hover:bg-champagne hover:text-obsidian"
            >
              Check your muhurtham date
            </a>
          </div>
        </motion.div>

        {/* Progress */}
        <div className="absolute inset-x-5 bottom-8 flex items-center gap-4 sm:inset-x-10">
          <span className="text-[10px] tracking-[0.3em] text-muted uppercase">
            Nichayathartham
          </span>
          <div className="relative h-px flex-1 bg-white/10">
            <motion.div
              className="absolute inset-y-0 left-0 bg-champagne"
              style={{ width: progressWidth }}
            />
          </div>
          <span className="text-[10px] tracking-[0.3em] text-muted uppercase">
            Kovil Kalyanam
          </span>
        </div>
      </div>
    </section>
  );
}
