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
  blog: { id: '/blog', en: '/en/blog' },
};

export const href = (lang, key, hash = '') => routes[key][lang] + hash;

const norm = (p) => (p.length > 1 ? p.replace(/\/+$/, '') : p);

// Halaman detail: /armada/nama-mobil dan /paket-tour/nama-paket (EN: /en/fleet/..., /en/tours/...)
export const detailRoutes = {
  fleet: { id: '/armada/', en: '/en/fleet/' },
  tours: { id: '/paket-tour/', en: '/en/tours/' },
  blog: { id: '/blog/', en: '/en/blog/' },
};
export const detailPath = (lang, key, slug) => detailRoutes[key][lang] + slug;

const detailMatch = (url) => {
  const p = norm(url.pathname);
  for (const [key, r] of Object.entries(detailRoutes)) {
    for (const lang of ['id', 'en']) {
      if (p.startsWith(r[lang]) && p.length > r[lang].length) return { key, slug: p.slice(r[lang].length) };
    }
  }
  return null;
};

// Kunci halaman. Halaman detail mengikuti induknya (fleet atau tours), agar menu tetap menyala.
export const pageKey = (url) => {
  const p = norm(url.pathname);
  return Object.keys(routes).find((k) => norm(routes[k].id) === p || norm(routes[k].en) === p) ?? detailMatch(url)?.key ?? (landingMatch(url) ? 'landing' : null);
};

// Alamat halaman yang sama di kedua bahasa, atau null jika tidak dikenal.
export const altPaths = (url) => {
  const p = norm(url.pathname);
  const key = Object.keys(routes).find((k) => norm(routes[k].id) === p || norm(routes[k].en) === p);
  if (key) return routes[key];
  const l = landingMatch(url);
  if (l) return l;
  const d = detailMatch(url);
  return d ? { id: detailPath('id', d.key, d.slug), en: detailPath('en', d.key, d.slug) } : null;
};

// Halaman landing SEO (src/content/landing/*.json): alamat ID /nama-file, EN /en/<slugEn>
const landingFiles = import.meta.glob('../content/landing/*.json', { eager: true });
const landingPairs = Object.entries(landingFiles)
  .map(([path, mod]) => {
    const d = mod.default ?? mod;
    const slug = path.split('/').pop().replace(/\.json$/, '');
    return { id: '/' + slug, en: '/en/' + (String(d.slugEn ?? '').trim() || slug) };
  });
const landingMatch = (url) => {
  const p = norm(url.pathname);
  return landingPairs.find((x) => x.id === p || x.en === p) ?? null;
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
