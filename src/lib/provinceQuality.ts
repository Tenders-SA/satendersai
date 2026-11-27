import type { ProvinceSnapshot } from './provinceSnapshot';

export interface ProvinceQualityContent {
  title: string;
  description: string;
  buyerLandscape: string;
  localRealities: string;
  howToBid: string[];
  faq: Array<{ question: string; answer: string }>;
  dataPoints: string[];
  needsHumanInput: string[];
  reviewed: boolean;
  reviewedBy: string;
  reviewedDate: string;
  indexable: boolean;
}

export interface ProvinceQualityInput extends ProvinceQualityContent {
  snapshot: ProvinceSnapshot | null;
  sharedParagraphs: string[];
}

export interface ProvinceQualityResult {
  indexable: boolean;
  reasons: string[];
  wordCount: number;
  dataPointCount: number;
}

function countWords(text: string): number {
  return (text.match(/[\p{L}\p{N}][\p{L}\p{N}'-]*/gu) ?? []).length;
}

function normaliseParagraph(value: string): string {
  return value.replace(/\s+/g, ' ').trim().toLowerCase();
}

export function provinceParagraphs(content: ProvinceQualityContent): string[] {
  return [
    content.buyerLandscape,
    content.localRealities,
    ...content.howToBid,
    ...content.faq.flatMap((faq) => [faq.question, faq.answer]),
  ]
    .flatMap((value) => value.split(/\n{2,}/))
    .map(normaliseParagraph)
    .filter((value) => value.length >= 80);
}

export function evaluateProvinceQuality(input: ProvinceQualityInput): ProvinceQualityResult {
  const text = [
    input.title,
    input.description,
    input.buyerLandscape,
    input.localRealities,
    ...input.howToBid,
    ...input.faq.flatMap((faq) => [faq.question, faq.answer]),
  ].join(' ');

  const wordCount = countWords(text);
  const dataPointCount =
    (input.snapshot ? 3 : 0) +
    input.dataPoints.filter((point) => point.trim() && !point.includes('NEEDS_HUMAN_INPUT')).length;
  const hasMarkers =
    text.includes('NEEDS_HUMAN_INPUT') || input.needsHumanInput.length > 0 || input.localRealities.includes('NEEDS_HUMAN_INPUT');
  const reviewed =
    input.reviewed && input.reviewedBy.trim() !== '' && input.reviewedDate.trim() !== '';
  const reasons: string[] = [];

  if (wordCount < 700) reasons.push(`Only ${wordCount} words; need at least 700.`);
  if (dataPointCount < 3) reasons.push(`Only ${dataPointCount} province data points; need at least 3.`);
  if (hasMarkers) reasons.push('NEEDS_HUMAN_INPUT markers remain.');
  if (!reviewed) reasons.push('Missing a named reviewer and review date.');
  if (!input.indexable) reasons.push('Frontmatter indexable is false.');
  if (input.sharedParagraphs.length > 0) {
    reasons.push(`${input.sharedParagraphs.length} paragraph(s) are shared with another province page.`);
  }

  return {
    indexable: reasons.length === 0,
    reasons,
    wordCount,
    dataPointCount,
  };
}
