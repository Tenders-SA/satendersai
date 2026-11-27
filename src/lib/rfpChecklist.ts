export type TenderType = 'municipal-rfq' | 'national-rfp' | 'construction-cidb' | 'soe-tender';

export interface ChecklistGroup {
  title: string;
  items: string[];
}

export const TENDER_TYPE_LABELS: Record<TenderType, string> = {
  'municipal-rfq': 'Municipal RFQ',
  'national-rfp': 'National department RFP',
  'construction-cidb': 'Construction bid (CIDB)',
  'soe-tender': 'State-owned entity tender',
};

const CORE_FORMS = [
  'SBD 1: Invitation to bid',
  'SBD 4: Declaration of interest',
  'SBD 9: Certificate of independent bid determination',
  'Priced schedule or bill of quantities, signed and complete',
  'Technical proposal or methodology, where the tender asks for one',
  'Company profile and contactable references',
  'Bank confirmation letter',
];

const STATUTORY_FORMS = [
  'CIPC company documents or sole proprietor details',
  'Valid SARS tax compliance status PIN',
  'CSD registration and supplier number report',
  'B-BBEE sworn affidavit or SANAS certificate',
  'COIDA letter of good standing',
  'Certified copies of identity documents for the signatory',
  'Proof of authority to sign on behalf of the entity',
];

export function getChecklist(tenderType: TenderType): ChecklistGroup[] {
  const groups: ChecklistGroup[] = [
    { title: 'Core bid documents', items: [...CORE_FORMS] },
    { title: 'Statutory and compliance', items: [...STATUTORY_FORMS] },
  ];

  if (tenderType === 'municipal-rfq') {
    groups.push({
      title: 'Municipal RFQ specifics',
      items: [
        'SBD 6.1 preference points claim, if the RFQ awards preference points',
        'SBD 8 past supply chain management practices declaration',
        'Municipal vendor registration details, if the buyer requires them',
        'Delivery or collection address and lead time',
        'Written quotation on the buyer-supplied form, if one is provided',
      ],
    });
  }

  if (tenderType === 'national-rfp') {
    groups.push({
      title: 'National department RFP specifics',
      items: [
        'SBD 6.1 preference points claim',
        'SBD 8 past supply chain management practices declaration',
        'Functionality or evaluation criteria response with supporting evidence',
        'Detailed project plan and implementation schedule',
        'Key personnel CVs and role allocation',
      ],
    });
  }

  if (tenderType === 'construction-cidb') {
    groups.push({
      title: 'Construction and CIDB specifics',
      items: [
        'CIDB registration certificate at the required grading and class of work',
        'Construction programme and method statement',
        'Health and safety plan and baseline risk assessment',
        'Plant, equipment and site establishment schedule',
        'Professional indemnity or construction guarantees, where required',
      ],
    });
  }

  if (tenderType === 'soe-tender') {
    groups.push({
      title: 'State-owned entity specifics',
      items: [
        'SBD 6.1 preference points claim, if applicable',
        'Technical compliance matrix against the specification',
        'Financial capacity evidence and audited financial statements, where required',
        'Subcontracting or joint venture agreements, if you rely on them',
        'Confirmation of briefing session attendance, if mandatory',
      ],
    });
  }

  groups.push({
    title: 'Final submission checks',
    items: [
      'Closing date, time and submission channel confirmed',
      'Every page signed and initialled where required',
      'All returnable schedules included and no blank spaces',
      'File size and format limits checked for the submission portal',
      'A complete copy of the submission kept for your records',
    ],
  });

  return groups;
}
