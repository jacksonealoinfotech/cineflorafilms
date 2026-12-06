'use client';

import { useLenis } from 'lenis/react';
import { ArrowUpRight, Heart, Images, Play, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import Image from 'next/image';
import { useCallback, useEffect, useState } from 'react';
import { InstagramIcon, Monogram } from '@/components/ui/icons';
import { EASE_CINEMA, Magnetic, SectionHeading } from '@/components/ui/motion';
import { siteConfig } from '@/config/site';
import type { InstagramFeed as Feed, InstagramPost } from '@/lib/instagram';
import { cn, compactNumber, timeAgo } from '@/lib/utils';

function PostCard({
  post,
  index,
  featured,
  onOpen,
}: {
  post: InstagramPost;
  index: number;
  featured: boolean;
  onOpen: () => void;
}) {
  return (
    <motion.button
      type="button"
      onClick={onOpen}
      data-cursor={post.isReel ? 'play' : 'view'}
      aria-label={`${post.isReel ? 'Play reel' : 'View post'}: ${post.caption.slice(0, 80)}`}
      className={cn(
        'group relative overflow-hidden rounded-[1.25rem] border border-white/10 bg-surface text-left',
        featured && 'col-span-2 row-span-2',
      )}
      initial={{ opacity: 0, y: 50, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, ease: EASE_CINEMA, delay: (index % 4) * 0.08 }}
    >
      <Image
        src={post.thumbnail}
        alt={
          post.caption ? post.caption.slice(0, 120) : 'Instagram post by Cineflora Film’s'
        }
        fill
        unoptimized={!post.isFallback}
        sizes={
          featured ? '(min-width: 1024px) 50vw, 100vw' : '(min-width: 1024px) 25vw, 50vw'
        }
        className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/10 to-obsidian/30 opacity-80 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="absolute inset-x-0 top-0 flex items-center justify-between p-3 sm:p-4">
        <span className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-champagne/50 bg-obsidian/80">
            <Monogram className="h-4 w-4" strokeWidth={6} />
          </span>
          <span
            className={cn(
              'text-xs font-medium text-ivory',
              !featured && 'hidden sm:inline',
            )}
          >
            @{siteConfig.social.instagramHandle}
          </span>
        </span>
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-obsidian/60 text-ivory backdrop-blur-md">
          {post.isReel ? (
            <Play className="h-3.5 w-3.5 fill-champagne text-champagne" />
          ) : post.type === 'CAROUSEL_ALBUM' ? (
            <Images className="h-3.5 w-3.5" />
          ) : (
            <InstagramIcon className="h-3.5 w-3.5" />
          )}
        </span>
      </div>

      {post.isReel && (
        <span className="absolute top-1/2 left-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 scale-75 items-center justify-center rounded-full bg-champagne/90 text-obsidian opacity-0 shadow-2xl shadow-champagne/40 transition-all duration-500 group-hover:scale-100 group-hover:opacity-100">
          <Play className="ml-1 h-6 w-6 fill-obsidian" />
        </span>
      )}

      <div className="absolute inset-x-0 bottom-0 translate-y-2 p-4 transition-transform duration-500 group-hover:translate-y-0 sm:p-5">
        <p
          className={cn(
            'leading-relaxed text-ivory/90',
            featured ? 'line-clamp-3 text-sm sm:text-base' : 'line-clamp-2 text-xs',
          )}
        >
          {post.caption}
        </p>
        <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2.5 text-[11px] font-medium text-champagne">
          {post.likeCount !== undefined ? (
            <span className="flex items-center gap-1.5">
              <Heart className="h-3 w-3 fill-champagne" />
              {compactNumber(post.likeCount)}
            </span>
          ) : (
            <span>{post.isReel ? 'Reel' : 'Post'}</span>
          )}
          <span
            className="tracking-wider text-ivory/55 uppercase"
            suppressHydrationWarning
          >
            {timeAgo(post.timestamp)}
          </span>
        </div>
      </div>
    </motion.button>
  );
}

function PostModal({ post, onClose }: { post: InstagramPost; onClose: () => void }) {
  const lenis = useLenis();
  useEffect(() => {
    lenis?.stop();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      lenis?.start();
    };
  }, [lenis, onClose]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Instagram post"
      data-lenis-prevent
      className="fixed inset-0 z-[90] flex items-center justify-center bg-obsidian/95 p-4 backdrop-blur-xl"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="glass absolute top-5 right-5 flex h-12 w-12 items-center justify-center rounded-full text-ivory hover:text-champagne"
      >
        <X className="h-5 w-5" />
      </button>
      <motion.div
        className="glass-gold grid max-h-[92svh] w-full max-w-4xl overflow-hidden rounded-[2rem] md:grid-cols-[minmax(0,1fr)_20rem]"
        initial={{ y: 50, scale: 0.95 }}
        animate={{ y: 0, scale: 1 }}
        exit={{ y: 30, scale: 0.97 }}
        transition={{ duration: 0.6, ease: EASE_CINEMA }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[4/5] max-h-[60svh] w-full bg-black md:max-h-[86svh]">
          {post.videoUrl ? (
            <video
              src={post.videoUrl}
              poster={post.thumbnail}
              autoPlay
              loop
              playsInline
              controls
              className="h-full w-full object-contain"
            />
          ) : (
            <Image
              src={post.thumbnail}
              alt={post.caption.slice(0, 120)}
              fill
              unoptimized={!post.isFallback}
              sizes="(min-width: 768px) 40rem, 100vw"
              className="object-contain"
            />
          )}
        </div>
        <div className="flex flex-col justify-between gap-6 overflow-y-auto p-6">
          <div>
            <div className="mb-5 flex items-center gap-3 border-b border-white/10 pb-5">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-champagne/50 bg-obsidian">
                <Monogram className="h-6 w-6" strokeWidth={5} />
              </span>
              <div>
                <p className="text-sm font-semibold text-ivory">
                  @{siteConfig.social.instagramHandle}
                </p>
                <p className="text-[11px] text-muted" suppressHydrationWarning>
                  {post.isReel ? 'Reel' : 'Post'} · {timeAgo(post.timestamp)}
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed whitespace-pre-line text-ivory/85">
              {post.caption}
            </p>
            {post.likeCount !== undefined && (
              <p className="mt-5 flex items-center gap-2 text-xs text-champagne">
                <Heart className="h-3.5 w-3.5 fill-champagne" />
                {post.likeCount.toLocaleString('en-IN')} likes
              </p>
            )}
          </div>
          <a
            href={post.permalink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-xl bg-champagne py-3.5 text-xs font-bold tracking-[0.18em] text-obsidian uppercase transition-colors hover:bg-gold-light"
          >
            <InstagramIcon className="h-4 w-4" />
            Open on Instagram
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function InstagramFeed({ feed }: { feed: Feed }) {
  const [active, setActive] = useState<InstagramPost | null>(null);
  const closeModal = useCallback(() => setActive(null), []);
  const posts = feed.posts.slice(0, 7);

  return (
    <section id="instagram" className="relative px-5 py-28 sm:px-10 sm:py-36">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <SectionHeading
              eyebrow="Live from the lens"
              tamil="இன்ஸ்டாகிராம்"
              title="Instagram"
              accent="journal & reels"
            />
            <p className="mt-5 max-w-xl text-sm font-light text-ivory/65 sm:text-base">
              Behind-the-scenes reels, fresh wedding teasers and new model portraits,
              posted every week on{' '}
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ivory underline decoration-champagne/50 underline-offset-4 hover:text-champagne"
              >
                @{siteConfig.social.instagramHandle}
              </a>
              .
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span
              className={cn(
                'flex items-center gap-2 rounded-full border px-3 py-1.5 text-[10px] font-semibold tracking-[0.2em] uppercase',
                feed.source === 'live'
                  ? 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300'
                  : 'border-white/15 bg-white/5 text-ivory/60',
              )}
            >
              <span
                className={cn(
                  'h-1.5 w-1.5 rounded-full',
                  feed.source === 'live' ? 'animate-pulse bg-emerald-400' : 'bg-ivory/40',
                )}
              />
              {feed.source === 'live' ? 'Live feed' : 'Featured posts'}
            </span>
            <Magnetic>
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-gold flex items-center gap-2.5 rounded-xl px-5 py-3 text-xs font-semibold tracking-[0.16em] text-champagne uppercase transition-colors hover:bg-champagne hover:text-obsidian"
              >
                <InstagramIcon className="h-4 w-4" />
                Follow
              </a>
            </Magnetic>
          </div>
        </div>

        <div className="grid auto-rows-[180px] grid-cols-2 gap-3 sm:auto-rows-[240px] sm:gap-4 lg:auto-rows-[260px] lg:grid-cols-4">
          {posts.map((post, i) => (
            <PostCard
              key={post.id}
              post={post}
              index={i}
              featured={i === 0}
              onOpen={() => setActive(post)}
            />
          ))}
          <motion.a
            href={siteConfig.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex flex-col items-center justify-center overflow-hidden rounded-[1.25rem] border border-champagne/25 bg-gradient-to-br from-maroon/60 via-surface to-obsidian p-5 text-center"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: EASE_CINEMA, delay: 0.3 }}
          >
            <div className="bg-kolam absolute inset-0 opacity-50" />
            <span className="relative mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-champagne/40 transition-transform duration-700 group-hover:rotate-[360deg]">
              <InstagramIcon className="h-6 w-6 text-champagne" />
            </span>
            <p className="relative font-serif text-xl text-ivory sm:text-2xl">
              See all reels
            </p>
            <p className="relative mt-1 flex items-center gap-1 text-[11px] tracking-[0.2em] text-champagne uppercase">
              @{siteConfig.social.instagramHandle}
              <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </p>
          </motion.a>
        </div>
      </div>

      <AnimatePresence>
        {active && <PostModal post={active} onClose={closeModal} />}
      </AnimatePresence>
    </section>
  );
}
