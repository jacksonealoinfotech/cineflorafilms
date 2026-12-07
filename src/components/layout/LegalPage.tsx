import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { Footer } from '@/components/layout/Footer';
import { Monogram } from '@/components/ui/icons';

export interface LegalSection {
  heading: string;
  body: ReactNode;
}

/** Shared shell for the Privacy Policy and Terms & Conditions pages. */
export function LegalPage({
  eyebrow,
  title,
  updated,
  intro,
  sections,
}: {
  eyebrow: string;
  title: string;
  updated: string;
  intro: ReactNode;
  sections: LegalSection[];
}) {
  return (
    <>
      <header className="px-6 pt-8 sm:px-10">
        <div className="mx-auto flex max-w-[90rem] items-center justify-between">
          <Link href="/" aria-label="Cineflora Film's home">
            <Monogram className="h-10 w-12 text-ink" />
          </Link>
          <Link
            href="/"
            className="glass inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[11px] tracking-[0.25em] text-ink uppercase"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to site
          </Link>
        </div>
      </header>

      <main id="main" className="px-6 pt-20 pb-32 sm:px-10 sm:pt-28">
        <article className="mx-auto max-w-3xl">
          <p className="flex items-center gap-3 text-[11px] font-medium tracking-[0.3em] text-mute uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            {eyebrow}
          </p>
          <h1 className="mt-6 font-serif text-5xl leading-[1.05] font-light tracking-tight text-ink sm:text-6xl">
            {title}
          </h1>
          <p className="mt-4 text-xs tracking-[0.2em] text-mute uppercase">
            Last updated {updated}
          </p>
          <div className="mt-10 text-base leading-relaxed text-ink/80">{intro}</div>

          <ol className="mt-16 space-y-12 border-t border-ink/10 pt-12">
            {sections.map((section, i) => (
              <li key={section.heading}>
                <h2 className="flex items-baseline gap-4 font-serif text-2xl font-light text-ink sm:text-3xl">
                  <span className="text-xs tracking-[0.2em] text-mute tabular-nums">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {section.heading}
                </h2>
                <div className="mt-4 space-y-4 pl-0 text-[15px] leading-relaxed text-ink/75 sm:pl-10 [&_a]:text-ink [&_a]:underline [&_a]:underline-offset-4 [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-2">
                  {section.body}
                </div>
              </li>
            ))}
          </ol>
        </article>
      </main>
      <Footer />
    </>
  );
}
