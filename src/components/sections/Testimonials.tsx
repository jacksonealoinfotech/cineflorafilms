'use client';

import { ArrowLeft, ArrowRight } from 'lucide-react';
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
  const running = inView && !paused;
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['-12%', '12%']);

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
      className="relative overflow-hidden bg-ink px-6 py-36 text-paper sm:px-10 sm:py-48"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      {/* Slow-drifting photograph behind the glass */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 scale-125"
        style={{ y: bgY }}
      >
        <Image
          src={media.coupleGarden}
          alt=""
          fill
          placeholder="blur"
          sizes="100vw"
          className="object-cover opacity-60"
        />
      </motion.div>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-ink via-ink/40 to-ink"
      />

      <div className="relative mx-auto max-w-4xl text-center">
        <Reveal
          y={12}
          className="mb-14 flex items-center justify-center gap-3 text-[11px] font-medium tracking-[0.3em] text-paper/50 uppercase"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          Kind words
        </Reveal>

        <motion.div
          className="glass-dark rounded-[2rem] px-6 py-12 sm:px-14 sm:py-16"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.2, ease: EASE_CINEMA }}
        >
          <div className="relative min-h-[16rem] sm:min-h-[14rem]" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.figure key={index} initial="hidden" animate="show" exit="exit">
                <blockquote className="font-serif text-2xl leading-snug font-light sm:text-3xl md:text-4xl md:leading-[1.3]">
                  {`“${t.quote}”`.split(' ').map((word, i) => (
                    <motion.span
                      key={`${word}-${i}`}
                      className="mr-[0.25em] inline-block"
                      variants={{
                        hidden: { opacity: 0, y: 14, filter: 'blur(8px)' },
                        show: {
                          opacity: 1,
                          y: 0,
                          filter: 'blur(0px)',
                          transition: {
                            duration: 0.8,
                            ease: EASE_CINEMA,
                            delay: i * 0.02,
                          },
                        },
                        exit: { opacity: 0, transition: { duration: 0.35 } },
                      }}
                    >
                      {word}
                    </motion.span>
                  ))}
                </blockquote>
                <motion.figcaption
                  className="mt-10 text-[11px] tracking-[0.3em] text-paper/50 uppercase"
                  variants={{
                    hidden: { opacity: 0 },
                    show: { opacity: 1, transition: { delay: 0.5, duration: 0.8 } },
                    exit: { opacity: 0 },
                  }}
                >
                  {t.author}
                </motion.figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          <div className="mt-12 flex items-center justify-center gap-8 text-paper/60">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous testimonial"
              className="transition-colors hover:text-paper"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <span className="text-[11px] tracking-[0.3em] tabular-nums">
              {String(index + 1).padStart(2, '0')} /{' '}
              {String(testimonials.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next testimonial"
              className="transition-colors hover:text-paper"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
