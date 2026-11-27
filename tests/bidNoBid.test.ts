import { describe, expect, it } from 'vitest';
import { BID_NO_BID_QUESTIONS, scoreBidNoBid } from '../src/lib/bidNoBid';

function answers(value: number): Record<string, number> {
  return Object.fromEntries(BID_NO_BID_QUESTIONS.map((question) => [question.id, value]));
}

describe('bid or no-bid scorecard', () => {
  it('returns Go at 70 percent or more', () => {
    const result = scoreBidNoBid(answers(4), false);
    expect(result.percentage).toBe(80);
    expect(result.verdict).toBe('Go');
  });

  it('returns Conditional between 45 and 69 percent', () => {
    const result = scoreBidNoBid(answers(3), false);
    expect(result.percentage).toBe(60);
    expect(result.verdict).toBe('Conditional');
  });

  it('returns No-go below 45 percent', () => {
    const result = scoreBidNoBid(answers(2), false);
    expect(result.percentage).toBe(40);
    expect(result.verdict).toBe('No-go');
  });

  it('applies the hard stop even when the score is high', () => {
    const result = scoreBidNoBid(answers(5), true);
    expect(result.percentage).toBe(100);
    expect(result.verdict).toBe('No-go');
    expect(result.hardStop).toBe(true);
  });

  it('gives compliance gaps and time to prepare double weight', () => {
    const compliance = BID_NO_BID_QUESTIONS.find((question) => question.id === 'compliance');
    const time = BID_NO_BID_QUESTIONS.find((question) => question.id === 'time');
    const fit = BID_NO_BID_QUESTIONS.find((question) => question.id === 'fit');

    expect(compliance?.weight).toBe(2);
    expect(time?.weight).toBe(2);
    expect(fit?.weight).toBe(1);
  });

  it('reports the two weakest areas with next actions', () => {
    const input = answers(4);
    input.fit = 1;
    input.margin = 1;
    const result = scoreBidNoBid(input, false);
    expect(result.weakest).toHaveLength(2);
    expect(result.weakest.map((area) => area.question.id)).toEqual(['fit', 'margin']);
    expect(result.weakest[0].question.nextAction.length).toBeGreaterThan(0);
  });

  it('rejects missing or out-of-range answers', () => {
    expect(() => scoreBidNoBid({ fit: 5 }, false)).toThrow();
    expect(() => scoreBidNoBid(answers(0), false)).toThrow();
    expect(() => scoreBidNoBid(answers(6), false)).toThrow();
  });
});
