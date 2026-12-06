'use client';

import { ArrowLeft, ArrowRight, Quote } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useInView,
  useScroll,
  useTransform,
} from 'motion/react';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { EASE_CINEMA, Reveal } from '@/components/ui/motion';
import { testimonials } from '@/content';
import { media } from '@/content/media';

const ROTATE_MS = 8000;

export function Testimonials() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['-15%', '15%']);

  const running = inView && !paused;

  useEffect(() => {
    if (!running) return;
    const id = window.setTimeout(
      () => setIndex((i) => (i + 1) % testimonials.length),
      ROTATE_MS,
    );
    return () => window.clearTimeout(id);
  }, [index, running]);

  const t = testimonials[index] ?? testimonials[0]!;
  const go = (step: number) =>
    setIndex((i) => (i + step + testimonials.length) % testimonials.length);

  return (
    <section
      id="stories"
      ref={ref}
      className="relative overflow-hidden px-5 py-32 sm:px-10 sm:py-44"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      <motion.div className="absolute inset-0 -z-10 scale-125" style={{ y: bgY }}>
        <Image
          src={media.coupleGarden}
          alt=""
          fill
          placeholder="blur"
          sizes="100vw"
          className="object-cover opacity-25 blur-[2px]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian via-obsidian/70 to-obsidian" />
      </motion.div>

      <div className="mx-auto max-w-5xl text-center">
        <Reveal y={16} className="mb-10 flex items-center justify-center gap-3">
          <span className="h-px w-10 bg-champagne/60" />
          <span className="eyebrow">Kind Words</span>
          <span className="font-tamil text-xs text-champagne/60">· அன்பான வார்த்தைகள்</span>
          <span className="h-px w-10 bg-champagne/60" />
        </Reveal>

        <Quote className="mx-auto mb-8 h-10 w-10 text-champagne/50" />

        <div className="relative min-h-[15rem] sm:min-h-[13rem]" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.figure
              key={index}
              initial={{ opacity: 0, y: 30, filter: 'blur(12px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -20, filter: 'blur(12px)' }}
              transition={{ duration: 0.8, ease: EASE_CINEMA }}
            >
              <blockquote className="font-serif text-2xl leading-snug text-ivory italic sm:text-3xl md:text-[2.6rem] md:leading-[1.25]">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-8">
                <p className="text-xs font-semibold tracking-[0.3em] text-champagne uppercase">
                  {t.author}
                </p>
                <p className="mt-1.5 text-xs text-muted">{t.role}</p>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>

        <div className="mt-12 flex items-center justify-center gap-6">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous testimonial"
            className="glass flex h-11 w-11 items-center justify-center rounded-full text-ivory transition-colors hover:text-champagne"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <div className="flex gap-2">
            {testimonials.map((item, i) => (
              <button
                key={item.author}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show testimonial from ${item.author}`}
                aria-current={i === index}
                className="relative h-1.5 w-10 overflow-hidden rounded-full bg-white/15"
              >
                {i === index && (
                  <motion.span
                    key={`${index}-${running}`}
                    className="absolute inset-y-0 left-0 bg-champagne"
                    initial={{ width: running ? '0%' : '100%' }}
                    animate={{ width: '100%' }}
                    transition={{
                      duration: running ? ROTATE_MS / 1000 : 0,
                      ease: 'linear',
                    }}
                  />
                )}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next testimonial"
            className="glass flex h-11 w-11 items-center justify-center rounded-full text-ivory transition-colors hover:text-champagne"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
