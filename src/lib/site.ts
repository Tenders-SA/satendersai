export const SITE = {
  name: 'AI Tenders SA',
  origin: 'https://aitenderssa.co.za',
  locale: 'en-ZA',
  ogLocale: 'en_ZA',
  operator: 'Custom Logic SA Pty Ltd',
  operatorRegistration: '2024/853353/07',
  mainSiteOrigin: 'https://www.tenders-sa.org',
  mainSiteOrganizationId: 'https://www.tenders-sa.org/#organization',
  productHuntUrl: 'https://www.producthunt.com/products/tenders-sa-ai-based-tender-discovery',
  contentUpdated: '2026-11-27',
} as const;

export const COMPANY = {
  name: 'Custom Logic SA',
  legalName: 'Custom Logic SA Pty Ltd',
  url: 'https://customlogic.tech/',
  description: 'Software for complex industries and the company behind Tenders SA.',
} as const;

export const SISTER_PLATFORM = {
  name: 'PSiRA Security',
  url: 'https://psirasecurity.co.za/',
  description: 'Security compliance for South African companies.',
} as const;

export const HOSTINGER_PROMOTION = {
  name: 'Hostinger',
  discount: '60% off',
  url: 'https://www.hostinger.com?REFERRALCODE=K8MMOBIUSRLS',
  description:
    'Hosting special for AI Tenders SA visitors: save 60% on Hostinger web hosting plans through our partner link.',
} as const;

export const CONTACT = {
  email: 'support@aitenderssa.co.za',
  phoneDisplay: '+27 60 705 6019',
  phoneHref: 'tel:+27607056019',
  whatsappHref: 'https://wa.me/27607056019',
  supportHours: 'Monday to Friday, 8 AM to 5 PM SAST',
  responseTime: 'We typically respond within 24 hours on business days. Premium subscribers receive priority support.',
} as const;

export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Readiness Checker', href: '/tools/readiness-checker' },
  { label: 'Checklist Builder', href: '/tools/rfp-checklist-generator' },
  { label: 'Points Calculator', href: '/tools/preference-points-calculator' },
  { label: 'Scorecard', href: '/tools/bid-no-bid-scorecard' },
  { label: 'Guides', href: '/guides/ai-tender-analysis-south-africa' },
] as const;

export const CAMPAIGN = {
  header: 'header',
  footer: 'footer',
  homeHero: 'home_hero',
  homeProvinces: 'home_provinces',
  homeCategories: 'home_categories',
  toolReadiness: 'readiness_tool',
  toolChecklist: 'rfp_checklist_tool',
  toolPoints: 'preference_points_tool',
  guideAi: 'guide_ai_tender_analysis',
  province: 'province_page',
  bidNoBid: 'bid_no_bid',
} as const;
