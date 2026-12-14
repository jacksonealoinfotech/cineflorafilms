import type { Metadata, Viewport } from 'next';
import {
  Cormorant_Garamond,
  Noto_Serif_Tamil,
  Plus_Jakarta_Sans,
} from 'next/font/google';
import type { ReactNode } from 'react';
import { Experience } from '@/components/providers/Experience';
import { SlotImagesProvider } from '@/components/ui/SlotImage';
import { siteConfig } from '@/config/site';
import { getInstagramSlotImages } from '@/lib/instagram';
import './globals.css';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const tamil = Noto_Serif_Tamil({
  subsets: ['tamil'],
  weight: ['400', '500', '600'],
  variable: '--font-noto-tamil',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#FFFFFF',
  colorScheme: 'light',
};

const title = "Cineflora Film's | Tamil Wedding Photography & Cinema, Tamil Nadu";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: title, template: "%s | Cineflora Film's" },
  description: siteConfig.description,
  keywords: [...siteConfig.keywords],
  applicationName: siteConfig.name,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: siteConfig.name,
    title,
    description: siteConfig.description,
  },
  twitter: { card: 'summary_large_image', title, description: siteConfig.description },
  robots: { index: true, follow: true },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${siteConfig.url}/#studio`,
  name: siteConfig.name,
  description: siteConfig.description,
  url: siteConfig.url,
  image: `${siteConfig.url}/opengraph-image`,
  email: siteConfig.contact.email,
  telephone: siteConfig.contact.phoneDisplay,
  areaServed: ['Tamil Nadu', 'India', 'Worldwide'],
  address: {
    '@type': 'PostalAddress',
    addressRegion: 'Tamil Nadu',
    addressCountry: 'IN',
  },
  sameAs: [siteConfig.social.instagram, siteConfig.social.youtube],
  knowsAbout: [
    'Tamil wedding photography',
    'Wedding cinematography',
    'Model portfolio photography',
  ],
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  // Instagram photos for every image spot (hero, preloader, sections), cached hourly.
  const slotImages = await getInstagramSlotImages();

  return (
    <html
      lang="en-IN"
      className={`${jakarta.variable} ${cormorant.variable} ${tamil.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-paper font-sans text-ink antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
          }}
        />
        <a
          href="#main"
          className="fixed top-3 left-3 z-[300] -translate-y-24 rounded-lg bg-ink px-4 py-2 text-sm font-semibold text-paper focus:translate-y-0"
        >
          Skip to content
        </a>
        <SlotImagesProvider images={slotImages}>
          <Experience>{children}</Experience>
        </SlotImagesProvider>
      </body>
    </html>
  );
}
