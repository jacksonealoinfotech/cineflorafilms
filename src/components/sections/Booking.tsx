'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowRight } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import { useRef, useState, type ReactNode } from 'react';
import { useForm, type UseFormRegisterReturn } from 'react-hook-form';
import { SlotImage } from '@/components/ui/SlotImage';
import { bloom, EASE_CINEMA, Reveal, SectionHeading } from '@/components/ui/motion';
import { siteConfig } from '@/config/site';
import { packages } from '@/content';
import { cn } from '@/lib/utils';
import { bookingSchema, type BookingValues } from '@/lib/validations';

type Phase = 'idle' | 'sent';

const CUSTOM_OPTION = 'Not sure yet / Custom requirement';
const packageOptions = [
  ...packages.map((p) => `${p.name} (${p.occasions})`),
  CUSTOM_OPTION,
];

function buildWhatsAppMessage(v: Partial<BookingValues>) {
  const lines = [
    "Vanakkam Cineflora Film's! 🙏",
    `Package: ${v.category || CUSTOM_OPTION}`,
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
    reset,
    formState: { errors },
  } = useForm<BookingValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: { category: packageOptions[0] },
  });

  // Enquiries go straight to WhatsApp with the form details pre-filled.
  const onSubmit = (values: BookingValues) => {
    const url = siteConfig.contact.whatsappUrl(buildWhatsAppMessage(values));
    const win = window.open(url, '_blank');
    if (win) win.opener = null;
    // Popup blocked (common on Safari / in-app browsers): open in the same tab instead.
    else window.location.assign(url);
    setPhase('sent');
    reset();
  };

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
          <SlotImage
            slot="booking"
            alt=""
            fill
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
                    WhatsApp has opened with your details filled in. Just press send and
                    we&apos;ll reply within 4 hours.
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
                        Package
                      </label>
                      <select
                        id="category"
                        {...register('category')}
                        className="w-full border-b border-ink/15 bg-transparent pt-2 pb-3 text-base text-ink outline-none focus:border-ink"
                      >
                        {packageOptions.map((c) => (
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

                  <div className="pt-2">
                    <button
                      type="submit"
                      {...bloom}
                      className="btn-bloom group inline-flex items-center justify-center gap-3 rounded-full bg-ink px-9 py-4 text-[11px] tracking-[0.3em] text-paper uppercase"
                    >
                      Send on WhatsApp
                      <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
                    </button>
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
