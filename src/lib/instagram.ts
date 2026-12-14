import 'server-only';
import type { RemoteSlotImage, SlotImageMap } from '@/components/ui/SlotImage';
import { instagramSlots, type ImageSlot } from '@/content/instagram-media';

/**
 * Instagram feed loader.
 *
 * When INSTAGRAM_ACCESS_TOKEN is set, posts and reels are pulled live from the
 * Instagram API (Instagram Login, professional account) and cached for
 * INSTAGRAM_REVALIDATE_SECONDS (default 1 hour) using Next.js ISR.
 *
 * The site uses only Instagram photos: with no token, or if the API fails, the
 * feed is empty and the Instagram section is hidden.
 */

export type InstagramMediaType = 'IMAGE' | 'VIDEO' | 'CAROUSEL_ALBUM';

export interface InstagramPost {
  id: string;
  type: InstagramMediaType;
  isReel: boolean;
  caption: string;
  /** Image (or video poster) to display in the grid. */
  thumbnail: string;
  /** Playable video for reels, when available. */
  videoUrl?: string;
  permalink: string;
  timestamp: string;
  likeCount?: number;
}

export interface InstagramFeed {
  posts: InstagramPost[];
  /** 'unavailable' when there is no token or the API failed: the section hides. */
  source: 'live' | 'unavailable';
}

interface GraphMediaItem {
  id: string;
  caption?: string;
  media_type: InstagramMediaType;
  media_product_type?: 'FEED' | 'REELS' | 'STORY' | 'AD';
  media_url?: string;
  thumbnail_url?: string;
  permalink: string;
  timestamp: string;
  like_count?: number;
}

const GRAPH_VERSION = process.env.INSTAGRAM_GRAPH_VERSION || 'v23.0';
const FEED_LIMIT = 8;
const EMPTY_FEED: InstagramFeed = { posts: [], source: 'unavailable' };

function mapGraphItem(item: GraphMediaItem): InstagramPost | null {
  const isVideo = item.media_type === 'VIDEO';
  const thumbnail = isVideo ? item.thumbnail_url : item.media_url;
  if (!thumbnail) return null;

  return {
    id: item.id,
    type: item.media_type,
    isReel: isVideo || item.media_product_type === 'REELS',
    caption: item.caption?.trim() ?? '',
    thumbnail,
    videoUrl: isVideo ? item.media_url : undefined,
    permalink: item.permalink,
    timestamp: item.timestamp,
    likeCount: item.like_count,
  };
}

export async function getInstagramFeed(): Promise<InstagramFeed> {
  const token = process.env.INSTAGRAM_ACCESS_TOKEN?.trim();
  if (!token) {
    return EMPTY_FEED;
  }

  const revalidate = Number(process.env.INSTAGRAM_REVALIDATE_SECONDS) || 3600;
  const fields = [
    'id',
    'caption',
    'media_type',
    'media_product_type',
    'media_url',
    'thumbnail_url',
    'permalink',
    'timestamp',
    'like_count',
  ].join(',');

  const url = new URL(`https://graph.instagram.com/${GRAPH_VERSION}/me/media`);
  url.searchParams.set('fields', fields);
  url.searchParams.set('limit', String(FEED_LIMIT));
  url.searchParams.set('access_token', token);

  try {
    const res = await fetch(url, { next: { revalidate, tags: ['instagram'] } });
    if (!res.ok) {
      console.error(
        `[instagram] Graph API responded ${res.status}; hiding the Instagram section.`,
      );
      return EMPTY_FEED;
    }

    const json = (await res.json()) as { data?: GraphMediaItem[] };
    const posts = (json.data ?? [])
      .map(mapGraphItem)
      .filter((p): p is InstagramPost => p !== null);

    return posts.length > 0 ? { posts, source: 'live' } : EMPTY_FEED;
  } catch (error) {
    console.error(
      '[instagram] Failed to reach Graph API; hiding the Instagram section.',
      error,
    );
    return EMPTY_FEED;
  }
}

/* -------------------------------------------------------------------------- */
/*  Curated posts shown across the site (src/content/instagram-media.ts)      */
/* -------------------------------------------------------------------------- */

/** Most pages of the account's media to scan for the curated posts (50 per page). */
const SLOT_MAX_PAGES = 10;

/** Shortcode from any post/reel URL, e.g. ".../p/DQHljg6EngO/?utm_source=..." */
export function instagramShortcode(url: string): string | null {
  const match = url.match(/instagram\.com\/(?:[\w.]+\/)?(?:p|reels?|tv)\/([\w-]+)/i);
  return match?.[1] ?? null;
}

/**
 * Looks up every URL in `instagramSlots` through the Instagram API and returns
 * the photo (or reel cover) for each slot. Slots that can't be resolved are left
 * out and render no image.
 */
export async function getInstagramSlotImages(): Promise<SlotImageMap> {
  const token = process.env.INSTAGRAM_ACCESS_TOKEN?.trim();
  if (!token) return {};

  const slotsByCode = new Map<string, ImageSlot[]>();
  for (const [slot, url] of Object.entries(instagramSlots) as [ImageSlot, string][]) {
    const code = instagramShortcode(url);
    if (!code) {
      console.warn(`[instagram] Not a post or reel URL for slot "${slot}": ${url}`);
      continue;
    }
    slotsByCode.set(code, [...(slotsByCode.get(code) ?? []), slot]);
  }
  if (slotsByCode.size === 0) return {};

  const revalidate = Number(process.env.INSTAGRAM_REVALIDATE_SECONDS) || 3600;
  const found = new Map<string, RemoteSlotImage>();

  let next: string | undefined = (() => {
    const url = new URL(`https://graph.instagram.com/${GRAPH_VERSION}/me/media`);
    url.searchParams.set(
      'fields',
      'id,caption,media_type,media_url,thumbnail_url,permalink',
    );
    url.searchParams.set('limit', '50');
    url.searchParams.set('access_token', token);
    return url.toString();
  })();

  try {
    for (let page = 0; next && page < SLOT_MAX_PAGES; page++) {
      const res = await fetch(next, { next: { revalidate, tags: ['instagram'] } });
      if (!res.ok) {
        console.error(`[instagram] Graph API responded ${res.status} for site photos.`);
        break;
      }
      const json = (await res.json()) as {
        data?: GraphMediaItem[];
        paging?: { next?: string };
      };

      for (const item of json.data ?? []) {
        const code = instagramShortcode(item.permalink);
        if (!code || !slotsByCode.has(code)) continue;
        const src = item.media_type === 'VIDEO' ? item.thumbnail_url : item.media_url;
        if (src) {
          found.set(code, {
            src,
            caption: item.caption?.trim() ?? '',
            permalink: item.permalink,
          });
        }
      }

      if (found.size === slotsByCode.size) break;
      next = json.paging?.next;
    }
  } catch (error) {
    console.error('[instagram] Failed to load site photos from Graph API.', error);
  }

  const images: SlotImageMap = {};
  for (const [code, slots] of slotsByCode) {
    const image = found.get(code);
    if (!image) {
      console.warn(
        `[instagram] Post ${code} not found on this account; slots ${slots.join(', ')} show no image.`,
      );
      continue;
    }
    for (const slot of slots) images[slot] = image;
  }
  return images;
}
