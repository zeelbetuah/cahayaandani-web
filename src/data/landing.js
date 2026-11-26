// =====================================================
// Halaman landing SEO lokal, dibaca dari src/content/landing/*.json (diedit lewat /admin > Landing SEO)
// Nama file = alamat Indonesia (/nama-file). Alamat Inggris: /en/<slugEn>.
// =====================================================

import { marked } from 'marked';

const files = import.meta.glob('../content/landing/*.json', { eager: true });

export const landings = Object.entries(files)
  .map(([path, mod]) => {
    const d = mod.default ?? mod;
    const slug = path.split('/').pop().replace(/\.json$/, '');
    return { ...d, slug, slugEn: String(d.slugEn ?? '').trim() || slug };
  })
  .filter((l) => l.published !== false && l.h1)
  .sort((a, b) => a.slug.localeCompare(b.slug));

export const landingPath = (lang, l) => (lang === 'en' ? '/en/' + l.slugEn : '/' + l.slug);

export const renderLanding = (lang, l) => {
  const text = (lang === 'en' && String(l.body_en ?? '').trim()) || l.body || '';
  return marked.parse(text, { async: false });
};
