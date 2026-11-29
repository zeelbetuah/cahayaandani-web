// Jalankan sekali: node scripts/tambah-bagian-cms.mjs
// Di /admin > Tampilan Beranda: menambah "Pengaturan Bagian Beranda" (tampil/sembunyi, warna atau foto latar per bagian),
// dan menghapus kolom lama "Foto Kartu Mengapa Memilih" dan "Foto Latar Diam".
// Aman dijalankan berulang, mendukung akhir baris Windows dan biasa.
import fs from 'node:fs';
const file = 'public/admin/config.yml';
let s = fs.readFileSync(file, 'utf8');
if (s.includes('Pengaturan Bagian Beranda')) { console.log('Pengaturan Bagian Beranda sudah ada. Tidak ada yang diubah.'); process.exit(0); }
const eol = s.includes('\r\n') ? '\r\n' : '\n';

// 1) hapus kolom lama (jika ada)
s = s.replace(/^[ \t]*- \{[^\r\n]*name: backdropPhoto[^\r\n]*\r?\n/m, '');
s = s.replace(/^[ \t]*- label: 'Foto Kartu "Mengapa Memilih"[^\r\n]*\r?\n[^\r\n]*name: whyPhotos\r?\n[^\r\n]*\r?\n[^\r\n]*\r?\n[^\r\n]*\r?\n/m, '');

// 2) tambah setelah blok servicePhotos
const re = /^([ \t]*)- label: [^\r\n]*\r?\n[ \t]*name: servicePhotos\r?\n[^\r\n]*\r?\n[^\r\n]*\r?\n[^\r\n]*\r?\n/m;
const m = s.match(re);
if (!m) { console.error('Menu Tampilan Beranda belum lengkap. Jalankan dulu: node scripts/tambah-beranda-cms.mjs'); process.exit(1); }
const ind = m[1];
const secs = [
  ['why', 'Mengapa Memilih Cahaya Andani?'],
  ['services', 'Layanan Utama Kami'],
  ['fleet', 'Pilihan Armada'],
  ['tours', 'Paket Tour Populer'],
  ['reviews', 'Ulasan Pelanggan'],
  ['blog', 'Blok Blog (Artikel & Tips Perjalanan)'],
  ['about', 'Tentang Kami'],
  ['contact', 'Kontak'],
];
const L = [];
L.push(`${ind}- label: "Pengaturan Bagian Beranda (tampil/sembunyi, warna atau foto latar). Hero diatur di atas."`);
L.push(`${ind}  name: sections`);
L.push(`${ind}  widget: object`);
L.push(`${ind}  required: false`);
L.push(`${ind}  fields:`);
for (const [key, label] of secs) {
  const i2 = ind + '      ';
  L.push(`${ind}    - label: "${label}"`);
  L.push(`${i2}name: ${key}`);
  L.push(`${i2}widget: object`);
  L.push(`${i2}collapsed: true`);
  L.push(`${i2}required: false`);
  L.push(`${i2}fields:`);
  L.push(`${i2}  - { label: "Tampilkan bagian ini (matikan untuk menyembunyikan)", name: show, widget: boolean, default: true, required: false }`);
  L.push(`${i2}  - { label: "Latar bagian", name: bg, widget: select, default: default, required: false, options: [{ label: "Bawaan (krem)", value: default }, { label: "Warna", value: color }, { label: "Foto", value: photo }] }`);
  L.push(`${i2}  - { label: "Warna latar (dipakai jika Latar = Warna). Teks menyesuaikan otomatis", name: color, widget: color, required: false }`);
  L.push(`${i2}  - { label: "Foto latar (dipakai jika Latar = Foto). Lanskap 1920x1080, di bawah 600 KB", name: photo, widget: image, required: false }`);
  L.push(`${i2}  - { label: "Foto diam (tidak ikut bergulir)", name: fixed, widget: boolean, default: true, required: false }`);
}
s = s.replace(m[0], m[0] + L.join(eol) + eol);
fs.writeFileSync(file, s);
console.log('Pengaturan Bagian Beranda ditambahkan. Kolom lama (Foto Kartu, Foto Latar Diam) dihapus dari /admin.');
