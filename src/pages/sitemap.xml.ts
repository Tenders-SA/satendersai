import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '../lib/site';
import { PAGE_ROUTES, type PageRoute } from '../lib/pageRoutes';
import { getProvinceSnapshot } from '../lib/provinceSnapshot';
import { evaluateProvinceQuality, provinceParagraphs } from '../lib/provinceQuality';

export const prerender = true;

function escapeXml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

export const GET: APIRoute = async () => {
  const provinceEntries = await getCollection('provinces');
  const provinceRoutes: PageRoute[] = [];

  for (const entry of provinceEntries) {
    const snapshot = await getProvinceSnapshot(entry.id);
    const ownParagraphs = provinceParagraphs(entry.data);
    const otherParagraphs = new Set(
      provinceEntries.filter((item) => item.id !== entry.id).flatMap((item) => provinceParagraphs(item.data)),
    );
    const sharedParagraphs = ownParagraphs.filter((paragraph) => otherParagraphs.has(paragraph));
    const quality = evaluateProvinceQuality({ ...entry.data, snapshot, sharedParagraphs });

    if (quality.indexable) {
      provinceRoutes.push({
        path: `/provinces/${entry.id}`,
        title: entry.data.title,
        description: entry.data.description,
        priority: 0.7,
        changeFrequency: 'monthly',
        lastModified: entry.data.reviewedDate || SITE.contentUpdated,
      });
    }
  }

  const urls = [...PAGE_ROUTES, ...provinceRoutes]
    .map((route) => {
      const location = new URL(route.path, SITE.origin).toString();
      return [
        '  <url>',
        `    <loc>${escapeXml(location)}</loc>`,
        `    <lastmod>${route.lastModified}</lastmod>`,
        `    <changefreq>${route.changeFrequency}</changefreq>`,
        `    <priority>${route.priority.toFixed(1)}</priority>`,
        '  </url>',
      ].join('\n');
    })
    .join('\n');

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    urls,
    '</urlset>',
    '',
  ].join('\n');

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
