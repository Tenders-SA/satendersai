export interface CategoryCount {
  name: string;
  count: number;
}

export interface AwardValue {
  currency: 'ZAR';
  p25: number;
  median: number;
  p75: number;
  sampleSize: number;
}

export interface ProvinceSnapshot {
  asOf: string;
  activeTenders: number;
  topCategories: CategoryCount[];
  awardValue: AwardValue;
  definitions: string;
}

const cache = new Map<string, ProvinceSnapshot>();
const REQUEST_TIMEOUT_MS = 8000;

export function isProvinceSnapshot(value: unknown): value is ProvinceSnapshot {
  if (!value || typeof value !== 'object') return false;

  const candidate = value as Record<string, unknown>;
  if (typeof candidate.asOf !== 'string' || Number.isNaN(new Date(candidate.asOf).getTime())) return false;
  if (!Number.isInteger(candidate.activeTenders) || (candidate.activeTenders as number) < 0) return false;
  if (!Array.isArray(candidate.topCategories) || candidate.topCategories.length > 5) return false;

  for (const category of candidate.topCategories) {
    if (!category || typeof category !== 'object') return false;
    const entry = category as Record<string, unknown>;
    if (typeof entry.name !== 'string' || entry.name.trim() === '') return false;
    if (!Number.isInteger(entry.count) || (entry.count as number) < 0) return false;
  }

  const award = candidate.awardValue;
  if (!award || typeof award !== 'object') return false;
  const awardValue = award as Record<string, unknown>;
  if (awardValue.currency !== 'ZAR') return false;
  for (const key of ['p25', 'median', 'p75']) {
    if (typeof awardValue[key] !== 'number' || !Number.isFinite(awardValue[key])) return false;
    if ((awardValue[key] as number) < 0) return false;
  }
  if (!Number.isInteger(awardValue.sampleSize) || (awardValue.sampleSize as number) < 0) return false;
  if (typeof candidate.definitions !== 'string' || candidate.definitions.trim() === '') return false;

  return true;
}

export function formatSnapshotDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return isoDate;

  return new Intl.DateTimeFormat('en-ZA', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

async function requestSnapshot(slug: string, endpointUrl: string, apiKey: string): Promise<ProvinceSnapshot | null> {
  const endpoint = new URL(endpointUrl);
  endpoint.searchParams.set('scope', 'province');
  endpoint.searchParams.set('slug', slug);

  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      const response = await fetch(endpoint, {
        headers: {
          accept: 'application/json',
          'x-api-key': apiKey,
        },
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      });

      if (!response.ok) continue;

      const data: unknown = await response.json();
      return isProvinceSnapshot(data) ? data : null;
    } catch {
      continue;
    }
  }

  return null;
}

export async function getProvinceSnapshot(slug: string): Promise<ProvinceSnapshot | null> {
  const cached = cache.get(slug);
  if (cached) return cached;

  if (import.meta.env.DEV && process.env.USE_MOCK_AGGREGATES === 'true') {
    const { default: mock } = await import('./__fixtures__/provinceSnapshot.mock.json');
    if (isProvinceSnapshot(mock)) {
      cache.set(slug, mock);
      return mock;
    }
    return null;
  }

  const endpointUrl = process.env.AGGREGATES_API_URL;
  const apiKey = process.env.AGGREGATES_API_KEY;
  if (!endpointUrl || !apiKey) return null;

  const snapshot = await requestSnapshot(slug, endpointUrl, apiKey);
  if (snapshot) cache.set(slug, snapshot);
  return snapshot;
}
