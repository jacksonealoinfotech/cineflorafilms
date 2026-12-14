import { ImageResponse } from 'next/og';
import { siteConfig } from '@/config/site';
import { getInstagramSlotImages } from '@/lib/instagram';

/**
 * Social share image (WhatsApp, Facebook, X…), built from the first hero
 * Instagram post. With no Instagram photo available it falls back to a plain
 * branded card, so no stock photography is ever used.
 */
export const alt = `${siteConfig.name}: Tamil wedding cinema`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const revalidate = 3600;

export default async function OpengraphImage() {
  const photo = (await getInstagramSlotImages())['hero-1'];

  return new ImageResponse(
    <div
      style={{
        position: 'relative',
        display: 'flex',
        width: '100%',
        height: '100%',
        background: '#141210',
      }}
    >
      {photo && (
        <img
          src={photo.src}
          alt=""
          width={size.width}
          height={size.height}
          style={{ position: 'absolute', inset: 0, objectFit: 'cover' }}
        />
      )}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          padding: 64,
          color: '#fff',
          background: 'linear-gradient(to top, rgba(0,0,0,0.75), rgba(0,0,0,0) 60%)',
        }}
      >
        <div style={{ fontSize: 72, letterSpacing: -1 }}>{siteConfig.name}</div>
        <div style={{ fontSize: 26, opacity: 0.8, marginTop: 12 }}>
          {siteConfig.tagline}
        </div>
      </div>
    </div>,
    size,
  );
}
