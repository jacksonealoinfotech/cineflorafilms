'use client';

import { useLenis } from 'lenis/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { AnimatePresence, motion, type PanInfo } from 'motion/react';
import { useCallback, useEffect, useMemo, useState, type Ref } from 'react';
import { SlotImage } from '@/components/ui/SlotImage';
import type { ImageSlot } from '@/content/instagram-media';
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
  return (
    <motion.div
      ref={ref}
      layout
      className={sizeClass[item.size]}
      initial="hidden"
      whileInView="visible"
      exit={{ opacity: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, ease: EASE_CINEMA }}
    >
      {/* Clip lives on an inner layer: a clipped element never reports as in view */}
      <motion.div
        className="h-full"
        variants={{
          hidden: { clipPath: 'inset(100% 0% 0% 0% round 1.75rem)' },
          visible: {
            clipPath: 'inset(0% 0% 0% 0% round 1.75rem)',
            transition: {
              duration: 1.4,
              ease: [0.76, 0, 0.24, 1],
              delay: (index % 3) * 0.1,
            },
          },
        }}
      >
        <button
          type="button"
          data-cursor="view"
          onClick={onOpen}
          className="group relative h-full w-full overflow-hidden rounded-[1.75rem] bg-bone text-left"
          aria-label={`Open ${item.title}, ${item.location}`}
        >
          <motion.div
            className="absolute inset-0"
            variants={{
              hidden: { scale: 1.3 },
              visible: {
                scale: 1,
                transition: {
                  duration: 1.8,
                  ease: EASE_CINEMA,
                  delay: (index % 3) * 0.1,
                },
              },
            }}
          >
            <SlotImage
              slot={`portfolio-${item.id}` as ImageSlot}
              alt={item.alt}
              fill
              sizes={
                item.size === 'wide'
                  ? '(min-width: 1024px) 66vw, 100vw'
                  : '(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw'
              }
              className="object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100 max-lg:opacity-100" />
          {/* Glass caption rises on hover (always shown on touch) */}
          <div className="glass-dark absolute inset-x-3 bottom-3 flex translate-y-4 items-center justify-between gap-4 rounded-[1.25rem] py-3 pr-3 pl-5 opacity-0 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:opacity-100 max-lg:translate-y-0 max-lg:opacity-100">
            <div className="min-w-0">
              <h3 className="truncate font-serif text-xl font-light text-paper">
                {item.title}
              </h3>
              <p className="mt-0.5 truncate text-[9px] tracking-[0.25em] text-paper/70 uppercase">
                {item.location}
              </p>
            </div>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-paper text-ink transition-transform duration-500 group-hover:rotate-45">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>
        </button>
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

  const iconBtn =
    'glass-dark flex h-11 w-11 items-center justify-center rounded-full text-paper transition-colors duration-300 hover:bg-paper hover:text-ink';

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      data-lenis-prevent
      className="fixed inset-0 isolate z-[90] flex flex-col bg-ink text-paper"
      initial={{ clipPath: 'inset(100% 0 0 0)' }}
      animate={{ clipPath: 'inset(0% 0 0 0)' }}
      exit={{ clipPath: 'inset(0 0 100% 0)' }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
    >
      {/* Diffused copy of the current frame tints the whole viewer */}
      <AnimatePresence initial={false}>
        <motion.div
          key={`bg-${item.id}`}
          aria-hidden="true"
          className="absolute inset-0 -z-10 scale-125"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.45 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
        >
          <SlotImage
            slot={`portfolio-${item.id}` as ImageSlot}
            alt=""
            fill
            sizes="30vw"
            className="object-cover blur-[80px]"
          />
        </motion.div>
      </AnimatePresence>
      <div className="flex items-center justify-between px-6 py-5 sm:px-10">
        <span className="text-[11px] tracking-[0.3em] text-paper/50 tabular-nums">
          {String(index + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
        </span>
        <button type="button" onClick={onClose} className={iconBtn} aria-label="Close">
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="relative flex-1 overflow-hidden">
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.div
            key={item.id}
            custom={direction}
            className="absolute inset-0 px-6 sm:px-24"
            data-cursor="drag"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.25}
            onDragEnd={onDragEnd}
            variants={{
              enter: (d: number) => ({ x: `${d * 20}%`, opacity: 0 }),
              center: { x: 0, opacity: 1 },
              exit: (d: number) => ({ x: `${d * -20}%`, opacity: 0 }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.8, ease: EASE_CINEMA }}
          >
            <div className="relative h-full w-full">
              <SlotImage
                slot={`portfolio-${item.id}` as ImageSlot}
                alt={item.alt}
                fill
                sizes="100vw"
                className="pointer-events-none object-contain"
              />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="glass-dark mx-4 mb-4 flex items-end justify-between gap-6 rounded-[1.75rem] px-6 py-5 sm:mx-8 sm:mb-8 sm:px-8 sm:py-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.5, ease: EASE_CINEMA }}
          >
            <h3 className="font-serif text-3xl font-light sm:text-4xl">{item.title}</h3>
            <p className="mt-1 text-[10px] tracking-[0.25em] text-paper/50 uppercase">
              {item.location}
            </p>
          </motion.div>
        </AnimatePresence>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous"
            className={iconBtn}
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next"
            className={iconBtn}
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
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
    <section
      id="portfolio"
      className="relative overflow-hidden px-6 pt-28 pb-36 sm:px-10 sm:pt-36 sm:pb-52"
    >
      <div
        aria-hidden="true"
        className="orb top-[8%] right-[-6%] h-[28vw] w-[28vw] bg-amber-300/20"
      />
      <div className="relative mx-auto max-w-[90rem]">
        <div className="mb-16 flex flex-col justify-between gap-10 lg:mb-24 lg:flex-row lg:items-end">
          <SectionHeading eyebrow="Selected work" title="Curated" accent="stories" />

          <div
            role="tablist"
            aria-label="Filter portfolio"
            className="glass flex max-w-full [scrollbar-width:none] gap-1 self-start overflow-x-auto rounded-full p-1.5 lg:self-auto"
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
                    'relative shrink-0 rounded-full px-4 py-2.5 text-[10px] tracking-[0.22em] whitespace-nowrap uppercase transition-colors duration-300 sm:px-5',
                    active ? 'text-paper' : 'text-ink/60 hover:text-ink',
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="portfolio-filter"
                      className="absolute inset-0 rounded-full bg-ink shadow-[0_8px_20px_-8px_rgba(0,0,0,0.5)]"
                      transition={{ type: 'spring', stiffness: 380, damping: 34 }}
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
          className="grid grid-flow-dense auto-rows-[320px] grid-cols-1 gap-4 md:grid-cols-2 lg:auto-rows-[360px] lg:grid-cols-3 lg:gap-6"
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
