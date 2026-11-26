// =====================================================
// Menambah kolom "Judul Google" dan "Deskripsi Google" (ID dan EN)
// ke koleksi Armada dan Paket Tour di public/admin/config.yml
// Jalankan SEKALI dari folder proyek:   node scripts/tambah-seo-cms.mjs
// Aman dijalankan ulang. Hanya menambah baris.
// Batalkan: git checkout public/admin/config.yml
// =====================================================

import { readFileSync, writeFileSync } from 'node:fs';

const FILE = 'public/admin/config.yml';
const lines = readFileSync(FILE, 'utf8').split('\n');

const newFields = (indent) => [
  `${indent}- { label: "Judul untuk Google (opsional, kosongkan agar otomatis)", name: seoTitle, widget: string, required: false }`,
  `${indent}- { label: "Judul untuk Google (EN)", name: seoTitle_en, widget: string, required: false }`,
  `${indent}- { label: "Deskripsi untuk Google (opsional, sekitar 150 karakter)", name: seoDescription, widget: text, required: false }`,
  `${indent}- { label: "Deskripsi untuk Google (EN)", name: seoDescription_en, widget: text, required: false }`,
];

let ctx = null;
let added = 0;
const out = [];
for (let i = 0; i < lines.length; i++) {
  const line = lines[i];
  out.push(line);
  const col = line.match(/^ {2}- name: (\S+)/);
  if (col) ctx = col[1];
  const m = line.match(/^(\s*)- \{ label: .*?name: dummy, widget: /);
  if (!m || (ctx !== 'armada' && ctx !== 'paket-tour')) continue;
  if ((lines[i + 1] ?? '').includes('name: seoTitle,')) continue; // sudah ada
  out.push(...newFields(m[1]));
  added++;
}

if (added === 0) {
  console.log('Tidak ada yang perlu ditambah. Kolom Google sudah ada.');
} else {
  writeFileSync(FILE, out.join('\n'));
  console.log(`Selesai. Kolom Google ditambahkan ke ${added} koleksi.`);
}
