// Mengecilkan foto lama di public/armada. Nama dan format file tetap, jadi tautan tidak rusak.
//   node scripts/kompres-foto.mjs           -> hanya melihat perkiraan, tidak mengubah apa pun
//   node scripts/kompres-foto.mjs --tulis   -> mengecilkan (file asli disalin ke foto-asli/)
import { readdirSync, readFileSync, writeFileSync, mkdirSync, copyFileSync, existsSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';
import sharp from 'sharp';

const FOTO = 'public/armada';
const CADANGAN = 'foto-asli';
const tulis = process.argv.includes('--tulis');

// Lebar maksimal mengikuti pemakaian foto di src/content
const lebar = new Map();
const catat = (path, w) => {
  if (typeof path !== 'string' || !path.startsWith('/armada/')) return;
  const nama = decodeURIComponent(path.slice('/armada/'.length));
  lebar.set(nama, Math.max(w, lebar.get(nama) ?? 0));
};
const telusuri = (nilai, kunci = '') => {
  if (typeof nilai === 'string') {
    const w = /hero|slide|sections|umum|halaman|backdrop/i.test(kunci) ? 1920 : /servicePhotos/.test(kunci) ? 600 : 1200;
    catat(nilai, w);
  } else if (nilai && typeof nilai === 'object') {
    for (const [k, v] of Object.entries(nilai)) telusuri(v, kunci + '.' + k);
  }
};
const baca = (folder) => {
  for (const e of readdirSync(folder, { withFileTypes: true })) {
    const p = join(folder, e.name);
    if (e.isDirectory()) baca(p);
    else if (e.name.endsWith('.json')) telusuri(JSON.parse(readFileSync(p, 'utf8')));
  }
};
baca('src/content');

const kb = (n) => Math.round(n / 1024) + ' KB';
let sebelum = 0;
let sesudah = 0;

for (const nama of readdirSync(FOTO)) {
  const ext = extname(nama).toLowerCase();
  if (!['.jpg', '.jpeg', '.png', '.webp'].includes(ext)) continue;
  const file = join(FOTO, nama);
  const ukuran = statSync(file).size;
  sebelum += ukuran;
  try {
    let img = sharp(readFileSync(file))
      .rotate() // ikuti orientasi foto dari HP
      .resize({ width: lebar.get(nama) ?? 1920, withoutEnlargement: true });
    if (ext === '.png') img = img.png({ compressionLevel: 9, adaptiveFiltering: true });
    else if (ext === '.webp') img = img.webp({ quality: 80 });
    else img = img.jpeg({ quality: 78, mozjpeg: true });
    const hasil = await img.toBuffer();

    // Lewati jika penghematan kurang dari 10% (mencegah mutu turun karena dikompres berulang)
    if (hasil.length > ukuran * 0.9) {
      sesudah += ukuran;
      continue;
    }
    sesudah += hasil.length;
    console.log(`${nama}: ${kb(ukuran)} -> ${kb(hasil.length)}`);
    if (tulis) {
      mkdirSync(CADANGAN, { recursive: true });
      writeFileSync(join(CADANGAN, '.gitignore'), '*\n'); // cadangan tidak ikut ke GitHub
      const salinan = join(CADANGAN, nama);
      if (!existsSync(salinan)) copyFileSync(file, salinan);
      writeFileSync(file, hasil);
    }
  } catch (err) {
    sesudah += ukuran;
    console.log(`${nama}: dilewati (${err.message})`);
  }
}

console.log(`\nTotal: ${kb(sebelum)} -> ${kb(sesudah)}`);
if (!tulis) console.log('Belum ada yang diubah. Tambahkan --tulis untuk menjalankan.');
