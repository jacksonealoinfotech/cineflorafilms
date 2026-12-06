'use client';

import {
  Camera,
  Check,
  Clapperboard,
  Heart,
  Sparkles,
  type LucideIcon,
} from 'lucide-react';
import { motion } from 'motion/react';
import type { PointerEvent } from 'react';
import { EASE_CINEMA, Reveal, SectionHeading } from '@/components/ui/motion';
import { services, type ServiceOffering } from '@/content';

const icons: Record<ServiceOffering['icon'], LucideIcon> = {
  rings: Heart,
  camera: Camera,
  film: Clapperboard,
  sparkle: Sparkles,
};

const process = [
  {
    step: 'Consult',
    tamil: 'ஆலோசனை',
    text: 'A coffee or video call to learn your family, rituals and vision.',
  },
  {
    step: 'Plan',
    tamil: 'திட்டம்',
    text: 'A muhurtham-aware shot list, crew plan and location recce.',
  },
  {
    step: 'Capture',
    tamil: 'படப்பிடிப்பு',
    text: 'Discreet multi-camera coverage with cinema lenses and drones.',
  },
  {
    step: 'Deliver',
    tamil: 'வழங்கல்',
    text: 'Sneak peeks in 48 hours, reels in 72 hours, the film in 6 weeks.',
  },
];

function SpotlightCard({ service, index }: { service: ServiceOffering; index: number }) {
  const Icon = icons[service.icon];

  const onMove = (e: PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
    e.currentTarget.style.setProperty('--ring-o', '1');
  };
  const onLeave = (e: PointerEvent<HTMLElement>) => {
    e.currentTarget.style.setProperty('--ring-o', '0.4');
  };

  return (
    <motion.article
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="gold-ring group relative flex flex-col justify-between overflow-hidden rounded-[1.5rem] bg-surface/70 p-7"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 1, ease: EASE_CINEMA, delay: index * 0.1 }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(500px circle at var(--mx, 50%) var(--my, 50%), rgba(212,175,55,0.10), transparent 45%)',
        }}
      />
      <div className="relative">
        <div className="mb-8 flex items-center justify-between">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-champagne/30 bg-champagne/10 text-champagne transition-all duration-500 group-hover:rotate-[-8deg] group-hover:bg-champagne group-hover:text-obsidian">
            <Icon className="h-5 w-5" />
          </span>
          <span className="font-serif text-5xl text-white/[0.06] transition-colors duration-500 group-hover:text-champagne/20">
            {service.index}
          </span>
        </div>
        <span className="text-[11px] tracking-[0.25em] text-muted uppercase">
          {service.eyebrow}
        </span>
        <h3 className="mt-2 mb-3 font-serif text-2xl leading-tight text-ivory sm:text-[1.7rem]">
          {service.title}
        </h3>
        <p className="mb-6 text-sm leading-relaxed text-ivory/65">
          {service.description}
        </p>
      </div>
      <ul className="relative space-y-2.5 border-t border-white/10 pt-5 text-xs text-ivory/80">
        {service.features.map((f) => (
          <li key={f} className="flex items-center gap-2.5">
            <Check className="h-3.5 w-3.5 shrink-0 text-champagne" />
            {f}
          </li>
        ))}
      </ul>
    </motion.article>
  );
}

export function Services() {
  return (
    <section
      id="services"
      className="relative border-y border-white/5 bg-charcoal/70 px-5 py-28 sm:px-10 sm:py-36"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          align="center"
          eyebrow="What We Create"
          tamil="சேவைகள்"
          title="Bespoke"
          accent="studio offerings"
          className="mb-6 max-w-3xl"
        />
        <Reveal className="mx-auto mb-16 max-w-xl text-center text-sm font-light text-ivory/65 sm:text-base">
          Every commission is shaped around your family, your rituals and your story, with
          cinema optics, editorial direction and a colour grade made for skin and silk.
        </Reveal>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => (
            <SpotlightCard key={service.title} service={service} index={i} />
          ))}
        </div>

        {/* Process timeline */}
        <div className="relative mt-24 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <motion.div
            aria-hidden="true"
            className="absolute top-[11px] right-0 left-0 hidden h-px origin-left bg-gradient-to-r from-champagne via-champagne/40 to-transparent lg:block"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 1.8, ease: EASE_CINEMA }}
          />
          {process.map((p, i) => (
            <Reveal key={p.step} delay={0.2 + i * 0.15} y={24} className="relative">
              <span className="relative z-10 mb-6 flex h-6 w-6 items-center justify-center rounded-full border border-champagne bg-obsidian">
                <span className="h-2 w-2 rounded-full bg-champagne" />
              </span>
              <p className="text-[11px] tracking-[0.3em] text-champagne uppercase">
                0{i + 1} · {p.step}
              </p>
              <p className="mt-1 font-tamil text-sm text-ivory/40">{p.tamil}</p>
              <p className="mt-3 text-sm leading-relaxed text-ivory/70">{p.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
