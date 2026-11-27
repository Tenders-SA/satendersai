import { describe, expect, it } from 'vitest';
import {
  calculatePreferencePoints,
  calculatePricePoints,
  getPreferenceRegime,
  preferencePointsApply,
} from '../src/lib/preferencePoints';

describe('preference points calculator', () => {
  it('applies 80/20 up to R50 million and 90/10 above it', () => {
    expect(getPreferenceRegime(50_000_000)).toBe('80/20');
    expect(getPreferenceRegime(50_000_001)).toBe('90/10');
  });

  it('calculates the standard 80/20 price points example', () => {
    expect(calculatePricePoints(1_100_000, 1_000_000, '80/20')).toBe(72);
  });

  it('calculates the standard 90/10 price points example', () => {
    expect(calculatePricePoints(1_100_000, 1_000_000, '90/10')).toBe(81);
  });

  it('clamps price points between zero and the regime maximum', () => {
    expect(calculatePricePoints(3_000_000, 1_000_000, '80/20')).toBe(0);
    expect(calculatePricePoints(500_000, 1_000_000, '80/20')).toBe(80);
  });

  it('clamps claimed preference points to the regime maximum', () => {
    const result = calculatePreferencePoints({
      bidPrice: 1_100_000,
      lowestAcceptableBid: 1_000_000,
      tenderValue: 40_000_000,
      claimedPreferencePoints: 99,
    });

    expect(result.claimedPreferencePoints).toBe(20);
    expect(result.total).toBe(92);
  });

  it('flags tenders below R30,000 as outside the normal preference regime', () => {
    expect(preferencePointsApply(29_999)).toBe(false);
    expect(preferencePointsApply(30_000)).toBe(true);
  });
});
