// Jalankan sekali: node scripts/tambah-judul-hero-cms.mjs
// 1) /admin > Tampilan Beranda: menambah kolom Judul hero (ID, EN) dan Warna baris atas.
// 2) src/views/Home.astro: membuat judul hero membaca kolom tersebut (tampilan bawaan tidak berubah jika kolom kosong).
// Aman dijalankan berulang, mendukung akhir baris Windows dan biasa.
import fs from 'node:fs';
const out = [];

// 1) config.yml
{
  const file = 'public/admin/config.yml';
  let s = fs.readFileSync(file, 'utf8');
  if (s.includes('name: heroTitle')) out.push('config: sudah ada');
  else {
    const eol = s.includes('\r\n') ? '\r\n' : '\n';
    const m = s.match(/^([ \t]*)- label: [^\r\n]*\r?\n[ \t]*name: servicePhotos\r?\n/m)
      || s.match(/^([ \t]*)- \{[^\r\n]*name: heroSub\b[^\r\n]*\r?\n/m);
    if (!m) { console.error('Menu Tampilan Beranda tidak ditemukan. Jalankan dulu tambah-beranda-cms.mjs dan tambah-tentang-cms.mjs.'); process.exit(1); }
    const ind = m[1];
    const L = [
      `${ind}- { label: "Judul hero (Indonesia). Pisahkan dua baris dengan tanda |. Contoh: Sewa Mobil & Travel Terpercaya | di Tanjungpinang, Bintan & Batam. Kosongkan untuk judul bawaan", name: heroTitle, widget: text, required: false }`,
      `${ind}- { label: "Judul hero (English). Kosongkan untuk memakai versi Indonesia/bawaan", name: heroTitle_en, widget: text, required: false }`,
      `${ind}- { label: "Warna baris atas judul hero (baris sebelum tanda |)", name: heroTitleColor, widget: color, default: "#f6a800", required: false }`,
    ];
    s = s.replace(m[0], L.join(eol) + eol + m[0]);
    fs.writeFileSync(file, s);
    out.push('config: kolom judul hero ditambahkan');
  }
}

// 2) Home.astro
{
  const file = 'src/views/Home.astro';
  let s = fs.readFileSync(file, 'utf8');
  if (s.includes('heroTitle(lang)')) out.push('Home.astro: sudah ada');
  else {
    const eol = s.includes('\r\n') ? '\r\n' : '\n';
    const h1 = s.match(/<h1>([\s\S]*?)<\/h1>/);
    const imp = s.match(/import \{([^}]*)\} from '\.\.\/data\/beranda\.js';/);
    const lg = s.match(/^const lang = getLang\(Astro\.url\);[ \t]*\r?$/m);
    if (!h1 || !imp || !lg) { console.error('Home.astro berbeda dari yang saya kenal. Kirim file Home.astro Anda ke saya.'); process.exit(1); }
    const names = imp[1].split(',').map((x) => x.trim()).filter(Boolean);
    if (!names.includes('heroTitle')) names.push('heroTitle');
    s = s.replace(imp[0], `import { ${names.join(', ')} } from '../data/beranda.js';`);
    s = s.replace(lg[0], lg[0].replace(/\r$/, '') + eol + 'const ht = heroTitle(lang);' + (lg[0].endsWith('\r') ? '\r' : ''));
    const inner = h1[1].trim();
    const neu = '<h1>{ht ? (ht.line2 ? (<><span style={`color:${ht.color}`}>{ht.line1}</span><br />{ht.line2}</>) : ht.line1) : (<>' + inner + '</>)}</h1>';
    s = s.replace(h1[0], () => neu);
    fs.writeFileSync(file, s);
    out.push('Home.astro: judul hero dihubungkan ke /admin');
  }
}
console.log(out.join('\n'));
