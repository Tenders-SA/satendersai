import { CONTACT, HOSTINGER_PROMOTION, SITE } from './site';

const ORGANIZATION_ID = `${SITE.origin}/#organization`;
const WEBSITE_ID = `${SITE.origin}/#website`;

export function organizationSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORGANIZATION_ID,
    name: SITE.name,
    url: SITE.origin,
    email: CONTACT.email,
    telephone: CONTACT.phoneDisplay,
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        telephone: CONTACT.phoneDisplay,
        email: CONTACT.email,
        url: CONTACT.whatsappHref,
        areaServed: 'South Africa',
        availableLanguage: ['en-ZA'],
      },
    ],
    parentOrganization: { '@id': SITE.mainSiteOrganizationId },
    sameAs: [SITE.mainSiteOrigin, SITE.productHuntUrl],
  };
}

export function websiteSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: SITE.origin,
    name: SITE.name,
    description: 'Practical AI tender guidance and readiness tools for South African suppliers.',
    inLanguage: SITE.locale,
    publisher: { '@id': ORGANIZATION_ID },
  };
}

export function hostingPromotionSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `${HOSTINGER_PROMOTION.name} web hosting — ${HOSTINGER_PROMOTION.discount}`,
    description: HOSTINGER_PROMOTION.description,
    brand: {
      '@type': 'Brand',
      name: HOSTINGER_PROMOTION.name,
    },
    offers: {
      '@type': 'Offer',
      url: HOSTINGER_PROMOTION.url,
      priceCurrency: 'ZAR',
      availability: 'https://schema.org/InStock',
      seller: {
        '@type': 'Organization',
        name: HOSTINGER_PROMOTION.name,
        url: 'https://www.hostinger.com/',
      },
      description: `${HOSTINGER_PROMOTION.discount} on Hostinger web hosting plans via the AI Tenders SA partner link.`,
    },
  };
}

export function webPageSchema(input: {
  name: string;
  description: string;
  path: string;
}): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: input.name,
    description: input.description,
    url: new URL(input.path, SITE.origin).toString(),
    inLanguage: SITE.locale,
    isPartOf: { '@id': WEBSITE_ID },
    publisher: { '@id': ORGANIZATION_ID },
  };
}

export function webApplicationSchema(input: {
  name: string;
  description: string;
  path: string;
}): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: input.name,
    description: input.description,
    url: new URL(input.path, SITE.origin).toString(),
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Any',
    isAccessibleForFree: true,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'ZAR',
    },
    publisher: { '@id': ORGANIZATION_ID },
  };
}

export function articleSchema(input: {
  headline: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified: string;
  faqs?: Array<{ question: string; answer: string }>;
}): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: input.headline,
    description: input.description,
    datePublished: input.datePublished,
    dateModified: input.dateModified,
    inLanguage: SITE.locale,
    mainEntityOfPage: new URL(input.path, SITE.origin).toString(),
    author: {
      '@type': 'Organization',
      name: SITE.name,
      url: SITE.origin,
    },
    publisher: { '@id': ORGANIZATION_ID },
    ...(input.faqs
      ? {
          mainEntity: input.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: { '@type': 'Answer', text: faq.answer },
          })),
        }
      : {}),
  };
}

export function faqPageSchema(faqs: Array<{ question: string; answer: string }>): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  };
}

export function breadcrumbSchema(items: Array<{ name: string; path: string }>): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: new URL(item.path, SITE.origin).toString(),
    })),
  };
}
