import { SITE } from './site';
import { isAllowedTendersSaPath } from './allowlist';

export function buildTendersSaUrl(path: string, campaign: string, content?: string): string {
  if (!path.startsWith('/')) {
    throw new Error(`Tenders SA path must start with "/": ${path}`);
  }

  if (!isAllowedTendersSaPath(path)) {
    throw new Error(
      `Unverified Tenders SA path "${path}". Add it to src/lib/tenders-sa-allowlist.json only after confirming it returns 200.`,
    );
  }

  const url = new URL(path, SITE.mainSiteOrigin);
  url.searchParams.set('utm_source', 'aitenderssa');
  url.searchParams.set('utm_medium', 'microsite');
  url.searchParams.set('utm_campaign', campaign);

  if (content) {
    url.searchParams.set('utm_content', content);
  }

  return url.toString();
}
