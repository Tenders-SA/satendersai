import { useMemo, useState } from 'react';
import {
  TENDER_TYPE_LABELS,
  getChecklist,
  type TenderType,
} from '../lib/rfpChecklist';
import { CAMPAIGN } from '../lib/site';
import { buildTendersSaUrl } from '../lib/tendersSa';

const inputClass =
  'mt-1 w-full rounded-lg border border-line bg-white px-3 py-2 text-sm text-ink focus:border-brand focus:outline-none';

function itemKey(groupIndex: number, itemIndex: number): string {
  return `item-${groupIndex}-${itemIndex}`;
}

export default function RfpChecklistGenerator() {
  const [tenderType, setTenderType] = useState<TenderType>('municipal-rfq');
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'failed'>('idle');

  const groups = useMemo(() => getChecklist(tenderType), [tenderType]);
  const totalItems = groups.reduce((total, group) => total + group.items.length, 0);
  const checkedItems = Object.values(checked).filter(Boolean).length;

  function changeTenderType(next: TenderType) {
    setTenderType(next);
    setChecked({});
    setCopyStatus('idle');
  }

  function toggle(key: string) {
    setChecked((current) => ({ ...current, [key]: !current[key] }));
  }

  async function copyChecklist() {
    const text = groups
      .map((group, groupIndex) => {
        const lines = group.items.map((item, itemIndex) => {
          const mark = checked[itemKey(groupIndex, itemIndex)] ? 'x' : ' ';
          return `[${mark}] ${item}`;
        });
        return `${group.title}\n${lines.join('\n')}`;
      })
      .join('\n\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopyStatus('copied');
      window.setTimeout(() => setCopyStatus('idle'), 2500);
    } catch {
      setCopyStatus('failed');
    }
  }

  return (
    <div className="space-y-6">
      <div className="no-print rounded-2xl border border-line bg-white p-5 sm:p-6">
        <div className="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
          <div>
            <label className="text-sm font-medium text-ink" htmlFor="checklist-type">
              Tender type
            </label>
            <select
              id="checklist-type"
              className={inputClass}
              value={tenderType}
              onChange={(event) => changeTenderType(event.target.value as TenderType)}
            >
              {Object.entries(TENDER_TYPE_LABELS).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={copyChecklist}
              className="rounded-full border border-brand px-4 py-2 text-sm font-semibold text-brand hover:bg-brand-soft"
            >
              Copy checklist
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="rounded-full border border-line px-4 py-2 text-sm font-semibold text-ink hover:bg-surface"
            >
              Print
            </button>
          </div>
        </div>

        <p className="mt-3 text-sm text-muted" aria-live="polite">
          {copyStatus === 'copied' && 'Checklist copied to the clipboard.'}
          {copyStatus === 'failed' && 'Copy failed. Select the checklist text and copy it manually.'}
          {copyStatus === 'idle' && `${checkedItems} of ${totalItems} items ticked.`}
        </p>
      </div>

      <div className="space-y-5">
        {groups.map((group, groupIndex) => (
          <section key={group.title} className="rounded-2xl border border-line bg-white p-5 sm:p-6">
            <h2 className="text-lg font-semibold text-ink">{group.title}</h2>
            <ul className="mt-3 space-y-2">
              {group.items.map((item, itemIndex) => {
                const key = itemKey(groupIndex, itemIndex);
                return (
                  <li key={key} className="flex items-start gap-3 rounded-lg p-2 hover:bg-surface">
                    <input
                      id={key}
                      type="checkbox"
                      className="mt-1 h-4 w-4 shrink-0 accent-brand"
                      checked={Boolean(checked[key])}
                      onChange={() => toggle(key)}
                    />
                    <label htmlFor={key} className="text-sm text-ink">
                      {item}
                    </label>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>

      <div className="no-print rounded-2xl border border-line bg-brand-soft/60 p-5 sm:p-6">
        <p className="text-sm text-muted">
          Need a checklist that adapts to the tender's compliance requirements?
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <a
            href={buildTendersSaUrl('/tools/compliance-checker', CAMPAIGN.toolChecklist, 'compliance_checker')}
            className="inline-flex items-center justify-center rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark"
          >
            Open the compliance checker
          </a>
          <a
            href={buildTendersSaUrl('/register', CAMPAIGN.toolChecklist, 'tool_result_register')}
            className="inline-flex items-center justify-center rounded-full border border-brand px-5 py-2.5 text-sm font-semibold text-brand hover:bg-brand-soft"
          >
            Create a free account for matching and alerts
          </a>
        </div>
      </div>
    </div>
  );
}
