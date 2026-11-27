import { useMemo, useState } from 'react';
import { BID_NO_BID_QUESTIONS, scoreBidNoBid } from '../lib/bidNoBid';
import { CAMPAIGN } from '../lib/site';
import { buildTendersSaUrl } from '../lib/tendersSa';

const labelClass = 'text-sm font-medium text-ink';
const selectClass =
  'mt-2 w-full rounded-lg border border-line bg-white px-3 py-2 text-sm text-ink focus:border-brand focus:outline-none';

const SCORE_LABELS: Record<number, string> = {
  1: '1 - Very weak',
  2: '2 - Weak',
  3: '3 - Neutral',
  4: '4 - Strong',
  5: '5 - Very strong',
};

const initialAnswers = Object.fromEntries(
  BID_NO_BID_QUESTIONS.map((question) => [question.id, 3]),
) as Record<string, number>;

function verdictTone(verdict: string): string {
  if (verdict === 'Go') return 'text-brand';
  if (verdict === 'Conditional') return 'text-amber-600';
  return 'text-red-700';
}

export default function BidNoBidScorecard() {
  const [answers, setAnswers] = useState<Record<string, number>>(initialAnswers);
  const [blockingGap, setBlockingGap] = useState(false);

  const result = useMemo(() => scoreBidNoBid(answers, blockingGap), [answers, blockingGap]);

  function setAnswer(id: string, value: number) {
    setAnswers((current) => ({ ...current, [id]: value }));
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.15fr_1fr]">
      <form className="no-print space-y-4" aria-label="Bid or no-bid inputs">
        {BID_NO_BID_QUESTIONS.map((question) => (
          <div key={question.id} className="rounded-2xl border border-line bg-white p-4 sm:p-5">
            <label className={labelClass} htmlFor={`bid-${question.id}`}>
              {question.prompt}
            </label>
            <p className="mt-1 text-xs text-muted">{question.help}</p>
            <select
              id={`bid-${question.id}`}
              className={selectClass}
              value={answers[question.id]}
              onChange={(event) => setAnswer(question.id, Number(event.target.value))}
            >
              {[1, 2, 3, 4, 5].map((value) => (
                <option key={value} value={value}>
                  {SCORE_LABELS[value]}
                </option>
              ))}
            </select>
          </div>
        ))}

        <div className="rounded-2xl border border-amber-300 bg-amber-50 p-4 sm:p-5">
          <div className="flex items-start gap-3">
            <input
              id="bid-blocking-gap"
              type="checkbox"
              className="mt-1 h-4 w-4 shrink-0 accent-brand"
              checked={blockingGap}
              onChange={(event) => setBlockingGap(event.target.checked)}
            />
            <div>
              <label htmlFor="bid-blocking-gap" className="text-sm font-semibold text-amber-900">
                A blocking compliance gap cannot be closed before the closing date
              </label>
              <p className="mt-1 text-xs text-amber-900">
                This is a hard stop. The result will be No-go regardless of the score.
              </p>
            </div>
          </div>
        </div>
      </form>

      <section className="space-y-5" aria-live="polite">
        <div className="rounded-2xl border border-line bg-white p-5 sm:p-6">
          <p className="text-sm font-medium text-muted">Bid or no-bid summary</p>
          <div className="mt-2 flex flex-wrap items-baseline gap-3">
            <p className={`text-4xl font-bold tracking-tight ${verdictTone(result.verdict)}`}>{result.verdict}</p>
            <p className="text-sm text-muted">{result.percentage}% weighted score</p>
          </div>

          {result.hardStop && (
            <p className="mt-3 rounded-lg border border-red-300 bg-red-50 p-3 text-xs text-red-800">
              Hard stop applied: a blocking compliance gap cannot be closed before the closing date.
            </p>
          )}

          <div className="mt-4 space-y-3">
            {result.weakest.map((area) => (
              <div key={area.question.id} className="rounded-lg bg-surface p-3">
                <p className="text-sm font-semibold text-ink">{area.question.prompt}</p>
                <p className="mt-1 text-xs text-muted">Score: {area.score} of 5</p>
                <p className="mt-1 text-sm text-muted">{area.question.nextAction}</p>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="no-print mt-4 rounded-full border border-line px-4 py-2 text-sm font-semibold text-ink hover:bg-surface"
          >
            Print summary
          </button>
        </div>

        <div className="no-print rounded-2xl border border-line bg-brand-soft/60 p-5 sm:p-6">
          <p className="text-sm text-muted">
            A Go result is a prompt to prepare, not a prediction that you will win. Use the weakest areas above as the
            first actions.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <a
              href={buildTendersSaUrl('/tender-radar', CAMPAIGN.bidNoBid, 'bid_no_bid_radar')}
              className="inline-flex items-center justify-center rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark"
            >
              Set up tender alerts
            </a>
            <a
              href={buildTendersSaUrl('/sa-tenders/free-tenders', CAMPAIGN.bidNoBid, 'bid_no_bid_free_tenders')}
              className="inline-flex items-center justify-center rounded-full border border-brand px-5 py-2.5 text-sm font-semibold text-brand hover:bg-brand-soft"
            >
              Browse free tenders
            </a>
            <a
              href={buildTendersSaUrl('/register', CAMPAIGN.bidNoBid, 'bid_no_bid_register')}
              className="inline-flex items-center justify-center rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-ink hover:bg-surface"
            >
              Create a free account
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
