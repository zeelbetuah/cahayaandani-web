# ANALYTICS-GUIDE.md - Tracking pengunjung

Dua alat, tidak saling bergantung:
- **Cloudflare Web Analytics**: jumlah pengunjung, halaman, negara, perangkat, kecepatan. Tanpa kode.
- **Google Analytics 4 (GA4)**: sumber trafik dan **klik tombol WhatsApp**.

## 1. Cloudflare Web Analytics (sekali)
1. Cloudflare > **Workers & Pages** > proyek situs > **Manage** > **Web Analytics** > **Enable**.
2. Deploy ulang (push commit berikutnya). Snippet dipasang otomatis.
3. Lihat hasil: Cloudflare > **Web Analytics** (menu kiri).
Catatan: tidak ada pelacakan klik WhatsApp di sini.

## 2. GA4 (sekali)
1. https://analytics.google.com > **Admin** > **Create** > **Property** (zona waktu Jakarta, mata uang IDR).
2. **Data streams** > **Web** > isi `https://cahayaandanibintantravel.com`.
3. Di **Enhanced measurement** klik ikon gerigi, **matikan** "Page changes based on browser history events" (agar page_view tidak ganda). Sisanya biarkan.
4. Salin **Measurement ID** (format `G-XXXXXXXXXX`).
5. Buka `src/layouts/Layout.astro`, ubah baris `const GA_RAW = '';` menjadi `const GA_RAW = 'G-XXXXXXXXXX';` (isi ID asli).
6. Commit dan push. Pelacakan aktif hanya di situs online, bukan di `npm run dev`.

## 3. Event yang dikirim
| Event | Kapan | Parameter |
|---|---|---|
| `page_view` | Setiap halaman dibuka | judul, alamat |
| `click_whatsapp` | Klik tautan `wa.me` mana pun | `place`: floating, header, footer, kartu_mobil, kartu_tour, detail_harga, halaman |
| `booking_form_whatsapp` | Kirim form booking di beranda | alamat halaman |

Jadikan konversi: GA4 > **Admin** > **Events** > tandai `click_whatsapp` dan `booking_form_whatsapp` sebagai **Key event** (muncul setelah event pertama diterima, bisa 24 jam).
Cek langsung: GA4 > **Reports** > **Realtime**, lalu klik tombol WhatsApp di situs.

## 4. Privasi
GA4 memakai cookie. Pertimbangkan catatan privasi singkat di situs (Syarat & Ketentuan). Untuk kepastian hukum (UU PDP), konsultasikan ke pihak berwenang.

## 5. Mengubah atau mematikan
Kosongkan `GA_RAW` lalu push: GA4 mati total, situs tidak berubah.