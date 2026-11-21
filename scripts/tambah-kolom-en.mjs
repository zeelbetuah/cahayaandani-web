// =====================================================
// Menambah kolom terjemahan Inggris (*_en) ke public/admin/config.yml
// Jalankan SEKALI dari folder proyek:   node scripts/tambah-kolom-en.mjs
// Aman dijalankan ulang (kolom yang sudah ada dilewati).
// Hanya menambah baris. Baris repo: dan isi lain tidak diubah.
// Batalkan: git checkout public/admin/config.yml
// =====================================================

import { readFileSync, writeFileSync } from 'node:fs';

const FILE = 'public/admin/config.yml';
const src = readFileSync(FILE, 'utf8');
const lines = src.split('\n');

// konteks -> { namaField: [labelEN, widget] }
const rules = {
  armada: {
    name: ['Nama Mobil (EN)', 'string'],
    priceNote: ['Catatan Harga (EN)', 'string'],
    suitable: ['Cocok Untuk (EN)', 'string'],
    features: ['Fasilitas (EN)', 'list'],
  },
  'paket-tour': {
    name: ['Nama Paket (EN)', 'string'],
    duration: ['Durasi (EN)', 'string'],
    priceNote: ['Catatan Harga (EN)', 'string'],
    summary: ['Ringkasan Singkat (EN)', 'text'],
    meetingPoint: ['Titik Kumpul / Penjemputan (EN)', 'text'],
    itinerary: ['Rute / Itinerary (EN, urutan sama dengan versi Indonesia)', 'list'],
    includes: ['Sudah Termasuk (EN)', 'list'],
    excludes: ['Tidak Termasuk (EN)', 'list'],
  },
  perusahaan: {
    hours: ['Jam Operasional (EN)', 'string'],
    areas: ['Area Layanan (EN, urutan sama dengan versi Indonesia)', 'list'],
    defaultMessage: ['Pesan Otomatis WhatsApp (EN)', 'text'],
  },
  faq: {
    title: ['Judul Kelompok (EN)', 'string'],
    q: ['Pertanyaan (EN)', 'string'],
    a: ['Jawaban (EN)', 'text'],
  },
  syarat: {
    notice: ['Catatan di Atas Halaman (EN)', 'text'],
    title: ['Judul Bagian (EN)', 'string'],
    items: ['Poin-poin (EN, urutan sama dengan versi Indonesia)', 'list'],
  },
  testimoni: {
    text: ['Isi Testimoni (EN)', 'text'],
    by: ['Dari (EN)', 'string'],
  },
};

let ctx = null;
let added = 0;
const out = [];

for (let i = 0; i < lines.length; i++) {
  const line = lines[i];
  out.push(line);

  const col = line.match(/^ {2}- name: (\S+)/);
  if (col) ctx = col[1] === 'halaman' ? null : col[1];
  const fil = line.match(/^ {6}- name: (\S+)/);
  if (fil) ctx = fil[1];

  const m = line.match(/^(\s*)- \{ label: .*?name: (\w+), widget: /);
  if (!m || !ctx || !rules[ctx]) continue;
  const [, indent, field] = m;
  const rule = rules[ctx][field];
  if (!rule) continue;

  const newName = `${field}_en`;
  if ((lines[i + 1] ?? '').includes(`name: ${newName},`)) continue; // sudah ada

  const [label, widget] = rule;
  out.push(`${indent}- { label: "${label}", name: ${newName}, widget: ${widget}, required: false }`);
  added++;
}

if (added === 0) {
  console.log('Tidak ada yang perlu ditambah. Kolom EN sudah lengkap.');
} else {
  writeFileSync(FILE, out.join('\n'));
  console.log(`Selesai. ${added} kolom EN ditambahkan ke ${FILE}.`);
}
