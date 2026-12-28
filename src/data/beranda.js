// Pengaturan Beranda dibaca dari src/content/beranda.json (diedit lewat /admin > Tampilan Beranda).
// Semua boleh kosong: situs memakai latar bawaan dan ikon sebagai cadangan.
import data from '../content/beranda.json';

const img = (x) => (typeof x === 'string' ? x : x?.image) || '';

export const heroSlides = (data.heroSlides ?? []).filter((s) => img(s));
// Sub teks hero (boleh kosong = teks bawaan)
export const heroSub = (lang) => {
  const id = String(data.heroSub ?? '').trim();
  const en = String(data.heroSub_en ?? '').trim();
  return lang === 'en' ? en || id : id;
};

// Judul hero. Pemisah baris "|": teks sebelum "|" = baris atas (berwarna), sesudahnya = baris bawah.
// Kosong = judul bawaan situs (hasil null).
export const heroTitle = (lang) => {
  const id = String(data.heroTitle ?? '').trim();
  const en = String(data.heroTitle_en ?? '').trim();
  const t = lang === 'en' ? en || id : id;
  if (!t) return null;
  const [a, ...rest] = t.split('|');
  const c = String(data.heroTitleColor ?? '').trim().replace('#', '');
  const color = /^([0-9a-f]{3}|[0-9a-f]{6})$/i.test(c) ? '#' + c : '#f6a800';
  return { line1: a.trim(), line2: rest.join('|').trim(), color };
};

// Sakelar ulasan: false = pakai kartu testimoni manual (widget Elfsight tidak dipanggil)
export const reviewsWidgetOn = data.reviewsWidgetOn !== false;

export const servicePhotos = (data.servicePhotos ?? []).map(img);

// Terang atau gelap sebuah warna (hex) untuk memilih warna teks
export const hexLuminance = (hex) => {
  let h = String(hex ?? '').trim().replace('#', '');
  if (h.length === 3) h = h.split('').map((c) => c + c).join('');
  if (!/^[0-9a-f]{6}$/i.test(h)) return null;
  const [r, g, b] = [0, 2, 4].map((i) => {
    const v = parseInt(h.slice(i, i + 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

// Pengaturan satu bagian: tampil/sembunyi, latar bawaan/warna/foto
export const sec = (name) => {
  const c = data.sections?.[name] ?? {};
  const show = c.show !== false;
  const photo = img(c.photo);
  const lum = hexLuminance(c.color);
  let bg = 'default';
  let text = null;
  if (c.bg === 'photo' && photo) { bg = 'photo'; text = 'light'; }
  else if (c.bg === 'color' && lum !== null) { bg = 'color'; text = lum < 0.4 ? 'light' : 'dark'; }
  const color = bg === 'color' ? '#' + String(c.color).trim().replace('#', '') : '';
  return { show, bg, color, photo: bg === 'photo' ? photo : '', fixed: c.fixed !== false, text };
};
