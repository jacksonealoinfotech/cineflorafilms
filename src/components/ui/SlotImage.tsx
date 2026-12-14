'use client';

import Image, { type ImageProps } from 'next/image';
import { createContext, useContext, type ReactNode } from 'react';
import type { ImageSlot } from '@/content/instagram-media';

/** An Instagram photo resolved on the server for one image slot. */
export interface RemoteSlotImage {
  src: string;
  caption: string;
  permalink: string;
}

export type SlotImageMap = Partial<Record<ImageSlot, RemoteSlotImage>>;

const SlotImagesContext = createContext<SlotImageMap>({});

export function SlotImagesProvider({
  images,
  children,
}: {
  images: SlotImageMap;
  children: ReactNode;
}) {
  return (
    <SlotImagesContext.Provider value={images}>{children}</SlotImagesContext.Provider>
  );
}

type SlotImageProps = Omit<ImageProps, 'src' | 'placeholder'> & {
  /** Which Instagram slot to show (see src/content/instagram-media.ts). */
  slot: ImageSlot;
};

/** All Instagram photos resolved for the page. */
export function useSlotImages(): SlotImageMap {
  return useContext(SlotImagesContext);
}

/** The Instagram photo resolved for a slot, if any. */
export function useSlotImage(slot: ImageSlot): RemoteSlotImage | undefined {
  return useContext(SlotImagesContext)[slot];
}

/**
 * next/image showing the slot's Instagram photo. The site uses no local photos:
 * if the slot has no Instagram image (no token, post not found, API down) it
 * renders nothing and the section's background colour shows instead.
 * Instagram CDN links are signed and short-lived, so they are served as-is
 * (unoptimized) and refreshed with the page's ISR cache.
 */
export function SlotImage({ slot, alt, ...props }: SlotImageProps) {
  const remote = useSlotImage(slot);
  if (!remote) return null;

  // Decorative images (alt="") stay decorative; others describe the real post.
  const remoteAlt = alt === '' ? '' : remote.caption.slice(0, 120) || alt;
  return <Image {...props} src={remote.src} alt={remoteAlt} unoptimized />;
}
