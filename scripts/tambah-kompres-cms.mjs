// Menambah kompresi gambar otomatis saat upload di /admin.
// Jalankan sekali: node scripts/tambah-kompres-cms.mjs
import { readFileSync, writeFileSync } from 'node:fs';

const FILE = 'public/admin/config.yml';
const teks = readFileSync(FILE, 'utf8');

if (/^media_libraries:/m.test(teks)) {
  console.log('media_libraries sudah ada. Tidak ada yang diubah.');
  process.exit(0);
}
if (!/^collections:/m.test(teks)) {
  console.error('Baris "collections:" tidak ditemukan. Tidak ada yang diubah.');
  process.exit(1);
}

const nl = teks.includes('\r\n') ? '\r\n' : '\n';
const blok = [
  '# Kompresi otomatis saat upload: diubah ke WebP, sisi terpanjang maks. 1920 px',
  'media_libraries:',
  '  default:',
  '    config:',
  '      slugify_filename: true',
  '      transformations:',
  '        raster_image:',
  '          format: webp',
  '          quality: 80',
  '          width: 1920',
  '          height: 1920',
  '        svg:',
  '          optimize: true',
  '', '',
].join(nl);

writeFileSync(FILE, teks.replace(/^collections:/m, () => blok + 'collections:'));
console.log('Selesai. Kompresi otomatis ditambahkan ke ' + FILE);
