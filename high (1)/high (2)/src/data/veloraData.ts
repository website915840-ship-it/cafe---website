export type TabId = 'experience' | 'menu' | 'reserve' | 'terrace';

export const IMAGES = {
  logo: '',
  avatar:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAx4gXuHhh5wLTXE7qMlXIiydUkBh5-cLN-aQtp_k5mj99gdLlXq5Vnzdh1H9AqhQr7Fe0NF02bkaxmw3VhXppI9jkCV90F1Ft6F64ytTZ_VmVXVH9BaNPgEAu2lDEWNROjpVZXzAqljYHjIGoN2R3Z8M8ApzTO3zh6Mduvch-cGZYpi3wIKuQAtxBaIL2Fzs-0br5b5xKgnQavaX9d6hrM1rPoByLjUqqMWdJESw',
  heroTerrace:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuD4Jz9vLJ-vEtvyPN4ESSntDsUgii6HByrLR-futfb_AwZT5fAOHSWfLKzkddCZA-GRa6i2huFUTNnbelmJ9yVSN2dOusScJQ0vZV-IKPR7Q3gWhy1dPnWoA3cPk58-B9d4KmhaaBJGpiL4jV9a6zQ4KStupWAyq4Mw0663yBF1K5Q1IGOF-RxY0DA80gtiLCiWyk9Th494WKRBguUt4T-EGOPYC3kVxh7BwRA_xQ',
  dishWagyu:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDUNqRDC_7aA9x5cvq2AILPUHE4pf2ueVW5DrmFNQZAX21NKftjQ80iWFt46K1P3ZClgxAqP61GcgJ0GKXmzXLmw2F5iXeS2DQhbyxoAEDN_3WgJy7BrocS-bL1QH0kyfM58J__RLC9bDllLSrtCnhfHpkJ7FbZxpn7tb0KtfN36dFI6il2r-gFuD33ePMwuiWyrtV3D32XQLrGROWWk7tVnsAHrlOAJPeNn7tJ0A',
  dishElixir:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuD3rddHpC1kTRiA3dIYXWgBTaI0L0EE3_Fj7zRc--T8SSb38EzhFJWFihS02Ut8j2nzP2RhwdrgXtkMLC-K7_nBH-_IE60Pu1z0eqAiWTtxvLN52yhpjrAyTN08CXDzzUs2nD6funVZzr2IGX701OfQJuQIiHR0RboEu5ZpERfT0c0t4itzi1mEKSYdbfxxUj8Vocfpej2SEIxbSKqOM3ZigTxpffVED3aRTeNI6A',
  dishGianduja:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAvTzAAtExgRPAKmStvgfC7G_EajeftCb-B2CL-BSsLZIIfMs7f6X35vJwFr4nWybYvfkQxbA8jBWg6dEl4vVJQ7WTgi1CXUrup6_f_n7ojYQdh1p3sXzyHaM1dQgqctx6hVU3nP5J4Tt6zB2euJgqn8k-QtlJix30S4mlz6oVoI75aJTFvbrdIu1plQ7FBsNNDtoxRxSCM5sWEsLOQPFPIdiKQ5ApbRpWti3YTbg',
  locationMap:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBkeBV0-IYJFpHytlfSFIrwJ6kwrahxolU1-Ls8d9fdIOxzpivcAKPaSpCmIGYlaWlDvIpSDTucDZnOt-pWLJRt7rEwByoSny-No0FjN6Xp6JQwu9mdEGuCfxZCe7zCavlgAOQZX4Vu9AFUV_nnxZYBfHorVP1tvgTHDDqvZw93cc2sgbZXgbIADQFqE4jq8nNSkLfgi6Umjmywe8X00o6z9L_mzHZLGvhgQASx0A',
  menuHeroScallop:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDUNqRDC_7aA9x5cvq2AILPUHE4pf2ueVW5DrmFNQZAX21NKftjQ80iWFt46K1P3ZClgxAqP61GcgJ0GKXmzXLmw2F5iXeS2DQhbyxoAEDN_3WgJy7BrocS-bL1QH0kyfM58J__RLC9bDllLSrtCnhfHpkJ7FbZxpn7tb0KtfN36dFI6il2r-gFuD33ePMwuiWyrtV3D32XQLrGROWWk7tVnsAHrlOAJPeNn7tJ0A',
  menuBakery:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAvTzAAtExgRPAKmStvgfC7G_EajeftCb-B2CL-BSsLZIIfMs7f6X35vJwFr4nWybYvfkQxbA8jBWg6dEl4vVJQ7WTgi1CXUrup6_f_n7ojYQdh1p3sXzyHaM1dQgqctx6hVU3nP5J4Tt6zB2euJgqn8k-QtlJix30S4mlz6oVoI75aJTFvbrdIu1plQ7FBsNNDtoxRxSCM5sWEsLOQPFPIdiKQ5ApbRpWti3YTbg',
  menuEveningBar:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuD3rddHpC1kTRiA3dIYXWgBTaI0L0EE3_Fj7zRc--T8SSb38EzhFJWFihS02Ut8j2nzP2RhwdrgXtkMLC-K7_nBH-_IE60Pu1z0eqAiWTtxvLN52yhpjrAyTN08CXDzzUs2nD6funVZzr2IGX701OfQJuQIiHR0RboEu5ZpERfT0c0t4itzi1mEKSYdbfxxUj8Vocfpej2SEIxbSKqOM3ZigTxpffVED3aRTeNI6A',
  venueObsidian:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuC_x5tiZ3XinhyjPmkaF1qgNALajBfvzfqrTuPGLE0ERT5Al3gqzAF-8_21vxfdQqzL4HNJ9WgJVlS1L70haMXF4dIog1GZwgmdKVMZEBYXrjkazdoztdpeuhQUAWQDVBme5WeLsBw-XHgcAmUEjs1U-8jwUdCzk34yz9zUfNAZaEzgGwsKom243KTHJsspXlqsxM8G6lNXNis2UHDXbnTLPNUhC0iXc4PzGwGEQA',
  venuePavilion:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuA2GTSZ0RLPxGIH42Eps1S1aaWzKDOrtB3Q7MEf7hADB9E9PHs0ZYD6-YvZ1PrdbZf6FtAITpLAAa410W0ssr-OuJqBcNFYQruePPccJ-MbODrbbgwCjTw0che4nZZCpSYwPreN8K5DBP_X777JE7VaTGh-ZXs3_wExA9prhPMaK3Fn5T5davUuta3_91XGzWEqF3L-k_g7bo-m9kPh2NGO1i_cjN7i841MLVvJqw',
  venueBuyout:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuD4Jz9vLJ-vEtvyPN4ESSntDsUgii6HByrLR-futfb_AwZT5fAOHSWfLKzkddCZA-GRa6i2huFUTNnbelmJ9yVSN2dOusScJQ0vZV-IKPR7Q3gWhy1dPnWoA3cPk58-B9d4KmhaaBJGpiL4jV9a6zQ4KStupWAyq4Mw0663yBF1K5Q1IGOF-RxY0DA80gtiLCiWyk9Th494WKRBguUt4T-EGOPYC3kVxh7BwRA_xQ',
  reserveTerrace:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCuFVI5buZo694tzam8lhyngpSMTI7xwxA3Pu5En2X8gUfZFH0exrTFF0pk0KjsHJTkgAZQeO5q9d6PYUEgcqUgr2TAGyvQYf8QS_Wtf3EZWVSuDLWK0z-GLxyHApKOwvveG8RF7Jhc_XFrN0MiT0sevGBbTTTC-Lrn5929vddK2AREm0Q6uo44SW2RFMn3v8J4LBHGuzxdviR7-hVIYpIYPvP7TFEc0wBV_RZGOA',
  reserveBooth:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuC_x5tiZ3XinhyjPmkaF1qgNALajBfvzfqrTuPGLE0ERT5Al3gqzAF-8_21vxfdQqzL4HNJ9WgJVlS1L70haMXF4dIog1GZwgmdKVMZEBYXrjkazdoztdpeuhQUAWQDVBme5WeLsBw-XHgcAmUEjs1U-8jwUdCzk34yz9zUfNAZaEzgGwsKom243KTHJsspXlqsxM8G6lNXNis2UHDXbnTLPNUhC0iXc4PzGwGEQA',
};

export const SIGNATURE_PILLARS = [
  {
    index: '01',
    period: 'Morning & Afternoon',
    hours: '08:00 – 16:00',
    title: 'Fresh Coffee & Bakery',
    description:
      'In-house roasted coffee paired with warm pastries, sourdough crumpets, and fresh pour-overs on our sunlit terrace.',
  },
  {
    index: '02',
    period: 'Twilight Hour',
    hours: '17:00 – Late',
    title: 'Sunset Cocktails & Seafood Bar',
    description:
      'Handcrafted cocktails made with fresh infusions, fine spirits, and wild honey, served alongside fresh oysters and caviar.',
  },
  {
    index: '03',
    period: 'Dusk till Midnight',
    hours: '18:00 – 23:30',
    title: 'Wood-Fired Evening Dining',
    description:
      'Charcoal-grilled wagyu beef, fresh scallops, and open-flame dishes served as part of our seven-course evening tasting menu.',
  },
];

export const SIGNATURE_DISHES = [
  {
    id: 'wagyu-scallop',
    badge: 'Tasting Menu',
    title: 'A5 Wagyu & Scallop',
    price: '₹3,950',
    description:
      'Cured sea scallops, seared A5 wagyu beef, Ossetra caviar, and light herb dressing.',
    meta: "Chef's Signature · Gluten-Free",
    image: IMAGES.dishWagyu,
    alt: 'Miyazaki A5 Wagyu beef and Hokkaido scallop carpaccio with 24k gold leaf and caviar',
  },
  {
    id: 'truffle-elixir',
    badge: 'Twilight Bar',
    title: 'Smoked Truffle Elixir',
    price: '₹2,150',
    description:
      'Smoked bourbon over applewood, black truffle, and a piece of wild honeycomb.',
    meta: 'Single Barrel · Hand-Carved Ice',
    image: IMAGES.dishElixir,
    alt: 'Smoked Truffle Old Fashioned cocktail with applewood smoke and honeycomb',
  },
  {
    id: 'golden-gianduja',
    badge: 'Morning Roastery',
    title: 'Golden Sphere Gianduja',
    price: '₹1,800',
    description:
      'Dark chocolate sphere with hazelnut mousse, served with warm single-origin espresso.',
    meta: 'House Dessert · Morning Till 16:00',
    image: IMAGES.dishGianduja,
    alt: 'Golden Sphere Gianduja dark chocolate dessert served with espresso',
  },
];

export const PRESS_REVIEWS = [
  {
    quote:
      '“The most breathtaking open-air dining experience in the city. Unbeatable atmosphere.”',
    source: 'Architectural Digest, Global Dining',
    stars: 5,
    highlight: false,
  },
  {
    quote:
      '“Effortlessly shifts from a sunny coffee house by day to a magical dining spot at night.”',
    source: 'Vogue Living International',
    stars: 5,
    highlight: false,
  },
  {
    quote:
      '“Incredible skill on the charcoal grill, paired with one of the best wine lists in town.”',
    source: 'Michelin Guide Inspector',
    stars: 5,
    highlight: true,
  },
];

export type MenuCategory = 'all' | 'patisserie' | 'degustation' | 'twilight' | 'caviar';

export const MENU_TABS: { id: MenuCategory; label: string }[] = [
  { id: 'all', label: 'All Items' },
  { id: 'patisserie', label: 'Café & Bakery' },
  { id: 'degustation', label: 'Tasting Menu' },
  { id: 'twilight', label: 'Evening Bar & Drinks' },
  { id: 'caviar', label: 'Caviar & Cold Bar' },
];

export interface SeatingOption {
  id: 'terrace' | 'booth' | 'counter';
  title: string;
  shortLabel: string;
  zone: string;
  badge?: string;
  description: string;
  highlights?: string[];
  image?: string;
  alt?: string;
}

export const SEATING_OPTIONS: SeatingOption[] = [
  {
    id: 'terrace',
    title: 'Open-Air Skyline Terrace',
    shortLabel: 'Terrace Pavilion',
    zone: 'Level 52 East',
    badge: 'Golden Hour Favorite',
    description:
      'Open-air terrace with 360° city and harbor views, heated lounge seating, and soft live evening acoustics.',
    highlights: ['Heated Seating', 'Sommelier Service'],
    image: IMAGES.reserveTerrace,
    alt: 'Open-air rooftop terrace dining tables overlooking the city skyline at dusk',
  },
  {
    id: 'booth',
    title: 'Private Indoor Booths',
    shortLabel: 'Obsidian Booth',
    zone: 'Indoor Lounge',
    description:
      'Comfortable velvet booths beside floor-to-ceiling glass windows, with a bespoke drinks trolley and dedicated server.',
    image: IMAGES.reserveBooth,
    alt: 'Private curved velvet indoor dining booths beside panoramic skyline glass windows',
  },
  {
    id: 'counter',
    title: 'Chef’s Kitchen Counter & Grill',
    shortLabel: "Chef's Counter",
    zone: 'Intimate',
    badge: 'Intimate',
    description:
      'Front-row culinary view of the binchotan charcoal grill and omakase courses.',
  },
];

export const PARTY_SIZES = [
  { id: '1', value: 1, label: '1', caption: 'Solo' },
  { id: '2', value: 2, label: '2', caption: 'Couple' },
  { id: '4', value: 4, label: '3–4', caption: 'Party' },
  { id: '5+', value: 6, label: '5+', caption: 'Group' },
];

export const RESERVATION_DATES = [
  { id: '2024-11-14', tag: 'Tonight', day: '14', sub: 'Thu · Calm 21°C', full: 'Tonight, Nov 14' },
  { id: '2024-11-15', tag: 'Tomorrow', day: '15', sub: 'Fri · Sunset DJ', full: 'Fri, Nov 15' },
  { id: '2024-11-16', tag: 'Weekend', day: '16', sub: 'Sat · Few Left', full: 'Sat, Nov 16' },
  { id: '2024-11-17', tag: 'Sunday', day: '17', sub: 'Sun · Jazz Live', full: 'Sun, Nov 17' },
  { id: '2024-11-18', tag: 'Next Wk', day: '18', sub: 'Mon · Open', full: 'Mon, Nov 18' },
];

export const TIME_SLOT_GROUPS = [
  {
    id: 'dusk',
    title: 'Golden Hour Dusk',
    tag: 'High Demand',
    tagAccent: true,
    slots: [
      { time: '17:30', note: 'Sunset Toast', status: 'available' as const },
      { time: '18:00', note: '1 Table Left', status: 'limited' as const },
      { time: '18:30', note: 'Full', status: 'full' as const },
    ],
  },
  {
    id: 'dinner',
    title: 'Evening Dinner',
    tag: 'Popular Time',
    tagAccent: false,
    slots: [
      { time: '19:30', note: 'Prime Skyline', status: 'available' as const },
      { time: '20:15', note: 'Veranda', status: 'available' as const },
      { time: '21:00', note: 'Available', status: 'available' as const },
    ],
  },
  {
    id: 'lounge',
    title: 'Late Night Lounge',
    tag: 'Music & Drinks',
    tagAccent: false,
    slots: [
      { time: '22:30', note: 'Dessert & Flight', status: 'available' as const },
      { time: '23:15', note: 'Nightcap', status: 'available' as const },
    ],
  },
];

export const RESERVATION_ADDONS = [
  {
    id: 'champagne',
    title: 'Welcome Glass of Vintage Champagne',
    subtitle: 'Chilled Dom Pérignon served upon arrival',
    price: 7000,
    priceLabel: '+₹7,000',
    perGuest: false,
  },
  {
    id: 'caviar',
    title: 'Caviar Table-Side Service',
    subtitle: '30g Royal Oscietra caviar with warm blinis and crème fraîche',
    price: 11500,
    priceLabel: '+₹11,500',
    perGuest: false,
  },
  {
    id: 'tasting',
    title: 'Chef’s 7-Course Tasting Menu',
    subtitle: 'Signature degustation pairing with Reserve vintage flights',
    price: 15000,
    priceLabel: '+₹15,000/p',
    perGuest: true,
  },
];

export const OCCASION_TAGS = [
  'Anniversary',
  'Birthday',
  'Business Dinner',
  'Window Skyline',
];

export const PRIVATE_SPACES = [
  {
    id: 'obsidian-room',
    title: 'The Obsidian Room',
    capacity: 'Up to 18 Seated',
    description:
      'Floor-to-ceiling city views, dedicated wine steward, and private entrance.',
    image: IMAGES.venueObsidian,
    alt: 'The Obsidian Room private dining suite set with candlelit table and city views',
  },
  {
    id: 'terrace-pavilion',
    title: 'Skyline Terrace Pavilion',
    capacity: '45 Standing / 30 Seated',
    description:
      'Warm outdoor lounge with 360° harbor views and premium sound system.',
    image: IMAGES.venuePavilion,
    alt: 'Skyline Terrace Pavilion heated outdoor lounge for twilight receptions and parties',
  },
  {
    id: 'penthouse-buyout',
    title: 'Full Penthouse Buyout',
    capacity: 'Up to 120 Guests',
    description:
      'Full private access to all indoor rooms, outdoor bar, and terrace.',
    image: IMAGES.venueBuyout,
    alt: 'Full Level 52 penthouse dining room and wraparound terrace prepared for private events',
  },
];

export const EVENT_TYPES = [
  'Business Dinner',
  'Family Celebration',
  'Product Launch',
  'Cocktail Party',
  'Wedding & Reception',
];

export const EVENT_PACKAGES = [
  {
    id: 'tasting-7',
    title: "7-Course Chef's Tasting Menu",
    description: 'Seasonal special dishes served and finished at your table',
    price: 18500,
    priceLabel: '₹18,500',
  },
  {
    id: 'snacks-drinks',
    title: 'Evening Snacks & Drinks',
    description: 'Fresh oysters, caviar bites, and passed finger foods',
    price: 12500,
    priceLabel: '₹12,500',
  },
  {
    id: 'wine-selection',
    title: 'Premium Wine Selection',
    description: 'Hand-picked vintage wines chosen by our head wine expert',
    price: 11000,
    priceLabel: '+₹11,000',
  },
];

export type SpaceGalleryCategory = 'all' | 'terrace' | 'dining' | 'private';

export interface GallerySpace {
  id: string;
  category: Exclude<SpaceGalleryCategory, 'all'>;
  categoryLabel: string;
  title: string;
  zone: string;
  capacity: string;
  description: string;
  image: string;
  alt: string;
  targetTab: TabId;
}

export const SPACE_GALLERY_TABS: { id: SpaceGalleryCategory; label: string }[] = [
  { id: 'all', label: 'All Spaces' },
  { id: 'terrace', label: 'Terrace' },
  { id: 'dining', label: 'Dining Room' },
  { id: 'private', label: 'Private Salons' },
];

export const EXPERIENCE_SPACES_GALLERY: GallerySpace[] = [
  {
    id: 'skyline-terrace',
    category: 'terrace',
    categoryLabel: 'Terrace',
    title: 'Open-Air Skyline Terrace',
    zone: 'Level 52 East',
    capacity: 'Heated Open-Air',
    description:
      '360-degree harbour and skyline vistas framed by warm lantern light, teak tables, and acoustic twilight sessions.',
    image: IMAGES.reserveTerrace,
    alt: 'Open-air rooftop terrace at dusk with glowing table lanterns and city skyline views',
    targetTab: 'reserve',
  },
  {
    id: 'obsidian-dining-room',
    category: 'dining',
    categoryLabel: 'Dining Room',
    title: 'Main Dining Room & Booths',
    zone: 'Indoor Salon',
    capacity: 'Curved Velvet Banquettes',
    description:
      'Floor-to-ceiling glass framing the night skyline beside emerald velvet booths, brass table lamps, and sommelier service.',
    image: IMAGES.reserveBooth,
    alt: 'Main indoor dining room with curved emerald velvet booths and panoramic skyline glass windows',
    targetTab: 'reserve',
  },
  {
    id: 'obsidian-private-room',
    category: 'private',
    categoryLabel: 'Private Salons',
    title: 'The Obsidian Room',
    zone: 'West Wing',
    capacity: 'Up to 18 Seated',
    description:
      'An intimate private dining suite with dedicated wine stewardship, acoustic isolation, and express elevator arrival.',
    image: IMAGES.venueObsidian,
    alt: 'The Obsidian Room private dining suite set for an intimate candlelit evening dinner',
    targetTab: 'terrace',
  },
  {
    id: 'terrace-pavilion-lounge',
    category: 'terrace',
    categoryLabel: 'Terrace',
    title: 'Skyline Terrace Pavilion',
    zone: 'Pergola Lounge',
    capacity: '30 Seated · 45 Standing',
    description:
      'Heated travertine stone pergola overlooking the water, tailored for sunset receptions and late-night pours.',
    image: IMAGES.venuePavilion,
    alt: 'Skyline Terrace Pavilion under a heated stone pergola with twilight harbor views',
    targetTab: 'terrace',
  },
  {
    id: 'penthouse-full-floor',
    category: 'private',
    categoryLabel: 'Private Salons',
    title: 'Penthouse Salon & Bar',
    zone: 'Full Level 52',
    capacity: 'Up to 120 Guests',
    description:
      'Unified access connecting the indoor dining room, wood-fired kitchen counter, and wraparound open-air terrace.',
    image: IMAGES.venueBuyout,
    alt: 'Full Level 52 penthouse dining room and wraparound terrace illuminated at night',
    targetTab: 'terrace',
  },
];

