// =====================================================
// Artikel blog dibaca dari src/content/blog/*.json (diedit lewat /admin > Blog)
// Isi artikel memakai Markdown. Satu file = satu artikel.
// =====================================================

import { marked } from 'marked';
import { tr } from '../i18n/index.js';

const files = import.meta.glob('../content/blog/*.json', { eager: true });

export const posts = Object.entries(files)
  .map(([path, mod]) => ({
    ...(mod.default ?? mod),
    slug: path.split('/').pop().replace(/\.json$/, ''),
  }))
  .filter((p) => p.published !== false && p.title)
  .sort((a, b) => String(b.date ?? '').localeCompare(String(a.date ?? '')));

// Isi artikel (Markdown) menjadi HTML. Versi EN dipakai jika diisi, jika tidak memakai versi Indonesia.
export const renderBody = (lang, post) => {
  const text = (lang === 'en' && String(post.body_en ?? '').trim()) || post.body || '';
  return marked.parse(text, { async: false });
};

export const formatDate = (lang, iso) => {
  const d = new Date(String(iso).slice(0, 10) + 'T00:00:00');
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString(lang === 'en' ? 'en-GB' : 'id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
};

export const readMinutes = (lang, post) => {
  const text = (lang === 'en' && String(post.body_en ?? '').trim()) || post.body || '';
  return Math.max(1, Math.round(text.split(/\s+/).filter(Boolean).length / 200));
};

export const postText = (lang, post, field) => tr(lang, post, field);
