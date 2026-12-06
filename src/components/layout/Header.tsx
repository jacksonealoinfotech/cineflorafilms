'use client';

import { useLenis } from 'lenis/react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { useEffect, useState } from 'react';
import { InstagramIcon, Monogram, WhatsAppIcon } from '@/components/ui/icons';
import { EASE_CINEMA, Magnetic } from '@/components/ui/motion';
import { navItems, siteConfig } from '@/config/site';
import { cn } from '@/lib/utils';
import { useIntroComplete } from '../providers/Experience';

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [ids]);
  return active;
}

const sectionIds = navItems.map((item) => item.href.slice(1));

export function Header() {
  const intro = useIntroComplete();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useActiveSection(sectionIds);
  const lenis = useLenis();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(latest > 40);
    setHidden(latest > prev && latest > 480 && !menuOpen);
  });

  useEffect(() => {
    if (!lenis) return;
    if (menuOpen) lenis.stop();
    else lenis.start();
  }, [menuOpen, lenis]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-8"
        initial={{ y: -120, opacity: 0 }}
        animate={{ y: intro && !hidden ? 0 : -120, opacity: intro ? 1 : 0 }}
        transition={{ duration: 0.8, ease: EASE_CINEMA, delay: hidden ? 0 : 0.6 }}
      >
        <div
          className={cn(
            'mx-auto flex max-w-7xl items-center justify-between rounded-2xl px-4 py-3 transition-all duration-500 sm:px-5',
            scrolled || menuOpen
              ? 'glass shadow-2xl shadow-black/40'
              : 'border border-transparent bg-transparent',
          )}
        >
          <a
            href="#home"
            className="group flex items-center gap-3"
            aria-label="Cineflora Film's home"
          >
            <Monogram className="h-10 w-11 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6" />
            <span className="flex flex-col">
              <span className="font-serif text-lg leading-none font-semibold tracking-[0.2em] text-ivory sm:text-xl">
                CINEFLORA
              </span>
              <span className="mt-1 text-[9px] font-medium tracking-[0.4em] text-champagne uppercase">
                Film&apos;s Studio
              </span>
            </span>
          </a>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-1 text-[11px] font-medium tracking-[0.2em] text-ivory/80 uppercase lg:flex"
          >
            {navItems.map((item) => {
              const isActive = active === item.href.slice(1);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'relative rounded-full px-4 py-2 transition-colors hover:text-champagne',
                    isActive && 'text-obsidian hover:text-obsidian',
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-champagne"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Magnetic className="hidden sm:inline-flex">
              <a
                href="#booking"
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-champagne px-5 py-2.5 text-[11px] font-semibold tracking-[0.18em] text-obsidian uppercase shadow-lg shadow-champagne/20"
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/50 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                <span className="relative">Book a Date</span>
              </a>
            </Magnetic>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 lg:hidden"
            >
              <span className="sr-only">Menu</span>
              <motion.span
                className="absolute h-px w-5 bg-ivory"
                animate={menuOpen ? { rotate: 45, y: 0 } : { rotate: 0, y: -4 }}
              />
              <motion.span
                className="absolute h-px w-5 bg-ivory"
                animate={menuOpen ? { rotate: -45, y: 0 } : { rotate: 0, y: 4 }}
              />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col justify-between bg-obsidian px-6 pt-32 pb-10 lg:hidden"
            initial={{ clipPath: 'circle(0% at calc(100% - 46px) 46px)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 46px) 46px)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 46px) 46px)' }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="bg-kolam pointer-events-none absolute inset-0 opacity-60" />
            <nav aria-label="Mobile" className="relative flex flex-col gap-2">
              {[...navItems, { label: 'Book a Date', href: '#booking' }].map(
                (item, i) => (
                  <div key={item.href} className="overflow-hidden">
                    <motion.a
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="flex items-baseline gap-4 py-1 font-serif text-5xl text-ivory sm:text-6xl"
                      initial={{ y: '110%' }}
                      animate={{ y: 0 }}
                      exit={{ y: '110%' }}
                      transition={{
                        duration: 0.7,
                        ease: EASE_CINEMA,
                        delay: 0.25 + i * 0.06,
                      }}
                    >
                      <span className="font-sans text-xs text-champagne">0{i + 1}</span>
                      {item.label}
                    </motion.a>
                  </div>
                ),
              )}
            </nav>
            <motion.div
              className="relative flex items-center justify-between border-t border-white/10 pt-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.6 }}
            >
              <p className="font-tamil text-sm text-champagne/80">ஒவ்வொரு கணமும் ஒரு கதை</p>
              <div className="flex gap-3">
                <a
                  href={siteConfig.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-ivory"
                >
                  <InstagramIcon className="h-5 w-5" />
                </a>
                <a
                  href={siteConfig.contact.whatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-ivory"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
