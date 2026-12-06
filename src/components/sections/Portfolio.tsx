'use client';

import { useLenis } from 'lenis/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Camera, X } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type PanInfo,
} from 'motion/react';
import Image from 'next/image';
import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type PointerEvent,
  type Ref,
} from 'react';
import { EASE_CINEMA, SectionHeading } from '@/components/ui/motion';
import { portfolioFilters, portfolioItems, type PortfolioItem } from '@/content';
import { cn } from '@/lib/utils';

type Filter = (typeof portfolioFilters)[number]['id'];

const sizeClass: Record<PortfolioItem['size'], string> = {
  tall: 'row-span-2',
  wide: 'md:col-span-2',
  regular: '',
};

function PortfolioCard({
  item,
  index,
  onOpen,
  ref,
}: {
  item: PortfolioItem;
  index: number;
  onOpen: () => void;
  ref?: Ref<HTMLDivElement>;
}) {
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(my, [0, 1], [7, -7]), {
    stiffness: 200,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mx, [0, 1], [-7, 7]), {
    stiffness: 200,
    damping: 20,
  });
  const glareX = useTransform(mx, (v) => `${v * 100}%`);
  const glareY = useTransform(my, (v) => `${v * 100}%`);
  const glare = useTransform(
    [glareX, glareY],
    ([x, y]) =>
      `radial-gradient(circle at ${x} ${y}, rgba(255,240,200,0.55), transparent 55%)`,
  );

  const onMove = (e: PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };
  const onLeave = () => {
    mx.set(0.5);
    my.set(0.5);
  };

  return (
    <motion.div
      ref={ref}
      layout
      className={cn('[perspective:1200px]', sizeClass[item.size])}
      initial="hidden"
      whileInView="visible"
      exit={{ opacity: 0, scale: 0.92, filter: 'blur(6px)' }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, ease: EASE_CINEMA }}
    >
      {/* Clip lives on an inner layer: a clipped element never reports as in view */}
      <motion.div
        className="h-full"
        variants={{
          hidden: { opacity: 0, clipPath: 'inset(100% 0% 0% 0%)' },
          visible: {
            opacity: 1,
            clipPath: 'inset(0% 0% 0% 0%)',
            transition: { duration: 1.1, ease: EASE_CINEMA, delay: (index % 3) * 0.08 },
          },
        }}
      >
        <motion.button
          type="button"
          data-cursor="view"
          onClick={onOpen}
          onPointerMove={onMove}
          onPointerLeave={onLeave}
          style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
          className="group relative h-full w-full overflow-hidden rounded-[1.5rem] border border-white/10 bg-surface text-left"
          aria-label={`Open ${item.title}, ${item.location}`}
        >
          <Image
            src={item.image}
            alt={item.alt}
            fill
            placeholder="blur"
            sizes={
              item.size === 'wide'
                ? '(min-width: 1024px) 66vw, 100vw'
                : '(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw'
            }
            className="object-cover transition-[transform,filter] duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.08] group-hover:saturate-[1.15]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/10 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100" />
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 mix-blend-soft-light transition-opacity duration-500 group-hover:opacity-100"
            style={{ background: glare }}
          />
          <span className="absolute top-4 left-4 rounded-full border border-champagne/30 bg-obsidian/60 px-3 py-1 text-[10px] tracking-[0.2em] text-champagne uppercase backdrop-blur-md">
            {item.tag}
          </span>
          <span className="absolute top-4 right-4 flex h-10 w-10 scale-50 items-center justify-center rounded-full bg-champagne text-obsidian opacity-0 transition-all duration-500 group-hover:scale-100 group-hover:opacity-100">
            <ArrowUpRight className="h-4 w-4" />
          </span>
          <div
            className="absolute inset-x-0 bottom-0 p-6 transition-transform duration-500 group-hover:-translate-y-1"
            style={{ transform: 'translateZ(40px)' }}
          >
            <h3 className="font-serif text-2xl text-ivory sm:text-3xl">{item.title}</h3>
            <p className="mt-1 text-[11px] tracking-[0.22em] text-ivory/65 uppercase">
              {item.location}
            </p>
          </div>
        </motion.button>
      </motion.div>
    </motion.div>
  );
}

function Lightbox({
  items,
  index,
  onClose,
  onIndex,
}: {
  items: PortfolioItem[];
  index: number;
  onClose: () => void;
  onIndex: (i: number) => void;
}) {
  const item = items[index];
  const [direction, setDirection] = useState(1);
  const lenis = useLenis();

  const go = useCallback(
    (step: number) => {
      setDirection(step);
      onIndex((index + step + items.length) % items.length);
    },
    [index, items.length, onIndex],
  );

  useEffect(() => {
    lenis?.stop();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      lenis?.start();
    };
  }, [go, onClose, lenis]);

  if (!item) return null;

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -80) go(1);
    else if (info.offset.x > 80) go(-1);
  };

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      data-lenis-prevent
      className="fixed inset-0 z-[90] flex items-center justify-center bg-obsidian/95 p-4 backdrop-blur-xl sm:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        className="glass absolute top-5 right-5 z-20 flex h-12 w-12 items-center justify-center rounded-full text-ivory transition-colors hover:text-champagne"
        aria-label="Close preview"
      >
        <X className="h-5 w-5" />
      </button>

      <motion.div
        className="glass-gold relative grid max-h-[92svh] w-full max-w-6xl grid-cols-1 overflow-hidden rounded-[2rem] lg:grid-cols-12"
        initial={{ y: 60, scale: 0.96 }}
        animate={{ y: 0, scale: 1 }}
        exit={{ y: 40, scale: 0.97 }}
        transition={{ duration: 0.7, ease: EASE_CINEMA }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-[46svh] overflow-hidden bg-black lg:col-span-7 lg:h-[80svh]">
          <AnimatePresence initial={false} custom={direction} mode="popLayout">
            <motion.div
              key={item.id}
              custom={direction}
              className="absolute inset-0 cursor-grab active:cursor-grabbing"
              data-cursor="drag"
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.25}
              onDragEnd={onDragEnd}
              variants={{
                enter: (d: number) => ({ x: `${d * 30}%`, opacity: 0, scale: 1.05 }),
                center: { x: 0, opacity: 1, scale: 1 },
                exit: (d: number) => ({ x: `${d * -30}%`, opacity: 0, scale: 0.98 }),
              }}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.7, ease: EASE_CINEMA }}
            >
              <Image
                src={item.image}
                alt={item.alt}
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="pointer-events-none object-contain"
              />
            </motion.div>
          </AnimatePresence>
          <div className="absolute bottom-4 left-4 flex gap-2">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous project"
              className="glass flex h-11 w-11 items-center justify-center rounded-full text-ivory hover:text-champagne"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next project"
              className="glass flex h-11 w-11 items-center justify-center rounded-full text-ivory hover:text-champagne"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
          <span className="glass absolute right-4 bottom-4 rounded-full px-3 py-1.5 text-xs text-ivory/80 tabular-nums">
            {String(index + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
          </span>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={item.id}
            className="flex flex-col justify-between overflow-y-auto p-6 sm:p-10 lg:col-span-5"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.45, ease: EASE_CINEMA }}
          >
            <div>
              <span className="inline-block rounded-full border border-champagne/30 bg-champagne/10 px-3 py-1 text-[10px] tracking-[0.22em] text-champagne uppercase">
                {item.categoryLabel}
              </span>
              <h3 className="mt-5 font-serif text-4xl text-ivory sm:text-5xl">
                {item.title}
              </h3>
              <p className="mt-2 text-xs tracking-[0.2em] text-ivory/55 uppercase">
                {item.location}
              </p>
              <p className="mt-6 text-sm leading-relaxed text-ivory/75 sm:text-base">
                {item.description}
              </p>
              <div className="mt-6 flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-4 text-xs text-ivory/80">
                <Camera className="h-4 w-4 text-champagne" />
                {item.camera}
              </div>
            </div>
            <a
              href="#booking"
              onClick={onClose}
              className="mt-8 block rounded-xl bg-champagne py-4 text-center text-xs font-bold tracking-[0.2em] text-obsidian uppercase transition-colors hover:bg-gold-light"
            >
              Enquire for a similar shoot
            </a>
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}

export function Portfolio() {
  const [filter, setFilter] = useState<Filter>('all');
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const closeLightbox = useCallback(() => setOpenIndex(null), []);

  const visible = useMemo(
    () => portfolioItems.filter((item) => filter === 'all' || item.category === filter),
    [filter],
  );

  return (
    <section id="portfolio" className="relative px-5 py-28 sm:px-10 sm:py-36">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Selected Archives"
            tamil="எங்கள் படைப்புகள்"
            title="Curated"
            accent="visual works"
          />

          <div
            role="tablist"
            aria-label="Filter portfolio"
            className="glass flex shrink-0 flex-wrap gap-1 self-start rounded-2xl p-1.5 lg:flex-nowrap lg:self-auto"
          >
            {portfolioFilters.map((f) => {
              const active = f.id === filter;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(f.id)}
                  className={cn(
                    'relative rounded-xl px-4 py-2.5 text-[11px] font-semibold tracking-[0.16em] uppercase transition-colors',
                    active ? 'text-obsidian' : 'text-ivory/70 hover:text-champagne',
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="portfolio-filter"
                      className="absolute inset-0 rounded-xl bg-champagne"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative">{f.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          layout
          className="grid grid-flow-dense auto-rows-[300px] grid-cols-1 gap-5 md:grid-cols-2 lg:auto-rows-[320px] lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visible.map((item, i) => (
              <PortfolioCard
                key={item.id}
                item={item}
                index={i}
                onOpen={() => setOpenIndex(i)}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {openIndex !== null && (
          <Lightbox
            items={visible}
            index={openIndex}
            onIndex={setOpenIndex}
            onClose={closeLightbox}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
