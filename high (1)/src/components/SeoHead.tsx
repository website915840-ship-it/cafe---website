import { useEffect } from 'react';
import { TabId } from '../data/veloraData';
import {
  BUSINESS_NAME,
  CONFIGURED_ORIGIN,
  PAGE_SEO,
  buildBreadcrumbJsonLd,
  buildCanonicalUrl,
  buildLocalBusinessJsonLd,
  buildMenuJsonLd,
  buildWebPageJsonLd,
  normalizeOrigin,
} from '../utils/seo';

interface SeoHeadProps {
  activeTab: TabId;
}

function upsertMetaTag(
  attrName: 'name' | 'property',
  attrValue: string,
  content: string,
) {
  let el = document.head.querySelector<HTMLMetaElement>(
    `meta[${attrName}="${attrValue}"]`,
  );
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLinkTag(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function upsertJsonLd(id: string, payload: unknown) {
  let script = document.head.querySelector<HTMLScriptElement>(
    `script[type="application/ld+json"]#${id}`,
  );
  if (!script) {
    script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = id;
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(payload);
}

function removeJsonLd(id: string) {
  const existing = document.head.querySelector<HTMLScriptElement>(
    `script[type="application/ld+json"]#${id}`,
  );
  if (existing) {
    existing.remove();
  }
}

export function SeoHead({ activeTab }: SeoHeadProps) {
  useEffect(() => {
    if (typeof document === 'undefined') {
      return;
    }

    const origin = normalizeOrigin(CONFIGURED_ORIGIN);
    const seo = PAGE_SEO[activeTab];
    const canonicalUrl = buildCanonicalUrl(origin, activeTab);

    document.title = seo.title;

    upsertMetaTag('name', 'description', seo.description);
    upsertMetaTag('name', 'robots', 'index, follow');
    upsertLinkTag('canonical', canonicalUrl);

    upsertMetaTag('property', 'og:type', 'website');
    upsertMetaTag('property', 'og:locale', 'en_US');
    upsertMetaTag('property', 'og:site_name', BUSINESS_NAME);
    upsertMetaTag('property', 'og:title', seo.title);
    upsertMetaTag('property', 'og:description', seo.description);
    upsertMetaTag('property', 'og:url', canonicalUrl);
    upsertMetaTag('property', 'og:image', seo.ogImage);
    upsertMetaTag('property', 'og:image:alt', seo.ogImageAlt);

    upsertMetaTag('name', 'twitter:card', 'summary_large_image');
    upsertMetaTag('name', 'twitter:title', seo.title);
    upsertMetaTag('name', 'twitter:description', seo.description);
    upsertMetaTag('name', 'twitter:image', seo.ogImage);
    upsertMetaTag('name', 'twitter:image:alt', seo.ogImageAlt);

    upsertJsonLd('velora-local-business-jsonld', buildLocalBusinessJsonLd(origin));
    upsertJsonLd('velora-webpage-jsonld', buildWebPageJsonLd(activeTab, origin));
    upsertJsonLd('velora-breadcrumb-jsonld', buildBreadcrumbJsonLd(activeTab, origin));

    if (activeTab === 'menu') {
      upsertJsonLd('velora-menu-jsonld', buildMenuJsonLd(origin));
    } else {
      removeJsonLd('velora-menu-jsonld');
    }
  }, [activeTab]);

  return null;
}
