import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  BUSINESS_NAME,
  BUSINESS_PHONE,
  CONFIGURED_ORIGIN,
  PAGE_SEO,
  PUBLIC_TABS,
  buildBreadcrumbJsonLd,
  buildCanonicalUrl,
  buildLocalBusinessJsonLd,
  buildMenuJsonLd,
  buildRobotsTxt,
  buildSitemapXml,
  parseTabFromPathname,
} from './seo';
import { renderRouteSeoHtml } from './seoHtml';

test('all public tabs have unique SEO titles, descriptions, and image alt text within search limits', () => {
  const titles = new Set<string>();
  const descriptions = new Set<string>();

  for (const tab of PUBLIC_TABS) {
    const meta = PAGE_SEO[tab];
    assert.ok(meta.title.length >= 30 && meta.title.length <= 65, `${tab} title length: ${meta.title.length}`);
    assert.ok(
      meta.description.length >= 120 && meta.description.length <= 165,
      `${tab} description length: ${meta.description.length}`,
    );
    assert.ok(meta.ogImageAlt.length >= 20, `${tab} ogImageAlt missing`);
    titles.add(meta.title);
    descriptions.add(meta.description);
  }

  assert.equal(titles.size, PUBLIC_TABS.length);
  assert.equal(descriptions.size, PUBLIC_TABS.length);
});

test('parseTabFromPathname resolves clean URLs and aliases safely', () => {
  assert.equal(parseTabFromPathname('/'), 'experience');
  assert.equal(parseTabFromPathname('/menu'), 'menu');
  assert.equal(parseTabFromPathname('/menu/'), 'menu');
  assert.equal(parseTabFromPathname('/reserve'), 'reserve');
  assert.equal(parseTabFromPathname('/private-events'), 'terrace');
  assert.equal(parseTabFromPathname('/terrace'), 'terrace');
  assert.equal(parseTabFromPathname('/unknown-route'), 'experience');
});

test('buildLocalBusinessJsonLd includes verified business info, ReserveAction, and omits unverified geo coordinates', () => {
  const origin = CONFIGURED_ORIGIN;
  const ld = buildLocalBusinessJsonLd(origin);

  assert.equal(origin, 'https://peaceful-kelpie-c6fa40.netlify.app');
  assert.equal(ld.name, BUSINESS_NAME);
  assert.equal(ld.telephone, BUSINESS_PHONE);
  assert.equal(ld.url, origin);
  assert.equal(ld.hasMenu, `${origin}/menu`);
  assert.equal(ld.potentialAction['@type'], 'ReserveAction');
  assert.equal(ld.potentialAction.target.urlTemplate, `${origin}/reserve`);
  assert.ok(Array.isArray(ld.image) && ld.image.length >= 1);
  assert.equal(ld.address.streetAddress, 'Level 52, Sky Tower, Tower One, Financial District');
  assert.equal(ld.openingHoursSpecification.length, 2);
  assert.equal('geo' in ld, false);
});

test('buildMenuJsonLd includes verified menu sections and dishes', () => {
  const origin = CONFIGURED_ORIGIN;
  const menuLd = buildMenuJsonLd(origin);
  assert.equal(menuLd['@type'], 'Menu');
  assert.equal(menuLd.url, `${origin}/menu`);
  assert.equal(menuLd.hasMenuSection.length, 3);
});

test('buildSitemapXml and buildRobotsTxt include all public routes and sitemap reference', () => {
  const origin = CONFIGURED_ORIGIN;
  const xml = buildSitemapXml(origin);
  assert.ok(xml.includes('<loc>https://peaceful-kelpie-c6fa40.netlify.app/</loc>'));
  assert.ok(xml.includes('<loc>https://peaceful-kelpie-c6fa40.netlify.app/menu</loc>'));
  assert.ok(xml.includes('<loc>https://peaceful-kelpie-c6fa40.netlify.app/reserve</loc>'));
  assert.ok(xml.includes('<loc>https://peaceful-kelpie-c6fa40.netlify.app/private-events</loc>'));

  const robots = buildRobotsTxt(origin);
  assert.ok(robots.includes('User-agent: *'));
  assert.ok(robots.includes('Allow: /'));
  assert.ok(robots.includes('Sitemap: https://peaceful-kelpie-c6fa40.netlify.app/sitemap.xml'));

  assert.equal(buildCanonicalUrl(origin, 'reserve'), 'https://peaceful-kelpie-c6fa40.netlify.app/reserve');
  assert.equal(buildBreadcrumbJsonLd('menu', origin).itemListElement.length, 2);
});

test('renderRouteSeoHtml produces route-specific titles, canonicals, OG tags, and JSON-LD for sub-routes with Netlify origin', () => {
  const baseHtml = fs.readFileSync(path.resolve(process.cwd(), 'index.html'), 'utf-8');
  assert.equal(baseHtml.includes('asia-northeast1.run.app'), false);

  const origin = CONFIGURED_ORIGIN;
  const menuHtml = renderRouteSeoHtml(baseHtml, '/menu', origin);
  assert.ok(menuHtml.includes('<title>Menu &amp; Rare Cellar | VELORA Café &amp; Bistro</title>'));
  assert.ok(menuHtml.includes('<link rel="canonical" href="https://peaceful-kelpie-c6fa40.netlify.app/menu" />'));
  assert.ok(menuHtml.includes('id="velora-menu-jsonld"'));
  assert.ok(menuHtml.includes('id="velora-webpage-jsonld"'));
  assert.ok(menuHtml.includes('id="velora-breadcrumb-jsonld"'));

  const reserveHtml = renderRouteSeoHtml(menuHtml, '/reserve', origin);
  assert.ok(reserveHtml.includes('<title>Table &amp; Terrace Reservations | VELORA Café &amp; Bistro</title>'));
  assert.ok(reserveHtml.includes('<link rel="canonical" href="https://peaceful-kelpie-c6fa40.netlify.app/reserve" />'));
  assert.equal(reserveHtml.includes('id="velora-menu-jsonld"'), false);
});
