export const AUTHOR_NAME = '';
export const REVIEWER_NAME = '';
export const REVIEWED_DATE = '2026-11-27';

export const EDITORIAL = {
  authorName: AUTHOR_NAME,
  reviewerName: REVIEWER_NAME,
  reviewedDate: REVIEWED_DATE,
} as const;

export function formatEditorialDate(isoDate: string): string {
  const date = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return isoDate;

  return new Intl.DateTimeFormat('en-ZA', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}
