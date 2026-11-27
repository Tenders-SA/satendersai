import allowlistJson from './tenders-sa-allowlist.json';

export const TENDERS_SA_ALLOWLIST: ReadonlySet<string> = new Set(allowlistJson);

export function isAllowedTendersSaPath(path: string): boolean {
  return TENDERS_SA_ALLOWLIST.has(path);
}
