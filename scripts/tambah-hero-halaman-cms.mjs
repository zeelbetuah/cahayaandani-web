// Jalankan sekali: node scripts/tambah-hero-halaman-cms.mjs
// Menambah menu "Tampilan Halaman (Hero)" di /admin > Pengaturan & Halaman:
// warna atau foto latar banner halaman selain Beranda (pengaturan umum + per halaman).
// Aman dijalankan berulang, mendukung akhir baris Windows dan biasa.
import fs from 'node:fs';
const file = 'public/admin/config.yml';
let s = fs.readFileSync(file, 'utf8');
if (s.includes('src/content/tampilan-halaman.json')) { console.log('Menu Tampilan Halaman sudah ada. Tidak ada yang diubah.'); process.exit(0); }
const eol = s.includes('\r\n') ? '\r\n' : '\n';
if (!s.includes('src/content/beranda.json')) { console.error('Menu Tampilan Beranda belum ada. Jalankan dulu: node scripts/tambah-beranda-cms.mjs'); process.exit(1); }

const pages = [
  ['fleet', 'Pilihan Armada (dan halaman detail mobil)'],
  ['tours', 'Paket Tour (dan halaman detail paket)'],
  ['about', 'Tentang Kami'],
  ['contact', 'Kontak'],
  ['faq', 'FAQ'],
  ['terms', 'Syarat & Ketentuan'],
  ['blog', 'Blog (daftar dan artikel)'],
  ['landing', 'Halaman Landing SEO'],
];
const I = '          ';
const colorF = (pre) => `${pre}- { label: "Warna latar (dipakai jika Latar = Warna). Pilih warna gelap, warna terang digelapkan otomatis agar menu terbaca", name: color, widget: color, required: false }`;
const photoF = (pre) => `${pre}- { label: "Foto latar (dipakai jika Latar = Foto). Lanskap 1920x600 atau lebih, di bawah 500 KB. Diberi lapisan gelap", name: photo, widget: image, required: false }`;
const L = [];
L.push('      - name: tampilan-halaman');
L.push('        label: "Tampilan Halaman (Hero)"');
L.push('        file: src/content/tampilan-halaman.json');
L.push('        format: json');
L.push('        fields:');
L.push(`${I}- label: "Pengaturan Umum (berlaku untuk hero semua halaman selain Beranda)"`);
L.push(`${I}  name: umum`);
L.push(`${I}  widget: object`);
L.push(`${I}  required: false`);
L.push(`${I}  fields:`);
L.push(`${I}    - { label: "Latar hero", name: bg, widget: select, default: default, required: false, options: [{ label: "Bawaan (gradasi gelap merah)", value: default }, { label: "Warna", value: color }, { label: "Foto", value: photo }] }`);
L.push(colorF(I + '    '));
L.push(photoF(I + '    '));
L.push(`${I}- label: "Pengaturan Per Halaman (menggantikan pengaturan umum untuk halaman itu)"`);
L.push(`${I}  name: halaman`);
L.push(`${I}  widget: object`);
L.push(`${I}  required: false`);
L.push(`${I}  fields:`);
for (const [key, label] of pages) {
  const a = I + '    ';
  const b = a + '  ';
  L.push(`${a}- label: "${label}"`);
  L.push(`${b}name: ${key}`);
  L.push(`${b}widget: object`);
  L.push(`${b}collapsed: true`);
  L.push(`${b}required: false`);
  L.push(`${b}fields:`);
  L.push(`${b}  - { label: "Latar hero halaman ini", name: bg, widget: select, default: inherit, required: false, options: [{ label: "Ikut pengaturan umum", value: inherit }, { label: "Bawaan (gradasi gelap merah)", value: default }, { label: "Warna", value: color }, { label: "Foto", value: photo }] }`);
  L.push(colorF(b + '  '));
  L.push(photoF(b + '  '));
}
if (!s.endsWith('\n')) s += eol;
fs.writeFileSync(file, s + L.join(eol) + eol);
console.log('Menu Tampilan Halaman (Hero) ditambahkan.');
