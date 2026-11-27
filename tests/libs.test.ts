import { describe, expect, it } from 'vitest';
import { buildTendersSaUrl } from '../src/lib/tendersSa';
import { getChecklist } from '../src/lib/rfpChecklist';

describe('Tenders SA URL builder', () => {
  it('uses the www host and appends attribution', () => {
    const url = new URL(buildTendersSaUrl('/sa-tenders', 'hero', 'primary'));
    expect(url.origin).toBe('https://www.tenders-sa.org');
    expect(url.pathname).toBe('/sa-tenders');
    expect(url.searchParams.get('utm_source')).toBe('aitenderssa');
    expect(url.searchParams.get('utm_medium')).toBe('microsite');
    expect(url.searchParams.get('utm_campaign')).toBe('hero');
    expect(url.searchParams.get('utm_content')).toBe('primary');
  });

  it('rejects paths outside the allowlist', () => {
    expect(() => buildTendersSaUrl('/not-verified', 'hero')).toThrow(/Unverified/);
  });

  it('rejects relative paths without a leading slash', () => {
    expect(() => buildTendersSaUrl('sa-tenders', 'hero')).toThrow(/must start/);
  });
});

describe('returnable documents checklist', () => {
  it('adds CIDB items only to construction checklists', () => {
    const construction = getChecklist('construction-cidb').flatMap((group) => group.items).join(' ');
    const municipal = getChecklist('municipal-rfq').flatMap((group) => group.items).join(' ');

    expect(construction).toContain('CIDB registration certificate');
    expect(municipal).not.toContain('CIDB registration certificate');
  });
});
