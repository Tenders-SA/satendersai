import { describe, expect, it } from 'vitest';
import mockSnapshot from '../src/lib/__fixtures__/provinceSnapshot.mock.json';
import { formatSnapshotDate, isProvinceSnapshot } from '../src/lib/provinceSnapshot';

describe('province snapshot validation', () => {
  it('accepts the mock fixture', () => {
    expect(isProvinceSnapshot(mockSnapshot)).toBe(true);
  });

  it('rejects a missing asOf date', () => {
    const withoutDate: Record<string, unknown> = { ...mockSnapshot };
    delete withoutDate.asOf;
    expect(isProvinceSnapshot(withoutDate)).toBe(false);
  });

  it('rejects more than five categories', () => {
    const invalid = {
      ...mockSnapshot,
      topCategories: Array.from({ length: 6 }, (_, index) => ({ name: `Category ${index}`, count: index })),
    };
    expect(isProvinceSnapshot(invalid)).toBe(false);
  });

  it('rejects a non-ZAR currency', () => {
    expect(
      isProvinceSnapshot({
        ...mockSnapshot,
        awardValue: { ...mockSnapshot.awardValue, currency: 'USD' },
      }),
    ).toBe(false);
  });

  it('formats an ISO date for display', () => {
    expect(formatSnapshotDate('2026-11-27')).toBe('27 November 2026');
  });
});
