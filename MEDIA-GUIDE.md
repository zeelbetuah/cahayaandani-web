# MEDIA-GUIDE.md - Foto dan video

## Pasang (sekali)
1. Salin `tambah-kompres-cms.mjs` dan `kompres-foto.mjs` ke folder `scripts/`.
2. Di terminal, folder proyek:

```
git pull origin main
npm install
node scripts/tambah-kompres-cms.mjs
node scripts/kompres-foto.mjs
```

3. Perintah terakhir hanya menampilkan perkiraan. Jika setuju:

```
node scripts/kompres-foto.mjs --tulis
```

4. Cek dengan `npm run dev`, lihat beranda, armada, dan paket tour.

## Membatalkan (sebelum commit)
```
git checkout public/admin/config.yml public/armada
```
Foto asli juga tersimpan di `foto-asli/` (tidak ikut ke GitHub).

## Upload baru lewat /admin
- Foto otomatis menjadi WebP, sisi terpanjang maksimal 1920 px.
- Berlaku untuk upload baru saja.
- Uji sekali: upload satu foto, pastikan namanya berakhiran `.webp`.

## Foto dari situs lain
Foto yang berupa alamat `https://...` tidak ikut terkompres dan bisa hilang.
Ganti lewat /admin dengan foto milik sendiri atau yang sudah diizinkan pemiliknya.

## Video
- Video promosi: unggah ke YouTube.
- Video di situs: MP4 (H.264), 720p, di bawah 5 MB. Batas Cloudflare Pages 25 MiB per file.
