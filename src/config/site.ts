/**
 * Central brand configuration for Cineflora Film's.
 * Replace the placeholder phone / email / handles with the studio's real details
 * before going live — everything on the site reads from here.
 */
const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(
  /\/+$/,
  '',
);

const whatsappNumber = '919000000000'; // TODO: client's WhatsApp number (country code, no +)
const instagramHandle = 'cineflorafilms';

export const siteConfig = {
  name: "Cineflora Film's",
  shortName: 'Cineflora',
  tagline: 'Tamil Wedding Cinema · Editorial Portraits · Grand Functions',
  description:
    "Cineflora Film's is a luxury photography and cinema house from Tamil Nadu, crafting timeless Tamil wedding films, Kanjeevaram bridal portraits, model editorials and grand family functions.",
  url: siteUrl,
  locale: 'en_IN',
  keywords: [
    'Tamil wedding photography',
    'Tamil wedding cinematography',
    'Chennai wedding photographer',
    'Madurai wedding films',
    'candid wedding photography Tamil Nadu',
    'model portfolio shoot Chennai',
    'pre-wedding shoot Tamil Nadu',
    "Cineflora Film's",
  ],
  contact: {
    email: 'hello@cineflorafilms.com', // TODO: confirm with client
    phoneDisplay: '+91 90000 00000', // TODO: confirm with client
    whatsappNumber,
    whatsappUrl: (
      message = "Vanakkam Cineflora Film's! I'd like to enquire about a shoot.",
    ) => `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
    base: 'Tamil Nadu, India',
    serviceArea: 'Chennai · Madurai · Coimbatore · Trichy · Worldwide',
  },
  social: {
    instagramHandle,
    instagram: `https://www.instagram.com/${instagramHandle}/`,
    youtube: 'https://www.youtube.com/@cineflorafilms', // TODO: confirm with client
  },
} as const;

export const navItems = [
  { label: 'Work', href: '#portfolio' },
  { label: 'Traditions', href: '#traditions' },
  { label: 'Services', href: '#services' },
  { label: 'Journal', href: '#instagram' },
  { label: 'Stories', href: '#stories' },
] as const;
