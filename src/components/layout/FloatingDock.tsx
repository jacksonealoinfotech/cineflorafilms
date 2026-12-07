'use client';

import { ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { useEffect, useState } from 'react';
import { WhatsAppIcon } from '@/components/ui/icons';
import { bloom, EASE_CINEMA } from '@/components/ui/motion';
import { siteConfig } from '@/config/site';

/**
 * Glass action dock that floats up once the hero has scrolled away, and
 * steps aside while the booking form or footer is on screen.
 */
export function FloatingDock() {
  const { scrollY } = useScroll();
  const [pastHero, setPastHero] = useState(false);
  const [blocked, setBlocked] = useState(false);

  useMotionValueEvent(scrollY, 'change', (y) => {
    setPastHero(y > window.innerHeight * 1.6);
  });

  useEffect(() => {
    const targets = ['booking', 'site-footer']
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el);
    const visible = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target);
          else visible.delete(entry.target);
        }
        setBlocked(visible.size > 0);
      },
      { threshold: 0.15 },
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const show = pastHero && !blocked;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-x-0 bottom-5 z-40 flex justify-center px-4"
          initial={{ y: 120, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 120, opacity: 0 }}
          transition={{ duration: 0.7, ease: EASE_CINEMA }}
        >
          <div className="glass ring-glow flex items-center gap-2 rounded-full p-1.5 pl-5">
            <span className="mr-2 hidden items-center gap-2 text-[10px] tracking-[0.25em] text-ink/70 uppercase sm:flex">
              <span className="relative flex h-2 w-2">
                <span className="absolute inset-0 animate-ping rounded-full bg-accent/50" />
                <span className="relative h-2 w-2 rounded-full bg-accent" />
              </span>
              Booking 2026–27
            </span>
            <a
              href={siteConfig.contact.whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/70 text-ink transition-colors hover:bg-[#25D366] hover:text-paper"
            >
              <WhatsAppIcon className="h-4 w-4" />
            </a>
            <a
              href="#booking"
              {...bloom}
              className="btn-bloom group flex items-center gap-2 rounded-full bg-ink py-1.5 pr-1.5 pl-5 text-[10px] tracking-[0.25em] text-paper uppercase"
            >
              Enquire
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-paper text-ink transition-transform duration-500 group-hover:rotate-45">
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
