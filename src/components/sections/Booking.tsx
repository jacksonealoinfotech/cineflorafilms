'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowRight, Loader2 } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import Image from 'next/image';
import { useRef, useState, type ReactNode } from 'react';
import { useForm, type UseFormRegisterReturn } from 'react-hook-form';
import { bloom, EASE_CINEMA, Reveal, SectionHeading } from '@/components/ui/motion';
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
    v.message && `Details: ${v.message}`,
  ];
  return lines.filter(Boolean).join('\n');
}

const lineInput =
  'peer w-full border-b border-ink/15 bg-transparent pt-6 pb-3 text-base text-ink placeholder-transparent outline-none transition-colors duration-300 focus:border-ink aria-[invalid=true]:border-accent';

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
      <span className="pointer-events-none absolute top-6 left-0 origin-left text-sm text-mute transition-all duration-300 peer-focus:-translate-y-5 peer-focus:scale-[0.8] peer-[:not(:placeholder-shown)]:-translate-y-5 peer-[:not(:placeholder-shown)]:scale-[0.8]">
        {label}
      </span>
      {/* Ink underline that draws in on focus */}
      <span className="pointer-events-none absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-ink transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] peer-focus:scale-x-100" />
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-2 text-xs text-accent"
            role="alert"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

function TextInput(
  props: UseFormRegisterReturn & {
    type?: string;
    invalid?: boolean;
    autoComplete?: string;
    inputMode?: 'tel' | 'email' | 'text';
  },
) {
  const { invalid, ...rest } = props;
  return <input {...rest} placeholder=" " aria-invalid={invalid} className={lineInput} />;
}

export function Booking() {
  const [phase, setPhase] = useState<Phase>('idle');
  const panelRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: panelRef,
    offset: ['start end', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['-10%', '10%']);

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
    <section id="booking" className="px-3 py-24 sm:px-6 sm:py-36">
      <motion.div
        ref={panelRef}
        className="relative mx-auto max-w-[96rem] overflow-hidden rounded-[2.5rem] bg-ink"
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 1.2, ease: EASE_CINEMA }}
      >
        {/* Photograph behind the glass */}
        <motion.div
          aria-hidden="true"
          className="absolute inset-0 scale-125"
          style={{ y: bgY }}
        >
          <Image
            src={media.brideKanjeevaram}
            alt=""
            fill
            placeholder="blur"
            sizes="100vw"
            className="object-cover object-[50%_25%]"
          />
        </motion.div>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/50 to-ink/20"
        />

        <div className="relative grid gap-14 px-6 py-16 sm:px-12 sm:py-20 lg:grid-cols-12 lg:items-center lg:px-16 lg:py-24">
          <div className="text-paper lg:col-span-5">
            <SectionHeading
              tone="dark"
              eyebrow="Enquire"
              title="Let’s frame"
              accent="your story."
            />
            <Reveal className="mt-8 max-w-sm text-sm leading-relaxed text-paper/70">
              Now booking 2026–2027 dates. Popular muhurtham dates fill 8–10 months ahead.
            </Reveal>
            <Reveal delay={0.1} className="mt-14 space-y-4 text-sm">
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="block transition-colors hover:text-paper/70"
              >
                {siteConfig.contact.email}
              </a>
              <a
                href={siteConfig.contact.whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="block transition-colors hover:text-paper/70"
              >
                WhatsApp {siteConfig.contact.phoneDisplay}
              </a>
              <p className="text-paper/50">{siteConfig.contact.base}</p>
            </Reveal>
          </div>

          <div className="glass rounded-[2rem] p-7 sm:p-10 lg:col-span-6 lg:col-start-7">
            <AnimatePresence mode="wait">
              {phase === 'sent' ? (
                <motion.div
                  key="sent"
                  className="flex h-full flex-col justify-center"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.8, ease: EASE_CINEMA }}
                >
                  <span className="mb-8 h-2 w-2 rounded-full bg-accent" />
                  <h3 className="font-serif text-4xl font-light text-ink">
                    Nandri. <span className="text-mute italic">We’ll be in touch.</span>
                  </h3>
                  <p className="mt-4 max-w-sm text-sm text-mute">
                    Expect a call or WhatsApp message within 4 hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => setPhase('idle')}
                    className="mt-10 w-fit text-[11px] tracking-[0.3em] text-ink uppercase underline underline-offset-8"
                  >
                    Send another
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit(onSubmit)}
                  noValidate
                  className="space-y-10"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <div className="grid gap-10 sm:grid-cols-2">
                    <Field label="Name" error={errors.name?.message}>
                      <TextInput
                        {...register('name')}
                        autoComplete="name"
                        invalid={!!errors.name}
                      />
                    </Field>
                    <Field label="Phone / WhatsApp" error={errors.phone?.message}>
                      <TextInput
                        {...register('phone')}
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        invalid={!!errors.phone}
                      />
                    </Field>
                  </div>
                  <div className="grid gap-10 sm:grid-cols-2">
                    <div>
                      <label htmlFor="category" className="block text-[11px] text-mute">
                        Occasion
                      </label>
                      <select
                        id="category"
                        {...register('category')}
                        className="w-full border-b border-ink/15 bg-transparent pt-2 pb-3 text-base text-ink outline-none focus:border-ink"
                      >
                        {bookingCategories.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="date" className="block text-[11px] text-mute">
                        Date
                      </label>
                      <input
                        id="date"
                        type="date"
                        {...register('date')}
                        className="w-full border-b border-ink/15 bg-transparent pt-2 pb-3 text-base text-ink outline-none focus:border-ink"
                      />
                    </div>
                  </div>
                  <Field
                    label="Tell us about your celebration"
                    error={errors.message?.message}
                  >
                    <textarea
                      {...register('message')}
                      rows={3}
                      placeholder=" "
                      className={cn(lineInput, 'resize-none')}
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
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden text-sm text-mute"
                      >
                        We couldn&apos;t send this online just now. Use WhatsApp below and
                        your details will be filled in for you.
                      </motion.p>
                    )}
                  </AnimatePresence>

                  <div className="flex flex-col gap-6 pt-2 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      {...bloom}
                      className="btn-bloom group inline-flex items-center justify-center gap-3 rounded-full bg-ink px-9 py-4 text-[11px] tracking-[0.3em] text-paper uppercase transition-opacity disabled:opacity-60"
                    >
                      {isSubmitting ? 'Sending' : 'Send enquiry'}
                      {isSubmitting ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
                      )}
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
                        'text-[11px] tracking-[0.3em] uppercase underline-offset-8 transition-colors hover:text-ink hover:underline',
                        phase === 'fallback' ? 'text-ink underline' : 'text-mute',
                      )}
                    >
                      Or WhatsApp us
                    </a>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
