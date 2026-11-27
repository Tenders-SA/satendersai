export type PreferenceRegime = '80/20' | '90/10';

export const PREFERENCE_THRESHOLD = 50_000_000;
export const MINIMUM_PREFERENCE_VALUE = 30_000;

export function getPreferenceRegime(tenderValue: number): PreferenceRegime {
  return tenderValue > PREFERENCE_THRESHOLD ? '90/10' : '80/20';
}

export function preferencePointsApply(tenderValue: number): boolean {
  return tenderValue >= MINIMUM_PREFERENCE_VALUE;
}

export function pricePointsMaximum(regime: PreferenceRegime): number {
  return regime === '90/10' ? 90 : 80;
}

export function preferencePointsMaximum(regime: PreferenceRegime): number {
  return regime === '90/10' ? 10 : 20;
}

function clamp(value: number, minimum: number, maximum: number): number {
  return Math.min(Math.max(value, minimum), maximum);
}

function roundToTwo(value: number): number {
  return Math.round(value * 100) / 100;
}

export function calculatePricePoints(
  bidPrice: number,
  lowestAcceptableBid: number,
  regime: PreferenceRegime,
): number {
  if (!Number.isFinite(bidPrice) || !Number.isFinite(lowestAcceptableBid)) {
    throw new Error('Bid price and lowest acceptable bid must be valid numbers.');
  }

  if (lowestAcceptableBid <= 0) {
    throw new Error('Lowest acceptable bid must be greater than zero.');
  }

  if (bidPrice < 0) {
    throw new Error('Bid price cannot be negative.');
  }

  const maximum = pricePointsMaximum(regime);
  const points = maximum * (1 - (bidPrice - lowestAcceptableBid) / lowestAcceptableBid);

  return roundToTwo(clamp(points, 0, maximum));
}

export interface PreferenceCalculation {
  regime: PreferenceRegime;
  applies: boolean;
  pricePoints: number;
  claimedPreferencePoints: number;
  total: number;
  pricePointsCap: number;
  preferencePointsCap: number;
}

export interface PreferenceInput {
  bidPrice: number;
  lowestAcceptableBid: number;
  tenderValue: number;
  claimedPreferencePoints: number;
}

export function calculatePreferencePoints(input: PreferenceInput): PreferenceCalculation {
  const { bidPrice, lowestAcceptableBid, tenderValue, claimedPreferencePoints } = input;

  if (!Number.isFinite(tenderValue) || tenderValue < 0) {
    throw new Error('Tender value must be a valid number.');
  }

  const regime = getPreferenceRegime(tenderValue);
  const pricePointsCap = pricePointsMaximum(regime);
  const preferencePointsCap = preferencePointsMaximum(regime);
  const pricePoints = calculatePricePoints(bidPrice, lowestAcceptableBid, regime);
  const claimed = roundToTwo(clamp(claimedPreferencePoints, 0, preferencePointsCap));

  return {
    regime,
    applies: preferencePointsApply(tenderValue),
    pricePoints,
    claimedPreferencePoints: claimed,
    total: roundToTwo(pricePoints + claimed),
    pricePointsCap,
    preferencePointsCap,
  };
}
