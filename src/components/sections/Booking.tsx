'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2, Mail, MapPin, Send } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import Image from 'next/image';
import { useRef, useState, type ReactNode } from 'react';
import { useForm, type UseFormRegisterReturn } from 'react-hook-form';
import { InstagramIcon, WhatsAppIcon } from '@/components/ui/icons';
import { EASE_CINEMA, Reveal, SectionHeading } from '@/components/ui/motion';
import { siteConfig } from '@/config/site';
import { bookingCategories } from '@/content';
import { media } from '@/content/media';
import { cn } from '@/lib/utils';
import { bookingSchema, type BookingResult, type BookingValues } from '@/lib/validations';

type Phase = 'idle' | 'sent' | 'fallback';

function buildWhatsAppMessage(v: Partial<BookingValues>) {
  const lines = [
    "Vanakkam Cineflora Film's! 🙏",
    `I'd like to enquire about: ${v.category || 'a shoot'}`,
    v.name && `Name: ${v.name}`,
    v.date && `Date: ${v.date}`,
    v.city && `City / venue: ${v.city}`,
    v.message && `Details: ${v.message}`,
  ];
  return lines.filter(Boolean).join('\n');
}

function Field({
  label,
  error,
  children,
  className,
}: {
  label: string;
  error?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn('relative', className)}>
      {children}
      <span className="pointer-events-none absolute top-4 left-4 origin-left text-sm text-white/40 transition-all duration-300 peer-focus:-translate-y-[1.6rem] peer-focus:scale-[0.78] peer-focus:text-champagne peer-[:not(:placeholder-shown)]:-translate-y-[1.6rem] peer-[:not(:placeholder-shown)]:scale-[0.78] peer-[:not(:placeholder-shown)]:text-muted">
        <span className="bg-obsidian px-1">{label}</span>
      </span>
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-1.5 pl-1 text-xs text-red-300"
            role="alert"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

const inputClass =
  'peer w-full rounded-xl border border-white/10 bg-obsidian/80 px-4 pt-4 pb-3 text-sm text-ivory placeholder-transparent outline-none transition-colors focus:border-champagne aria-[invalid=true]:border-red-400/60';

function TextInput(
  props: UseFormRegisterReturn & {
    type?: string;
    invalid?: boolean;
    autoComplete?: string;
    inputMode?: 'tel' | 'email' | 'text';
  },
) {
  const { invalid, ...rest } = props;
  return (
    <input {...rest} placeholder=" " aria-invalid={invalid} className={inputClass} />
  );
}

export function Booking() {
  const [phase, setPhase] = useState<Phase>('idle');
  const imageRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: imageRef,
    offset: ['start end', 'end start'],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ['-12%', '12%']);

  const {
    register,
    handleSubmit,
    getValues,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<BookingValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: { category: bookingCategories[0] },
  });

  const onSubmit = async (values: BookingValues) => {
    try {
      const res = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const data = (await res.json()) as BookingResult;
      setPhase(data.ok ? 'sent' : 'fallback');
      if (data.ok) reset();
    } catch {
      setPhase('fallback');
    }
  };

  const whatsappHref = siteConfig.contact.whatsappUrl(buildWhatsAppMessage(getValues()));

  return (
    <section id="booking" className="relative px-5 py-28 sm:px-10 sm:py-36">
      <div className="glass-gold relative mx-auto grid max-w-7xl overflow-hidden rounded-[2rem] lg:grid-cols-12">
        <div className="pointer-events-none absolute -top-32 -right-32 h-96 w-96 rounded-full bg-champagne/10 blur-3xl" />

        {/* Image column */}
        <div
          ref={imageRef}
          className="relative min-h-[22rem] overflow-hidden lg:col-span-5 lg:min-h-full"
        >
          <motion.div className="absolute inset-0 scale-125" style={{ y: imgY }}>
            <Image
              src={media.brideKanjeevaram}
              alt="Tamil bride in a red Kanjeevaram saree and temple jewellery"
              fill
              placeholder="blur"
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/40 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-obsidian/20 lg:to-obsidian" />
          <div className="absolute inset-x-0 bottom-0 hidden h-1/2 bg-gradient-to-t from-obsidian via-obsidian/70 to-transparent lg:block" />
          <div className="absolute inset-x-0 bottom-0 space-y-4 p-6 sm:p-10">
            <div className="flex items-center gap-4">
              <span className="glass flex h-10 w-10 items-center justify-center rounded-xl text-champagne">
                <MapPin className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[10px] tracking-[0.25em] text-muted uppercase">
                  Studio base
                </p>
                <p className="text-sm text-ivory">
                  {siteConfig.contact.base} · Available worldwide
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="glass flex h-10 w-10 items-center justify-center rounded-xl text-champagne">
                <Mail className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[10px] tracking-[0.25em] text-muted uppercase">
                  Direct desk
                </p>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="text-sm text-ivory hover:text-champagne"
                >
                  {siteConfig.contact.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Form column */}
        <div className="relative p-6 sm:p-10 lg:col-span-7 lg:p-14">
          <SectionHeading
            eyebrow="Reserve your dates"
            tamil="முன்பதிவு"
            title="Let’s frame your"
            accent="next story."
          />
          <Reveal className="mt-5 mb-10 max-w-lg text-sm font-light text-ivory/65 sm:text-base">
            Now booking 2026–2027 muhurtham dates, family functions, brand campaigns and
            model portfolio shoots. Popular dates fill up 8–10 months ahead.
          </Reveal>

          <AnimatePresence mode="wait">
            {phase === 'sent' ? (
              <motion.div
                key="sent"
                className="flex flex-col items-center rounded-2xl border border-champagne/30 bg-champagne/10 p-10 text-center"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease: EASE_CINEMA }}
              >
                <svg viewBox="0 0 52 52" className="mb-6 h-20 w-20" aria-hidden="true">
                  <motion.circle
                    cx="26"
                    cy="26"
                    r="24"
                    fill="none"
                    stroke="#D4AF37"
                    strokeWidth="2"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.8, ease: EASE_CINEMA }}
                  />
                  <motion.path
                    d="M15 27l7 7 15-16"
                    fill="none"
                    stroke="#D4AF37"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                  />
                </svg>
                <h3 className="font-serif text-3xl text-champagne">
                  Nandri! Enquiry received.
                </h3>
                <p className="mt-3 max-w-sm text-sm text-ivory/75">
                  Our creative director will review your dates and reach you on call or
                  WhatsApp within 4 hours.
                </p>
                <button
                  type="button"
                  onClick={() => setPhase('idle')}
                  className="mt-6 text-xs tracking-[0.2em] text-champagne uppercase underline-offset-4 hover:underline"
                >
                  Send another enquiry
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="space-y-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <div className="grid gap-6 sm:grid-cols-2">
                  <Field label="Your full name *" error={errors.name?.message}>
                    <TextInput
                      {...register('name')}
                      autoComplete="name"
                      invalid={!!errors.name}
                    />
                  </Field>
                  <Field label="Phone / WhatsApp *" error={errors.phone?.message}>
                    <TextInput
                      {...register('phone')}
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      invalid={!!errors.phone}
                    />
                  </Field>
                </div>
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="category"
                      className="mb-2 block pl-1 text-[11px] tracking-[0.2em] text-muted uppercase"
                    >
                      Shoot / function *
                    </label>
                    <select
                      id="category"
                      {...register('category')}
                      className="w-full rounded-xl border border-white/10 bg-obsidian/80 px-4 py-3.5 text-sm text-ivory outline-none focus:border-champagne"
                    >
                      {bookingCategories.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="date"
                      className="mb-2 block pl-1 text-[11px] tracking-[0.2em] text-muted uppercase"
                    >
                      Muhurtham / event date
                    </label>
                    <input
                      id="date"
                      type="date"
                      {...register('date')}
                      className="w-full rounded-xl border border-white/10 bg-obsidian/80 px-4 py-3.5 text-sm text-ivory [color-scheme:dark] outline-none focus:border-champagne"
                    />
                  </div>
                </div>
                <div className="grid gap-6 sm:grid-cols-2">
                  <Field label="Email (optional)" error={errors.email?.message}>
                    <TextInput
                      {...register('email')}
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      invalid={!!errors.email}
                    />
                  </Field>
                  <Field label="City / venue">
                    <TextInput {...register('city')} />
                  </Field>
                </div>
                <Field
                  label="Tell us about your celebration, rituals & vision"
                  error={errors.message?.message}
                >
                  <textarea
                    {...register('message')}
                    rows={4}
                    placeholder=" "
                    className={cn(inputClass, 'resize-none')}
                  />
                </Field>

                {/* Honeypot */}
                <input
                  {...register('website')}
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />

                <AnimatePresence>
                  {phase === 'fallback' && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="rounded-xl border border-[#25D366]/30 bg-[#25D366]/10 p-4 text-sm text-ivory/85">
                        We couldn&apos;t send this online just now. Tap below and your
                        details will open in WhatsApp, ready to send.
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="group relative flex flex-1 items-center justify-center gap-3 overflow-hidden rounded-xl bg-champagne py-4 text-xs font-bold tracking-[0.2em] text-obsidian uppercase shadow-xl shadow-champagne/20 transition-opacity disabled:opacity-70 sm:text-sm"
                  >
                    <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/50 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                    {isSubmitting ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Send className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                    )}
                    <span className="relative">
                      {isSubmitting ? 'Sending…' : 'Send booking request'}
                    </span>
                  </button>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => {
                      // Rebuild with the latest values at click time
                      e.currentTarget.href = siteConfig.contact.whatsappUrl(
                        buildWhatsAppMessage(getValues()),
                      );
                    }}
                    className={cn(
                      'flex items-center justify-center gap-2 rounded-xl border px-6 py-4 text-xs font-semibold tracking-[0.16em] uppercase transition-colors',
                      phase === 'fallback'
                        ? 'border-[#25D366] bg-[#25D366] text-obsidian'
                        : 'border-[#25D366]/40 bg-[#25D366]/10 text-[#4ADE80] hover:bg-[#25D366] hover:text-obsidian',
                    )}
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    WhatsApp us
                  </a>
                </div>
                <p className="flex items-center gap-2 text-xs text-muted">
                  Prefer Instagram?{' '}
                  <a
                    href={siteConfig.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-ivory hover:text-champagne"
                  >
                    <InstagramIcon className="h-3.5 w-3.5" /> DM @
                    {siteConfig.social.instagramHandle}
                  </a>
                </p>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
