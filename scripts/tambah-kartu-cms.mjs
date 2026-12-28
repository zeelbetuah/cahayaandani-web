// Jalankan sekali: node scripts/tambah-kartu-cms.mjs
// Menambah menu "Kartu Beranda" di /admin > Pengaturan & Halaman:
// atur (tambah, ubah, hapus, geser urutan) kartu "Mengapa Memilih Cahaya Andani" dan "Layanan Utama Kami".
// Aman dijalankan berulang, mendukung akhir baris Windows dan biasa.
import fs from 'node:fs';
const file = 'public/admin/config.yml';
let s = fs.readFileSync(file, 'utf8');
if (s.includes('src/content/beranda-kartu.json')) { console.log('Menu Kartu Beranda sudah ada. Tidak ada yang diubah.'); process.exit(0); }
const eol = s.includes('\r\n') ? '\r\n' : '\n';

const icons = [['Mobil', 'car'], ['Perisai centang', 'shield-check'], ['Timer', 'timer'], ['Dompet', 'wallet'], ['Dunia', 'globe'], ['Bangunan/Vihara', 'landmark'], ['Matahari/Gurun', 'sun'], ['Ombak/Pantai', 'waves'], ['Pohon/Mangrove', 'trees'], ['Pohon palem', 'tree-palm'], ['Centang', 'check'], ['Jam', 'clock'], ['Orang', 'users'], ['Lokasi', 'map-pin'], ['Telepon', 'phone']];
const opts = icons.map(([l, v]) => `{ label: "${l}", value: ${v} }`).join(', ');
const links = [['Armada', 'fleet'], ['Paket Tour', 'tours'], ['Kontak', 'contact'], ['Tentang Kami', 'about'], ['Blog', 'blog'], ['FAQ', 'faq'], ['Syarat & Ketentuan', 'terms'], ['Beranda', 'home']];
const lopts = links.map(([l, v]) => `{ label: "${l}", value: ${v} }`).join(', ');

const I = '          ';
const L = [];
L.push('      - name: beranda-kartu');
L.push('        label: "Kartu Beranda (Mengapa Memilih & Layanan Utama)"');
L.push('        file: src/content/beranda-kartu.json');
L.push('        format: json');
L.push('        fields:');
L.push(`${I}- label: "Kartu Mengapa Memilih Cahaya Andani (tampil di Beranda dan halaman Tentang Kami). Tambah, ubah, hapus, atau geser urutan"`);
L.push(`${I}  name: why`);
L.push(`${I}  widget: list`);
L.push(`${I}  required: false`);
L.push(`${I}  summary: "{{fields.title}}"`);
L.push(`${I}  fields:`);
L.push(`${I}    - { label: "Ikon", name: icon, widget: select, default: shield-check, options: [${opts}] }`);
L.push(`${I}    - { label: "Judul (Indonesia)", name: title, widget: string }`);
L.push(`${I}    - { label: "Judul (English). Kosong = memakai versi Indonesia", name: title_en, widget: string, required: false }`);
L.push(`${I}    - { label: "Isi (Indonesia)", name: text, widget: text, required: false }`);
L.push(`${I}    - { label: "Isi (English)", name: text_en, widget: text, required: false }`);
L.push(`${I}- label: "Layanan Utama Kami (kartu bernomor di Beranda). Tambah, ubah, hapus, atau geser urutan"`);
L.push(`${I}  name: services`);
L.push(`${I}  widget: list`);
L.push(`${I}  required: false`);
L.push(`${I}  summary: "{{fields.title}}"`);
L.push(`${I}  fields:`);
L.push(`${I}    - { label: "Judul (Indonesia)", name: title, widget: string }`);
L.push(`${I}    - { label: "Judul (English). Kosong = memakai versi Indonesia", name: title_en, widget: string, required: false }`);
L.push(`${I}    - { label: "Foto lingkaran (persegi, 600x600, di bawah 200 KB). Kosong = foto sesuai urutan di Tampilan Beranda, atau ikon", name: photo, widget: image, required: false }`);
L.push(`${I}    - { label: "Ikon (dipakai jika tidak ada foto)", name: icon, widget: select, default: car, options: [${opts}] }`);
L.push(`${I}    - label: "Daftar poin (tambah, ubah, hapus)"`);
L.push(`${I}      name: points`);
L.push(`${I}      widget: list`);
L.push(`${I}      required: false`);
L.push(`${I}      summary: "{{fields.text}}"`);
L.push(`${I}      fields:`);
L.push(`${I}        - { label: "Ikon", name: icon, widget: select, default: check, required: false, options: [${opts}] }`);
L.push(`${I}        - { label: "Teks (Indonesia)", name: text, widget: string }`);
L.push(`${I}        - { label: "Teks (English)", name: text_en, widget: string, required: false }`);
L.push(`${I}    - { label: "Tombol mengarah ke", name: linkKey, widget: select, default: contact, options: [${lopts}] }`);
L.push(`${I}    - { label: "Teks tombol (Indonesia)", name: linkLabel, widget: string, required: false }`);
L.push(`${I}    - { label: "Teks tombol (English)", name: linkLabel_en, widget: string, required: false }`);
if (!s.endsWith('\n')) s += eol;
fs.writeFileSync(file, s + L.join(eol) + eol);
console.log('Menu Kartu Beranda ditambahkan.');
