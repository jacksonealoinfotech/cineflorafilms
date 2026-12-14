'use client';

import { useLenis } from 'lenis/react';
import { ArrowUpRight, Play, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import Image from 'next/image';
import { useCallback, useEffect, useState } from 'react';
import { EASE_CINEMA, SectionHeading } from '@/components/ui/motion';
import { siteConfig } from '@/config/site';
import type { InstagramFeed as Feed, InstagramPost } from '@/lib/instagram';
import { timeAgo } from '@/lib/utils';

function PostCard({
  post,
  index,
  onOpen,
}: {
  post: InstagramPost;
  index: number;
  onOpen: () => void;
}) {
  return (
    <motion.button
      type="button"
      onClick={onOpen}
      data-cursor={post.isReel ? 'play' : 'view'}
      aria-label={`${post.isReel ? 'Play reel' : 'View post'}: ${post.caption.slice(0, 80)}`}
      className="group relative aspect-square overflow-hidden rounded-[1.25rem] bg-bone"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1, ease: EASE_CINEMA, delay: (index % 4) * 0.08 }}
    >
      <Image
        src={post.thumbnail}
        alt={
          post.caption ? post.caption.slice(0, 120) : 'Instagram post by Cineflora Film’s'
        }
        fill
        unoptimized
        sizes="(min-width: 1024px) 25vw, 50vw"
        className="object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/25" />
      {post.isReel && (
        <span className="glass-dark absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full">
          <Play className="ml-0.5 h-3 w-3 fill-paper text-paper" />
        </span>
      )}
      <span className="glass-dark absolute inset-x-3 bottom-3 flex translate-y-3 items-center justify-between rounded-full py-1.5 pr-1.5 pl-4 text-[9px] tracking-[0.25em] text-paper uppercase opacity-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:opacity-100">
        {post.isReel ? 'Play reel' : 'View post'}
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-paper text-ink">
          <ArrowUpRight className="h-3.5 w-3.5" />
        </span>
      </span>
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
      className="fixed inset-0 z-[90] flex items-center justify-center bg-ink/80 p-4 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="grid max-h-[90svh] w-full max-w-4xl overflow-hidden bg-paper md:grid-cols-[minmax(0,1fr)_20rem]"
        initial={{ clipPath: 'inset(100% 0 0 0)' }}
        animate={{ clipPath: 'inset(0% 0 0 0)' }}
        exit={{ clipPath: 'inset(0 0 100% 0)' }}
        transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[4/5] max-h-[60svh] w-full bg-ink md:max-h-[90svh]">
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
              unoptimized
              sizes="(min-width: 768px) 40rem, 100vw"
              className="object-contain"
            />
          )}
        </div>
        <div className="flex flex-col justify-between gap-8 overflow-y-auto p-8">
          <div>
            <div className="mb-6 flex items-center justify-between">
              <p
                className="text-[11px] tracking-[0.25em] text-mute uppercase"
                suppressHydrationWarning
              >
                {timeAgo(post.timestamp)}
              </p>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="text-ink/50 transition-colors hover:text-ink"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="text-sm leading-relaxed whitespace-pre-line text-ink/75">
              {post.caption}
            </p>
          </div>
          <a
            href={post.permalink}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex w-fit items-center gap-2 text-[11px] tracking-[0.3em] text-ink uppercase"
          >
            View on Instagram
            <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45" />
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function InstagramFeed({ feed }: { feed: Feed }) {
  const [active, setActive] = useState<InstagramPost | null>(null);
  const closeModal = useCallback(() => setActive(null), []);
  const posts = feed.posts.slice(0, 8);

  // Only real Instagram posts are shown; with none available the section hides.
  if (posts.length === 0) return null;

  return (
    <section
      id="instagram"
      className="relative overflow-hidden px-6 py-36 sm:px-10 sm:py-52"
    >
      <div
        aria-hidden="true"
        className="orb top-[5%] left-[35%] h-[26vw] w-[26vw] bg-accent/10"
      />
      <div className="relative mx-auto max-w-[90rem]">
        <div className="mb-16 flex flex-col justify-between gap-8 lg:mb-24 lg:flex-row lg:items-end">
          <SectionHeading eyebrow="Journal" title="From" accent="the lens" />
          <a
            href={siteConfig.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="glass group inline-flex w-fit items-center gap-3 rounded-full py-2 pr-2 pl-5 text-[11px] tracking-[0.25em] text-ink uppercase"
          >
            @{siteConfig.social.instagramHandle}
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-paper transition-transform duration-500 group-hover:rotate-45">
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </a>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">
          {posts.map((post, i) => (
            <PostCard
              key={post.id}
              post={post}
              index={i}
              onOpen={() => setActive(post)}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active && <PostModal post={active} onClose={closeModal} />}
      </AnimatePresence>
    </section>
  );
}
