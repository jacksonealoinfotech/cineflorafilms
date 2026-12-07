'use client';

import { useLenis } from 'lenis/react';
import { ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { useEffect, useState } from 'react';
import { Monogram } from '@/components/ui/icons';
import { bloom, EASE_CINEMA } from '@/components/ui/motion';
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
        className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-5"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: intro && !hidden ? 0 : -110, opacity: intro ? 1 : 0 }}
        transition={{ duration: 0.8, ease: EASE_CINEMA, delay: hidden ? 0 : 0.6 }}
      >
        {/* Floating glass capsule that tightens once the page scrolls */}
        <motion.div
          className={cn(
            'mx-auto flex h-16 items-center justify-between rounded-full pr-2 pl-5 transition-[background,box-shadow,border-color] duration-500 sm:pl-6',
            menuOpen
              ? 'border border-white/15'
              : scrolled
                ? 'glass'
                : 'border border-transparent',
          )}
          animate={{ maxWidth: scrolled && !menuOpen ? 1080 : 1440 }}
          transition={{ duration: 0.7, ease: EASE_CINEMA }}
        >
          <a
            href="#home"
            className={cn(
              'group flex items-center gap-3 transition-colors',
              menuOpen ? 'text-paper' : 'text-ink',
            )}
            aria-label="Cineflora Film's home"
          >
            <Monogram className="h-8 w-9 transition-transform duration-700 group-hover:-rotate-6" />
            <span className="font-serif text-lg font-light tracking-[0.32em]">
              CINEFLORA
            </span>
          </a>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-1 text-[11px] tracking-[0.2em] text-ink/60 uppercase lg:flex"
          >
            {navItems.map((item) => {
              const isActive = active === item.href.slice(1);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'relative rounded-full px-4 py-2.5 transition-colors duration-300 hover:text-ink',
                    isActive && 'text-ink',
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full border border-white bg-white/80 shadow-[0_6px_20px_-8px_rgba(0,0,0,0.25)]"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#booking"
              {...bloom}
              className="btn-bloom group hidden items-center gap-2.5 rounded-full bg-ink py-3 pr-3 pl-5 text-[11px] tracking-[0.2em] text-paper uppercase sm:inline-flex"
            >
              Enquire
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-paper/15 transition-transform duration-500 group-hover:rotate-45">
                <ArrowUpRight className="h-3 w-3" />
              </span>
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              className={cn(
                'relative flex h-12 w-12 items-center justify-center rounded-full lg:hidden',
                menuOpen ? 'bg-white/10' : 'bg-ink',
              )}
            >
              <motion.span
                className="absolute h-px w-5 bg-paper"
                animate={menuOpen ? { rotate: 45, y: 0 } : { rotate: 0, y: -3.5 }}
              />
              <motion.span
                className="absolute h-px w-5 bg-paper"
                animate={menuOpen ? { rotate: -45, y: 0 } : { rotate: 0, y: 3.5 }}
              />
            </button>
          </div>
        </motion.div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col justify-between bg-ink px-6 pt-32 pb-10 text-paper lg:hidden"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          >
            <nav aria-label="Mobile" className="flex flex-col gap-3">
              {[...navItems, { label: 'Enquire', href: '#booking' }].map((item, i) => (
                <div key={item.href} className="overflow-hidden">
                  <motion.a
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="block py-1 font-serif text-5xl font-light"
                    initial={{ y: '110%' }}
                    animate={{ y: 0 }}
                    exit={{ y: '110%' }}
                    transition={{
                      duration: 0.7,
                      ease: EASE_CINEMA,
                      delay: 0.25 + i * 0.05,
                    }}
                  >
                    {item.label}
                  </motion.a>
                </div>
              ))}
            </nav>
            <motion.div
              className="flex items-center justify-between border-t border-white/15 pt-6 text-xs tracking-[0.2em] text-paper/60 uppercase"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.6 }}
            >
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram
              </a>
              <a
                href={siteConfig.contact.whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
