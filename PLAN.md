# PLAN.md - cahayaandanibintantravel.com

Stack: Astro + Sveltia CMS (format Decap) + Cloudflare Pages
Booking: tombol WhatsApp
Bahasa: ID + EN
Status: DISETUJUI, sedang dikerjakan

Kamu tidak perlu coding. Semua kode saya yang buat. Tugasmu: buat akun, siapkan data, upload file, dan tes hasilnya.

## Sesi kerja (kecil, satu per satu)

| Sesi | Isi | Hasil | Status |
|------|-----|-------|--------|
| 1 | Kerangka situs + desain dasar (beranda, header, footer) | Situs tampil di komputer | SELESAI |
| 2 | Halaman armada (daftar mobil, harga, foto) + tombol WA per mobil | Katalog jalan | SELESAI |
| 3 | Halaman: Tentang, Kontak (+ Google Maps), Syarat Sewa, FAQ | Halaman lengkap | SELESAI (online) |
| 4 | Pasang CMS Sveltia di /admin (login token GitHub, 2 pengelola) | Kamu bisa edit sendiri | SELESAI (v0.4.0) |
| 4b | Paket Tour: halaman /paket-tour, TourCard, CMS paket, judul situs "Cahaya Andani Rent Car & Travel" | Layanan tour tampil | SELESAI (v0.5.0) |
| 4c | Logo, tema warna sesuai logo, ikon Lucide (pengganti emoji), favicon | Tampilan merek konsisten | SELESAI (v0.5.0) |
| 4d | Widget Google Review Elfsight (ID lewat /admin, cadangan testimoni manual) | Ulasan Google tampil | SELESAI (v1.1.0) |
| 5 | Bahasa Inggris (EN): tombol ID/EN, semua halaman dan CMS dua bahasa | Wisatawan SG/MY bisa baca | SELESAI (v1.2.0) |
| 6 | SEO dasar (judul, deskripsi, sitemap, Google Local) | Siap muncul di Google | SELESAI (v1.3.0) |
| 7 | Deploy ke Cloudflare Pages + sambungkan domain | Situs online | SELESAI (cahayaandanibintantravel.com) |
| 8 | Panduan admin (ADMIN-GUIDE.md) + README final | Dokumentasi | - |

Waiting list SEO lanjutan (ditahan atas permintaan pemilik, 25 Nov): 
1. halaman detail per mobil dan per paket tour, 
2. halaman tujuan per kata kunci (Rental Mobil Tanjungpinang, Sewa Mobil Bandara RHF, Rental Mobil Batam, Paket Wisata Bintan), 
3. data terstruktur tambahan (breadcrumb, harga, paket wisata), 
4. judul dan deskripsi Google yang bisa diedit di /admin, 
5. blog lewat CMS, 
6. cek kecepatan, teks alternatif foto, halaman 404.

Sedang dikerjakan: penyegaran tema dan tampilan (referensi: banggaiparadise.com/eng/).

Daftar tambahan (belum dijadwalkan): tampilkan review Google di beranda (butuh keputusan cara pengambilan data), foto asli mobil dan paket, harga dan rute asli paket tour.

Catatan urutan: EN dikerjakan setelah CMS (Sesi 4) supaya isi dua bahasa bisa diedit lewat CMS.

Jika batas pemakaian gratis Claude tercapai, saya tampilkan tombol **Lanjut**.

## Yang harus kamu siapkan (lakukan bertahap)

- Foto tiap mobil (opsional untuk sekarang, memakai placeholder)
- Harga asli per mobil (sekarang dummy)
- Logo: sudah dipasang (Sesi 4c)

Sebelum Sesi 4 dan 7:
- Akun GitHub (gratis): github.com
- Akun Cloudflare (gratis): cloudflare.com
- Akses ke tempat domain dibeli (untuk mengatur DNS)

## Catatan
- Nomor WA saat ini sementara (6282284340488). Kamu akan beri tahu jika diganti.
- Pembayaran online dan kalender ketersediaan otomatis tidak termasuk (bisa ditambah nanti).
- Setiap sesi: saya minta konfirmasi sebelum eksekusi, lalu tes, lalu beri tahu kamu langkah berikutnya.