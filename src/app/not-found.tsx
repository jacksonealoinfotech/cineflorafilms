import type { Metadata } from 'next';
import Link from 'next/link';
import { Monogram } from '@/components/ui/icons';

export const metadata: Metadata = { title: 'Page not found', robots: { index: false } };

export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center px-6 text-center">
      <Monogram className="mb-8 h-20 w-24 text-ink" />
      <p className="eyebrow mb-4">Error 404</p>
      <h1 className="font-serif text-5xl text-ink sm:text-6xl">
        This frame <span className="text-accent italic">didn&apos;t make the edit.</span>
      </h1>
      <p className="mt-4 font-tamil text-mute">மன்னிக்கவும்</p>
      <Link
        href="/"
        className="mt-10 rounded-full bg-ink px-8 py-4 text-xs font-semibold tracking-[0.2em] text-paper uppercase transition-colors hover:bg-accent"
      >
        Back to the studio
      </Link>
    </main>
  );
}
