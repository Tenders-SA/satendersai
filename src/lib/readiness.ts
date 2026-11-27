export type Sector = 'construction' | 'it' | 'supply' | 'professional';
export type EntityType = 'pty' | 'sole' | 'jv';
export type ValueTier = 'under-30k' | '30k-1m' | '1m-50m' | 'above-50m';
export type ComplianceKey = 'cipc' | 'csd' | 'tax' | 'bbbee' | 'coida' | 'cidb';

export interface ComplianceItem {
  key: ComplianceKey;
  label: string;
  help: string;
  weight: number;
  sectors?: Sector[];
}

export interface SbdForm {
  code: string;
  purpose: string;
}

export const SECTOR_LABELS: Record<Sector, string> = {
  construction: 'Construction and civil works',
  it: 'IT and telecoms',
  supply: 'General supply and delivery',
  professional: 'Professional services',
};

export const ENTITY_LABELS: Record<EntityType, string> = {
  pty: 'Private company (Pty Ltd)',
  sole: 'Sole proprietor',
  jv: 'Joint venture or consortium',
};

export const VALUE_TIER_LABELS: Record<ValueTier, string> = {
  'under-30k': 'Under R30,000 (RFQ)',
  '30k-1m': 'R30,000 to R1 million',
  '1m-50m': 'R1 million to R50 million',
  'above-50m': 'Above R50 million',
};

export const COMPLIANCE_ITEMS: ComplianceItem[] = [
  {
    key: 'cipc',
    label: 'CIPC registration active and annual returns up to date',
    help: 'Fetch a current CIPC company disclosure or sole-proprietor details before you submit.',
    weight: 20,
  },
  {
    key: 'csd',
    label: 'CSD registration and supplier number report verified',
    help: 'Download the Central Supplier Database report. Buyers often reject stale supplier numbers.',
    weight: 20,
  },
  {
    key: 'tax',
    label: 'SARS tax compliance status PIN valid',
    help: 'Confirm the TCS PIN is active and that the buyer can verify it on the SARS system.',
    weight: 20,
  },
  {
    key: 'bbbee',
    label: 'B-BBEE sworn affidavit or SANAS certificate valid',
    help: 'Check the expiry date and that the certificate matches the bidding entity.',
    weight: 15,
  },
  {
    key: 'coida',
    label: 'COIDA letter of good standing valid',
    help: 'Request a current letter of good standing from the Compensation Fund.',
    weight: 15,
  },
  {
    key: 'cidb',
    label: 'CIDB grading active for the class of work',
    help: 'Confirm the grading, class of work and expiry date cover the tender you want.',
    weight: 10,
    sectors: ['construction'],
  },
];

export function getApplicableComplianceItems(sector: Sector): ComplianceItem[] {
  return COMPLIANCE_ITEMS.filter((item) => !item.sectors || item.sectors.includes(sector));
}

export interface ReadinessResult {
  score: number;
  applicable: ComplianceItem[];
  met: ComplianceItem[];
  missing: ComplianceItem[];
}

export function scoreReadiness(sector: Sector, checks: Partial<Record<ComplianceKey, boolean>>): ReadinessResult {
  const applicable = getApplicableComplianceItems(sector);
  const totalWeight = applicable.reduce((total, item) => total + item.weight, 0);
  const metWeight = applicable
    .filter((item) => checks[item.key] === true)
    .reduce((total, item) => total + item.weight, 0);

  return {
    score: totalWeight === 0 ? 0 : Math.round((metWeight / totalWeight) * 100),
    applicable,
    met: applicable.filter((item) => checks[item.key] === true),
    missing: applicable.filter((item) => checks[item.key] !== true),
  };
}

export function recommendedSbdForms(tier: ValueTier, sector: Sector): SbdForm[] {
  const forms: SbdForm[] = [
    { code: 'SBD 1', purpose: 'Invitation to bid and tax compliance declaration' },
    { code: 'SBD 4', purpose: 'Declaration of interest' },
    { code: 'SBD 9', purpose: 'Certificate of independent bid determination' },
  ];

  if (tier !== 'under-30k') {
    forms.push({ code: 'SBD 6.1', purpose: 'Preference points claim' });
  }

  if (tier === '1m-50m' || tier === 'above-50m' || sector === 'construction') {
    forms.push({ code: 'SBD 8', purpose: "Declaration of bidder's past supply chain management practices" });
  }

  return forms;
}
