# PLAN.md - cahayaandanibintantravel.com

Stack: Astro + Sveltia CMS (format Decap) + Cloudflare Pages
Booking: tombol WhatsApp
Bahasa: ID + EN
Status: SELESAI dibangun (v1.8.0), tahap pengisian konten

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
| 7a-7d | Tema baru (krem, kaca, Lora+Poppins), halaman detail armada/tour, blog | Tampilan dan SEO per halaman | SELESAI (v1.4.0) |
| 8a | Landing SEO lokal (4 halaman, CMS), footer 5 kolom | Siap bersaing kata kunci lokal | SELESAI (v1.5.0) |
| 8b | Panduan admin final, SETUP, README final | Dokumentasi | SELESAI |
| 9 | Pengaturan tampilan lewat /admin (bagian Beranda, hero halaman), sembunyikan armada/tour, tombol dan efek | Pengelola bisa mengatur tampilan tanpa coding | SELESAI (v1.7.0) |
| 10 | Halaman 404, tombol bahasa mobile, sub teks dan judul hero, halaman Tentang Kami, sakelar ulasan, kartu Mengapa Memilih dan Layanan Utama lewat /admin | Teks utama Beranda dan Tentang bisa diubah tanpa coding | SELESAI (v1.8.0) |

Sisa daftar tunggu (setelah konten asli ada): cek kecepatan dan teks alternatif foto; landing tambahan (Rental Mobil Lagoi, Sewa Hiace); artikel blog rutin; Google Search Console dan Business Profile (tugas pemilik, lihat `SEO-GUIDE.md`).

Status: seluruh sesi pembangunan selesai. Pekerjaan berikutnya adalah mengisi konten asli dan pemeliharaan.

Daftar tambahan (belum dijadwalkan): ulasan Google otomatis tanpa batas views (Google Places API saat build, butuh API key), foto asli mobil dan paket, harga dan rute asli paket tour.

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
- Sebelum push: selalu `git pull --rebase origin main` (perubahan dari /admin membuat commit di GitHub). Jangan `git add -A` saat merge belum selesai, dan jangan sinkronkan folder `.git` lewat Resilio.