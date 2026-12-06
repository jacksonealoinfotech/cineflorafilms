'use client';

import { motion, useScroll, useTransform, type MotionValue } from 'motion/react';
import Image from 'next/image';
import { useRef } from 'react';
import { CountUp, Reveal } from '@/components/ui/motion';
import { stats } from '@/content';
import { media } from '@/content/media';

const TEXT =
  'Every Tamil wedding is a symphony: the nadaswaram at dawn, jasmine woven through her hair, a paati’s trembling blessing. We never stage these moments. We wait for them, and frame them like cinema.';

const HIGHLIGHT = new Set(['symphony:', 'nadaswaram', 'jasmine', 'blessing.', 'cinema.']);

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
  const y = useTransform(progress, range, [6, 0]);
  const gold = HIGHLIGHT.has(children);
  return (
    <motion.span style={{ opacity, y }} className={gold ? 'text-gold italic' : undefined}>
      {children}{' '}
    </motion.span>
  );
}

export function Manifesto() {
  const textRef = useRef<HTMLParagraphElement>(null);
  const collageRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: textRef,
    offset: ['start 0.85', 'end 0.45'],
  });
  const { scrollYProgress: collageProgress } = useScroll({
    target: collageRef,
    offset: ['start end', 'end start'],
  });
  const backY = useTransform(collageProgress, [0, 1], ['-8%', '14%']);
  const frontY = useTransform(collageProgress, [0, 1], ['18%', '-18%']);
  const rotate = useTransform(collageProgress, [0, 1], [-6, 4]);

  const words = TEXT.split(' ');

  return (
    <section id="about" className="relative overflow-hidden px-5 py-28 sm:px-10 sm:py-40">
      <div className="bg-kolam pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Reveal y={16} className="mb-8 flex items-center gap-3">
            <span className="h-px w-10 bg-champagne/60" />
            <span className="eyebrow">Our Philosophy</span>
            <span className="font-tamil text-xs text-champagne/60">· எங்கள் பார்வை</span>
          </Reveal>
          <p
            ref={textRef}
            className="font-serif text-3xl leading-[1.25] text-ivory sm:text-4xl md:text-5xl"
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

          <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-white/10 pt-10 sm:grid-cols-4">
            {stats.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 0.08} y={20}>
                <p className="font-serif text-4xl font-semibold text-champagne sm:text-5xl">
                  <CountUp to={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-2 text-[11px] tracking-[0.2em] text-ivory/60 uppercase">
                  {stat.label}
                </p>
              </Reveal>
            ))}
          </div>
        </div>

        <div ref={collageRef} className="relative h-[520px] sm:h-[640px] lg:col-span-5">
          <motion.div
            style={{ y: backY }}
            className="absolute top-0 right-0 h-[72%] w-[70%] overflow-hidden rounded-[2rem] border border-white/10"
          >
            <Image
              src={media.bridePortrait}
              alt="Tamil bride in ivory silk saree with red border and gold jewellery"
              fill
              placeholder="blur"
              sizes="(min-width: 1024px) 30vw, 70vw"
              className="object-cover"
            />
          </motion.div>
          <motion.div
            style={{ y: frontY, rotate }}
            className="absolute bottom-0 left-0 h-[52%] w-[58%] overflow-hidden rounded-[1.5rem] border-4 border-obsidian shadow-2xl shadow-black/60"
          >
            <Image
              src={media.jasmineAkshathai}
              alt="Jasmine garland with turmeric akshathai rice"
              fill
              placeholder="blur"
              sizes="(min-width: 1024px) 25vw, 60vw"
              className="object-cover"
            />
          </motion.div>
          <motion.div
            style={{ y: frontY }}
            className="glass-gold absolute right-2 bottom-10 max-w-[15rem] rounded-2xl p-5 sm:right-6"
          >
            <p className="font-tamil text-lg leading-snug text-gold-light">
              ஒவ்வொரு கணமும் ஒரு கதை
            </p>
            <p className="mt-2 text-[11px] tracking-[0.2em] text-ivory/60 uppercase">
              Every moment is a story
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
