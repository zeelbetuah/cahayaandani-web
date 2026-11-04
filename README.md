# Cahaya Andani Rent Car - cahayaandanirentcar.com

Website rental mobil & travel CV Berkah Cahaya Andani (Tanjungpinang, Bintan, Batam).
Booking lewat WhatsApp. Dibangun dengan Astro (situs statis), diedit lewat Sveltia CMS, tayang di Cloudflare Pages.

Situs online (sementara): https://cahayaandanirentcar.pages.dev

## Status

| Sesi | Isi | Status |
|------|-----|--------|
| 1 | Kerangka situs, beranda, header, footer, tombol WA melayang | Selesai |
| 2 | Halaman /armada, kartu mobil, filter, tombol WA per mobil | Selesai |
| 3 | Tentang, Kontak + Maps, Syarat Sewa, FAQ | Selesai (online) |
| 4 | CMS Sveltia di /admin, data dipindah ke `src/content/` | Selesai (tes lokal berhasil, tes online menunggu) |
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
public/armada/       foto mobil (diunggah lewat CMS)
src/content/         DATA HIDUP, diedit lewat /admin
  armada/*.json      satu file = satu mobil
  settings.json      kontak, WhatsApp, sosial media
  faq.json  syarat.json  testimonials.json
src/data/            site.js (menu, layanan), fleet.js, faq.js (pembaca data)
src/pages/           index, armada, tentang, kontak, faq, syarat-sewa
src/components/      Header, Footer, WhatsAppButton, CarCard, PageHead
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

- Harga mobil, FAQ, dan Syarat Sewa masih data contoh/draf umum. Lengkapi lewat /admin.
- Foto mobil belum ada (placeholder).
- `public/admin/config.yml`: `repo:` harus berisi `USERNAME-GITHUB/cahayaandani-web` (bukan `GANTI-USERNAME`).
- Pembayaran online dan kalender ketersediaan tidak termasuk.

## Change log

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