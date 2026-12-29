# Cahaya Andani Rent Car & Travel - cahayaandanibintantravel.com

Website rental mobil & travel CV Berkah Cahaya Andani (Tanjungpinang, Bintan, Batam).
Booking lewat WhatsApp. Dibangun dengan Astro (situs statis), diedit lewat Sveltia CMS, tayang di Cloudflare Pages.

Versi saat ini: **v1.9.0**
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
| 7a-7d | Tema baru (krem, kaca, Lora+Poppins), kartu foto beranda, halaman detail armada/tour, blog | Selesai |
| 8a | Landing SEO lokal (4 halaman, CMS), footer 5 kolom | Selesai |
| 8b | Panduan admin final, SETUP, README final | Selesai |
| 9 | Pengaturan tampilan lewat /admin (bagian Beranda, hero halaman), sembunyikan armada/tour, tombol dan efek baru | Selesai |
| 10 | Halaman 404, tombol bahasa mobile, sub teks dan judul hero, halaman Tentang Kami, sakelar ulasan, kartu Mengapa Memilih dan Layanan Utama lewat /admin | Selesai |
| 11 | Kompresi foto: otomatis saat upload di /admin, dan skrip untuk foto lama | Selesai |

Dokumen lain: `PLAN.md` (rencana), `SETUP.md` (menjalankan lokal), `CLOUDFLARE.md` (hosting), `ADMIN-GUIDE.md` (pakai /admin), `SEO-GUIDE.md` (Google Search Console dan Business Profile), `MEDIA-GUIDE.md` (foto dan video).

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
scripts/             tambah-kolom-en.mjs, tambah-beranda-cms.mjs, tambah-seo-cms.mjs, tambah-blog-cms.mjs, tambah-landing-cms.mjs, tambah-sembunyi-cms.mjs, tambah-bagian-cms.mjs, tambah-hero-halaman-cms.mjs (jalankan sekali, menambah ke config CMS), tambah-tentang-cms.mjs, tambah-judul-hero-cms.mjs, tambah-ulasan-cms.mjs, tambah-kartu-cms.mjs
                     tambah-kompres-cms.mjs (sekali jalan: kompresi upload), kompres-foto.mjs (kecilkan foto lama, boleh diulang)
src/content/tampilan-halaman.json  latar hero halaman selain Beranda (umum + per halaman)
src/content/landing/   satu file = satu halaman landing SEO (alamat = nama file)
src/content/blog/      satu file = satu artikel (Markdown di dalam JSON)
src/content/beranda.json  foto hero, kartu keunggulan, layanan
src/components/      BlogCard, BlogHighlights, Header, Footer, WhatsAppButton, CarCard, TourCard, ReviewsWidget, Icon, PageHead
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
- Menu CMS tambahan (EN, SEO, Beranda, Blog, Landing) dipasang lewat skrip di `scripts/`, lihat `ADMIN-GUIDE.md` bagian 4.
- Perpindahan halaman memakai `ClientRouter` (tanpa kedipan). Skrip halaman baru wajib memakai `astro:page-load`. Rinci di `claude/catatan-flicker.md` (di Project).
- Ulasan Google: tempel ID widget Elfsight di /admin > Info Perusahaan > "ID Widget Google Review Elfsight". Kosong = tampil testimoni manual. Paket gratis Elfsight dibatasi 200 views per bulan dan berlabel Elfsight.
- Domain: ubah `site` di `astro.config.mjs` dan `site_url` di `public/admin/config.yml` jika domain berganti.
- Bahasa Inggris: alamat `/en/...`. Kolom "(EN)" di /admin diutamakan, lalu `src/i18n/en-draft.js`, lalu teks Indonesia. Kolom EN dipasang dengan `node scripts/tambah-kolom-en.mjs` (sekali). Lihat ADMIN-GUIDE.
- SEO: lihat `SEO-GUIDE.md`. Pemilik perlu mendaftar di Google Search Console dan melengkapi Google Business Profile.
- `public/admin/config.yml`: `repo:` harus berisi `USERNAME-GITHUB/cahayaandani-web` (bukan `GANTI-USERNAME`).
- Pembayaran online dan kalender ketersediaan tidak termasuk.
- Ulasan Google: sakelar "Ulasan: tampilkan widget Google (Elfsight)" di Tampilan Beranda. Mati = testimoni manual. Elfsight gratis dibatasi 200 views/bulan, setelah habis widget kosong sampai bulan berikutnya.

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
| v1.4.0 | Tema baru, halaman detail armada/tour, blog (CMS + beranda), perbaikan flicker (ClientRouter) |
| v1.5.0 | Landing SEO lokal (4 halaman ID/EN, CMS), footer 5 kolom, perbaikan logo header |
| v1.6.0 | Dokumentasi final: ADMIN-GUIDE ditulis ulang, SETUP, PLAN, SEO-GUIDE, README |
| v1.7.0 | Pengaturan bagian Beranda dan hero halaman di /admin, sembunyikan armada/tour, tombol putih, fade-in, header dan hero disesuaikan |
| v1.8.0 | Halaman 404, tombol bahasa di mobile, judul dan sub teks hero, Tentang Kami, sakelar ulasan, dan kartu Beranda bisa diatur lewat /admin |
| v1.9.0 | Kompresi foto (upload /admin dan foto lama), MEDIA-GUIDE |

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
| 22-25 Nov | Diskusi SEO, konsep desain, Sesi 7a-7c (tema, detail, perkiraan) | sekitar 1 jam 50 menit |
| 26 Nov | Sesi 7d blog, sinkron perbaikan flicker, perbaikan logo, update | sekitar 40 menit |
| 26 Nov sore | Bantuan Git (ref rusak, tag), diskusi riwayat commit | sekitar 15 menit |
| 26 Nov malam | Sesi 8a: landing SEO, footer 5 kolom, update | sekitar 45 menit |
| 26 Nov malam | Sesi 8b: dokumentasi final, update | sekitar 20 menit |
| 28 Nov | Sembunyikan armada/tour, perbaikan skrip, gambar pratinjau, foto latar | sekitar 35 menit |
| 29 Nov | Sesi 9a-9b (bagian Beranda, hero halaman), tinggi hero/header, tombol, fade-in, update | sekitar 1 jam 55 menit |
| 29 Des | Kompresi foto, perbaikan versi Astro, update | sekitar 30 menit |
| **Total** | | **sekitar 10 jam 40 menit** |

Rentang kalender: 3 Nov 23:25 sampai 21 Nov 16:39 (sekitar 17,7 hari). Waktu kerja di luar chat (setup GitHub/Cloudflare, uji lokal, pengumpulan konten) tidak terhitung.

## Change log

### v1.9.0 - Kompresi foto
- Upload di /admin otomatis menjadi WebP, maksimal 1920 px (`scripts/tambah-kompres-cms.mjs`).
- Foto lama dikecilkan dengan `scripts/kompres-foto.mjs`; nama dan format tetap, asli disalin ke `foto-asli/` (tidak ikut GitHub).
- Tambah `MEDIA-GUIDE.md`. File kompresi sudah ikut terkirim di commit v1.8.0.
- Jangan jalankan `npm audit fix --force`: bisa menurunkan versi Astro.

### v1.8.0 - Teks utama dan kartu Beranda lewat /admin
- Halaman 404 dua bahasa (`404.astro`, noindex). Tombol ID | EN di mobile berada di kiri hamburger.
- Beranda: judul hero (baris atas berwarna, pemisah `|`) dan sub teks hero diatur di Tampilan Beranda (`tambah-judul-hero-cms.mjs`).
- Menu Tentang Kami: profil, visi, dan bagian tambahan legalitas, ID/EN (`tambah-tentang-cms.mjs`, `src/data/tentang.js`).
- Sakelar ulasan widget Elfsight on/off (`tambah-ulasan-cms.mjs`).
- Menu Kartu Beranda: kartu Mengapa Memilih (juga di Tentang) dan Layanan Utama bisa ditambah, diubah, dihapus, digeser (`tambah-kartu-cms.mjs`, `src/data/kartu.js`).
- Bagian bertema gelap: lingkaran layanan dan angka putih, teks putih.
- Perbaikan: `Home.astro` yang sempat mundur ke versi lama (kartu rata kiri, tanpa fade) dikembalikan.

### v1.7.0 - Pengaturan tampilan lewat /admin dan penyempurnaan
- Sembunyikan armada dan paket tour: sakelar "Tampilkan di website" (`tambah-sembunyi-cms.mjs`). Data tetap tersimpan, halaman detail dan sitemap ikut hilang.
- Beranda: "Pengaturan Bagian Beranda" di /admin (`tambah-bagian-cms.mjs`): tiap bagian bisa disembunyikan, diberi warna atau foto latar (foto diam atau ikut bergulir), teks menyesuaikan otomatis. Komponen `HomeSection.astro`. Blok blog ikut bisa diganti latarnya. "Mengapa Memilih" kembali ke kartu ikon tanpa foto.
- Hero halaman selain Beranda: "Tampilan Halaman (Hero)" (`tambah-hero-halaman-cms.mjs`), pengaturan umum + per halaman (warna terlalu terang digelapkan otomatis).
- Tombol: merah dan hijau kini putih dengan teks berwarna, hover terisi warna (hijau hover hijau, merah hover merah). Tombol WhatsApp header dan melayang tetap hijau.
- Efek fade-in kartu (armada, paket tour, blog, Mengapa Memilih). Kartu Mengapa Memilih rata tengah (Beranda dan Tentang).
- Header 85% lebih rendah, bayangan tipis, logo menyesuaikan. Hero Beranda 30% lebih tinggi, di HP tepat satu layar dengan form ringkas. Armada populer di Beranda maksimal 3.
- `tambah-latar-cms.mjs` tidak dipakai lagi (diganti `tambah-bagian-cms.mjs`).

### v1.6.0 - Dokumentasi final
- `ADMIN-GUIDE.md` ditulis ulang: daftar isi, pengaturan awal, token, tabel skrip sekali jalan, pekerjaan sehari-hari (mobil, tour, EN, beranda, blog, landing, FAQ, kontak, ulasan Google), ukuran foto, daftar periksa, masalah umum.
- `SETUP.md`: cara uji (`npm run build`, `preview`), Node 22, menu CMS lewat skrip, aturan `astro:page-load`.
- `PLAN.md`: semua sesi selesai, daftar tunggu diperbarui. `SEO-GUIDE.md`: alamat blog dan landing untuk diajukan ke Google.
- Tidak ada perubahan kode.

### v1.5.0 - Landing SEO dan footer
- 4 halaman landing: Rental Mobil Tanjungpinang, Sewa Mobil Bandara Raja Haji Fisabilillah, Rental Mobil Batam, Paket Wisata Bintan (ID `/nama-file`, EN `/en/<slugEn>`). Data `src/content/landing/*.json`, template `Landing.astro`, pembaca `src/data/landing.js`.
- Data terstruktur Service, FAQPage, BreadcrumbList; kanonis, hreflang, sitemap (44 URL).
- Koleksi CMS "Landing SEO" lewat `scripts/tambah-landing-cms.mjs` (jalankan sekali). Isi halaman masih contoh (dummy).
- Footer 5 kolom (kolom "Layanan Populer" baru), jarak antarbaris lebih lebar.
- Header: logo tidak lagi terjepit; hamburger di bawah 1360px.

### v1.4.0 - Tema baru, halaman detail, blog
- Tema: latar krem hangat, header kaca (transparan di atas banner, putih saat digulir), font Lora + Poppins (disimpan di `public/fonts`), tombol pil, kartu bulat. Hamburger di bawah 1360px.
- Beranda: slider hero (foto dari `beranda.json`), kartu keunggulan bernomor, layanan 3 lingkaran, bagian blog (bento) bila ada artikel.
- Halaman detail: `/armada/<nama>`, `/paket-tour/<nama>` (EN: `/en/fleet/...`, `/en/tours/...`) dengan data terstruktur Product/TouristTrip dan BreadcrumbList. Kolom SEO judul/deskripsi di CMS (`tambah-seo-cms.mjs`).
- Blog: `/blog`, `/blog/<judul>`, EN `/en/blog`; isi Markdown (paket `marked`); koleksi CMS lewat `tambah-blog-cms.mjs`; data BlogPosting; masuk sitemap (28 URL lebih banyak). 3 artikel contoh (dummy).
- Perbaikan flicker (oleh pemilik): `ClientRouter`, header stabil, skrip memakai `astro:page-load`, `scrollbar-gutter`, `[hidden]`. Rinci di `claude/catatan-flicker.md`.
- Perbaikan logo terjepit: logo tidak menyusut, kolom header minimal selebar isi.
- Astro dinaikkan ke 7.4.13 (`npm audit` 0 celah).
- Skrip sekali jalan: `tambah-beranda-cms.mjs`, `tambah-seo-cms.mjs`, `tambah-blog-cms.mjs`.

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

## Cara commit ke GitHub (setelah update ini)

```bash
git pull origin main
npm install
git status
git add .
git commit -m "feat: pengaturan tampilan lewat /admin, sembunyikan armada/tour, tombol dan efek baru (v1.7.0)" -m "- Pengaturan bagian Beranda dan hero halaman (warna/foto, tampil/sembunyi)
- Sakelar sembunyikan armada dan paket tour
- Tombol putih dengan hover berwarna, fade-in kartu, kartu Mengapa Memilih rata tengah
- Header lebih ramping, hero Beranda lebih tinggi (HP satu layar), armada populer 3"
git tag -a v1.7.0 -m "v1.7.0 pengaturan tampilan dan penyempurnaan"
git push origin main --follow-tags
```

Cloudflare membangun ulang otomatis (1 sampai 2 menit). Jika `git push` ditolak karena ada perubahan dari /admin: `git pull --rebase origin main`, lalu push lagi.