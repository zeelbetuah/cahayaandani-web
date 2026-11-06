# Cahaya Andani Rent Car - cahayaandanirentcar.com

Website rental mobil & travel CV Berkah Cahaya Andani (Tanjungpinang, Bintan, Batam).
Booking lewat WhatsApp. Dibangun dengan Astro (situs statis), diedit lewat Sveltia CMS, tayang di Cloudflare Pages.

Versi saat ini: **v0.5.0**
Situs online (sementara): https://cahayaandanirentcar.pages.dev

## Status

| Sesi | Isi | Status |
|------|-----|--------|
| 1 | Kerangka situs, beranda, header, footer, tombol WA melayang | Selesai |
| 2 | Halaman /armada, kartu mobil, filter, tombol WA per mobil | Selesai |
| 3 | Tentang, Kontak + Maps, Syarat Sewa, FAQ | Selesai (online) |
| 4 | CMS Sveltia di /admin, data dipindah ke `src/content/` | Selesai |
| 4b | Paket Tour: /paket-tour, TourCard, koleksi CMS, judul situs baru | Selesai |
| 4c | Logo, tema warna sesuai logo, ikon Lucide, favicon | Selesai |
| 5 | Bahasa Inggris (ID/EN) | Berikutnya |
| 6 | SEO dasar | - |
| 7 | Domain cahayaandanirentcar.com | - |
| 8 | Panduan admin final + README final | - |

Dokumen lain: `PLAN.md` (rencana), `SETUP.md` (menjalankan lokal), `CLOUDFLARE.md` (hosting), `ADMIN-GUIDE.md` (pakai /admin).

## Menjalankan lokal

```
npm install
npm run dev
```
Situs: http://localhost:4321
Panel admin (lokal): http://localhost:4321/admin/index.html (versi online cukup /admin)

## Struktur

```
public/admin/        panel CMS (index.html, config.yml)
public/armada/       foto mobil dan paket (diunggah lewat CMS)
public/logo.png, logo-white.png, favicon.png, apple-touch-icon.png
src/content/         DATA HIDUP, diedit lewat /admin
  armada/*.json      satu file = satu mobil
  paket-tour/*.json  satu file = satu paket tour
  settings.json      kontak, WhatsApp, sosial media
  faq.json  syarat.json  testimonials.json
src/data/            site.js (menu, layanan), fleet.js, tours.js, faq.js (pembaca data)
src/icons/           ikon SVG (Lucide, Simple Icons)
src/pages/           index, armada, paket-tour, tentang, kontak, faq, syarat-sewa
src/components/      Header, Footer, WhatsAppButton, CarCard, TourCard, Icon, PageHead
src/layouts/Layout.astro
src/styles/global.css
```

Aturan penting: isi `src/content/` diubah lewat /admin, jangan ditimpa dari komputer.

## Data penting

- WhatsApp booking: `6282284340488` (sementara, ganti lewat /admin > Info Perusahaan)
- Telepon tampil: 0823-9196-6565, 0823-8577-5444
- Instagram: https://www.instagram.com/cahaya_andani_rentcar_travel/
- Facebook: https://www.facebook.com/cahaya.andani.car.rent/
- Google Maps: https://maps.app.goo.gl/SaSbEM6yzGDKg1ZJ9
- Alamat: Perumahan Bandara Asri Blok C2 No. 25, Batu IX, Tanjungpinang Timur, Kota Tanjungpinang, Kepulauan Riau 29122

## Catatan

- Harga mobil, harga dan rute paket tour, FAQ, dan Syarat Sewa masih data contoh/draf umum. Lengkapi lewat /admin.
- Foto mobil dan paket belum ada (placeholder).
- Nama Brand diatur lewat /admin > Info Perusahaan (isi: Cahaya Andani Rent Car & Travel).
- `public/admin/config.yml` harus memuat koleksi `paket-tour` (lihat `TEMPEL-config-paket-tour.txt` dari Sesi 4b).
- Belum dikerjakan: bahasa Inggris (Sesi 5), review Google, SEO (Sesi 6), domain (Sesi 7).
- `public/admin/config.yml`: `repo:` harus berisi `USERNAME-GITHUB/cahayaandani-web` (bukan `GANTI-USERNAME`).
- Pembayaran online dan kalender ketersediaan tidak termasuk.

## Versi

| Versi | Isi |
|-------|-----|
| v0.1.0 | Kerangka situs, beranda |
| v0.2.0 | Halaman armada |
| v0.3.0 | Tentang, Kontak, Syarat Sewa, FAQ, panduan Cloudflare |
| v0.4.0 | CMS Sveltia di /admin |
| v0.5.0 | Paket Tour, logo, tema warna, ikon Lucide |

## Jam kerja (perkiraan dari waktu pesan)

| Tanggal | Kegiatan | Waktu aktif |
|---------|----------|-------------|
| 3-4 Nov | Rencana, Sesi 1 dan 2 | 43 menit |
| 4 Nov pagi | Sesi 3 (halaman, FAQ) | 16 menit |
| 4 Nov siang | Sesi 4 (CMS), uji lokal | 54 menit |
| 5 Nov | Paket Tour, diskusi logo dan ikon | 10 menit |
| 6 Nov | Logo, tema, ikon Lucide, uji | 30 menit |
| **Total** | | **sekitar 2 jam 33 menit** |

Rentang kalender: 3 Nov 23:25 sampai 6 Nov 10:46 (sekitar 59 jam). Waktu kerja di luar chat (setup GitHub/Cloudflare, uji lokal, pengumpulan konten) tidak terhitung.

## Change log

### v0.5.0 - Paket Tour dan branding
- Tambah halaman /paket-tour, komponen `TourCard`, `src/data/tours.js`, data `src/content/paket-tour/*.json`, koleksi CMS "Paket Tour".
- Beranda: bagian "Paket Tour Populer". Menu dan footer memuat Paket Tour.
- Judul situs menjadi "Cahaya Andani Rent Car & Travel" (otomatis di tab browser semua halaman, mengikuti Nama Brand).
- Pasang logo (`logo.png`, `logo-white.png`), favicon, dan ikon layar HP.
- Tema warna mengikuti logo: merah `#b3191e`, hitam arang, abu perak. Token warna di `global.css`.
- Ganti semua emoji dengan ikon Lucide (komponen `Icon.astro`, folder `src/icons/`); ikon merek dari Simple Icons.
- Perbaiki form booking beranda (kolom pilihan saling menempel).


### Sesi 4 - CMS
- Tambah panel /admin (Sveltia CMS, versi 0.258.1 dikunci), login memakai token GitHub.
- Pindah data armada, kontak, FAQ, syarat, testimoni ke `src/content/*.json`.
- `site.js`, `faq.js`, `fleet.js` kini membaca file JSON.
- Halaman Syarat Sewa membaca `syarat.json`.
- Tambah `ADMIN-GUIDE.md`. Perbarui `PLAN.md`, `SETUP.md`.

### Sesi 3 - Halaman lengkap
- Tambah /tentang, /kontak (peta), /syarat-sewa, /faq (+ schema FAQ untuk Google).
- Perbarui menu dan footer. Tambah `CLOUDFLARE.md`, `.node-version`.

### Sesi 2 - Armada
- Tambah /armada dengan filter kategori, kartu mobil, tombol WA per mobil.
- Beranda menampilkan mobil unggulan.

### Sesi 1 - Kerangka
- Kerangka Astro, beranda, header, footer, tombol WA melayang, form booking ke WhatsApp.
- Astro dinaikkan ke versi 7 (0 celah keamanan pada `npm audit`).