'use client';

import { useLenis } from 'lenis/react';
import { ArrowUpRight, Check, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { EASE_CINEMA, SectionHeading } from '@/components/ui/motion';
import { siteConfig } from '@/config/site';
import { packages, type StudioPackage } from '@/content';
import { cn } from '@/lib/utils';

function PackageDetails({ pkg, onClose }: { pkg: StudioPackage; onClose: () => void }) {
  const lenis = useLenis();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    lenis?.stop();
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      lenis?.start();
    };
  }, [lenis, onClose]);

  const whatsappHref = siteConfig.contact.whatsappUrl(
    `Vanakkam Cineflora Film's! 🙏\nI'd like to know more about the ${pkg.name} (${pkg.occasions}).`,
  );

  return (
    <motion.div
      className="fixed inset-0 z-[90] flex items-end justify-center p-3 sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <button
        type="button"
        aria-label="Close package details"
        tabIndex={-1}
        onClick={onClose}
        className="absolute inset-0 bg-ink/50 backdrop-blur-sm"
      />
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby={`pkg-${pkg.id}-title`}
        data-lenis-prevent
        className="relative max-h-[90svh] w-full max-w-xl overflow-y-auto rounded-[2rem] bg-paper p-7 shadow-2xl sm:p-10"
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 40, opacity: 0 }}
        transition={{ duration: 0.7, ease: EASE_CINEMA }}
      >
        <div className="flex items-start justify-between gap-6">
          <div>
            <p className="text-[11px] tracking-[0.3em] text-mute uppercase tabular-nums">
              Package {pkg.index}
            </p>
            <h3
              id={`pkg-${pkg.id}-title`}
              className="mt-3 font-serif text-4xl font-light text-ink sm:text-5xl"
            >
              {pkg.name}
            </h3>
            <p className="mt-2 text-sm text-mute">{pkg.occasions}</p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ink/15 text-ink transition-colors hover:bg-ink hover:text-paper"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-6 text-sm leading-relaxed text-ink/80">{pkg.summary}</p>

        <p className="mt-8 border-t border-ink/10 pt-6 text-[11px] tracking-[0.3em] text-mute uppercase">
          What&apos;s included
        </p>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {pkg.inclusions.map((item, i) => (
            <motion.li
              key={item}
              className="flex items-start gap-3 text-sm text-ink"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE_CINEMA, delay: 0.15 + i * 0.03 }}
            >
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              {item}
            </motion.li>
          ))}
        </ul>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 rounded-full bg-ink px-8 py-4 text-[11px] tracking-[0.3em] text-paper uppercase"
          >
            Enquire on WhatsApp
            <ArrowUpRight className="h-4 w-4" />
          </a>
          <p className="text-xs text-mute">Pricing is shared on enquiry.</p>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Packages() {
  const [openId, setOpenId] = useState<string | null>(null);
  const open = packages.find((p) => p.id === openId) ?? null;
  const close = useCallback(() => setOpenId(null), []);

  return (
    <section id="packages" className="relative px-6 py-36 sm:px-10 sm:py-52">
      <div className="mx-auto max-w-[90rem]">
        <div className="mb-16 flex flex-col gap-6 lg:mb-24 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading eyebrow="Packages" title="Choose your" accent="coverage" />
          <p className="max-w-sm text-sm leading-relaxed text-mute">
            Every package can be tailored. Tap one to see everything that&apos;s
            included.
          </p>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {packages.map((pkg, i) => (
            <motion.li
              key={pkg.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1, ease: EASE_CINEMA, delay: i * 0.08 }}
            >
              <button
                type="button"
                onClick={() => setOpenId(pkg.id)}
                aria-haspopup="dialog"
                className={cn(
                  'group flex h-full w-full flex-col rounded-[1.75rem] p-7 text-left transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5',
                  pkg.featured ? 'bg-ink text-paper' : 'bg-bone text-ink',
                )}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={cn(
                      'text-[11px] tracking-[0.2em] tabular-nums',
                      pkg.featured ? 'text-paper/50' : 'text-mute',
                    )}
                  >
                    {pkg.index}
                  </span>
                  {pkg.featured && (
                    <span className="rounded-full bg-paper/10 px-3 py-1 text-[9px] tracking-[0.25em] uppercase">
                      Premium plus
                    </span>
                  )}
                </div>
                <h3 className="mt-10 font-serif text-3xl font-light sm:text-4xl">{pkg.name}</h3>
                <p
                  className={cn(
                    'mt-2 text-xs leading-relaxed',
                    pkg.featured ? 'text-paper/60' : 'text-mute',
                  )}
                >
                  {pkg.occasions}
                </p>
                <p
                  className={cn(
                    'mt-6 text-sm leading-relaxed',
                    pkg.featured ? 'text-paper/80' : 'text-ink/75',
                  )}
                >
                  {pkg.summary}
                </p>
                <span aria-hidden="true" className="min-h-10 flex-1" />
                <span
                  className={cn(
                    'flex items-center justify-between border-t pt-5 text-[11px] tracking-[0.25em] uppercase',
                    pkg.featured ? 'border-paper/15' : 'border-ink/10',
                  )}
                >
                  {pkg.inclusions.length} inclusions
                  <span
                    className={cn(
                      'flex h-9 w-9 items-center justify-center rounded-full transition-transform duration-500 group-hover:rotate-45',
                      pkg.featured ? 'bg-paper text-ink' : 'bg-ink text-paper',
                    )}
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </span>
              </button>
            </motion.li>
          ))}
        </ul>
      </div>

      <AnimatePresence>
        {open && <PackageDetails key={open.id} pkg={open} onClose={close} />}
      </AnimatePresence>
    </section>
  );
}
