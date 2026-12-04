import { IMAGES, TabId } from '../data/veloraData';

export const BUSINESS_NAME = 'VELORA Café & Bistro';
export const CONFIGURED_ORIGIN = 'https://peaceful-kelpie-c6fa40.netlify.app';
export const BUSINESS_PHONE = '+852 2888 9900';
export const BUSINESS_ADDRESS =
  'Level 52, Sky Tower, Tower One, Financial District';
export const BUSINESS_DESCRIPTION =
  'Morning coffee house and twilight wood-fired dining on Level 52 Penthouse overlooking the Financial District skyline.';

export const TAB_PATHS: Record<TabId, string> = {
  experience: '/',
  menu: '/menu',
  reserve: '/reserve',
  terrace: '/private-events',
};

export const PUBLIC_TABS: TabId[] = ['experience', 'menu', 'reserve', 'terrace'];

export interface PageSeoMeta {
  tab: TabId;
  path: string;
  title: string;
  description: string;
  ogImage: string;
  ogImageAlt: string;
  breadcrumbName: string;
  changefreq: 'daily' | 'weekly';
  priority: string;
}

export const PAGE_SEO: Record<TabId, PageSeoMeta> = {
  experience: {
    tab: 'experience',
    path: '/',
    title: 'VELORA Café & Bistro | Level 52 Rooftop Dining',
    description:
      'Visit VELORA Café & Bistro on Level 52 for morning specialty coffee, wood-fired evening dining, sunset cocktails, and panoramic skyline terrace views.',
    ogImage: IMAGES.heroTerrace,
    ogImageAlt:
      'VELORA Café & Bistro Level 52 rooftop terrace overlooking the illuminated skyline at twilight',
    breadcrumbName: 'Experience',
    changefreq: 'daily',
    priority: '1.0',
  },
  menu: {
    tab: 'menu',
    path: '/menu',
    title: 'Menu & Rare Cellar | VELORA Café & Bistro',
    description:
      'Explore seasonal tasting menus, single-origin coffee, artisanal pastries, vintage wines, and signature rooftop cocktails at VELORA Café & Bistro.',
    ogImage: IMAGES.menuHeroScallop,
    ogImageAlt:
      'Sliced Hokkaido Scallop and Seared Miyazaki A5 Wagyu Beef with 24k gold leaf at VELORA Café & Bistro',
    breadcrumbName: 'Menu & Cellar',
    changefreq: 'weekly',
    priority: '0.9',
  },
  reserve: {
    tab: 'reserve',
    path: '/reserve',
    title: 'Table & Terrace Reservations | VELORA Café & Bistro',
    description:
      'Reserve an open-air skyline terrace table, velvet booth, or culinary counter seat at VELORA Café & Bistro for twilight drinks or evening dining.',
    ogImage: IMAGES.reserveTerrace,
    ogImageAlt:
      'Open-air rooftop terrace dining tables at dusk at VELORA Café & Bistro',
    breadcrumbName: 'Reservations',
    changefreq: 'daily',
    priority: '0.9',
  },
  terrace: {
    tab: 'terrace',
    path: '/private-events',
    title: 'Private Dining & Events | VELORA Café & Bistro',
    description:
      'Host private dining, executive dinners, cocktail receptions, and penthouse buyouts at VELORA Café & Bistro overlooking the Financial District skyline.',
    ogImage: IMAGES.venueObsidian,
    ogImageAlt:
      'The Obsidian Room private dining suite at VELORA Café & Bistro Level 52',
    breadcrumbName: 'Private Dining & Events',
    changefreq: 'weekly',
    priority: '0.8',
  },
};

export function normalizeOrigin(rawOrigin?: string): string {
  const trimmed = (rawOrigin ?? '').trim().replace(/\/+$/, '');
  if (!trimmed || trimmed === 'MY_APP_URL') {
    return '';
  }
  return trimmed;
}

export function getTabPath(tab: TabId): string {
  return TAB_PATHS[tab] ?? '/';
}

export function parseTabFromPathname(pathname: string): TabId {
  const cleaned = pathname.trim().replace(/\/+$/, '') || '/';
  switch (cleaned) {
    case '/menu':
      return 'menu';
    case '/reserve':
      return 'reserve';
    case '/private-events':
    case '/terrace':
      return 'terrace';
    case '/':
    default:
      return 'experience';
  }
}

export function buildCanonicalUrl(origin: string, tab: TabId): string {
  const cleanOrigin = normalizeOrigin(origin);
  const path = getTabPath(tab);
  return cleanOrigin ? `${cleanOrigin}${path}` : path;
}

export function buildLocalBusinessJsonLd(origin: string) {
  const cleanOrigin = normalizeOrigin(origin);
  const baseUrl = cleanOrigin || undefined;
  const reserveUrl = buildCanonicalUrl(origin, 'reserve');

  return {
    '@context': 'https://schema.org',
    '@type': ['Restaurant', 'CafeOrCoffeeShop'],
    name: BUSINESS_NAME,
    description: BUSINESS_DESCRIPTION,
    ...(baseUrl ? { url: baseUrl, hasMenu: `${baseUrl}/menu` } : {}),
    telephone: BUSINESS_PHONE,
    image: [IMAGES.heroTerrace, IMAGES.menuHeroScallop, IMAGES.venueObsidian],
    address: {
      '@type': 'PostalAddress',
      streetAddress: BUSINESS_ADDRESS,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '08:00',
        closes: '16:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '17:30',
        closes: '01:00',
      },
    ],
    servesCuisine: [
      'Specialty Coffee',
      'Bakery',
      'Wood-Fired Dining',
      'Seafood',
      'Cocktails',
    ],
    acceptsReservations: true,
    potentialAction: {
      '@type': 'ReserveAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: reserveUrl,
      },
    },
    award: 'Michelin 2024',
  };
}

export function buildMenuJsonLd(origin: string) {
  const menuUrl = buildCanonicalUrl(origin, 'menu');

  return {
    '@context': 'https://schema.org',
    '@type': 'Menu',
    name: `${BUSINESS_NAME} Seasonal Menu`,
    url: menuUrl,
    hasMenuSection: [
      {
        '@type': 'MenuSection',
        name: 'Café & Bakery',
        hasMenuItem: [
          {
            '@type': 'MenuItem',
            name: 'Dark Chocolate & Hazelnut Sphere',
            description:
              'Rich dark chocolate shell filled with smooth hazelnut mousse, spun caramel, and a salted caramel center.',
            offers: { '@type': 'Offer', price: '2300', priceCurrency: 'INR' },
          },
          {
            '@type': 'MenuItem',
            name: 'Single-Origin Ethiopian Pour-Over Coffee',
            description:
              'Hand-brewed single-origin coffee with light floral notes of jasmine, sweet peach, and citrus.',
            offers: { '@type': 'Offer', price: '1800', priceCurrency: 'INR' },
          },
        ],
      },
      {
        '@type': 'MenuSection',
        name: 'Evening Bar & Drinks',
        hasMenuItem: [
          {
            '@type': 'MenuItem',
            name: 'Smoked Rosemary & Honey Old Fashioned',
            description:
              'Japanese oak-aged whiskey, wild honeycomb, cedar smoke, bitters, and a hand-carved ice sphere.',
            offers: { '@type': 'Offer', price: '3000', priceCurrency: 'INR' },
          },
          {
            '@type': 'MenuItem',
            name: 'Sparkling Peach Bellini',
            description:
              'Fresh white peach puree, citrus essence, vintage Champagne, and edible gold flakes.',
            offers: { '@type': 'Offer', price: '2600', priceCurrency: 'INR' },
          },
        ],
      },
      {
        '@type': 'MenuSection',
        name: 'Tasting Menus & Cold Bar',
        hasMenuItem: [
          {
            '@type': 'MenuItem',
            name: 'Sliced Hokkaido Scallop & Seared Wagyu Beef',
            description:
              'Thinly sliced cold-water scallops paired with lightly seared A5 Japanese beef, finished with sea salt and a citrus truffle glaze.',
            offers: { '@type': 'Offer', price: '8200', priceCurrency: 'INR' },
          },
          {
            '@type': 'MenuItem',
            name: '7-Course Skyline Tasting Menu',
            description:
              'Set multi-course meal featuring Welcome Bite, Hokkaido Scallop, A5 Wagyu Beef, and Chocolate Sphere.',
            offers: { '@type': 'Offer', price: '20000', priceCurrency: 'INR' },
          },
          {
            '@type': 'MenuItem',
            name: 'Terrace Caviar & Champagne',
            description:
              '50g Oscietra Caviar served on ice with warm pancakes prepared tableside and a half-bottle of Champagne.',
            offers: { '@type': 'Offer', price: '25500', priceCurrency: 'INR' },
          },
        ],
      },
    ],
  };
}

export function buildWebPageJsonLd(tab: TabId, origin: string) {
  const seo = PAGE_SEO[tab];
  const canonicalUrl = buildCanonicalUrl(origin, tab);

  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: seo.title,
    description: seo.description,
    url: canonicalUrl,
    primaryImageOfPage: seo.ogImage,
    isPartOf: {
      '@type': 'WebSite',
      name: BUSINESS_NAME,
      url: normalizeOrigin(origin) || '/',
    },
  };
}

export function buildBreadcrumbJsonLd(tab: TabId, origin: string) {
  const items = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'VELORA Café & Bistro',
      item: buildCanonicalUrl(origin, 'experience'),
    },
  ];

  if (tab !== 'experience') {
    items.push({
      '@type': 'ListItem',
      position: 2,
      name: PAGE_SEO[tab].breadcrumbName,
      item: buildCanonicalUrl(origin, tab),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items,
  };
}

export function buildSitemapXml(origin: string): string {
  const cleanOrigin = normalizeOrigin(origin);
  const urlEntries = PUBLIC_TABS.map((tab) => {
    const seo = PAGE_SEO[tab];
    const loc = cleanOrigin ? `${cleanOrigin}${seo.path}` : seo.path;
    return [
      '  <url>',
      `    <loc>${loc}</loc>`,
      `    <changefreq>${seo.changefreq}</changefreq>`,
      `    <priority>${seo.priority}</priority>`,
      '  </url>',
    ].join('\n');
  }).join('\n');

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    urlEntries,
    '</urlset>',
    '',
  ].join('\n');
}

export function buildRobotsTxt(origin: string): string {
  const cleanOrigin = normalizeOrigin(origin);
  const sitemapLine = cleanOrigin
    ? `Sitemap: ${cleanOrigin}/sitemap.xml`
    : 'Sitemap: /sitemap.xml';

  return ['User-agent: *', 'Allow: /', '', sitemapLine, ''].join('\n');
}
