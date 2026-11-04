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

## Mengubah isi situs (sementara)
Semua teks, nomor, dan data mobil ada di satu file:
`src/data/site.js`

- Nomor WhatsApp: `whatsapp` (format 628xxxx)
- Data mobil ada di file terpisah: `src/data/fleet.js` (semua harga saat ini DUMMY)
- Di Sesi 4 data ini dipindah ke CMS /admin, jadi tidak perlu edit file.

## Menambah / mengganti mobil (Sesi 2)
1. Buka `src/data/fleet.js`. Salin satu blok mobil `{ ... }`, tempel di bawahnya, lalu ubah isinya.
2. Penjelasan setiap kolom ada di bagian atas file itu.
3. Hapus label "Data contoh" dengan mengubah `dummy: true` menjadi `dummy: false`.
4. Mobil dengan `featured: true` tampil di beranda. Semua mobil tampil di halaman `/armada`.

## Memasang foto mobil
1. Siapkan foto format JPG, lebar sekitar 1200 px, rasio landscape (16:10 paling pas).
2. Masukkan ke folder `public/armada/` (contoh: `avanza.jpg`).
3. Di `src/data/fleet.js`, ubah `image: null` menjadi `image: '/armada/avanza.jpg'`.
4. Tanpa foto, situs menampilkan gambar placeholder.

## Halaman (Sesi 3)
- `/tentang`, `/kontak` (ada peta), `/syarat-sewa`, `/faq`
- FAQ diedit di `src/data/faq.js`. Teks Syarat Sewa di `src/pages/syarat-sewa.astro`.
- Teks FAQ dan Syarat masih umum, PERLU kamu periksa dan sesuaikan kebijakan asli.
- Peta di `/kontak` memakai pencarian alamat. Jika pin kurang tepat: buka Google Maps, cari lokasi kantor, klik **Share > Embed a map**, salin alamat di dalam `src="..."` lalu tempel ke `embedUrl` di `src/pages/kontak.astro`.

## Memasang online
Lihat `CLOUDFLARE.md`.

## Isi folder
- `src/data/site.js` : data situs
- `src/data/fleet.js` : data armada
- `src/pages/index.astro` : halaman beranda
- `src/pages/armada.astro` : halaman armada (/armada)
- `src/components/CarCard.astro` : kartu mobil
- `src/components/` : header, footer, tombol WA melayang
- `src/layouts/Layout.astro` : kerangka semua halaman
- `src/styles/global.css` : warna dan gaya
- `public/` : file statis (favicon, nanti foto)
