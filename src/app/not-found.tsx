import type { Metadata } from 'next';
import Link from 'next/link';
import { Monogram } from '@/components/ui/icons';

export const metadata: Metadata = { title: 'Page not found', robots: { index: false } };

export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center px-6 text-center">
      <Monogram className="mb-8 h-20 w-24" />
      <p className="eyebrow mb-4">Error 404</p>
      <h1 className="font-serif text-5xl text-ivory sm:text-6xl">
        This frame <span className="text-gold italic">didn&apos;t make the edit.</span>
      </h1>
      <p className="mt-4 font-tamil text-champagne/70">மன்னிக்கவும்</p>
      <Link
        href="/"
        className="mt-10 rounded-xl bg-champagne px-8 py-4 text-xs font-semibold tracking-[0.2em] text-obsidian uppercase"
      >
        Back to the studio
      </Link>
    </main>
  );
}
