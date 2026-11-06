# SETUP.md - Menjalankan situs di komputer (Sesi 1)

## Syarat (sekali saja)
1. Pasang Node.js versi LTS: https://nodejs.org (unduh, Next, Next, selesai).
2. Buka folder proyek ini di Terminal / Command Prompt.

## Menjalankan
```
npm install
npm run dev
```
Buka alamat yang muncul (biasanya http://localhost:4321) di browser.
Untuk berhenti: tekan Ctrl + C.

## Mengubah isi situs
- Sejak Sesi 4, data (mobil, kontak, FAQ, syarat, testimoni) ada di folder `src/content/` dan diedit lewat /admin. Lihat `ADMIN-GUIDE.md`.
- Jangan menimpa isi `src/content/` dari komputer.

## Mobil dan foto
Diatur lewat /admin (menu Armada). Cara: `ADMIN-GUIDE.md`.
Tanpa foto, situs menampilkan gambar placeholder.

## Halaman (Sesi 3)
- `/tentang`, `/kontak` (ada peta), `/syarat-sewa`, `/faq`
- FAQ dan Syarat Sewa diedit lewat /admin.
- Teks FAQ dan Syarat masih umum, PERLU kamu periksa dan sesuaikan kebijakan asli.
- Peta di `/kontak` memakai pencarian alamat. Jika pin kurang tepat: buka Google Maps, cari lokasi kantor, klik **Share > Embed a map**, salin alamat di dalam `src="..."` lalu tempel ke `embedUrl` di `src/pages/kontak.astro`.

## Memasang online
Lihat `CLOUDFLARE.md`.

## Logo dan ikon
- Logo header: `public/logo.png` (latar terang). Logo footer: `public/logo-white.png` (teks putih, untuk latar gelap).
- Ikon tab browser: `public/favicon.png` (192 x 192). Ikon layar HP iPhone: `public/apple-touch-icon.png` (180 x 180).
- Mengganti logo: timpa file di atas dengan nama sama (PNG transparan, lebar sekitar 700 px).
- Ikon tampilan (telepon, jam, mobil, dan lain-lain): file SVG di `src/icons/` (Lucide, lisensi ISC; WhatsApp/Instagram/Facebook dari Simple Icons, CC0).
- Menambah ikon: unduh SVG dari https://lucide.dev, simpan di `src/icons/nama.svg`, panggil dengan `<Icon name="nama" />`.
- Warna tema ada di bagian atas `src/styles/global.css` (`--accent` merah logo, `--ink` hitam arang).
- `public/favicon.svg` lama sudah tidak dipakai dan boleh dihapus.

## Isi folder
- `src/data/site.js` : menu, layanan, dan fungsi bantu (data tetap)
- `src/content/` : data yang diedit lewat CMS
- `public/admin/` : panel CMS
- `src/data/fleet.js` : pembaca data armada
- `src/pages/index.astro` : halaman beranda
- `src/pages/armada.astro` : halaman armada (/armada)
- `src/components/CarCard.astro` : kartu mobil
- `src/components/` : header, footer, tombol WA melayang
- `src/layouts/Layout.astro` : kerangka semua halaman
- `src/styles/global.css` : warna dan gaya
- `public/` : file statis (favicon, nanti foto)
