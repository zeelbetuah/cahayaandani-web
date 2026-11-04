// =====================================================
// FAQ dibaca dari src/content/faq.json (diedit lewat CMS /admin)
// =====================================================

import data from '../content/faq.json';

export const faqGroups = data.groups;

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqGroups.flatMap((g) =>
    g.items.map((i) => ({
      '@type': 'Question',
      name: i.q,
      acceptedAnswer: { '@type': 'Answer', text: i.a },
    }))
  ),
};
