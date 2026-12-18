// Jalankan sekali: node scripts/tambah-tentang-cms.mjs
// 1) /admin > Tampilan Beranda: menambah kolom "Sub teks hero" (ID dan EN).
// 2) /admin > Pengaturan & Halaman: menambah menu "Tentang Kami" (profil, visi, legalitas/info tambahan).
// Aman dijalankan berulang, mendukung akhir baris Windows dan biasa.
import fs from 'node:fs';
const file = 'public/admin/config.yml';
let s = fs.readFileSync(file, 'utf8');
const eol = s.includes('\r\n') ? '\r\n' : '\n';
let changed = [];

// 1) sub teks hero, disisipkan sebelum kolom servicePhotos
if (!s.includes('name: heroSub')) {
  const re = /^([ \t]*)- label: [^\r\n]*\r?\n[ \t]*name: servicePhotos\r?\n/m;
  const m = s.match(re);
  if (!m) { console.error('Menu Tampilan Beranda belum lengkap. Jalankan dulu: node scripts/tambah-beranda-cms.mjs'); process.exit(1); }
  const ind = m[1];
  const L = [
    `${ind}- { label: "Sub teks hero (Indonesia). Kalimat di bawah judul utama. Kosongkan untuk teks bawaan", name: heroSub, widget: text, required: false }`,
    `${ind}- { label: "Sub teks hero (English). Kosongkan untuk memakai versi Indonesia/bawaan", name: heroSub_en, widget: text, required: false }`,
  ];
  s = s.replace(m[0], L.join(eol) + eol + m[0]);
  changed.push('Sub teks hero');
}

// 2) menu Tentang Kami
if (!s.includes('src/content/tentang.json')) {
  const I = '          ';
  const L = [];
  L.push('      - name: tentang');
  L.push('        label: "Tentang Kami"');
  L.push('        file: src/content/tentang.json');
  L.push('        format: json');
  L.push('        fields:');
  L.push(`${I}- { label: "Profil (Indonesia). Kosongkan untuk teks bawaan", name: profil, widget: text, required: false }`);
  L.push(`${I}- { label: "Profil (English)", name: profil_en, widget: text, required: false }`);
  L.push(`${I}- { label: "Visi (Indonesia). Kosongkan untuk teks bawaan", name: visi, widget: text, required: false }`);
  L.push(`${I}- { label: "Visi (English)", name: visi_en, widget: text, required: false }`);
  L.push(`${I}- { label: "Judul bagian tambahan (Indonesia). Contoh: Legalitas Usaha", name: legalJudul, widget: string, required: false }`);
  L.push(`${I}- { label: "Judul bagian tambahan (English). Contoh: Business Legality", name: legalJudul_en, widget: string, required: false }`);
  L.push(`${I}- { label: "Isi bagian tambahan (Indonesia). Contoh: nomor NIB, izin usaha, akta, NPWP. Kosongkan untuk menyembunyikan bagian ini", name: legal, widget: markdown, required: false }`);
  L.push(`${I}- { label: "Isi bagian tambahan (English)", name: legal_en, widget: markdown, required: false }`);
  if (!s.endsWith('\n')) s += eol;
  s += L.join(eol) + eol;
  changed.push('Menu Tentang Kami');
}

if (!changed.length) { console.log('Sudah lengkap. Tidak ada yang diubah.'); process.exit(0); }
fs.writeFileSync(file, s);
console.log('Ditambahkan: ' + changed.join(', ') + '.');
