// =====================================================
// BAHASA (ID / EN)
// - ID: alamat biasa (/armada). EN: awalan /en/ (/en/fleet).
// - Teks tetap situs ada di ui.js.
// - Terjemahan data CMS: kolom *_en di /admin diutamakan,
//   lalu kamus en-draft.js (kunci = teks Indonesia persis),
//   lalu teks Indonesia sebagai cadangan.
// =====================================================

import { enDraft } from './en-draft.js';
import { ui } from './ui.js';

export { ui };

export const getLang = (url) => (/^\/en(\/|$)/.test(url.pathname) ? 'en' : 'id');

export const routes = {
  home: { id: '/', en: '/en/' },
  fleet: { id: '/armada', en: '/en/fleet' },
  tours: { id: '/paket-tour', en: '/en/tours' },
  about: { id: '/tentang', en: '/en/about' },
  contact: { id: '/kontak', en: '/en/contact' },
  faq: { id: '/faq', en: '/en/faq' },
  terms: { id: '/syarat-sewa', en: '/en/terms' },
};

export const href = (lang, key, hash = '') => routes[key][lang] + hash;

const norm = (p) => (p.length > 1 ? p.replace(/\/+$/, '') : p);

// Halaman padanan di bahasa lain, atau null jika tidak dikenal.
export const pageKey = (url) => {
  const p = norm(url.pathname);
  return Object.keys(routes).find((k) => norm(routes[k].id) === p || norm(routes[k].en) === p) ?? null;
};

export const altPaths = (url) => {
  const key = pageKey(url);
  return key ? routes[key] : null;
};

const clean = (v) => (typeof v === 'string' && v.trim() ? v : null);

// Teks tunggal dari data CMS.
export function tr(lang, obj, field) {
  const base = obj?.[field];
  if (lang !== 'en') return base;
  const own = clean(obj?.[field + '_en']);
  if (own) return own;
  return typeof base === 'string' ? (enDraft[base.trim()] ?? base) : base;
}

// Daftar teks dari data CMS.
export function trList(lang, obj, field) {
  const base = obj?.[field] ?? [];
  if (lang !== 'en') return base;
  const own = obj?.[field + '_en'];
  if (Array.isArray(own) && own.length) return own;
  return base.map((s) => enDraft[String(s).trim()] ?? s);
}

// Teks lepas (mis. kategori, jenis paket).
export const trText = (lang, s) => (lang === 'en' && typeof s === 'string' ? (enDraft[s.trim()] ?? s) : s);
