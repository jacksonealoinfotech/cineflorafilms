'use client';

import { useLenis } from 'lenis/react';
import { motion, useScroll, useTransform } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import { useRef } from 'react';
import { EASE_CINEMA } from '@/components/ui/motion';
import { navItems, siteConfig } from '@/config/site';
import trienoxEmblem from '@/assets/developer/trienox-emblem.png';

const WORDMARK = 'CINEFLORA';

const legalLinks = [
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms & Conditions', href: '/terms' },
];

export function Footer() {
  const lenis = useLenis();
  const ref = useRef<HTMLElement>(null);
  // Content rises out from under the previous section as the footer scrolls in
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end end'],
  });
  const innerY = useTransform(scrollYProgress, [0, 1], ['-25%', '0%']);

  const socials = [
    { label: 'Instagram', href: siteConfig.social.instagram },
    { label: 'YouTube', href: siteConfig.social.youtube },
    { label: 'WhatsApp', href: siteConfig.contact.whatsappUrl() },
  ];
  const linkClass = 'text-paper/60 transition-colors duration-300 hover:text-paper';

  return (
    <footer
      ref={ref}
      id="site-footer"
      className="overflow-hidden bg-ink px-6 pt-32 pb-8 text-paper sm:px-10"
    >
      <motion.div className="mx-auto max-w-[90rem]" style={{ y: innerY }}>
        <div className="grid gap-16 lg:grid-cols-12">
          <p className="font-serif text-4xl leading-[1.1] font-light sm:text-5xl lg:col-span-6">
            Let&apos;s create something{' '}
            <span className="text-paper/45 italic">timeless.</span>
          </p>

          <div className="grid grid-cols-2 gap-10 text-sm sm:grid-cols-[1fr_1fr_auto] lg:col-span-6 lg:col-start-7">
            <ul className="space-y-3">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a href={`/${item.href}`} className={linkClass}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <ul className="space-y-3">
              {socials.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="col-span-2 space-y-3 sm:col-span-1">
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className={`block ${linkClass}`}
              >
                {siteConfig.contact.email}
              </a>
              <p className="text-paper/40">{siteConfig.contact.base}</p>
            </div>
          </div>
        </div>

        {/* The row (not each clipped letter) watches visibility, so it always triggers */}
        <motion.div
          className="mt-32 flex overflow-hidden select-none"
          aria-hidden="true"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ staggerChildren: 0.05 }}
        >
          {WORDMARK.split('').map((letter, i) => (
            <motion.span
              key={`${letter}-${i}`}
              className="flex-1 text-center font-serif text-[15vw] leading-[0.85] font-light xl:text-[13rem]"
              variants={{
                hidden: { y: '100%' },
                show: { y: '0%', transition: { duration: 1.2, ease: EASE_CINEMA } },
              }}
            >
              {letter}
            </motion.span>
          ))}
        </motion.div>

        <div className="mt-10 grid grid-cols-2 items-center gap-y-6 border-t border-white/10 pt-6 text-[11px] tracking-[0.2em] text-paper/40 uppercase sm:grid-cols-[1fr_auto_1fr]">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
            <p>© {new Date().getFullYear()} Cineflora Film&apos;s</p>
            <nav aria-label="Legal" className="flex flex-wrap gap-x-5 gap-y-2">
              {legalLinks.map(({ label, href }) => (
                <Link
                  key={href}
                  href={href}
                  className="transition-colors duration-300 hover:text-paper"
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>
          {/* Developer credit */}
          <a
            href="https://trienox.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="group col-span-2 row-start-2 flex items-center gap-3 justify-self-center normal-case sm:col-span-1 sm:row-start-auto"
          >
            <span className="tracking-[0.2em] uppercase">
              Designed &amp; developed by
            </span>
            <span className="flex items-center gap-2 rounded-full bg-white/[0.06] py-1 pr-3.5 pl-1 text-paper/80 ring-1 ring-white/10 transition-colors duration-300 group-hover:bg-white/[0.12] group-hover:text-paper">
              <Image
                src={trienoxEmblem}
                alt=""
                width={24}
                height={24}
                className="h-6 w-6 rounded-full"
              />
              <span className="text-xs font-medium tracking-[0.18em]">TRIENOX</span>
            </span>
          </a>
          <button
            type="button"
            onClick={() => lenis?.scrollTo(0, { duration: 2.2 })}
            className="justify-self-end transition-colors hover:text-paper"
          >
            Back to top ↑
          </button>
        </div>
      </motion.div>
    </footer>
  );
}
