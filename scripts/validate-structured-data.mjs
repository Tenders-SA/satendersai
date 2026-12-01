import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const DIST = 'dist';
const SITE_ORIGIN = 'https://aitenderssa.co.za';
const APPROVED_PARTNER_LINKS = new Set([
  'https://customlogic.tech/',
  'https://psirasecurity.co.za/',
  'https://www.hostinger.com?REFERRALCODE=K8MMOBIUSRLS',
]);
const tendersSaAllowlist = new Set(
  JSON.parse(readFileSync(join('src', 'lib', 'tenders-sa-allowlist.json'), 'utf8')),
);
const failures = [];

function walk(directory) {
  const entries = [];
  for (const entry of readdirSync(directory)) {
    const fullPath = join(directory, entry);
    if (statSync(fullPath).isDirectory()) {
      entries.push(...walk(fullPath));
    } else {
      entries.push(fullPath);
    }
  }
  return entries;
}

function pagePathFromFile(filePath) {
  const relativePath = relative(DIST, filePath).split(sep).join('/');
  if (relativePath === 'index.html') return '/';
  if (relativePath === '404.html') return '/404';
  return `/${relativePath.replace(/\/index\.html$/, '')}`;
}

function flattenSchema(value) {
  if (Array.isArray(value)) return value.flatMap(flattenSchema);
  if (value && typeof value === 'object') return [value];
  return [];
}

const allFiles = walk(DIST);
const htmlFiles = allFiles.filter((filePath) => filePath.endsWith('.html'));
const indexablePaths = new Set();
const availablePaths = new Set();

for (const filePath of allFiles) {
  const relativePath = relative(DIST, filePath).split(sep).join('/');
  availablePaths.add(`/${relativePath}`);
  if (relativePath === 'index.html') availablePaths.add('/');
  if (relativePath.endsWith('/index.html')) {
    availablePaths.add(`/${relativePath.slice(0, -'/index.html'.length)}`);
  }
}

for (const filePath of htmlFiles) {
  const html = readFileSync(filePath, 'utf8');
  const path = pagePathFromFile(filePath);
  const is404 = path === '/404';

  const hrefs = [...html.matchAll(/<a\b[^>]*href="([^"]+)"/g)].map((match) => match[1]);
  for (const href of hrefs) {
    if (href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) continue;

    if (href.startsWith('/')) {
      const pathname = href.split(/[?#]/)[0];
      if (pathname !== '/' && pathname.endsWith('/')) {
        failures.push(`${path}: internal link uses a trailing slash: ${href}`);
      }
      if (!availablePaths.has(pathname)) {
        failures.push(`${path}: broken internal link: ${href}`);
      }
      continue;
    }

    if (href.startsWith('http')) {
      const decodedHref = href.replaceAll('&amp;', '&');
      const url = new URL(decodedHref);
      if (url.hostname === 'www.tenders-sa.org') {
        if (!tendersSaAllowlist.has(url.pathname)) {
          failures.push(`${path}: Tenders SA link is not in the allowlist: ${decodedHref}`);
        }
        if (url.searchParams.get('utm_source') !== 'aitenderssa') {
          failures.push(`${path}: Tenders SA link is missing utm_source=aitenderssa: ${decodedHref}`);
        }
        if (url.searchParams.get('utm_medium') !== 'microsite') {
          failures.push(`${path}: Tenders SA link is missing utm_medium=microsite: ${decodedHref}`);
        }
        if (!url.searchParams.get('utm_campaign')) {
          failures.push(`${path}: Tenders SA link is missing utm_campaign: ${decodedHref}`);
        }
      } else {
        const isApprovedContactLink = path === '/contact' && decodedHref === 'https://wa.me/27607056019';
        if (!isApprovedContactLink && !APPROVED_PARTNER_LINKS.has(decodedHref)) {
          failures.push(`${path}: outbound link is not an approved partner link: ${decodedHref}`);
        }
      }
      continue;
    }

    failures.push(`${path}: unexpected relative link: ${href}`);
  }

  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  const expectedCanonical = `${SITE_ORIGIN}${path === '/' ? '/' : path}`;
  if (canonical !== expectedCanonical) {
    failures.push(`${path}: canonical ${canonical ?? '(missing)'} should be ${expectedCanonical}`);
  }

  const robots = html.match(/<meta name="robots" content="([^"]+)"/)?.[1] ?? '';
  const isNoindex = /\bnoindex\b/.test(robots);
  if (is404 && !isNoindex) {
    failures.push(`${path}: 404 page should be noindex`);
  }
  if (!is404 && !isNoindex && !/\bindex\b/.test(robots)) {
    failures.push(`${path}: indexable page is missing index robots directive`);
  }

  if (is404) continue;

  if (!isNoindex) indexablePaths.add(path);

  const schemaBlocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(
    (match) => match[1],
  );
  if (schemaBlocks.length === 0) {
    failures.push(`${path}: no JSON-LD found`);
    continue;
  }

  const objects = [];
  for (const block of schemaBlocks) {
    try {
      objects.push(...flattenSchema(JSON.parse(block)));
    } catch (error) {
      failures.push(`${path}: invalid JSON-LD (${error instanceof Error ? error.message : String(error)})`);
    }
  }

  const types = objects.map((object) => object['@type']).flat();

  if (path === '/') {
    const organization = objects.find((object) => object['@type'] === 'Organization');
    const website = objects.find((object) => object['@type'] === 'WebSite');
    if (!organization) failures.push('home: missing Organization schema');
    if (!website) failures.push('home: missing WebSite schema');
    if (organization?.['@id'] !== `${SITE_ORIGIN}/#organization`) {
      failures.push('home: Organization @id must be https://aitenderssa.co.za/#organization');
    }
    if (website?.['@id'] !== `${SITE_ORIGIN}/#website`) {
      failures.push('home: WebSite @id must be https://aitenderssa.co.za/#website');
    }
    const parent = organization?.parentOrganization;
    if (!parent || parent['@id'] !== 'https://www.tenders-sa.org/#organization') {
      failures.push('home: Organization parentOrganization must reference https://www.tenders-sa.org/#organization');
    }
  }

  if (path.startsWith('/tools/')) {
    const app = objects.find((object) => object['@type'] === 'WebApplication');
    if (!app) failures.push(`${path}: missing WebApplication schema`);
    const price = app?.offers?.price;
    if (price !== '0') failures.push(`${path}: WebApplication must have a free offers entry`);
  }

  if (path.startsWith('/guides/') || path.startsWith('/provinces/')) {
    if (!types.includes('Article')) failures.push(`${path}: missing Article schema`);
    if (!types.includes('FAQPage')) failures.push(`${path}: missing FAQPage schema`);
    const article = objects.find((object) => object['@type'] === 'Article');
    if (!article?.author) failures.push(`${path}: Article must have an author`);
    if (!article?.datePublished || !article?.dateModified) {
      failures.push(`${path}: Article must have datePublished and dateModified`);
    }
  }

  if (path !== '/' && !types.includes('BreadcrumbList')) {
    failures.push(`${path}: missing BreadcrumbList schema`);
  }

  if (objects.some((object) => object.aggregateRating)) {
    failures.push(`${path}: aggregateRating is not allowed without real reviews`);
  }
}

const sitemap = readFileSync(join(DIST, 'sitemap.xml'), 'utf8');
const sitemapPaths = new Set(
  [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => {
    const url = new URL(match[1]);
    return url.pathname === '/' ? '/' : url.pathname.replace(/\/$/, '');
  }),
);

for (const path of indexablePaths) {
  if (!sitemapPaths.has(path)) failures.push(`${path}: indexable page missing from sitemap`);
}
for (const path of sitemapPaths) {
  if (!indexablePaths.has(path)) failures.push(`${path}: sitemap lists a page that is not indexable`);
}

if (failures.length > 0) {
  console.error(`Structured data and canonical check failed (${failures.length}):`);
  for (const failure of failures) console.error(`  - ${failure}`);
  process.exit(1);
}

console.log(`Structured data and canonical check passed for ${htmlFiles.length} HTML pages.`);
