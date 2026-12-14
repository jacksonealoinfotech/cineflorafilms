'use client';

import { ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'motion/react';
import { useRef, useState, type PointerEvent } from 'react';
import { SlotImage, useSlotImages } from '@/components/ui/SlotImage';
import type { ImageSlot } from '@/content/instagram-media';
import { EASE_CINEMA, SectionHeading } from '@/components/ui/motion';
import { services } from '@/content';

/** Instagram slot for the preview photo of service row i (0-based). */
const previewSlot = (i: number) => `service-${i + 1}` as ImageSlot;

export function Services() {
  const listRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const slotImages = useSlotImages();
  // Only show the trailing preview for rows that have an Instagram photo.
  const preview = active !== null && slotImages[previewSlot(active)] ? active : null;
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 160, damping: 22, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 160, damping: 22, mass: 0.5 });

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !listRef.current) return;
    const r = listRef.current.getBoundingClientRect();
    x.set(e.clientX - r.left);
    y.set(e.clientY - r.top);
  };

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-bone px-6 py-36 sm:px-10 sm:py-52"
    >
      <div
        aria-hidden="true"
        className="orb top-[30%] left-[-10%] h-[36vw] w-[36vw] bg-accent/10"
      />
      <div
        aria-hidden="true"
        className="orb right-[-8%] bottom-[0%] h-[30vw] w-[30vw] bg-amber-300/25 [animation-delay:-9s]"
      />
      <div className="relative mx-auto max-w-[90rem]">
        <SectionHeading
          eyebrow="Services"
          title="What we"
          accent="create"
          className="mb-16 lg:mb-24"
        />

        <div
          ref={listRef}
          className="relative"
          onPointerMove={onMove}
          onPointerLeave={() => setActive(null)}
        >
          <ul className="isolate border-t border-ink/10">
            {services.map((service, i) => (
              <motion.li
                key={service.title}
                onPointerEnter={() => setActive(i)}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 1, ease: EASE_CINEMA, delay: i * 0.08 }}
                className="group relative grid grid-cols-12 items-baseline gap-4 border-b border-ink/10 px-2 py-10 sm:px-6 sm:py-12"
              >
                {/* Glass highlight glides to whichever row is hovered */}
                {active === i && (
                  <motion.span
                    layoutId="service-highlight"
                    aria-hidden="true"
                    className="glass absolute inset-x-0 inset-y-2 -z-10 hidden rounded-[1.5rem] lg:block"
                    transition={{ type: 'spring', stiffness: 260, damping: 30 }}
                  />
                )}
                <span className="col-span-2 text-[11px] tracking-[0.2em] text-mute tabular-nums sm:col-span-1">
                  {service.index}
                </span>
                <h3 className="col-span-10 font-serif text-3xl font-light text-ink transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-3 sm:text-4xl lg:col-span-6 lg:text-5xl">
                  {service.title}
                </h3>
                <p className="col-span-10 col-start-3 text-sm leading-relaxed text-mute sm:col-start-2 lg:col-span-4 lg:col-start-8">
                  {service.description}
                </p>
                <span className="hidden justify-self-end lg:col-span-1 lg:flex">
                  <ArrowUpRight className="h-5 w-5 text-ink/30 transition-all duration-500 group-hover:rotate-45 group-hover:text-accent" />
                </span>
              </motion.li>
            ))}
          </ul>

          {/* Floating preview that trails the cursor */}
          <motion.div
            aria-hidden="true"
            className="glass pointer-events-none absolute top-0 left-0 z-10 hidden h-80 w-64 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[1.75rem] p-2 lg:block"
            style={{ x: sx, y: sy }}
            animate={{
              opacity: preview === null ? 0 : 1,
              scale: preview === null ? 0.6 : 1,
            }}
            transition={{ duration: 0.5, ease: EASE_CINEMA }}
          >
            <AnimatePresence initial={false}>
              {preview !== null && (
                <motion.div
                  key={preview}
                  className="absolute inset-2 overflow-hidden rounded-[1.25rem]"
                  initial={{ clipPath: 'inset(100% 0 0 0)' }}
                  animate={{ clipPath: 'inset(0% 0 0 0)' }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
                >
                  <SlotImage
                    slot={previewSlot(preview)}
                    alt=""
                    fill
                    sizes="14rem"
                    className="object-cover"
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
