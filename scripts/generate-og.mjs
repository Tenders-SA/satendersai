import { existsSync, mkdirSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';

const pages = JSON.parse(readFileSync(join('src', 'lib', 'pageRoutes.json'), 'utf8'));
const provinceDir = join('src', 'content', 'provinces');

function slugifyPath(routePath) {
  return routePath === '/' ? 'home' : routePath.replace(/^\//, '').replaceAll('/', '-');
}

function escapeXml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

function wrapTitle(title) {
  const words = title.split(/\s+/);
  const lines = [];
  let current = '';

  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (next.length > 32 && current) {
      lines.push(current);
      current = word;
    } else {
      current = next;
    }
  }

  if (current) lines.push(current);

  if (lines.length > 3) {
    const kept = lines.slice(0, 3);
    kept[2] = `${kept[2].replace(/[.,;:]$/, '')}...`;
    return kept;
  }

  return lines;
}

function renderOgSvg(title) {
  const lines = wrapTitle(title);
  const titleMarkup = lines
    .map(
      (line, index) =>
        `<text x="80" y="${244 + index * 70}" font-family="Segoe UI, DejaVu Sans, Arial, sans-serif" font-size="56" font-weight="700" fill="#ffffff">${escapeXml(line)}</text>`,
    )
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#0B3A2D"/>
  <rect x="0" y="0" width="18" height="630" fill="#1FB87A"/>
  <rect x="80" y="78" width="64" height="64" rx="14" fill="#0b6b4f"/>
  <text x="112" y="122" text-anchor="middle" font-family="Segoe UI, DejaVu Sans, Arial, sans-serif" font-size="30" font-weight="700" fill="#ffffff">AI</text>
  <text x="164" y="122" font-family="Segoe UI, DejaVu Sans, Arial, sans-serif" font-size="30" font-weight="600" fill="#ffffff">AI Tenders SA</text>
  ${titleMarkup}
  <text x="80" y="556" font-family="Segoe UI, DejaVu Sans, Arial, sans-serif" font-size="24" fill="#1FB87A">Practical procurement guidance for South Africa</text>
  <text x="80" y="598" font-family="Segoe UI, DejaVu Sans, Arial, sans-serif" font-size="20" fill="#c9d8d2">aitenderssa.co.za</text>
</svg>`;
}

function renderIconSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
  <rect width="512" height="512" rx="112" fill="#0b6b4f"/>
  <text x="210" y="330" text-anchor="middle" font-family="Segoe UI, DejaVu Sans, Arial, sans-serif" font-size="220" font-weight="700" fill="#ffffff">A</text>
  <rect x="350" y="120" width="64" height="272" rx="20" fill="#f2b705"/>
</svg>`;
}

function readProvincePages() {
  if (!existsSync(provinceDir)) return [];

  return readdirSync(provinceDir)
    .filter((file) => file.endsWith('.md'))
    .map((file) => {
      const text = readFileSync(join(provinceDir, file), 'utf8');
      const title = text.match(/^title:\s*"?(.*?)"?\s*$/m)?.[1] ?? file.replace(/\.md$/, '');
      const slug = file.replace(/\.md$/, '');
      return { path: `/provinces/${slug}`, title };
    });
}

const allPages = [...pages, { path: '/404', title: 'Page not found' }, ...readProvincePages()];
mkdirSync(join('public', 'og'), { recursive: true });

for (const page of allPages) {
  const output = join('public', 'og', `${slugifyPath(page.path)}.png`);
  await sharp(Buffer.from(renderOgSvg(page.title))).png().toFile(output);
}

const icon = Buffer.from(renderIconSvg());
await sharp(icon).resize(180, 180).png().toFile(join('public', 'apple-touch-icon.png'));
await sharp(icon).resize(192, 192).png().toFile(join('public', 'icon-192.png'));
await sharp(icon).resize(512, 512).png().toFile(join('public', 'icon-512.png'));

console.log(`Generated ${allPages.length} Open Graph images and 3 app icons.`);
