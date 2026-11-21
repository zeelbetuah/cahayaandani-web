// =====================================================
// FAQ dibaca dari src/content/faq.json (diedit lewat CMS /admin)
// =====================================================

import data from '../content/faq.json';
import { tr } from '../i18n/index.js';

export const faqGroups = data.groups;

export const faqSchema = (lang = 'id') => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqGroups.flatMap((g) =>
    g.items.map((i) => ({
      '@type': 'Question',
      name: tr(lang, i, 'q'),
      acceptedAnswer: { '@type': 'Answer', text: tr(lang, i, 'a') },
    }))
  ),
});
