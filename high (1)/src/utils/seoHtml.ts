import {
  PAGE_SEO,
  buildBreadcrumbJsonLd,
  buildCanonicalUrl,
  buildLocalBusinessJsonLd,
  buildMenuJsonLd,
  buildWebPageJsonLd,
  normalizeOrigin,
  parseTabFromPathname,
} from './seo';

function escapeHtmlAttr(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function escapeJsonForScript(payload: unknown): string {
  return JSON.stringify(payload).replaceAll('</script>', '<\\/script>');
}

function replaceOrInsertTag(
  html: string,
  pattern: RegExp,
  replacement: string,
): string {
  if (pattern.test(html)) {
    return html.replace(pattern, replacement);
  }
  return html.replace('</head>', `    ${replacement}\n  </head>`);
}

function upsertJsonLdScript(html: string, id: string, payload: unknown): string {
  const tag = `<script type="application/ld+json" id="${id}">${escapeJsonForScript(payload)}</script>`;
  const pattern = new RegExp(
    `<script[^>]*id="${id}"[^>]*>[\\s\\S]*?</script>`,
    'i',
  );
  return replaceOrInsertTag(html, pattern, tag);
}

function removeJsonLdScript(html: string, id: string): string {
  const pattern = new RegExp(
    `\\s*<script[^>]*id="${id}"[^>]*>[\\s\\S]*?</script>`,
    'gi',
  );
  return html.replace(pattern, '');
}

/**
 * Rewrites HTML `<head>` metadata, social cards, canonical links, and JSON-LD
 * scripts for a specific public route so raw HTTP responses and crawlers see
 * accurate per-page SEO before client JS hydrates.
 */
export function renderRouteSeoHtml(
  baseHtml: string,
  rawPath: string,
  rawOrigin: string,
): string {
  const cleanPath = rawPath.split('?')[0].split('#')[0] || '/';
  const tab = parseTabFromPathname(cleanPath);
  const seo = PAGE_SEO[tab];
  const origin = normalizeOrigin(rawOrigin);
  const canonicalUrl = buildCanonicalUrl(origin, tab);

  let next = baseHtml;

  next = replaceOrInsertTag(
    next,
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeHtmlAttr(seo.title)}</title>`,
  );

  next = replaceOrInsertTag(
    next,
    /<meta\s+name="description"[^>]*>/i,
    `<meta name="description" content="${escapeHtmlAttr(seo.description)}" />`,
  );

  next = replaceOrInsertTag(
    next,
    /<link\s+rel="canonical"[^>]*>/i,
    `<link rel="canonical" href="${escapeHtmlAttr(canonicalUrl)}" />`,
  );

  next = replaceOrInsertTag(
    next,
    /<meta\s+property="og:title"[^>]*>/i,
    `<meta property="og:title" content="${escapeHtmlAttr(seo.title)}" />`,
  );

  next = replaceOrInsertTag(
    next,
    /<meta\s+property="og:description"[^>]*>/i,
    `<meta property="og:description" content="${escapeHtmlAttr(seo.description)}" />`,
  );

  next = replaceOrInsertTag(
    next,
    /<meta\s+property="og:url"[^>]*>/i,
    `<meta property="og:url" content="${escapeHtmlAttr(canonicalUrl)}" />`,
  );

  next = replaceOrInsertTag(
    next,
    /<meta\s+property="og:image"[^>]*>/i,
    `<meta property="og:image" content="${escapeHtmlAttr(seo.ogImage)}" />`,
  );

  next = replaceOrInsertTag(
    next,
    /<meta\s+property="og:image:alt"[^>]*>/i,
    `<meta property="og:image:alt" content="${escapeHtmlAttr(seo.ogImageAlt)}" />`,
  );

  next = replaceOrInsertTag(
    next,
    /<meta\s+name="twitter:title"[^>]*>/i,
    `<meta name="twitter:title" content="${escapeHtmlAttr(seo.title)}" />`,
  );

  next = replaceOrInsertTag(
    next,
    /<meta\s+name="twitter:description"[^>]*>/i,
    `<meta name="twitter:description" content="${escapeHtmlAttr(seo.description)}" />`,
  );

  next = replaceOrInsertTag(
    next,
    /<meta\s+name="twitter:image"[^>]*>/i,
    `<meta name="twitter:image" content="${escapeHtmlAttr(seo.ogImage)}" />`,
  );

  next = replaceOrInsertTag(
    next,
    /<meta\s+name="twitter:image:alt"[^>]*>/i,
    `<meta name="twitter:image:alt" content="${escapeHtmlAttr(seo.ogImageAlt)}" />`,
  );

  next = upsertJsonLdScript(
    next,
    'velora-local-business-jsonld',
    buildLocalBusinessJsonLd(origin),
  );
  next = upsertJsonLdScript(
    next,
    'velora-webpage-jsonld',
    buildWebPageJsonLd(tab, origin),
  );
  next = upsertJsonLdScript(
    next,
    'velora-breadcrumb-jsonld',
    buildBreadcrumbJsonLd(tab, origin),
  );

  if (tab === 'menu') {
    next = upsertJsonLdScript(
      next,
      'velora-menu-jsonld',
      buildMenuJsonLd(origin),
    );
  } else {
    next = removeJsonLdScript(next, 'velora-menu-jsonld');
  }

  return next;
}
