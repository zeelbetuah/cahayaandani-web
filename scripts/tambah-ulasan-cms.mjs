// Jalankan sekali: node scripts/tambah-ulasan-cms.mjs
// Di /admin > Tampilan Beranda: menambah sakelar "Tampilkan ulasan dari widget Google (Elfsight)".
// Mati = tampil kartu testimoni manual, ID widget tidak perlu dikosongkan.
// Aman dijalankan berulang, mendukung akhir baris Windows dan biasa.
import fs from 'node:fs';
const file = 'public/admin/config.yml';
let s = fs.readFileSync(file, 'utf8');
if (s.includes('name: reviewsWidgetOn')) { console.log('Sakelar ulasan sudah ada. Tidak ada yang diubah.'); process.exit(0); }
const eol = s.includes('\r\n') ? '\r\n' : '\n';
const m = s.match(/^([ \t]*)- label: [^\r\n]*\r?\n[ \t]*name: servicePhotos\r?\n/m);
if (!m) { console.error('Menu Tampilan Beranda belum lengkap. Jalankan dulu: node scripts/tambah-beranda-cms.mjs'); process.exit(1); }
const line = `${m[1]}- { label: "Ulasan: tampilkan widget Google (Elfsight). Matikan untuk memakai kartu testimoni manual (menu Testimoni)", name: reviewsWidgetOn, widget: boolean, default: true, required: false }`;
s = s.replace(m[0], line + eol + m[0]);
fs.writeFileSync(file, s);
console.log('Sakelar ulasan ditambahkan di Tampilan Beranda.');
