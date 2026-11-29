// Latar hero (banner) halaman selain Beranda, dibaca dari src/content/tampilan-halaman.json
// (diedit lewat /admin > Tampilan Halaman (Hero)). Urutan: pengaturan halaman > pengaturan umum > bawaan.
import data from '../content/tampilan-halaman.json';
import { hexLuminance } from './beranda.js';

const img = (x) => (typeof x === 'string' ? x : x?.image) || '';

// Warna terlalu terang digelapkan supaya menu putih di atas banner tetap terbaca
const toHex = (c) => '#' + String(c).trim().replace('#', '');
const darken = (hex) => {
  let h = hex.replace('#', '');
  if (h.length === 3) h = h.split('').map((c) => c + c).join('');
  let rgb = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
  let out = '#' + rgb.map((v) => v.toString(16).padStart(2, '0')).join('');
  for (let n = 0; n < 20 && hexLuminance(out) > 0.2; n++) {
    rgb = rgb.map((v) => Math.round(v * 0.85));
    out = '#' + rgb.map((v) => v.toString(16).padStart(2, '0')).join('');
  }
  return out;
};

const resolve = (c) => {
  if (!c) return null;
  if (c.bg === 'photo' && img(c.photo)) return { type: 'photo', photo: img(c.photo) };
  if (c.bg === 'color' && hexLuminance(c.color) !== null) return { type: 'color', color: darken(toHex(c.color)) };
  return null;
};

export const pageHeadBg = (key) => {
  const page = data.halaman?.[key];
  if (page?.bg === 'default') return null;
  return resolve(page) ?? resolve(data.umum);
};
