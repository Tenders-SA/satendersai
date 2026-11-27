import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const ORIGIN = 'https://www.tenders-sa.org';
const PARTNER_LINKS = ['https://customlogic.tech/', 'https://psirasecurity.co.za/'];
const CONCURRENCY = 6;
const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const allowlistPath = path.join(scriptDir, '..', 'src', 'lib', 'tenders-sa-allowlist.json');
const allowlist = JSON.parse(readFileSync(allowlistPath, 'utf8'));
const targets = [
  ...allowlist.map((routePath) => new URL(routePath, ORIGIN).toString()),
  ...PARTNER_LINKS,
];

async function checkUrl(url) {
  try {
    const response = await fetch(url, {
      redirect: 'manual',
      signal: AbortSignal.timeout(20000),
      headers: { 'user-agent': 'aitenderssa-link-checker/1.0' },
    });

    if (response.status !== 200) {
      return {
        url,
        status: response.status,
        location: response.headers.get('location') ?? undefined,
      };
    }

    return null;
  } catch (error) {
    return { url, error: error instanceof Error ? error.message : String(error) };
  }
}

const failures = [];

for (let index = 0; index < targets.length; index += CONCURRENCY) {
  const batch = targets.slice(index, index + CONCURRENCY);
  const results = await Promise.all(batch.map(checkUrl));
  for (const result of results) {
    if (result) failures.push(result);
  }
}

if (failures.length > 0) {
  console.error(`Link check failed for ${failures.length} of ${targets.length} outbound URLs:`);
  for (const failure of failures) {
    console.error(`  ${JSON.stringify(failure)}`);
  }
  process.exit(1);
}

console.log(`Link check passed: ${targets.length} outbound URLs returned 200 without redirects.`);
