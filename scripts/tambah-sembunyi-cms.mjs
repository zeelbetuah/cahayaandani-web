// Jalankan sekali: node scripts/tambah-sembunyi-cms.mjs
// Menambahkan sakelar "Tampilkan di website" ke Armada dan Paket Tour di public/admin/config.yml
// (aman dijalankan berulang, mendukung akhir baris Windows dan biasa).
import fs from 'node:fs';
const file = 'public/admin/config.yml';
let s = fs.readFileSync(file, 'utf8');
if (s.includes('Tampilkan di website (matikan untuk menyembunyikan)')) { console.log('Sakelar sudah ada. Tidak ada yang diubah.'); process.exit(0); }
const re = /^([ \t]*- \{[^\r\n]*Tandai sebagai Data Contoh[^\r\n]*name: dummy,[^\r\n]*\})(\r?\n)/gm;
const found = s.match(re) ?? [];
if (found.length !== 2) {
  console.error(`Ditemukan ${found.length} baris "dummy" (seharusnya 2: Armada dan Paket Tour). Tidak ada yang diubah. Kirim hasil ini ke saya.`);
  process.exit(1);
}
s = s.replace(re, (m, line, eol) => {
  const indent = line.match(/^[ \t]*/)[0];
  return line + eol + indent + '- { label: "Tampilkan di website (matikan untuk menyembunyikan)", name: published, widget: boolean, default: true, required: false }' + eol;
});
fs.writeFileSync(file, s);
console.log('Sakelar "Tampilkan di website" ditambahkan ke Armada dan Paket Tour.');