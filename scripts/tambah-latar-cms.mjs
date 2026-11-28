// Jalankan sekali: node scripts/tambah-latar-cms.mjs
// Menambahkan kolom "Foto Latar Diam" ke Tampilan Beranda di public/admin/config.yml
// (aman dijalankan berulang, mendukung akhir baris Windows dan biasa).
import fs from 'node:fs';
const file = 'public/admin/config.yml';
let s = fs.readFileSync(file, 'utf8');
if (s.includes('name: backdropPhoto')) { console.log('Kolom Foto Latar Diam sudah ada. Tidak ada yang diubah.'); process.exit(0); }
const re = /^([ \t]*)- label: 'Foto Kartu "Mengapa Memilih"[^\r\n]*(\r?\n)/m;
const m = s.match(re);
if (!m) { console.error('Menu Tampilan Beranda belum ada. Jalankan dulu: node scripts/tambah-beranda-cms.mjs'); process.exit(1); }
const [line, indent, eol] = m;
const field = indent + '- { label: "Foto Latar Diam (1 foto landscape 1920x1080, di bawah 600 KB). Tampil diam di belakang Layanan Utama, Paket Tour Populer, dan Tentang Kami saat halaman digulir. Kosong = tanpa foto", name: backdropPhoto, widget: image, required: false }' + eol;
fs.writeFileSync(file, s.replace(line, field + line));
console.log('Kolom Foto Latar Diam ditambahkan ke Tampilan Beranda.');
