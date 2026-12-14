/**
 * Instagram posts shown across the website.
 *
 * Each image spot ("slot") on the site points to one Instagram post or reel URL.
 * The server looks each URL up through the Instagram API (see
 * `getInstagramSlotImages` in src/lib/instagram.ts) and shows that post's photo,
 * or the cover frame for reels. The site has no other photos: if there is no
 * access token, the post can't be found, or the API is down, the slot stays
 * empty and only the section's background colour shows.
 *
 * To change a photo: paste a different post URL next to the slot. Any URL format
 * works (with or without ?utm_source=... tracking). Posts must belong to the
 * account the token is for.
 */

/** Every image spot on the site that can show an Instagram post. */
export type ImageSlot =
  // Hero: full-screen slideshow (same order as heroSlides) + 3 small avatars
  | 'hero-1'
  | 'hero-2'
  | 'hero-3'
  | 'hero-4'
  | 'hero-avatar-1'
  | 'hero-avatar-2'
  | 'hero-avatar-3'
  // Manifesto: large parallax photo
  | 'manifesto'
  // Portfolio: one per portfolioItems id
  | 'portfolio-kovil-kalyanam'
  | 'portfolio-muhurtham'
  | 'portfolio-kanjeevaram-editorial'
  | 'portfolio-varaverpu'
  | 'portfolio-noir-velvet'
  | 'portfolio-mangala-vilakku'
  | 'portfolio-neon-teal'
  | 'portfolio-maalai-maatral'
  | 'portfolio-bridal-grace'
  // Traditions: one per ritual index
  | 'tradition-01'
  | 'tradition-02'
  | 'tradition-03'
  | 'tradition-04'
  | 'tradition-05'
  | 'tradition-06'
  // Services: hover preview per service row
  | 'service-1'
  | 'service-2'
  | 'service-3'
  | 'service-4'
  // Section backgrounds
  | 'testimonials'
  | 'booking';

export const instagramSlots: Partial<Record<ImageSlot, string>> = {
  // Hero slideshow
  'hero-1': 'https://www.instagram.com/p/DQHljg6EngO/',
  'hero-2': 'https://www.instagram.com/p/DO1J9XjD3FN/',
  'hero-3': 'https://www.instagram.com/p/DPn18XGkbL2/',
  'hero-4': 'https://www.instagram.com/p/DU8U6p7EXgP/',
  'hero-avatar-1': 'https://www.instagram.com/p/Dci2EEPo--2/',
  'hero-avatar-2': 'https://www.instagram.com/p/DY2azT5GQOS/',
  'hero-avatar-3': 'https://www.instagram.com/p/DWMI8WyEZys/',

  // Manifesto
  manifesto: 'https://www.instagram.com/p/DXRjPRVkUUq/',

  // Portfolio
  'portfolio-kovil-kalyanam': 'https://www.instagram.com/p/DKVBRtazdJA/',
  'portfolio-muhurtham': 'https://www.instagram.com/p/Da7-3-VkwqB/',
  'portfolio-kanjeevaram-editorial': 'https://www.instagram.com/p/DeWxR4gk8-1/',
  'portfolio-varaverpu': 'https://www.instagram.com/p/Dclr7mFIyJx/',
  'portfolio-noir-velvet': 'https://www.instagram.com/p/DWMI8WyEZys/',
  'portfolio-mangala-vilakku': 'https://www.instagram.com/p/Dci2EEPo--2/',
  'portfolio-neon-teal': 'https://www.instagram.com/p/DY2azT5GQOS/',
  'portfolio-maalai-maatral': 'https://www.instagram.com/p/DZXy96wGXD4/',
  'portfolio-bridal-grace': 'https://www.instagram.com/p/Dcd1GhhI9PI/',

  // Traditions
  'tradition-01': 'https://www.instagram.com/p/C8eA4WPSIKf/',
  'tradition-02': 'https://www.instagram.com/p/C8eBAAlyJxL/',
  'tradition-03': 'https://www.instagram.com/reel/Db5x_-Nh7UW/',
  'tradition-04': 'https://www.instagram.com/reel/DbimCx6P-Dy/',
  'tradition-05': 'https://www.instagram.com/reel/DemOEG8BWAK/',
  'tradition-06': 'https://www.instagram.com/reel/DY0DOvcTLy_/',

  // Services
  'service-1': 'https://www.instagram.com/p/DKVBRtazdJA/',
  'service-2': 'https://www.instagram.com/p/DeWxR4gk8-1/',
  'service-3': 'https://www.instagram.com/reel/DemOEG8BWAK/',
  'service-4': 'https://www.instagram.com/p/DZXy96wGXD4/',

  // Backgrounds
  testimonials: 'https://www.instagram.com/p/Dclr7mFIyJx/',
  booking: 'https://www.instagram.com/p/Da7-3-VkwqB/',
};
