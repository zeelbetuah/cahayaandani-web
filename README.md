# Cahaya Andani Rent Car - cahayaandanirentcar.com

Website rental mobil & travel CV Berkah Cahaya Andani (Tanjungpinang, Bintan, Batam).
Booking lewat WhatsApp. Dibangun dengan Astro (situs statis, cepat, hosting gratis).

## Status

| Sesi | Isi | Status |
|------|-----|--------|
| 1 | Kerangka situs, beranda, header, footer, tombol WA melayang | Selesai |
| 2 | Halaman /armada, kartu mobil, filter, tombol WA per mobil | Selesai |
| 3 | Tentang, Kontak + Google Maps, Syarat Sewa, FAQ | Berikutnya |
| 4 | CMS (Decap) di /admin | - |
| 5 | Bahasa Inggris (ID/EN) | - |
| 6 | SEO dasar | - |
| 7 | Deploy Cloudflare Pages + domain | - |
| 8 | Panduan admin + README final | - |

Detail rencana: `PLAN.md`. Cara menjalankan: `SETUP.md`.

## Menjalankan

```
npm install
npm run dev
```
Buka http://localhost:4321

## Struktur

```
src/
  data/site.js       data perusahaan, nomor WA, kontak, layanan, testimoni
  data/fleet.js      data armada (harga masih DUMMY)
  pages/index.astro  beranda
  pages/armada.astro halaman armada
  components/        Header, Footer, WhatsAppButton, CarCard
  layouts/Layout.astro
  styles/global.css
public/armada/       foto mobil
```

## Data penting

- WhatsApp booking: `6282284340488` (sementara, bisa diganti di `src/data/site.js`)
- Telepon tampil: 0823-9196-6565, 0823-8577-5444
- Instagram: https://www.instagram.com/cahaya_andani_rentcar_travel/
- Facebook: https://www.facebook.com/cahaya.andani.car.rent/
- Google Maps: https://maps.app.goo.gl/SaSbEM6yzGDKg1ZJ9
- Alamat: Perumahan Bandara Asri Blok C2 No. 25, Batu IX, Tanjungpinang Timur, Kota Tanjungpinang, Kepulauan Riau 29122

## Catatan

- Harga Innova, Hiace, dan mobil lain masih data contoh (label "Data contoh" tampil di situs).
- Foto mobil belum ada (memakai placeholder).
- Pembayaran online dan kalender ketersediaan tidak termasuk.
