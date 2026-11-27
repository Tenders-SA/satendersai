export interface BidQuestion {
  id: string;
  prompt: string;
  help: string;
  weight: number;
  nextAction: string;
}

export type BidVerdict = 'Go' | 'Conditional' | 'No-go';

export interface BidWeakArea {
  question: BidQuestion;
  score: number;
  weightedScore: number;
}

export interface BidNoBidResult {
  percentage: number;
  verdict: BidVerdict;
  hardStop: boolean;
  weakest: BidWeakArea[];
}

export const BID_NO_BID_QUESTIONS: BidQuestion[] = [
  {
    id: 'fit',
    prompt: 'How closely does the work match your core business?',
    help: 'Score 5 when the scope is work you already deliver well, and 1 when it is a stretch.',
    weight: 1,
    nextAction: 'List the parts of the scope you can prove with recent references, and price the rest as a specialist subcontract.',
  },
  {
    id: 'compliance',
    prompt: 'Can you close the compliance gaps before the closing date?',
    help: 'Score 5 when the documents are already current, and 1 when a blocking gap remains.',
    weight: 2,
    nextAction: 'Run the readiness checker and fix the blocking documents before you spend time on the proposal.',
  },
  {
    id: 'capacity',
    prompt: 'Do you have the delivery capacity if you win?',
    help: 'Consider staff, equipment, site availability, and existing commitments.',
    weight: 1,
    nextAction: 'Map the delivery timeline against your current commitments and identify the first capacity constraint.',
  },
  {
    id: 'financial',
    prompt: 'Can you carry the financial security the tender requires?',
    help: 'Think about bid bonds, guarantees, cash flow, and payment terms.',
    weight: 1,
    nextAction: 'Confirm the bond or guarantee value and ask your bank or insurer what it would take to issue it.',
  },
  {
    id: 'competition',
    prompt: 'How strong is your position against likely competitors?',
    help: 'Score 5 when you have a clear differentiator, and 1 when you are one of many identical bidders.',
    weight: 1,
    nextAction: 'Name the two strongest alternatives a buyer could choose and write down why your offer beats them.',
  },
  {
    id: 'margin',
    prompt: 'Can you price the work at a sustainable margin?',
    help: 'A low price that loses money is not a win. Consider the full cost of delivery.',
    weight: 1,
    nextAction: 'Rebuild the price from delivery costs and identify the line items that make the margin fragile.',
  },
  {
    id: 'relationship',
    prompt: 'Do you understand the buyer and the evaluation panel?',
    help: 'Consider prior work, site knowledge, references, and access to the right contact.',
    weight: 1,
    nextAction: 'Check the buyer history and the evaluation criteria, and look for a reference that matches the scope.',
  },
  {
    id: 'time',
    prompt: 'How much time do you have to prepare a strong bid?',
    help: 'Score 5 when the pack is complete and the team is available, and 1 when the deadline is already tight.',
    weight: 2,
    nextAction: 'Build a day-by-day plan to the closing date and cut scope that cannot be completed properly.',
  },
];

function roundToWhole(value: number): number {
  return Math.round(value);
}

export function scoreBidNoBid(
  answers: Record<string, number>,
  hasBlockingComplianceGap: boolean,
): BidNoBidResult {
  for (const question of BID_NO_BID_QUESTIONS) {
    const value = answers[question.id];
    if (!Number.isInteger(value) || value < 1 || value > 5) {
      throw new Error(`Answer for ${question.id} must be a whole number from 1 to 5.`);
    }
  }

  const totalWeight = BID_NO_BID_QUESTIONS.reduce((total, question) => total + question.weight, 0);
  const weightedScore = BID_NO_BID_QUESTIONS.reduce(
    (total, question) => total + answers[question.id] * question.weight,
    0,
  );
  const percentage = roundToWhole((weightedScore / (totalWeight * 5)) * 100);

  let verdict: BidVerdict;
  if (hasBlockingComplianceGap) {
    verdict = 'No-go';
  } else if (percentage >= 70) {
    verdict = 'Go';
  } else if (percentage >= 45) {
    verdict = 'Conditional';
  } else {
    verdict = 'No-go';
  }

  const weakest = BID_NO_BID_QUESTIONS.map((question) => ({
    question,
    score: answers[question.id],
    weightedScore: answers[question.id] * question.weight,
  }))
    .sort((left, right) => left.weightedScore - right.weightedScore)
    .slice(0, 2);

  return { percentage, verdict, hardStop: hasBlockingComplianceGap, weakest };
}
