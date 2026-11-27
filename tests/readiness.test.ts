import { describe, expect, it } from 'vitest';
import {
  getApplicableComplianceItems,
  recommendedSbdForms,
  scoreReadiness,
  type ComplianceKey,
} from '../src/lib/readiness';

const allChecks: Record<ComplianceKey, boolean> = {
  cipc: true,
  csd: true,
  tax: true,
  bbbee: true,
  coida: true,
  cidb: true,
};

describe('readiness scoring', () => {
  it('scores a fully compliant construction bidder at 100', () => {
    const result = scoreReadiness('construction', allChecks);
    expect(result.score).toBe(100);
    expect(result.missing).toHaveLength(0);
  });

  it('excludes CIDB for non-construction sectors', () => {
    const items = getApplicableComplianceItems('it');
    expect(items.map((item) => item.key)).not.toContain('cidb');
    expect(items).toHaveLength(5);
  });

  it('scores missing items and reports them', () => {
    const result = scoreReadiness('supply', { cipc: true, csd: true, tax: true, bbbee: false, coida: false });
    expect(result.score).toBe(67);
    expect(result.missing.map((item) => item.key)).toEqual(['bbbee', 'coida']);
  });

  it('returns a score of zero when nothing is checked', () => {
    expect(scoreReadiness('professional', {}).score).toBe(0);
  });
});

describe('SBD recommendations', () => {
  it('adds the preference claim form above the RFQ threshold', () => {
    const forms = recommendedSbdForms('30k-1m', 'supply').map((form) => form.code);
    expect(forms).toContain('SBD 6.1');
  });

  it('adds SBD 8 for larger or construction bids', () => {
    expect(recommendedSbdForms('1m-50m', 'supply').map((form) => form.code)).toContain('SBD 8');
    expect(recommendedSbdForms('under-30k', 'construction').map((form) => form.code)).toContain('SBD 8');
  });
});
