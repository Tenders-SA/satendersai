import { describe, expect, it } from 'vitest';
import {
  evaluateProvinceQuality,
  provinceParagraphs,
  type ProvinceQualityContent,
} from '../src/lib/provinceQuality';

function longText(word: string, count = 720): string {
  return Array.from({ length: count }, () => word).join(' ');
}

const baseContent: ProvinceQualityContent = {
  title: 'How to Win Tenders in Gauteng',
  description: 'A practical guide to Gauteng procurement.',
  buyerLandscape: longText('buyer', 200),
  localRealities: longText('local', 180),
  howToBid: [longText('step', 80), longText('step', 80), longText('step', 80), longText('step', 80), longText('step', 80)],
  faq: [
    { question: 'Question one?', answer: longText('answer', 60) },
    { question: 'Question two?', answer: longText('answer', 60) },
    { question: 'Question three?', answer: longText('answer', 60) },
    { question: 'Question four?', answer: longText('answer', 60) },
  ],
  dataPoints: ['Point one', 'Point two', 'Point three'],
  needsHumanInput: [],
  reviewed: true,
  reviewedBy: 'Reviewer Name',
  reviewedDate: '2026-11-27',
  indexable: true,
};

describe('province quality gate', () => {
  it('passes a fully reviewed, sourced, unique page', () => {
    const result = evaluateProvinceQuality({ ...baseContent, snapshot: null, sharedParagraphs: [] });
    expect(result.indexable).toBe(true);
    expect(result.wordCount).toBeGreaterThanOrEqual(700);
    expect(result.dataPointCount).toBe(3);
  });

  it('fails when NEEDS_HUMAN_INPUT markers remain', () => {
    const result = evaluateProvinceQuality({
      ...baseContent,
      localRealities: 'NEEDS_HUMAN_INPUT: local vendor database details.',
      needsHumanInput: ['Confirm local vendor database details.'],
      snapshot: null,
      sharedParagraphs: [],
    });
    expect(result.indexable).toBe(false);
    expect(result.reasons.join(' ')).toContain('NEEDS_HUMAN_INPUT');
  });

  it('fails without a named reviewer and date', () => {
    const result = evaluateProvinceQuality({
      ...baseContent,
      reviewed: false,
      reviewedBy: '',
      reviewedDate: '',
      snapshot: null,
      sharedParagraphs: [],
    });
    expect(result.indexable).toBe(false);
    expect(result.reasons.join(' ')).toContain('reviewer');
  });

  it('fails when fewer than three province data points exist', () => {
    const result = evaluateProvinceQuality({
      ...baseContent,
      dataPoints: [],
      snapshot: null,
      sharedParagraphs: [],
    });
    expect(result.indexable).toBe(false);
    expect(result.dataPointCount).toBe(0);
  });

  it('counts a dated snapshot as three province data points', () => {
    const result = evaluateProvinceQuality({
      ...baseContent,
      dataPoints: [],
      snapshot: {
        asOf: '2026-11-27',
        activeTenders: 602,
        topCategories: [],
        awardValue: { currency: 'ZAR', p25: 1, median: 2, p75: 3, sampleSize: 4 },
        definitions: 'Test snapshot',
      },
      sharedParagraphs: [],
    });
    expect(result.dataPointCount).toBe(3);
  });

  it('fails when a paragraph is shared with another province', () => {
    const shared = provinceParagraphs(baseContent)[0];
    const result = evaluateProvinceQuality({
      ...baseContent,
      snapshot: null,
      sharedParagraphs: [shared],
    });
    expect(result.indexable).toBe(false);
    expect(result.reasons.join(' ')).toContain('shared');
  });
});
