// Kartu "Mengapa Memilih" dan "Layanan Utama" dibaca dari src/content/beranda-kartu.json
// (diedit lewat /admin > Kartu Beranda). Jika daftar kosong, dipakai teks bawaan di src/i18n/ui.js.
import data from '../content/beranda-kartu.json';
import { ui } from '../i18n/index.js';

const s = (v) => (typeof v === 'string' ? v.trim() : '');
const pick = (lang, o, k) => (lang === 'en' ? s(o?.[k + '_en']) || s(o?.[k]) : s(o?.[k]));
const img = (x) => (typeof x === 'string' ? x : x?.image) || '';

export const whyCards = (lang) => {
  const list = (Array.isArray(data.why) ? data.why : []).filter((c) => s(c?.title));
  if (!list.length) return ui[lang].whyUs;
  return list.map((c) => ({ icon: s(c.icon) || 'shield-check', title: pick(lang, c, 'title'), text: pick(lang, c, 'text') }));
};

export const serviceCards = (lang) => {
  const list = (Array.isArray(data.services) ? data.services : []).filter((c) => s(c?.title));
  if (!list.length) return ui[lang].services;
  return list.map((c) => ({
    title: pick(lang, c, 'title'),
    icon: s(c.icon) || 'car',
    photo: img(c.photo),
    link: { key: s(c.linkKey) || 'contact', label: pick(lang, c, 'linkLabel') || (lang === 'en' ? 'Learn more' : 'Selengkapnya') },
    points: (Array.isArray(c.points) ? c.points : [])
      .filter((p) => s(p?.text))
      .map((p) => ({ icon: s(p.icon) || 'check', text: pick(lang, p, 'text') })),
  }));
};
