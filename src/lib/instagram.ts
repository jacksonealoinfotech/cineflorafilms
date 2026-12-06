import 'server-only';
import { siteConfig } from '@/config/site';
import { media } from '@/content/media';

/**
 * Instagram feed loader.
 *
 * When INSTAGRAM_ACCESS_TOKEN is set, posts and reels are pulled live from the
 * Instagram API (Instagram Login, professional account) and cached for
 * INSTAGRAM_REVALIDATE_SECONDS (default 1 hour) using Next.js ISR.
 *
 * With no token, or if the API fails, the curated default posts below are shown
 * so the section never renders empty.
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
  /** True when this is a local placeholder rather than a live post. */
  isFallback?: boolean;
}

export interface InstagramFeed {
  posts: InstagramPost[];
  source: 'live' | 'fallback';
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

const daysAgo = (days: number) => new Date(Date.now() - days * 86_400_000).toISOString();

export const fallbackInstagramPosts: InstagramPost[] = [
  {
    id: 'fallback-1',
    type: 'VIDEO',
    isReel: true,
    caption:
      'Maalai maatral, but make it cinema ✨ Jasmine, fairy lights and one very happy groom. #TamilWedding #CinefloraFilms',
    thumbnail: media.maalaiMaatral.src,
    permalink: siteConfig.social.instagram,
    timestamp: daysAgo(2),
    likeCount: 4115,
    isFallback: true,
  },
  {
    id: 'fallback-2',
    type: 'CAROUSEL_ALBUM',
    isReel: false,
    caption:
      'Pattu & shadow: a single-light Kanjeevaram editorial for a Chennai silk house. Swipe for the details →',
    thumbnail: media.brideEditorial.src,
    permalink: siteConfig.social.instagram,
    timestamp: daysAgo(4),
    likeCount: 2840,
    isFallback: true,
  },
  {
    id: 'fallback-3',
    type: 'VIDEO',
    isReel: true,
    caption:
      'The muhurtham hour 🕉️ Nadaswaram, akshathai and a thousand blessings in 30 seconds. Full film on YouTube.',
    thumbnail: media.thaliKattu.src,
    permalink: siteConfig.social.instagram,
    timestamp: daysAgo(7),
    likeCount: 6230,
    isFallback: true,
  },
  {
    id: 'fallback-4',
    type: 'IMAGE',
    isReel: false,
    caption:
      'Kovil kalyanam at dawn: tulasi garlands and the quiet of the sanctum. Some frames just stay with you.',
    thumbnail: media.templeCouple.src,
    permalink: siteConfig.social.instagram,
    timestamp: daysAgo(10),
    likeCount: 3390,
    isFallback: true,
  },
  {
    id: 'fallback-5',
    type: 'VIDEO',
    isReel: true,
    caption:
      'Neon teal 💚 Behind the scenes from our streetwear lookbook shoot. DM for model portfolio dates.',
    thumbnail: media.modelNeonTeal.src,
    permalink: siteConfig.social.instagram,
    timestamp: daysAgo(13),
    likeCount: 1920,
    isFallback: true,
  },
  {
    id: 'fallback-6',
    type: 'IMAGE',
    isReel: false,
    caption: 'Akshathai & jasmine: the details that make a Tamil wedding feel like home.',
    thumbnail: media.jasmineAkshathai.src,
    permalink: siteConfig.social.instagram,
    timestamp: daysAgo(16),
    likeCount: 1540,
    isFallback: true,
  },
  {
    id: 'fallback-7',
    type: 'IMAGE',
    isReel: false,
    caption:
      'Varaverpu glow ✨ Rose garlands, a floral stage and the couple’s first dance as husband and wife.',
    thumbnail: media.coupleReception.src,
    permalink: siteConfig.social.instagram,
    timestamp: daysAgo(20),
    likeCount: 2210,
    isFallback: true,
  },
  {
    id: 'fallback-8',
    type: 'VIDEO',
    isReel: true,
    caption: 'Kanjeevaram in motion 🦚 A bridal teaser shot in a single golden hour.',
    thumbnail: media.brideKanjeevaram.src,
    permalink: siteConfig.social.instagram,
    timestamp: daysAgo(24),
    likeCount: 5080,
    isFallback: true,
  },
];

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
    return { posts: fallbackInstagramPosts, source: 'fallback' };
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
        `[instagram] Graph API responded ${res.status}; using fallback feed.`,
      );
      return { posts: fallbackInstagramPosts, source: 'fallback' };
    }

    const json = (await res.json()) as { data?: GraphMediaItem[] };
    const posts = (json.data ?? [])
      .map(mapGraphItem)
      .filter((p): p is InstagramPost => p !== null);

    return posts.length > 0
      ? { posts, source: 'live' }
      : { posts: fallbackInstagramPosts, source: 'fallback' };
  } catch (error) {
    console.error('[instagram] Failed to reach Graph API; using fallback feed.', error);
    return { posts: fallbackInstagramPosts, source: 'fallback' };
  }
}
