import type { StaticImageData } from 'next/image';
import { media } from './media';

/* -------------------------------------------------------------------------- */
/*  Hero slideshow                                                            */
/* -------------------------------------------------------------------------- */

export interface HeroSlide {
  image: StaticImageData;
  alt: string;
  caption: string;
  tamil: string;
}

export const heroSlides: HeroSlide[] = [
  {
    image: media.maalaiMaatral,
    alt: 'Tamil bride and groom exchanging jasmine garlands under fairy lights',
    caption: 'Maalai Maatral',
    tamil: 'மாலை மாற்றல்',
  },
  {
    image: media.thaliKattu,
    alt: 'Groom tying the thali during a Tamil wedding muhurtham as family looks on',
    caption: 'Muhurtham',
    tamil: 'முகூர்த்தம்',
  },
  {
    image: media.coupleReception,
    alt: 'Tamil couple in rose garlands and silk at their wedding reception',
    caption: 'Varaverpu',
    tamil: 'வரவேற்பு',
  },
  {
    image: media.brideTempleJewellery,
    alt: 'Tamil bride in temple jewellery and silk saree standing in golden grass',
    caption: 'Bridal Portraits',
    tamil: 'மணமகள்',
  },
];

/* -------------------------------------------------------------------------- */
/*  Tamil wedding traditions (pinned horizontal scroll)                       */
/* -------------------------------------------------------------------------- */

export interface Ritual {
  index: string;
  name: string;
  tamil: string;
  description: string;
  image: StaticImageData;
  alt: string;
}

export const rituals: Ritual[] = [
  {
    index: '01',
    name: 'Nichayathartham',
    tamil: 'நிச்சயதார்த்தம்',
    description:
      'The formal engagement: two families exchange thamboolam trays and their word. We capture the first blush of Kanjeevaram silk and the shy smiles.',
    image: media.brideKanjeevaram,
    alt: 'Tamil bride in a red Kanjeevaram silk saree with gold temple jewellery',
  },
  {
    index: '02',
    name: 'Mangala Vilakku',
    tamil: 'மங்கள விளக்கு',
    description:
      'The kuthuvilakku is lit, the coconut and plantains are offered, and the day begins with prayer. These are the small, sacred details we never miss.',
    image: media.poojaKuthuvilakku,
    alt: 'Brass kuthuvilakku lamp, coconut and plantains arranged for a wedding pooja',
  },
  {
    index: '03',
    name: 'Maalai Maatral',
    tamil: 'மாலை மாற்றல்',
    description:
      'Laughing cousins lift the couple high as jasmine garlands are exchanged three times. It is pure joy, filmed in slow motion.',
    image: media.maalaiMaatral,
    alt: 'Bride and groom exchanging jasmine and rose garlands',
  },
  {
    index: '04',
    name: 'Muhurtham · Thali Kattu',
    tamil: 'தாலி கட்டுதல்',
    description:
      'The nadaswaram swells and the thali is tied in the auspicious hour. Our multi-camera team frames every tear and blessing from every angle.',
    image: media.thaliKattu,
    alt: 'Groom tying the sacred thali around the bride’s neck at the muhurtham',
  },
  {
    index: '05',
    name: 'Akshathai',
    tamil: 'அட்சதை',
    description:
      'Turmeric-yellow rice and jasmine rain down as elders bless the couple. In our detail frames, the rituals tell their own story.',
    image: media.jasmineAkshathai,
    alt: 'Jasmine garland and turmeric akshathai rice on a silver plate',
  },
  {
    index: '06',
    name: 'Kovil Kalyanam',
    tamil: 'கோவில் கல்யாணம்',
    description:
      'Temple weddings in veshti and silk, with tulasi garlands and gopuram light. We shoot them with quiet respect for the sanctum.',
    image: media.templeCouple,
    alt: 'Tamil couple in veshti and silk saree wearing tulasi garlands at a temple',
  },
];

/* -------------------------------------------------------------------------- */
/*  Portfolio                                                                 */
/* -------------------------------------------------------------------------- */

export type PortfolioCategory = 'weddings' | 'editorial' | 'ceremonies';

export interface PortfolioItem {
  id: string;
  title: string;
  location: string;
  category: PortfolioCategory;
  categoryLabel: string;
  tag: string;
  camera: string;
  description: string;
  image: StaticImageData;
  alt: string;
  /** Visual weight in the bento grid. */
  size: 'tall' | 'wide' | 'regular';
}

export const portfolioFilters: { id: 'all' | PortfolioCategory; label: string }[] = [
  { id: 'all', label: 'All Works' },
  { id: 'weddings', label: 'Tamil Weddings' },
  { id: 'editorial', label: 'Model & Editorial' },
  { id: 'ceremonies', label: 'Functions & Ceremonies' },
];

export const portfolioItems: PortfolioItem[] = [
  {
    id: 'kovil-kalyanam',
    title: 'Arjun & Nila',
    location: 'Temple Wedding · Madurai',
    category: 'weddings',
    categoryLabel: 'Tamil Wedding Cinema',
    tag: 'Kovil Kalyanam',
    camera: 'Sony FX6 · 50mm f/1.2 GM',
    description:
      'A dawn muhurtham in the shadow of the gopuram: tulasi garlands, pattu veshti and the hush of the sanctum, told as a 6-minute feature film.',
    image: media.templeCouple,
    alt: 'Tamil couple in tulasi garlands at a temple wedding',
    size: 'tall',
  },
  {
    id: 'muhurtham',
    title: 'The Muhurtham Hour',
    location: 'Chennai · Grand Mandapam',
    category: 'weddings',
    categoryLabel: 'Tamil Wedding Cinema',
    tag: 'Thali Kattu',
    camera: 'Sony A1 · 35mm f/1.4 GM',
    description:
      'The nadaswaram crescendo, the thali tied and the akshathai falling, covered by five cameras so no blessing goes unseen.',
    image: media.thaliKattu,
    alt: 'Groom tying the thali at a Chennai wedding',
    size: 'wide',
  },
  {
    id: 'kanjeevaram-editorial',
    title: 'Pattu & Shadow',
    location: 'Studio Editorial · Chennai',
    category: 'editorial',
    categoryLabel: 'Model & Fashion Editorial',
    tag: 'Bridal Editorial',
    camera: 'Hasselblad X2D · 90mm',
    description:
      'A sculpted single-light study of a peacock-green Kanjeevaram and antique temple jewellery, made for a silk house campaign.',
    image: media.brideEditorial,
    alt: 'Model in a green and peach Kanjeevaram saree under warm studio light',
    size: 'tall',
  },
  {
    id: 'varaverpu',
    title: 'Karthik & Divya',
    location: 'Reception · Coimbatore',
    category: 'ceremonies',
    categoryLabel: 'Functions & Ceremonies',
    tag: 'Varaverpu',
    camera: 'Canon R5 · 85mm f/1.2L',
    description:
      'Rose garlands, a floral stage and a hall full of family: a reception film cut to the couple’s favourite Ilaiyaraaja melody.',
    image: media.coupleReception,
    alt: 'Tamil couple in rose garlands at their reception stage',
    size: 'regular',
  },
  {
    id: 'noir-velvet',
    title: 'Noir Velvet',
    location: 'Model Portfolio · Studio',
    category: 'editorial',
    categoryLabel: 'Model & Fashion Editorial',
    tag: 'Model Portfolio',
    camera: 'Hasselblad X2D · 90mm',
    description:
      'Cool gelled light and a clean backdrop for a model’s agency book: crisp, honest skin and a strong gaze.',
    image: media.modelNoir,
    alt: 'Model portrait lit with cool blue studio light',
    size: 'regular',
  },
  {
    id: 'mangala-vilakku',
    title: 'Sacred Details',
    location: 'Griha Pravesam · Trichy',
    category: 'ceremonies',
    categoryLabel: 'Functions & Ceremonies',
    tag: 'Pooja & Rituals',
    camera: 'Sony A7S III · 24mm f/1.4',
    description:
      'Kuthuvilakku flames, banana and coconut offerings. We give housewarmings, seemantham and ear-piercing ceremonies the same cinematic care.',
    image: media.poojaKuthuvilakku,
    alt: 'Brass lamp and offerings arranged for a pooja',
    size: 'wide',
  },
  {
    id: 'neon-teal',
    title: 'Neon Teal',
    location: 'Fashion Lookbook · Studio',
    category: 'editorial',
    categoryLabel: 'Model & Fashion Editorial',
    tag: 'Fashion Lookbook',
    camera: 'Canon R5 · 24-70mm f/2.8L',
    description:
      'Colour-blocked set walls, a neon sign and a low, wide angle: playful street-luxe styling for a streetwear label’s lookbook.',
    image: media.modelNeonTeal,
    alt: 'Fashion model in striped trousers against a teal wall with a neon sign',
    size: 'tall',
  },
  {
    id: 'maalai-maatral',
    title: 'Pranav & Keerthana',
    location: 'Garland Exchange · Chennai',
    category: 'weddings',
    categoryLabel: 'Tamil Wedding Cinema',
    tag: 'Maalai Maatral',
    camera: 'Sony FX6 · 24-70mm GM II',
    description:
      'Jasmine garlands, fairy lights and a groom who could not stop laughing. This was the reel that reached 400k views.',
    image: media.maalaiMaatral,
    alt: 'Couple exchanging jasmine garlands under fairy lights',
    size: 'regular',
  },
  {
    id: 'bridal-grace',
    title: 'Bridal Grace',
    location: 'Bridal Portraits · Pondicherry',
    category: 'weddings',
    categoryLabel: 'Tamil Wedding Cinema',
    tag: 'Bridal Heirloom',
    camera: 'Sony A1 · 50mm f/1.2 GM',
    description:
      'Heirloom bridal portraits of an ivory-and-red silk saree, kemp jewellery and a bride’s quiet confidence.',
    image: media.bridePortrait,
    alt: 'Tamil bride in ivory silk saree with red border and gold jewellery',
    size: 'regular',
  },
];

/* -------------------------------------------------------------------------- */
/*  Services                                                                  */
/* -------------------------------------------------------------------------- */

export interface ServiceOffering {
  index: string;
  eyebrow: string;
  title: string;
  description: string;
  features: string[];
  icon: 'rings' | 'camera' | 'film' | 'sparkle';
}

export const services: ServiceOffering[] = [
  {
    index: '01',
    eyebrow: 'Celebrations',
    title: 'Tamil Weddings & Functions',
    description:
      'From nichayathartham to varaverpu, with full candid and traditional coverage of every ritual and every relative.',
    features: [
      'Candid + traditional teams',
      '4K drone & gimbal cinema',
      'Handcrafted heirloom albums',
    ],
    icon: 'rings',
  },
  {
    index: '02',
    eyebrow: 'Editorial',
    title: 'Model & Fashion Shoots',
    description:
      'Agency-grade portfolios, silk-house campaigns, jewellery catalogues and designer lookbooks.',
    features: [
      'Moodboard & pose direction',
      'High-end skin & colour retouch',
      'Studio + outdoor locations',
    ],
    icon: 'camera',
  },
  {
    index: '03',
    eyebrow: 'Motion',
    title: 'Cinematic Films & Reels',
    description:
      'Feature-length wedding films, same-day edits and scroll-stopping vertical reels built for Instagram.',
    features: [
      'Licensed music & sound design',
      '9:16 reels delivered in 72 hrs',
      'Anamorphic cinema lenses',
    ],
    icon: 'film',
  },
  {
    index: '04',
    eyebrow: 'Intimate',
    title: 'Pre-Wedding & Seemantham',
    description:
      'Destination pre-wedding stories, valaikappu and seemantham, maternity and newborn milestones, all shot with warmth.',
    features: [
      'Concept & outfit styling',
      'Save-the-date teaser films',
      'Private cloud gallery',
    ],
    icon: 'sparkle',
  },
];

/* -------------------------------------------------------------------------- */
/*  Stats & testimonials                                                      */
/* -------------------------------------------------------------------------- */

export const stats = [
  { value: 450, suffix: '+', label: 'Weddings & functions' },
  { value: 180, suffix: '+', label: 'Model portfolios' },
  { value: 12, suffix: 'M+', label: 'Reel views' },
  { value: 9, suffix: ' yrs', label: 'Behind the lens' },
] as const;

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      'They understood every ritual before we explained it: the kasi yatra, the oonjal, even my paati’s blessing. Our wedding film made the whole family cry, twice.',
    author: 'Divya & Karthik',
    role: 'Wedding & Reception · Coimbatore',
  },
  {
    quote:
      'For a model, skin tone and lighting are everything. Cineflora gave me the strongest agency book I have ever had, and the reels went viral overnight.',
    author: 'Rhea Malhotra',
    role: 'Editorial Model · Chennai',
  },
  {
    quote:
      'From my daughter’s seemantham to her first birthday, the team blended in like family and delivered breathtaking 4K films ahead of schedule.',
    author: 'Dr. Karthik Subramanian',
    role: 'Family Functions · Madurai',
  },
];

/* -------------------------------------------------------------------------- */
/*  Packages (from the studio's price sheets; prices intentionally not shown)  */
/* -------------------------------------------------------------------------- */

export interface StudioPackage {
  id: string;
  index: string;
  name: string;
  occasions: string;
  summary: string;
  inclusions: string[];
  featured?: boolean;
}

export const packages: StudioPackage[] = [
  {
    id: 'classic',
    index: '01',
    name: 'Classic Package',
    occasions: 'Holy Communion · Birthday · Engagement',
    summary: 'Complete traditional coverage for single-day family occasions.',
    inclusions: [
      'Traditional photography',
      'Traditional videography',
      'Album (30 sheets)',
      'Full video with highlights on pendrive',
      'Photo frame × 1',
      'Soft copies',
      'Calendar',
    ],
  },
  {
    id: 'signature',
    index: '02',
    name: 'Signature Package',
    occasions: 'Wedding & Reception or Mehandi & Nikkah',
    summary: 'Traditional wedding coverage with a pre- or post-wedding shoot and reels.',
    inclusions: [
      'Traditional photography',
      'Traditional videography',
      'Pre or post-wedding shoot (photo + video)',
      'Wedding album (50 sheets)',
      'Full video with highlights on pendrive',
      'Photo frames × 2',
      'Reels',
      'Edited photos for Instagram',
      'Calendar',
      'Soft copies',
    ],
  },
  {
    id: 'royal',
    index: '03',
    name: 'Royal Package',
    occasions: 'Wedding & Reception or Mehandi & Nikkah',
    summary:
      'Traditional and candid teams with drone, plus two 40-sheet albums for both families.',
    inclusions: [
      'Traditional photography',
      'Traditional videography',
      'Candid photography',
      'Candid videography',
      'Drone coverage',
      'Pre or post-wedding shoot (photo + video)',
      'Two albums (40 sheets each)',
      'Full video with highlights on pendrive',
      'Photo frames × 4',
      'Reels',
      'Edited photos for Instagram',
      'Soft copies',
      'Calendar',
    ],
  },
  {
    id: 'elite',
    index: '04',
    name: 'Elite Package',
    occasions: 'Wedding & Reception or Mehandi & Nikkah',
    summary:
      'Our fullest coverage: traditional and candid teams, drone cinema and a 60-sheet heirloom album.',
    featured: true,
    inclusions: [
      'Traditional photography',
      'Traditional videography',
      'Candid photography',
      'Candid videography',
      'Drone coverage',
      'Pre or post-wedding shoot (photo + video)',
      'Wedding album (60 sheets)',
      'Full video with highlights on pendrive',
      'Photo frames × 4',
      'Reels',
      'Edited photos for Instagram',
      'Calendar',
      'Soft copies',
    ],
  },
];

export const bookingCategories = [
  'Tamil Wedding · Photo + Film',
  'Engagement / Nichayathartham',
  'Reception / Varaverpu',
  'Pre-Wedding Shoot',
  'Model Portfolio / Fashion',
  'Seemantham / Baby Shower',
  'Family Function / Milestone',
  'Brand / Silk House Campaign',
] as const;
