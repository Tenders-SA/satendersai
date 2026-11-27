import { useMemo, useState } from 'react';
import {
  ENTITY_LABELS,
  SECTOR_LABELS,
  VALUE_TIER_LABELS,
  getApplicableComplianceItems,
  recommendedSbdForms,
  scoreReadiness,
  type ComplianceKey,
  type EntityType,
  type Sector,
  type ValueTier,
} from '../lib/readiness';
import { CAMPAIGN } from '../lib/site';
import { buildTendersSaUrl } from '../lib/tendersSa';

const inputClass =
  'mt-1 w-full rounded-lg border border-line bg-white px-3 py-2 text-sm text-ink focus:border-brand focus:outline-none';
const labelClass = 'text-sm font-medium text-ink';

const serviceByComplianceKey: Partial<Record<ComplianceKey, { path: string; label: string }>> = {
  cipc: { path: '/services/business-registration', label: 'Company registration help' },
  csd: { path: '/services/csd-registration', label: 'CSD registration help' },
  cidb: { path: '/services/cidb-registration', label: 'CIDB registration help' },
  bbbee: { path: '/services/bee-registration', label: 'B-BBEE registration help' },
};

const sectorNextStep: Record<
  Sector,
  { hubPath: string; label: string; categoryPath?: string; categoryLabel?: string }
> = {
  construction: {
    hubPath: '/construction-tender-readiness',
    label: 'Construction tender readiness guide',
    categoryPath: '/sa-tenders/categories/construction',
    categoryLabel: 'Browse construction tenders',
  },
  it: {
    hubPath: '/ict-tender-readiness',
    label: 'ICT tender readiness guide',
  },
  professional: {
    hubPath: '/professional-services-tender-readiness',
    label: 'Professional services readiness guide',
    categoryPath: '/sa-tenders/categories/services-professional',
    categoryLabel: 'Browse professional services tenders',
  },
  supply: {
    hubPath: '/supply-tenders-readiness',
    label: 'Supply and delivery readiness guide',
  },
};

export default function ReadinessChecker() {
  const [entityType, setEntityType] = useState<EntityType>('pty');
  const [sector, setSector] = useState<Sector>('supply');
  const [tier, setTier] = useState<ValueTier>('30k-1m');
  const [checks, setChecks] = useState<Partial<Record<ComplianceKey, boolean>>>({});

  const applicableItems = useMemo(() => getApplicableComplianceItems(sector), [sector]);
  const result = useMemo(() => scoreReadiness(sector, checks), [sector, checks]);
  const forms = useMemo(() => recommendedSbdForms(tier, sector), [tier, sector]);

  const serviceLinks = result.missing
    .map((item) => serviceByComplianceKey[item.key])
    .filter((link): link is { path: string; label: string } => Boolean(link));

  const scoreTone =
    result.score >= 80 ? 'text-brand' : result.score >= 50 ? 'text-amber-600' : 'text-red-700';

  function toggle(key: ComplianceKey) {
    setChecks((current) => ({ ...current, [key]: !current[key] }));
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
      <form className="space-y-6 rounded-2xl border border-line bg-white p-5 sm:p-6" aria-label="Readiness inputs">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="readiness-entity">
              Entity type
            </label>
            <select
              id="readiness-entity"
              className={inputClass}
              value={entityType}
              onChange={(event) => setEntityType(event.target.value as EntityType)}
            >
              {Object.entries(ENTITY_LABELS).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className={labelClass} htmlFor="readiness-sector">
              Sector
            </label>
            <select
              id="readiness-sector"
              className={inputClass}
              value={sector}
              onChange={(event) => setSector(event.target.value as Sector)}
            >
              {Object.entries(SECTOR_LABELS).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className={labelClass} htmlFor="readiness-tier">
            Target tender value
          </label>
          <select
            id="readiness-tier"
            className={inputClass}
            value={tier}
            onChange={(event) => setTier(event.target.value as ValueTier)}
          >
            {Object.entries(VALUE_TIER_LABELS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>

        <fieldset>
          <legend className="text-sm font-semibold text-ink">Compliance checks</legend>
          <p className="mt-1 text-xs text-muted">
            Tick only what you can evidence with a current document. The check is a guide, not a legal opinion.
          </p>
          <ul className="mt-3 space-y-3">
            {applicableItems.map((item) => (
              <li key={item.key} className="flex gap-3 rounded-xl border border-line p-3">
                <input
                  id={`check-${item.key}`}
                  type="checkbox"
                  className="mt-1 h-4 w-4 shrink-0 accent-brand"
                  checked={Boolean(checks[item.key])}
                  onChange={() => toggle(item.key)}
                />
                <div>
                  <label htmlFor={`check-${item.key}`} className="text-sm font-medium text-ink">
                    {item.label}
                  </label>
                  <p className="mt-0.5 text-xs text-muted">{item.help}</p>
                </div>
              </li>
            ))}
          </ul>
        </fieldset>

        {sector === 'it' && (
          <p className="rounded-xl border border-dashed border-line bg-surface p-3 text-xs text-muted">
            SITA accreditation is not a general bid requirement. Confirm it only where the tender notice asks for it.
          </p>
        )}
      </form>

      <section className="space-y-5" aria-live="polite">
        <div className="rounded-2xl border border-line bg-white p-5 sm:p-6">
          <p className="text-sm font-medium text-muted">Quick readiness score</p>
          <p className={`mt-2 text-5xl font-bold tracking-tight ${scoreTone}`}>{result.score}%</p>
          <p className="mt-2 text-sm text-muted">
            Based on {result.met.length} of {result.applicable.length} applicable compliance areas.
          </p>
          <div className="mt-4 h-2 overflow-hidden rounded-full bg-line" aria-hidden="true">
            <div className="h-full rounded-full bg-brand" style={{ width: `${result.score}%` }} />
          </div>
        </div>

        <div className="rounded-2xl border border-line bg-white p-5 sm:p-6">
          <h2 className="text-lg font-semibold text-ink">Fix before you bid</h2>
          {result.missing.length === 0 ? (
            <p className="mt-2 text-sm text-muted">
              No gaps detected in this quick check. Confirm every item against the tender notice and submission
              checklist.
            </p>
          ) : (
            <ul className="mt-3 space-y-2 text-sm text-muted">
              {result.missing.map((item) => (
                <li key={item.key} className="rounded-lg bg-surface p-3">
                  <span className="font-medium text-ink">{item.label}</span>
                  <span className="mt-1 block text-xs">{item.help}</span>
                </li>
              ))}
            </ul>
          )}

          {serviceLinks.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {serviceLinks.map((link) => (
                <a
                  key={link.path}
                  href={buildTendersSaUrl(link.path, CAMPAIGN.toolReadiness, 'service_help')}
                  className="rounded-full border border-brand px-3 py-1.5 text-xs font-semibold text-brand hover:bg-brand-soft"
                >
                  {link.label}
                </a>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-line bg-white p-5 sm:p-6">
          <h2 className="text-lg font-semibold text-ink">Likely SBD forms</h2>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            {forms.map((form) => (
              <li key={form.code}>
                <span className="font-semibold text-ink">{form.code}:</span> {form.purpose}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-brand/30 bg-brand-soft/60 p-5 sm:p-6">
          <h2 className="text-lg font-semibold text-ink">Recommended next step</h2>
          <p className="mt-1 text-sm text-muted">
            Your answers point to {SECTOR_LABELS[sector].toLowerCase()} work. Start with the matching readiness guide.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <a
              href={buildTendersSaUrl(
                sectorNextStep[sector].hubPath,
                CAMPAIGN.toolReadiness,
                `sector_hub_${sector}`,
              )}
              className="inline-flex items-center justify-center rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark"
            >
              {sectorNextStep[sector].label}
            </a>
            {sectorNextStep[sector].categoryPath && sectorNextStep[sector].categoryLabel && (
              <a
                href={buildTendersSaUrl(
                  sectorNextStep[sector].categoryPath!,
                  CAMPAIGN.toolReadiness,
                  `sector_category_${sector}`,
                )}
                className="inline-flex items-center justify-center rounded-full border border-brand px-5 py-2.5 text-sm font-semibold text-brand hover:bg-brand-soft"
              >
                {sectorNextStep[sector].categoryLabel}
              </a>
            )}
          </div>

          <div className="mt-4 border-t border-brand/20 pt-4">
            <p className="text-sm text-muted">
              Create a free Tenders SA account to get AI-matched tender alerts and save your preferences.
            </p>
            <a
              href={buildTendersSaUrl('/register', CAMPAIGN.toolReadiness, 'tool_result_register')}
              className="mt-2 inline-flex items-center justify-center rounded-full border border-brand px-5 py-2.5 text-sm font-semibold text-brand hover:bg-brand-soft"
            >
              Create a free account
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <a
            href={buildTendersSaUrl('/tools/readiness-assessment', CAMPAIGN.toolReadiness, 'full_scan')}
            className="inline-flex items-center justify-center rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-ink hover:bg-surface"
          >
            Run the full readiness assessment
          </a>
          <a
            href={buildTendersSaUrl('/sa-tenders', CAMPAIGN.toolReadiness, 'matching_tenders')}
            className="inline-flex items-center justify-center rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-ink hover:bg-surface"
          >
            View matching tenders
          </a>
        </div>
      </section>
    </div>
  );
}
