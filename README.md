# Cahaya Andani Rent Car & Travel - cahayaandanibintantravel.com

Website rental mobil & travel CV Berkah Cahaya Andani (Tanjungpinang, Bintan, Batam).
Booking lewat WhatsApp. Dibangun dengan Astro (situs statis), diedit lewat Sveltia CMS, tayang di Cloudflare Pages.

Versi saat ini: **v1.3.0**
Situs online: https://cahayaandanibintantravel.com

## Status

| Sesi | Isi | Status |
|------|-----|--------|
| 1 | Kerangka situs, beranda, header, footer, tombol WA melayang | Selesai |
| 2 | Halaman /armada, kartu mobil, filter, tombol WA per mobil | Selesai |
| 3 | Tentang, Kontak + Maps, Syarat Sewa, FAQ | Selesai (online) |
| 4 | CMS Sveltia di /admin, data dipindah ke `src/content/` | Selesai |
| 4b | Paket Tour: /paket-tour, TourCard, koleksi CMS, judul situs baru | Selesai |
| 4c | Logo, tema warna sesuai logo, ikon Lucide, favicon | Selesai |
| 4d | Widget Google Review (Elfsight) | Selesai |
| 5 | Bahasa Inggris (ID/EN), menu hamburger | Selesai |
| 6 | SEO dasar (sitemap, robots, og, data bisnis lokal) | Selesai |
| 7 | Domain cahayaandanibintantravel.com | Selesai |
| 8 | Panduan admin final + README final | Berikutnya |

Dokumen lain: `PLAN.md` (rencana), `SETUP.md` (menjalankan lokal), `CLOUDFLARE.md` (hosting), `ADMIN-GUIDE.md` (pakai /admin), `SEO-GUIDE.md` (Google Search Console dan Business Profile).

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
public/og-image.png  gambar pratinjau tautan (1200x630); public/robots.txt
src/content/         DATA HIDUP, diedit lewat /admin
  armada/*.json      satu file = satu mobil
  paket-tour/*.json  satu file = satu paket tour
  settings.json      kontak, WhatsApp, sosial media
  faq.json  syarat.json  testimonials.json
src/data/            site.js (menu, layanan), fleet.js, tours.js, faq.js (pembaca data)
src/icons/           ikon SVG (Lucide, Simple Icons)
src/pages/sitemap.xml.js  peta situs ID+EN otomatis
src/pages/           halaman Indonesia (index, armada, paket-tour, ...) dan en/ (fleet, tours, about, ...); hanya pembungkus tipis
src/views/           isi tiap halaman (dipakai ID dan EN)
src/i18n/            index.js (fungsi bahasa), ui.js (teks tetap ID/EN), en-draft.js (draf terjemahan data)
scripts/             tambah-kolom-en.mjs (menambah kolom EN ke config CMS)
src/components/      Header, Footer, WhatsAppButton, CarCard, TourCard, ReviewsWidget, Icon, PageHead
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
- Ulasan Google: tempel ID widget Elfsight di /admin > Info Perusahaan > "ID Widget Google Review Elfsight". Kosong = tampil testimoni manual. Paket gratis Elfsight dibatasi 200 views per bulan dan berlabel Elfsight.
- Domain: ubah `site` di `astro.config.mjs` dan `site_url` di `public/admin/config.yml` jika domain berganti.
- Bahasa Inggris: alamat `/en/...`. Kolom "(EN)" di /admin diutamakan, lalu `src/i18n/en-draft.js`, lalu teks Indonesia. Kolom EN dipasang dengan `node scripts/tambah-kolom-en.mjs` (sekali). Lihat ADMIN-GUIDE.
- SEO: lihat `SEO-GUIDE.md`. Pemilik perlu mendaftar di Google Search Console dan melengkapi Google Business Profile.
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
| v1.0.0 | Rilis perdana (gabungan v0.1.0 sampai v0.5.0), tayang di Cloudflare Pages |
| v1.1.0 | Widget Google Review Elfsight, domain cahayaandanibintantravel.com |
| v1.2.0 | Bahasa Inggris (/en/), tombol ID/EN, menu hamburger, kolom EN di CMS |
| v1.3.0 | SEO: sitemap, robots, kanonis, og/Twitter, data bisnis lokal, SEO-GUIDE |

## Jam kerja (perkiraan dari waktu pesan)

| Tanggal | Kegiatan | Waktu aktif |
|---------|----------|-------------|
| 3-4 Nov | Rencana, Sesi 1 dan 2 | 43 menit |
| 4 Nov pagi | Sesi 3 (halaman, FAQ) | 16 menit |
| 4 Nov siang | Sesi 4 (CMS), uji lokal | 54 menit |
| 5 Nov | Paket Tour, diskusi logo dan ikon | 10 menit |
| 6 Nov | Logo, tema, ikon Lucide, uji | 30 menit |
| 20 Nov dini hari | Diskusi widget Google Review | 5 menit |
| 20 Nov pagi | Widget Elfsight, domain, uji lokal | 45 menit |
| 20 Nov siang | Sesi 5: bahasa Inggris, kolom EN CMS | 10 menit |
| 21 Nov pagi | Menu lebih lebar + hamburger, update | 5 menit |
| 21 Nov siang | Sesi 6: SEO, gambar og, update | 10 menit |
| **Total** | | **sekitar 3 jam 48 menit** |

Rentang kalender: 3 Nov 23:25 sampai 21 Nov 16:39 (sekitar 17,7 hari). Waktu kerja di luar chat (setup GitHub/Cloudflare, uji lokal, pengumpulan konten) tidak terhitung.

## Change log

### v1.3.0 - SEO
- `sitemap.xml` otomatis (7 halaman x 2 bahasa, lengkap dengan hreflang) dan `robots.txt` (menutup /admin).
- `Layout.astro`: alamat kanonis, tag pratinjau Open Graph dan Twitter, `og:locale` ID/EN.
- Data bisnis lokal (AutoRental/TravelAgency: alamat, telepon, buka 24 jam, area layanan, tautan sosial) di beranda ID dan EN.
- Gambar pratinjau `public/og-image.png` (1200x630) dari logo dan warna merek.
- Tambah `SEO-GUIDE.md`: langkah Google Search Console, Google Business Profile, dan cara memeriksa hasil.

### v1.2.0 - Bahasa Inggris dan menu hamburger
- Situs dua bahasa: Indonesia (alamat biasa) dan Inggris (`/en/`, `/en/fleet`, `/en/tours`, `/en/about`, `/en/contact`, `/en/faq`, `/en/terms`). Tombol ID | EN di menu, tag `hreflang` untuk Google.
- Isi halaman dipindah ke `src/views/`, dipakai bersama oleh versi ID dan EN. File di `src/pages/` hanya pembungkus.
- Teks tetap ID/EN di `src/i18n/ui.js`. Draf terjemahan data (armada, paket, FAQ, syarat, testimoni) di `src/i18n/en-draft.js`.
- 23 kolom "(EN)" di CMS lewat `scripts/tambah-kolom-en.mjs`. Kolom EN kosong memakai draf, lalu teks Indonesia.
- Pesan WhatsApp, form booking, dan FAQ schema ikut berbahasa Inggris di halaman EN.
- Header: menu lebih lebar satu baris, hamburger di layar 1100px ke bawah.

### v1.1.0 - Widget Google Review dan domain
- Tambah komponen `ReviewsWidget.astro`: menampilkan widget Google Review Elfsight bila ID diisi, jika kosong tampil testimoni manual.
- Tambah field "ID Widget Google Review Elfsight" di CMS (Info Perusahaan & Kontak). ID diambil dengan pola UUID sehingga input tidak valid diabaikan.
- Bagian "Testimoni Pelanggan" di beranda menjadi "Ulasan Pelanggan", dengan tombol "Lihat Kami di Google Maps".
- Domain baru cahayaandanibintantravel.com: `astro.config.mjs`, `site_url` di config CMS, serta ADMIN-GUIDE, CLOUDFLARE, PLAN.
- Format embed Elfsight sudah dikonfirmasi cocok dengan kode resmi dari dasbor Elfsight.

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

---
# Catatan Perubahan Antigravity
| Nama File | Deskripsi Perubahan / Perbaikan |
| --- | --- |
| src/layouts/Layout.astro | Mengaktifkan `<ClientRouter />` dari `astro:transitions` agar perpindahan halaman lewat menu tidak melakukan full-page reload (menghilangkan kedipan putih), serta menambahkan `transition:animate="none"` pada `<html>` untuk mencegah efek bayangan (ghosting) antar halaman. |
| src/components/Header.astro | Menambahkan `transition:name` dan `transition:animate="none"` pada `.topbar` dan `#site-header` agar header tetap stabil saat berpindah halaman; memperbarui skrip agar listener `scroll` dan `Escape` tidak terduplikasi serta status menu mobile dan `.scrolled` disinkronkan pada `astro:after-swap` dan `astro:page-load`. |
| src/views/Home.astro | Menggabungkan inisialisasi form booking WhatsApp (lewat `data-wa` dan `data-msg`) dan slider hero ke dalam event `astro:page-load`, serta membersihkan `heroTimer` (`clearInterval`) pada `astro:before-swap` agar tetap berjalan normal saat kembali ke Beranda. |
| src/views/Fleet.astro | Membungkus inisialisasi filter kategori armada (`.filters .chip`) dalam `astro:page-load` dengan penjagaan `dataset.bound` agar tombol filter tetap aktif setelah navigasi klien. |
| src/views/Tours.astro | Membungkus inisialisasi filter jenis paket tour (`.filters .chip`) dalam `astro:page-load` dengan penjagaan `dataset.bound` agar tombol filter tetap aktif setelah navigasi klien. |
| src/styles/global.css | Menambahkan `scrollbar-gutter: stable;` pada `html` untuk mencegah pergeseran lebar halaman akibat scrollbar, serta `[hidden] { display: none !important; }` agar kartu `.car` dan `.tour` (`display: flex`) benar-benar tersembunyi saat difilter. |