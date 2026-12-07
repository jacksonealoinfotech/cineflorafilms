'use client';

import {
  motion,
  useMotionTemplate,
  useScroll,
  useTransform,
  type MotionValue,
} from 'motion/react';
import Image from 'next/image';
import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CountUp, EASE_CINEMA, ImageReveal, Reveal } from '@/components/ui/motion';
import { stats } from '@/content';
import { media } from '@/content/media';
import { cn } from '@/lib/utils';

const TEXT =
  'Every Tamil wedding is a symphony. We never stage these moments. We wait for them, and frame them like cinema.';

const HIGHLIGHT = new Set(['symphony.', 'cinema.']);

function Word({
  children,
  progress,
  range,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.12, 1]);
  const blur = useTransform(progress, range, [4, 0]);
  const filter = useMotionTemplate`blur(${blur}px)`;
  return (
    <>
      <motion.span
        style={{ opacity, filter }}
        className={cn('inline-block', HIGHLIGHT.has(children) && 'text-mute italic')}
      >
        {children}
      </motion.span>{' '}
    </>
  );
}

export function Manifesto() {
  const textRef = useRef<HTMLParagraphElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: textRef,
    offset: ['start 0.85', 'end 0.5'],
  });
  const { scrollYProgress: imageProgress } = useScroll({
    target: imageRef,
    offset: ['start end', 'end start'],
  });
  const imageY = useTransform(imageProgress, [0, 1], ['-10%', '10%']);

  const words = TEXT.split(' ');

  return (
    <section id="about" className="px-6 pt-36 pb-8 sm:px-10 sm:pt-52 sm:pb-12">
      <div className="mx-auto max-w-[90rem]">
        <Reveal
          y={12}
          className="mb-10 flex items-center gap-3 text-[11px] font-medium tracking-[0.3em] text-mute uppercase"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          Our philosophy
        </Reveal>
        <p
          ref={textRef}
          className="max-w-5xl font-serif text-3xl leading-[1.2] font-light tracking-tight text-ink sm:text-5xl lg:text-6xl"
        >
          {words.map((word, i) => (
            <Word
              key={`${word}-${i}`}
              progress={scrollYProgress}
              range={[i / words.length, (i + 1) / words.length]}
            >
              {word}
            </Word>
          ))}
        </p>

        <div className="relative mt-28 grid items-end gap-12 lg:mt-40 lg:grid-cols-12">
          <div
            aria-hidden="true"
            className="orb -right-[10%] -bottom-[20%] h-[30vw] w-[30vw] bg-accent/10"
          />

          <div ref={imageRef} className="relative lg:col-span-8">
            <ImageReveal className="aspect-[4/5] w-full rounded-[2rem] sm:aspect-[16/10]">
              <motion.div className="absolute inset-0 scale-[1.2]" style={{ y: imageY }}>
                <Image
                  src={media.bridePortrait}
                  alt="Tamil bride in ivory silk saree with red border and gold jewellery"
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1024px) 66vw, 100vw"
                  className="object-cover object-[50%_18%]"
                />
              </motion.div>
            </ImageReveal>

            {/* Smoked-glass stats panel floating over the photograph */}
            <motion.div
              className="glass-dark absolute inset-x-3 bottom-3 grid grid-cols-3 divide-x divide-white/15 rounded-[1.5rem] py-5 text-paper sm:inset-x-auto sm:bottom-6 sm:left-6 sm:py-6"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 1.1, ease: EASE_CINEMA, delay: 0.8 }}
            >
              {stats.slice(0, 3).map((stat) => (
                <div key={stat.label} className="px-3 sm:px-8">
                  <p className="font-serif text-2xl font-light sm:text-4xl">
                    <CountUp to={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="mt-1 text-[8.5px] leading-snug tracking-[0.14em] text-paper/65 uppercase sm:text-[10px] sm:tracking-[0.22em]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>

          <Reveal y={30} className="lg:col-span-3 lg:col-start-10">
            <p className="text-sm leading-relaxed text-mute">
              A small crew of cinematographers and editors from Tamil Nadu, filming
              weddings across India and abroad since 2017.
            </p>
            <a
              href="#services"
              className="glass group mt-8 inline-flex items-center gap-3 rounded-full py-2 pr-2 pl-5 text-[11px] tracking-[0.25em] text-ink uppercase"
            >
              What we do
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-paper transition-transform duration-500 group-hover:rotate-45">
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </a>
          </Reveal>
        </div>

        {/* Quote band bridging into Selected work */}
        <figure className="mx-auto mt-32 max-w-4xl text-center lg:mt-44">
          <Reveal y={16} className="flex items-center justify-center gap-4">
            <span className="h-px w-12 bg-ink/20" />
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            <span className="h-px w-12 bg-ink/20" />
          </Reveal>
          <Reveal delay={0.1}>
            <blockquote className="mt-10 font-serif text-3xl leading-[1.25] font-light tracking-tight text-ink sm:text-5xl">
              The jasmine will wilt and the silk will be folded away.
              <span className="text-mute italic"> The film is what stays.</span>
            </blockquote>
          </Reveal>
          <Reveal delay={0.2}>
            <figcaption className="mt-8 text-[11px] tracking-[0.3em] text-mute uppercase">
              Cineflora Film&apos;s
            </figcaption>
          </Reveal>
        </figure>
      </div>
    </section>
  );
}
