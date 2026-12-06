'use client';

import { ArrowDown, ArrowRight } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { InstagramIcon } from '@/components/ui/icons';
import { EASE_CINEMA, Magnetic, SplitWords } from '@/components/ui/motion';
import { heroSlides } from '@/content';
import { useIntroComplete } from '../providers/Experience';

const SLIDE_MS = 6500;

export function Hero() {
  const intro = useIntroComplete();
  const ref = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '-30%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const vignette = useTransform(scrollYProgress, [0, 1], [0.35, 0.85]);

  useEffect(() => {
    if (!intro) return;
    const id = window.setTimeout(
      () => setIndex((i) => (i + 1) % heroSlides.length),
      SLIDE_MS,
    );
    return () => window.clearTimeout(id);
  }, [index, intro]);

  const slide = heroSlides[index] ?? heroSlides[0]!;

  return (
    <section
      id="home"
      ref={ref}
      className="relative flex min-h-svh w-full items-end overflow-hidden pt-28 pb-14 sm:items-center sm:pb-20"
    >
      {/* Slideshow */}
      <motion.div className="absolute inset-0 -z-10" style={{ y: imageY }}>
        <AnimatePresence initial={false}>
          <motion.div
            key={index}
            className="absolute inset-0"
            initial={{ opacity: 0, clipPath: 'inset(0 0 0 100%)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0 0%)' }}
            exit={{ opacity: 0.4 }}
            transition={{ duration: 1.6, ease: [0.76, 0, 0.24, 1] }}
          >
            <Image
              src={slide.image}
              alt={slide.alt}
              fill
              sizes="100vw"
              placeholder="blur"
              preload={index === 0}
              className="animate-ken-burns object-cover object-center"
            />
          </motion.div>
        </AnimatePresence>
        <motion.div
          className="absolute inset-0 bg-obsidian"
          style={{ opacity: vignette }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/80 via-transparent to-obsidian" />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian/90 via-obsidian/30 to-transparent" />
      </motion.div>

      {/* Rotating aperture ring */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-[-8rem] hidden h-[34rem] w-[34rem] -translate-y-1/2 xl:block"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={intro ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 2, ease: EASE_CINEMA, delay: 0.8 }}
      >
        <div className="absolute inset-0 animate-spin-slow rounded-full border border-champagne/20">
          <span className="absolute top-0 left-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-champagne" />
        </div>
        <div className="absolute inset-10 rounded-full border border-dashed border-ivory/10" />
      </motion.div>

      {/* Vertical Tamil signature */}
      <motion.p
        aria-hidden="true"
        className="absolute top-1/2 left-8 hidden origin-center -translate-x-1/2 -rotate-90 font-tamil text-sm tracking-[0.15em] whitespace-nowrap text-champagne/70 md:block"
        initial={{ opacity: 0 }}
        animate={intro ? { opacity: 1 } : {}}
        transition={{ delay: 1.6, duration: 1.2 }}
      >
        கலை · காதல் · கல்யாணம்
      </motion.p>

      <motion.div
        className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-10"
        style={{ y: contentY, opacity: contentOpacity }}
      >
        <div className="max-w-6xl">
          <motion.div
            className="glass mb-7 inline-flex items-center gap-3 rounded-full py-1.5 pr-4 pl-2"
            initial={{ opacity: 0, y: 20 }}
            animate={intro ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, ease: EASE_CINEMA, delay: 0.1 }}
          >
            <span className="relative flex h-6 w-6 items-center justify-center rounded-full bg-champagne/15">
              <span className="absolute h-2 w-2 animate-ping rounded-full bg-champagne/70" />
              <span className="h-2 w-2 rounded-full bg-champagne" />
            </span>
            <span className="text-[10px] font-medium tracking-[0.28em] text-gold-light uppercase sm:text-[11px]">
              Tamil Wedding Cinema · Since 2017
            </span>
          </motion.div>

          <h1 className="font-serif text-[2.9rem] leading-[0.98] font-medium tracking-tight text-ivory sm:text-7xl md:text-8xl lg:text-[6.4rem]">
            <SplitWords text="Capturing" play={intro} delay={0.2} />{' '}
            <SplitWords
              text="timeless stories"
              play={intro}
              delay={0.3}
              wordClassName="italic font-normal text-gold"
            />
            <br className="hidden sm:block" />{' '}
            <SplitWords text="in silk & light." play={intro} delay={0.45} />
          </h1>

          <motion.p
            className="mt-7 max-w-2xl text-base leading-relaxed font-light text-ivory/75 sm:text-lg"
            initial={{ opacity: 0, y: 24 }}
            animate={intro ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, ease: EASE_CINEMA, delay: 0.9 }}
          >
            From the first <em className="text-ivory not-italic">maalai</em> to the final{' '}
            <em className="text-ivory not-italic">varaverpu</em>, Cineflora Film&apos;s
            turns Tamil weddings, grand functions and model editorials into films your
            family will replay for generations.
          </motion.p>

          <motion.div
            className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
            initial={{ opacity: 0, y: 24 }}
            animate={intro ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, ease: EASE_CINEMA, delay: 1.05 }}
          >
            <Magnetic>
              <a
                href="#portfolio"
                className="group relative inline-flex w-full items-center justify-center gap-3 overflow-hidden rounded-xl bg-champagne px-8 py-4 text-xs font-semibold tracking-[0.2em] text-obsidian uppercase shadow-xl shadow-champagne/25 sm:w-auto sm:text-sm"
              >
                <span className="absolute inset-0 origin-left scale-x-0 bg-gold-light transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />
                <span className="relative">Explore the Work</span>
                <ArrowRight className="relative h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href="#instagram"
                className="glass inline-flex w-full items-center justify-center gap-3 rounded-xl px-8 py-4 text-xs font-medium tracking-[0.2em] text-ivory uppercase transition-colors hover:border-champagne/60 hover:text-champagne sm:w-auto sm:text-sm"
              >
                <InstagramIcon className="h-4 w-4 text-champagne" />
                Watch Latest Reels
              </a>
            </Magnetic>
          </motion.div>
        </div>

        {/* Slide meta + progress */}
        <motion.div
          className="mt-14 flex flex-col gap-6 border-t border-white/10 pt-6 sm:flex-row sm:items-end sm:justify-between"
          initial={{ opacity: 0 }}
          animate={intro ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 1.3 }}
        >
          <div className="flex items-center gap-4">
            <span className="font-serif text-3xl text-champagne tabular-nums">
              0{index + 1}
              <span className="text-base text-muted"> / 0{heroSlides.length}</span>
            </span>
            <div className="overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={slide.caption}
                  initial={{ y: '100%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: '-100%', opacity: 0 }}
                  transition={{ duration: 0.5, ease: EASE_CINEMA }}
                >
                  <p className="text-xs tracking-[0.25em] text-ivory uppercase">
                    {slide.caption}
                  </p>
                  <p className="font-tamil text-sm text-champagne/80">{slide.tamil}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="flex gap-2" role="tablist" aria-label="Hero slides">
            {heroSlides.map((s, i) => (
              <button
                key={s.caption}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Show ${s.caption}`}
                onClick={() => setIndex(i)}
                className="group relative h-8 w-12 sm:w-16"
              >
                <span className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 overflow-hidden rounded-full bg-white/15 transition-colors group-hover:bg-white/30">
                  {i === index && intro && (
                    <motion.span
                      key={`bar-${index}`}
                      className="absolute inset-y-0 left-0 bg-champagne"
                      initial={{ width: '0%' }}
                      animate={{ width: '100%' }}
                      transition={{ duration: SLIDE_MS / 1000, ease: 'linear' }}
                    />
                  )}
                  {i < index && <span className="absolute inset-0 bg-champagne/50" />}
                </span>
              </button>
            ))}
          </div>
        </motion.div>
      </motion.div>

      <motion.a
        href="#portfolio"
        aria-label="Scroll to portfolio"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-ivory/50 transition-colors hover:text-champagne lg:flex"
        initial={{ opacity: 0 }}
        animate={intro ? { opacity: 1 } : {}}
        transition={{ delay: 1.8 }}
      >
        <span className="text-[10px] tracking-[0.35em] uppercase">Scroll</span>
        <span className="animate-float">
          <ArrowDown className="h-4 w-4" />
        </span>
      </motion.a>
    </section>
  );
}
