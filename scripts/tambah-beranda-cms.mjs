// =====================================================
// Menambah menu "Tampilan Beranda (Foto)" ke public/admin/config.yml
// Jalankan SEKALI dari folder proyek:   node scripts/tambah-beranda-cms.mjs
// Aman dijalankan ulang. Hanya menambah baris di akhir file.
// Batalkan: git checkout public/admin/config.yml
// =====================================================

import { readFileSync, writeFileSync } from 'node:fs';

const FILE = 'public/admin/config.yml';
const src = readFileSync(FILE, 'utf8');

if (/^ {6}- name: beranda\s*$/m.test(src)) {
  console.log('Menu Tampilan Beranda sudah ada. Tidak ada yang diubah.');
  process.exit(0);
}
if (!/^ {2}- name: halaman\s*$/m.test(src)) {
  console.log('Bagian "halaman" tidak ditemukan di config.yml. Tidak ada yang diubah.');
  process.exit(1);
}

const block = `
      - name: beranda
        label: Tampilan Beranda (Foto)
        file: src/content/beranda.json
        format: json
        fields:
          - label: "Foto Latar Hero (berganti otomatis, disarankan 3 sampai 5 foto landscape 1920x1080)"
            name: heroSlides
            widget: list
            required: false
            fields:
              - { label: Foto, name: image, widget: image }
              - { label: "Nama Lokasi (tampil kecil di pojok kanan atas hero)", name: label, widget: string, required: false }
              - { label: "Nama Lokasi (EN)", name: label_en, widget: string, required: false }
          - label: 'Foto Kartu "Mengapa Memilih" (5 foto, urut sesuai kartu 1 sampai 5)'
            name: whyPhotos
            widget: list
            required: false
            field: { label: Foto, name: image, widget: image }
          - label: 'Foto Lingkaran "Layanan Utama" (3 foto, urut: Sewa Mobil, Korporat, Paket Wisata)'
            name: servicePhotos
            widget: list
            required: false
            field: { label: Foto, name: image, widget: image }
`;

writeFileSync(FILE, src.replace(/\s*$/, '\n') + block);
console.log('Selesai. Menu "Tampilan Beranda (Foto)" ditambahkan ke ' + FILE + '.');
