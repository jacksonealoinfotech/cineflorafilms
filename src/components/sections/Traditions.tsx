'use client';

import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { useLayoutEffect, useRef, useState } from 'react';
import { SlotImage } from '@/components/ui/SlotImage';
import type { ImageSlot } from '@/content/instagram-media';
import { SectionHeading } from '@/components/ui/motion';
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
  const progress = useTransform(smooth, [0, 1], ['0%', '100%']);

  return (
    <section
      id="traditions"
      ref={sectionRef}
      className="relative bg-ink text-paper"
      style={{ height: distance ? distance + viewportH : '500vh' }}
    >
      <div className="sticky top-0 flex h-svh flex-col justify-center overflow-hidden">
        <div
          aria-hidden="true"
          className="orb top-[20%] left-[30%] h-[40vw] w-[40vw] bg-accent/20"
        />
        <motion.div
          ref={trackRef}
          style={{ x }}
          className="flex w-max items-center gap-6 px-6 sm:gap-10 sm:px-10"
        >
          <div className="flex w-[80vw] shrink-0 flex-col justify-center sm:w-[28rem] lg:w-[34rem]">
            <SectionHeading
              tone="dark"
              eyebrow="Traditions"
              title="Every ritual,"
              accent="beautifully kept."
            />
            <p className="mt-8 max-w-sm text-sm leading-relaxed text-paper/50">
              We know the order of the day, so we are already in position when it matters.
            </p>
          </div>

          {rituals.map((ritual, i) => (
            <article
              key={ritual.name}
              className="group w-[72vw] shrink-0 sm:w-[22rem] lg:w-[26rem]"
              style={{ marginTop: i % 2 === 0 ? '0' : '10svh' }}
            >
              <div className="relative h-[54svh] overflow-hidden rounded-[1.75rem] bg-graphite lg:h-[60svh]">
                <SlotImage
                  slot={`tradition-${ritual.index}` as ImageSlot}
                  alt={ritual.alt}
                  fill
                  sizes="(min-width: 1024px) 26rem, 72vw"
                  className="object-cover grayscale transition-[transform,filter] duration-[1.4s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 group-hover:grayscale-0"
                />
                <span className="glass-dark absolute top-4 left-4 rounded-full px-3.5 py-1.5 font-tamil text-xs text-paper">
                  {ritual.tamil}
                </span>
              </div>
              <div className="mt-5 flex items-baseline gap-4">
                <span className="text-[11px] tracking-[0.2em] text-paper/40 tabular-nums">
                  {ritual.index}
                </span>
                <h3 className="font-serif text-2xl font-light">{ritual.name}</h3>
              </div>
            </article>
          ))}

          <div className="flex w-[70vw] shrink-0 flex-col justify-center pl-10 sm:w-[24rem]">
            <p className="font-serif text-3xl leading-snug font-light sm:text-4xl">
              You live the day.
              <br />
              <span className="text-paper/45 italic">We keep it forever.</span>
            </p>
            <a
              href="#booking"
              className="group mt-10 w-fit text-[11px] tracking-[0.3em] uppercase"
            >
              <span className="relative">
                Check your date
                <span className="absolute -bottom-1.5 left-0 h-px w-full origin-left bg-paper transition-transform duration-500 group-hover:scale-x-0" />
              </span>
            </a>
          </div>
        </motion.div>

        <div className="absolute inset-x-6 bottom-10 h-px bg-white/10 sm:inset-x-10">
          <motion.div
            className="absolute inset-y-0 left-0 bg-paper"
            style={{ width: progress }}
          />
        </div>
      </div>
    </section>
  );
}
