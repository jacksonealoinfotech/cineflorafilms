'use client';

import { useLenis } from 'lenis/react';
import { ArrowUp } from 'lucide-react';
import { motion } from 'motion/react';
import {
  InstagramIcon,
  Monogram,
  WhatsAppIcon,
  YouTubeIcon,
} from '@/components/ui/icons';
import { EASE_CINEMA, Magnetic } from '@/components/ui/motion';
import { navItems, siteConfig } from '@/config/site';

const WORDMARK = 'CINEFLORA';

export function Footer() {
  const lenis = useLenis();
  const socials = [
    { label: 'Instagram', href: siteConfig.social.instagram, Icon: InstagramIcon },
    { label: 'YouTube', href: siteConfig.social.youtube, Icon: YouTubeIcon },
    { label: 'WhatsApp', href: siteConfig.contact.whatsappUrl(), Icon: WhatsAppIcon },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-obsidian px-5 pt-20 pb-8 sm:px-10">
      <div className="bg-kolam pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_top,black,transparent)] opacity-40" />
      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3.5">
              <Monogram className="h-12 w-12" />
              <div>
                <p className="font-serif text-xl font-semibold tracking-[0.2em] text-ivory">
                  CINEFLORA FILM&apos;S
                </p>
                <p className="text-[10px] tracking-[0.25em] text-muted uppercase">
                  {siteConfig.tagline}
                </p>
              </div>
            </div>
            <p className="mt-6 font-tamil text-lg text-gold-light">
              ஒவ்வொரு கணமும் ஒரு கதை
            </p>
            <p className="mt-1 text-sm text-ivory/55">Every moment is a story.</p>
          </div>

          <nav aria-label="Footer" className="md:col-span-3">
            <p className="eyebrow mb-5">Explore</p>
            <ul className="space-y-3 text-sm text-ivory/70">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="group inline-flex items-center gap-2 transition-colors hover:text-champagne"
                  >
                    <span className="h-px w-0 bg-champagne transition-all duration-300 group-hover:w-4" />
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <p className="eyebrow mb-5">Say vanakkam</p>
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="block font-serif text-2xl text-ivory transition-colors hover:text-champagne"
            >
              {siteConfig.contact.email}
            </a>
            <p className="mt-2 text-sm text-ivory/55">{siteConfig.contact.serviceArea}</p>
            <div className="mt-6 flex gap-3">
              {socials.map(({ label, href, Icon }) => (
                <Magnetic key={label} strength={0.5}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="glass flex h-12 w-12 items-center justify-center rounded-full text-ivory transition-colors hover:border-champagne/50 hover:text-champagne"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                </Magnetic>
              ))}
            </div>
          </div>
        </div>

        {/* Giant wordmark */}
        <div className="mt-20 flex overflow-hidden select-none" aria-hidden="true">
          {WORDMARK.split('').map((letter, i) => (
            <motion.span
              key={`${letter}-${i}`}
              className="text-gold flex-1 text-center font-serif text-[15.5vw] leading-[0.85] font-semibold xl:text-[13.5rem]"
              initial={{ y: '100%', opacity: 0 }}
              whileInView={{ y: '0%', opacity: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 1.1, ease: EASE_CINEMA, delay: i * 0.05 }}
            >
              {letter}
            </motion.span>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} Cineflora Film&apos;s. All rights reserved.</p>
          <Magnetic>
            <button
              type="button"
              onClick={() => lenis?.scrollTo(0, { duration: 2.2 })}
              className="group flex items-center gap-3 tracking-[0.25em] uppercase transition-colors hover:text-champagne"
            >
              Back to top
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 transition-colors group-hover:border-champagne">
                <ArrowUp className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
              </span>
            </button>
          </Magnetic>
        </div>
      </div>
    </footer>
  );
}
