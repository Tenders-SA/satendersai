import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '../lib/site';
import { PAGE_ROUTES } from '../lib/pageRoutes';

export const prerender = true;

export const GET: APIRoute = async () => {
  const provinceEntries = await getCollection('provinces');

  const pages = PAGE_ROUTES.map((route) => {
    const location = new URL(route.path, SITE.origin).toString();
    return `- [${route.title}](${location}): ${route.description}`;
  }).join('\n');

  const provincePages = provinceEntries
    .map((entry) => {
      const location = new URL(`/provinces/${entry.id}`, SITE.origin).toString();
      return `- [${entry.data.title}](${location}): ${entry.data.description}`;
    })
    .join('\n');

  const body = [
    '# AI Tenders SA',
    '',
    '> AI Tenders SA is a South African procurement guidance microsite operated by Custom Logic SA Pty Ltd, the company behind Tenders SA (https://www.tenders-sa.org).',
    '',
    'The site helps small and medium suppliers understand tender readiness, returnable documents, preference points, and bid or no-bid decisions. Tools run in the browser, need no sign-up, and store nothing.',
    '',
    '## Pages',
    '',
    pages,
    '',
    '## Province guides',
    '',
    provincePages || '- No province guides are published yet.',
    '',
    '## Scope and limits',
    '',
    '- The site does not publish, mirror, or resell individual tender listings. Live listings stay on https://www.tenders-sa.org.',
    '- AI Tenders SA is not a government authority, issuing organisation, or procurement regulator.',
    '- Always confirm tender details, eligibility, and submission instructions with the source tender notice or issuing organisation.',
    '- Live tender statistics are maintained on Tenders SA and are not hard-coded here.',
    '',
    '## Main site',
    '',
    `- [Tenders SA](${SITE.mainSiteOrigin}): live tenders, AI matching, alerts, and procurement tools.`,
    '',
  ].join('\n');

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
