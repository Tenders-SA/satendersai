import { useMemo, useState } from 'react';
import { calculatePreferencePoints, type PreferenceCalculation } from '../lib/preferencePoints';
import { CAMPAIGN } from '../lib/site';
import { buildTendersSaUrl } from '../lib/tendersSa';

const inputClass =
  'mt-1 w-full rounded-lg border border-line bg-white px-3 py-2 text-sm text-ink focus:border-brand focus:outline-none';
const labelClass = 'text-sm font-medium text-ink';

export default function PreferencePointsCalculator() {
  const [bidPrice, setBidPrice] = useState('1100000');
  const [lowestAcceptableBid, setLowestAcceptableBid] = useState('1000000');
  const [tenderValue, setTenderValue] = useState('40000000');
  const [claimedPoints, setClaimedPoints] = useState('12');

  const { result, error } = useMemo<{ result: PreferenceCalculation | null; error: string | null }>(() => {
    const values = [bidPrice, lowestAcceptableBid, tenderValue, claimedPoints];
    if (values.some((value) => value.trim() === '')) {
      return { result: null, error: 'Enter all four values to calculate the points.' };
    }

    try {
      return {
        result: calculatePreferencePoints({
          bidPrice: Number(bidPrice),
          lowestAcceptableBid: Number(lowestAcceptableBid),
          tenderValue: Number(tenderValue),
          claimedPreferencePoints: Number(claimedPoints),
        }),
        error: null,
      };
    } catch (calculationError) {
      return {
        result: null,
        error: calculationError instanceof Error ? calculationError.message : 'Check the values and try again.',
      };
    }
  }, [bidPrice, lowestAcceptableBid, tenderValue, claimedPoints]);

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
      <form className="space-y-4 rounded-2xl border border-line bg-white p-5 sm:p-6" aria-label="Preference points inputs">
        <div>
          <label className={labelClass} htmlFor="points-bid-price">
            Your bid price (rand)
          </label>
          <input
            id="points-bid-price"
            className={inputClass}
            type="number"
            min="0"
            step="0.01"
            inputMode="decimal"
            value={bidPrice}
            onChange={(event) => setBidPrice(event.target.value)}
          />
        </div>

        <div>
          <label className={labelClass} htmlFor="points-lowest">
            Lowest acceptable bid price (rand)
          </label>
          <input
            id="points-lowest"
            className={inputClass}
            type="number"
            min="1"
            step="0.01"
            inputMode="decimal"
            value={lowestAcceptableBid}
            onChange={(event) => setLowestAcceptableBid(event.target.value)}
          />
        </div>

        <div>
          <label className={labelClass} htmlFor="points-tender-value">
            Estimated tender value (rand)
          </label>
          <input
            id="points-tender-value"
            className={inputClass}
            type="number"
            min="0"
            step="1"
            inputMode="numeric"
            value={tenderValue}
            onChange={(event) => setTenderValue(event.target.value)}
          />
          <p className="mt-1 text-xs text-muted">
            80/20 applies up to R50 million. 90/10 applies above R50 million. Preference points generally start at
            R30,000.
          </p>
        </div>

        <div>
          <label className={labelClass} htmlFor="points-claimed">
            Specific goals points claimed
          </label>
          <input
            id="points-claimed"
            className={inputClass}
            type="number"
            min="0"
            step="0.01"
            inputMode="decimal"
            value={claimedPoints}
            onChange={(event) => setClaimedPoints(event.target.value)}
          />
          <p className="mt-1 text-xs text-muted">
            Claimed points are capped at 20 for 80/20 tenders and at 10 for 90/10 tenders.
          </p>
        </div>
      </form>

      <section className="space-y-5" aria-live="polite">
        <div className="rounded-2xl border border-line bg-white p-5 sm:p-6">
          <p className="text-sm font-medium text-muted">Calculated points</p>

          {error && <p className="mt-3 rounded-lg bg-red-50 p-3 text-sm text-red-800">{error}</p>}

          {result && (
            <>
              <div className="mt-3 flex items-baseline gap-3">
                <p className="text-5xl font-bold tracking-tight text-brand">{result.total}</p>
                <p className="text-sm text-muted">out of 100</p>
              </div>

              <dl className="mt-5 space-y-3 text-sm">
                <div className="flex items-center justify-between gap-4 rounded-lg bg-surface p-3">
                  <dt className="text-muted">Regime</dt>
                  <dd className="font-semibold text-ink">{result.regime}</dd>
                </div>
                <div className="flex items-center justify-between gap-4 rounded-lg bg-surface p-3">
                  <dt className="text-muted">Price points</dt>
                  <dd className="font-semibold text-ink">
                    {result.pricePoints} / {result.pricePointsCap}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 rounded-lg bg-surface p-3">
                  <dt className="text-muted">Preference points claimed</dt>
                  <dd className="font-semibold text-ink">
                    {result.claimedPreferencePoints} / {result.preferencePointsCap}
                  </dd>
                </div>
              </dl>

              {!result.applies && (
                <p className="mt-4 rounded-lg border border-amber-300 bg-amber-50 p-3 text-xs text-amber-900">
                  This tender value is below R30,000. Preference points usually do not apply in that band. Confirm the
                  tender rules before relying on this result.
                </p>
              )}
            </>
          )}
        </div>

        <div className="rounded-2xl border border-line bg-white p-5 sm:p-6">
          <h2 className="text-lg font-semibold text-ink">Formula used</h2>
          <p className="mt-2 text-sm text-muted">
            Price points are calculated as <span className="font-mono text-ink">Ps = M x (1 - (Pt - Pmin) / Pmin)</span>,
            where <span className="font-mono text-ink">M</span> is 80 for 80/20 and 90 for 90/10. The result is clamped
            between zero and the maximum.
          </p>
          <p className="mt-3 text-sm text-muted">
            Worked example: a bid of R1,100,000 against a lowest acceptable bid of R1,000,000 earns 72 price points under
            80/20 and 81 price points under 90/10.
          </p>
        </div>

        <div className="rounded-2xl border border-amber-300 bg-amber-50 p-5 text-xs text-amber-900 sm:p-6">
          <p className="font-semibold">Check the current regime before you rely on this</p>
          <p className="mt-1">
            Formula and threshold shown as at 27 November 2026. The Public Procurement Act 2024 is being implemented and
            regulations may change. Confirm the applicable preference regime in the tender documents.
          </p>
        </div>

        <div className="rounded-2xl border border-line bg-brand-soft/60 p-5 sm:p-6">
          <p className="text-sm text-muted">
            Create a free Tenders SA account to get AI-matched tender alerts and keep your preferences in one place.
          </p>
          <a
            href={buildTendersSaUrl('/register', CAMPAIGN.toolPoints, 'tool_result_register')}
            className="mt-3 inline-flex items-center justify-center rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark"
          >
            Create a free account
          </a>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <a
            href={buildTendersSaUrl('/legislation/acts/pppfa', CAMPAIGN.toolPoints, 'pppfa_legislation')}
            className="inline-flex items-center justify-center rounded-full border border-brand px-5 py-2.5 text-sm font-semibold text-brand hover:bg-brand-soft"
          >
            Read the PPPFA reference
          </a>
          <a
            href={buildTendersSaUrl('/tools/value-estimator', CAMPAIGN.toolPoints, 'value_estimator')}
            className="inline-flex items-center justify-center rounded-full border border-brand px-5 py-2.5 text-sm font-semibold text-brand hover:bg-brand-soft"
          >
            Estimate tender value
          </a>
        </div>
      </section>
    </div>
  );
}
