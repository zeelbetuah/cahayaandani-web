// Isi halaman Tentang Kami dibaca dari src/content/tentang.json (diedit lewat /admin > Tentang Kami).
// Kolom kosong = memakai teks bawaan situs.
import data from '../content/tentang.json';
import { marked } from 'marked';

const pick = (lang, key) => {
  const en = String(data[key + '_en'] ?? '').trim();
  const id = String(data[key] ?? '').trim();
  return lang === 'en' ? en || id : id;
};

export const aboutContent = (lang) => {
  const legal = pick(lang, 'legal');
  return {
    profile: pick(lang, 'profil'),
    vision: pick(lang, 'visi'),
    legalTitle: pick(lang, 'legalJudul'),
    legalHtml: legal ? marked.parse(legal, { async: false }) : '',
  };
};
