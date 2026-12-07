import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/lib/utils';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: absoluteUrl('/'),
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
    ...['/privacy', '/terms'].map((path) => ({
      url: absoluteUrl(path),
      lastModified: new Date('2026-12-07'),
      changeFrequency: 'yearly' as const,
      priority: 0.3,
    })),
  ];
}
