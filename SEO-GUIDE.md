# SEO-GUIDE.md - Membuat situs muncul di Google

Yang sudah dipasang otomatis oleh situs (Sesi 6):
- `sitemap.xml` (semua halaman ID dan EN) di https://cahayaandanibintantravel.com/sitemap.xml
- `robots.txt` (mengizinkan Google, menutup /admin)
- Alamat kanonis, `hreflang` ID/EN, tag pratinjau (WhatsApp, Facebook, X) dengan gambar `public/og-image.png`
- Data bisnis lokal di beranda (nama, alamat, telepon, buka 24 jam, area layanan)
- Data FAQ di halaman FAQ

Bagian di bawah dikerjakan SENDIRI oleh pemilik, karena butuh akun Google.

---

## 1. Google Search Console (gratis)

Fungsi: memberi tahu Google bahwa situs ada, dan melihat kata kunci yang dipakai pengunjung.

1. Buka https://search.google.com/search-console dan masuk dengan akun Google bisnis.
2. Klik **Add property** > pilih **Domain** > isi `cahayaandanibintantravel.com` > **Continue**.
3. Google memberi baris **TXT**. Salin.
4. Buka Cloudflare > pilih domain > **DNS** > **Records** > **Add record**.
   - Type: `TXT`, Name: `@`, Content: tempel baris dari Google. Simpan.
5. Kembali ke Search Console, klik **Verify**. (Jika belum berhasil, tunggu 10 menit lalu coba lagi.)
6. Menu **Sitemaps** > isi `sitemap.xml` > **Submit**. Status "Success" berarti berhasil.
7. Menu **URL Inspection** > tempel `https://cahayaandanibintantravel.com/` > **Request indexing**. Ulangi untuk `/en/`, `/armada`, `/paket-tour`, `/blog`, dan 4 halaman landing (`/rental-mobil-tanjungpinang`, `/sewa-mobil-bandara-raja-haji-fisabilillah`, `/rental-mobil-batam`, `/paket-wisata-bintan`). Halaman landing dan artikel baru juga diajukan dengan cara yang sama setiap kali tayang.

Google butuh beberapa hari sampai beberapa minggu untuk menampilkan situs. Ini normal.

## 2. Google Business Profile (paling penting untuk "rental mobil Tanjungpinang")

Fungsi: tampil di Google Maps dan kotak pencarian lokal. Ulasan Google yang sudah ada berasal dari profil ini.

1. Buka https://business.google.com dan pilih bisnis **Cahaya Andani** (yang sudah ada di Google Maps), lalu klik **Claim/Kelola** bila belum.
2. Lengkapi:
   - Kategori utama: **Penyewaan mobil** (Car rental agency). Tambahan: **Biro perjalanan** (Travel agency).
   - Website: `https://cahayaandanibintantravel.com`
   - Telepon: 0823-9196-6565
   - Jam buka: **Buka 24 jam** (Senin sampai Minggu)
   - Area layanan: Tanjungpinang, Bintan, Batam
   - Alamat sama persis dengan di situs: Perumahan Bandara Asri Blok C2 No. 25, Batu IX, Tanjungpinang Timur, 29122
3. Unggah foto: logo, mobil, tamu/tour (minimal 5).
4. Minta pelanggan puas memberi ulasan Google, balas setiap ulasan.

Nama, alamat, dan telepon di Google Business Profile, Facebook, Instagram, dan situs sebaiknya SAMA persis.

## 3. Cek hasilnya

- Pratinjau tautan: kirim `https://cahayaandanibintantravel.com` ke WhatsApp sendiri. Gambar merah dengan logo harus muncul. (WhatsApp menyimpan pratinjau lama; jika belum berubah, tunggu atau tambahkan `?v=2` di akhir alamat.)
- Data bisnis: https://search.google.com/test/rich-results > tempel alamat beranda. Harus terbaca "Local business" tanpa error.
- Kecepatan HP: https://pagespeed.web.dev

## 4. Hal yang membantu ranking (tugas rutin)

- Isi harga, rute tour, FAQ, dan foto asli lewat /admin (konten asli dan lengkap paling berpengaruh).
- Isi kolom (EN) agar halaman Inggris tidak berisi teks Indonesia.
- Pakai nama foto dan teks alternatif yang jelas, misal `innova-reborn-tanjungpinang.jpg`.
- Pasang alamat situs di bio Instagram dan halaman Facebook.
