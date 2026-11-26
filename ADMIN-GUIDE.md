# ADMIN-GUIDE.md - Panduan mengelola isi situs lewat /admin

Alamat panel: https://cahayaandanibintantravel.com/admin

Lewat panel ini kamu bisa mengubah: mobil dan harga, foto, kontak, nomor WhatsApp, FAQ, syarat sewa, dan testimoni. Tanpa coding.
Setiap kali kamu menekan **Publish**, perubahan tersimpan ke GitHub lalu Cloudflare memperbarui situs otomatis (sekitar 1 sampai 2 menit).

---

## Bagian 1. Pengaturan awal (dilakukan SEKALI oleh pemilik repo)

1. Buka GitHub, masuk ke repo `cahayaandani-web`.
2. Unggah file baru dari Sesi 4 (lihat daftar di bawah), lalu **Commit changes**.
3. Buka file `public/admin/config.yml` di GitHub, klik ikon pensil (Edit).
4. Cari baris `repo: GANTI-USERNAME/cahayaandani-web`. Ganti `GANTI-USERNAME` dengan nama akun GitHub pemilik repo.
   Contoh: alamat repo `https://github.com/budi/cahayaandani-web` maka tulis `repo: budi/cahayaandani-web`.
5. Klik **Commit changes**. Tunggu Cloudflare selesai membangun ulang (1 sampai 2 menit).

File yang diunggah di Sesi 4 (timpa jika sudah ada):
- `public/admin/index.html`, `public/admin/config.yml`
- folder `src/content/` (semua isinya)
- `src/data/site.js`, `src/data/faq.js`, `src/data/fleet.js`
- `src/pages/syarat-sewa.astro`
- `ADMIN-GUIDE.md`, `PLAN.md`, `SETUP.md`

PENTING: setelah CMS aktif, isi folder `src/content/` adalah data hidup yang kamu ubah lewat /admin. Jangan menimpanya lagi dari komputer. Saya juga tidak akan mengirim ulang file di folder itu.

---

## Bagian 2. Mengundang pengelola kedua

Dilakukan pemilik repo.
1. Di GitHub, buka repo `cahayaandani-web`, lalu **Settings** > **Collaborators** > **Add people**.
2. Masukkan username GitHub atau email pengelola kedua, klik **Add**.
3. Pengelola kedua membuka email dari GitHub dan klik **Accept invitation**.

Pengelola kedua perlu akun GitHub gratis (github.com). Halaman masuk GitHub biasanya menyediakan tombol **Continue with Google**, jadi bisa memakai Gmail yang sama.

---

## Bagian 3. Membuat token untuk login ke /admin

Token adalah "kunci" yang ditempel sekali di /admin. Setiap pengelola membuat token sendiri. Jangan dibagikan ke orang lain.

### 3A. Pemilik repo (token terbatas, lebih aman)

1. GitHub: klik foto profil (kanan atas) > **Settings**.
2. Gulir ke bawah, klik **Developer settings** > **Personal access tokens** > **Fine-grained tokens**.
3. Klik **Generate new token**.
4. Isi:
   - **Token name:** `cms-cahaya-andani`
   - **Expiration:** pilih 90 hari atau lebih (setelah habis, buat ulang token baru)
   - **Repository access:** pilih **Only select repositories**, lalu pilih `cahayaandani-web`
   - **Permissions** > **Repository permissions** > **Contents:** pilih **Read and write**
5. Klik **Generate token**, lalu **salin token** yang muncul (hanya tampil sekali).

### 3B. Pengelola kedua (collaborator)

GitHub saat ini belum mengizinkan token "fine-grained" dipakai oleh collaborator pada repo milik akun pribadi lain. Karena itu pengelola kedua memakai token klasik:

1. GitHub: foto profil > **Settings** > **Developer settings** > **Personal access tokens** > **Tokens (classic)**.
2. Klik **Generate new token** > **Generate new token (classic)**.
3. Isi:
   - **Note:** `cms-cahaya-andani`
   - **Expiration:** 90 hari atau lebih
   - **Select scopes:** centang **repo**
4. Klik **Generate token**, lalu **salin token** (hanya tampil sekali).

Catatan keamanan: token klasik berlaku untuk semua repo yang bisa diakses akun itu. Pakai akun GitHub khusus untuk pekerjaan ini dan jangan menyimpan token di chat atau email.
Alternatif yang lebih rapi untuk jangka panjang: pindahkan repo ke GitHub Organization gratis, sehingga semua pengelola bisa memakai token terbatas. Beri tahu saya jika ingin ini.

---

## Bagian 4. Masuk dan mengedit

1. Buka `https://cahayaandanibintantravel.com/admin`.
2. Pilih **Sign In with Token** (atau **Login dengan GitHub token**), tempel token, klik masuk. Browser mengingatnya, jadi tidak perlu mengulang di perangkat yang sama.
3. Menu kiri:
   - **Armada (Mobil):** tambah, ubah, atau hapus mobil, atur harga, unggah foto
   - **Pengaturan & Halaman:** info perusahaan dan kontak, FAQ, syarat sewa, testimoni
4. Ubah isian lalu klik **Save** / **Publish**. Tunggu 1 sampai 2 menit, lalu muat ulang situs.

### Menambah mobil baru
1. **Armada (Mobil)** > **New Mobil**.
2. Isi nama, kategori, kursi, transmisi, harga, dan unggah foto.
3. Biarkan "Tandai sebagai Data Contoh" mati jika data sudah asli.
4. **Tampil di Beranda** dinyalakan hanya untuk mobil unggulan (disarankan 3).
5. Publish.

### Mengganti label "Data contoh"
Pada tiap mobil, matikan opsi **Tandai sebagai Data Contoh**. Label kuning di situs hilang.

### Foto mobil
Gunakan JPG, landscape (rasio 16:10), lebar sekitar 1200 px, ukuran di bawah 500 KB agar situs cepat.

### Paket Tour
Menu **Paket Tour** sama seperti Armada: tambah, ubah, hapus paket, atur harga dewasa/anak, rute (urut dari awal ke akhir), apa yang termasuk, dan foto.
- Nyalakan **Tampil di Beranda** hanya untuk paket unggulan (disarankan 2 sampai 3).
- Data awal (harga, rute) berasal dari referensi pihak lain dan ditandai "Data contoh". Sesuaikan dengan paket dan harga Cahaya Andani, lalu matikan tanda data contoh.

### Mengganti nama / judul situs
**Pengaturan & Halaman** > **Info Perusahaan & Kontak** > **Nama Brand**. Isi `Cahaya Andani Rent Car & Travel`. Nama ini tampil di header dan di judul tab browser semua halaman.

### Memasang widget Google Review (Elfsight)
Widget menampilkan ulasan Google asli di beranda. Paket gratis Elfsight dibatasi 200 views per bulan dan memuat label Elfsight. Jika kuota habis, kosongkan ID di langkah 6 dan situs kembali memakai testimoni manual.
1. Buka https://elfsight.com/google-reviews-widget dan buat akun (paket Free).
2. Klik **Create widget**, cari bisnis **Cahaya Andani** (nama di Google Maps), lalu pilih tampilan.
3. Klik **Add to website** (atau **Install**), pilih **HTML**.
4. Di kode yang muncul, cari tulisan seperti `elfsight-app-1a2b3c4d-5e6f-7a8b-9c0d-1e2f3a4b5c6d`.
5. Salin bagian setelah `elfsight-app-` (atau salin seluruhnya, keduanya diterima).
6. Di /admin buka **Pengaturan & Halaman** > **Info Perusahaan & Kontak**, tempel di kolom **ID Widget Google Review Elfsight**, lalu Publish.
7. Tunggu 1 sampai 2 menit, buka beranda, dan cek bagian "Ulasan Pelanggan".
Tidak perlu menempel script apa pun. Situs sudah memuatnya otomatis.
Kolom ini baru ada setelah kamu menempel perubahan dari `TEMPEL-config-ulasan-domain.txt` ke `config.yml`.

### Bahasa Inggris (EN)
Situs punya dua bahasa: Indonesia (alamat biasa) dan Inggris (alamat berawalan `/en/`, contoh `/en/fleet`). Tombol **ID | EN** ada di menu atas.

**Cara kerja terjemahan data (armada, paket tour, FAQ, syarat, testimoni, kontak):**
1. Jika kolom **(EN)** di /admin diisi, isi itu yang tampil di halaman Inggris.
2. Jika kosong, situs memakai draf terjemahan bawaan (`src/i18n/en-draft.js`) bila teks Indonesianya masih sama persis.
3. Jika tidak ada keduanya, halaman Inggris menampilkan teks Indonesia.

Jadi **saat mengubah teks Indonesia**, isi juga kolom **(EN)** di bawahnya. Untuk daftar (fasilitas, rute, termasuk), isi dengan urutan yang sama seperti versi Indonesia.
Untuk item baru (mobil/paket baru), isi kolom (EN) agar halaman Inggris tidak tampil Indonesia.

Teks tetap situs (menu, tombol, judul bagian) ada di `src/i18n/ui.js`. Minta saya jika ingin mengubahnya.

**Memasang kolom (EN) ke /admin (dilakukan SEKALI):**
1. Buka terminal di folder proyek.
2. Jalankan: `node scripts/tambah-kolom-en.mjs`
3. Muncul tulisan "Selesai. 23 kolom EN ditambahkan". Jalankan lagi tidak berbahaya.
4. Commit dan push seperti biasa. Setelah Cloudflare selesai, kolom "(EN)" muncul di /admin.
Skrip hanya menambah baris di `public/admin/config.yml` dan tidak mengubah baris `repo:`. Untuk membatalkan: `git checkout public/admin/config.yml`.

### Tampilan Beranda (foto hero, kartu, layanan)
Foto di beranda diatur di **Pengaturan & Halaman** > **Tampilan Beranda (Foto)**. Semua boleh kosong: situs memakai latar gradasi dan ikon.
- **Foto Latar Hero:** 3 sampai 5 foto landscape (sekitar 1920x1080, di bawah 500 KB). Berganti otomatis tiap 6 detik. Isi **Nama Lokasi** (dan versi EN) yang tampil kecil di pojok kanan atas.
- **Foto Kartu "Mengapa Memilih":** 5 foto, urutannya sama dengan kartu 01 sampai 05.
- **Foto Lingkaran "Layanan Utama":** 3 foto, urut: Sewa Mobil, Korporat, Paket Wisata.
Menu ini baru ada setelah menjalankan `node scripts/tambah-beranda-cms.mjs` (sekali) dan push. Aman dijalankan ulang. Untuk membatalkan: `git checkout public/admin/config.yml`.

### Halaman detail mobil dan paket tour
Setiap mobil dan paket otomatis punya halaman sendiri, contoh `/armada/toyota-innova-reborn` dan `/en/tours/day-trip-bintan`. Alamatnya dibuat dari nama file data (`slug`). Jangan mengganti nama file data yang sudah tayang, karena alamat lama akan hilang.
- Tombol **Lihat detail** di kartu dan judul kartu mengarah ke halaman ini.
- Halaman detail memuat spesifikasi, fasilitas, harga, rute, apa yang termasuk, dan titik kumpul.
- **Judul untuk Google** dan **Deskripsi untuk Google** (kolom opsional di tiap mobil dan paket): kosong berarti dibuat otomatis. Isi jika ingin kalimat sendiri, judul sekitar 60 karakter dan deskripsi sekitar 150 karakter.
- Kolom ini dipasang dengan `node scripts/tambah-seo-cms.mjs` (sekali, aman diulang), lalu push.

### Mengganti nomor WhatsApp booking
**Pengaturan & Halaman** > **Info Perusahaan & Kontak** > **Nomor WhatsApp Booking**. Format `628xxxxxxxxx`, tanpa `+`, spasi, atau `0` di depan. Semua tombol WhatsApp di situs ikut berubah.

---

## Jika ada masalah

| Masalah | Solusi |
|---|---|
| "Failed to load config" atau gagal masuk | Pastikan `repo:` di `config.yml` sudah benar (Bagian 1 langkah 4). |
| "Bad credentials" / token ditolak | Token salah, kedaluwarsa, atau izin kurang. Buat token baru (Bagian 3). |
| "Not Found" setelah masuk | Akun belum menjadi collaborator, atau undangan belum diterima (Bagian 2). |
| Perubahan belum tampil | Tunggu 2 menit lalu muat ulang (Ctrl+F5). Cek tab **Deployments** di Cloudflare. |
| Situs error setelah mengedit | Cloudflare menyimpan versi lama. Kirim tangkapan layar ke saya. |

---

## Blog (Artikel)

Menu **Blog (Artikel)** di /admin dipakai untuk menulis artikel tips dan wisata. Artikel tampil di halaman **/blog**, **/en/blog**, dan 4 artikel terbaru muncul di Beranda.

**Menambah artikel:** Blog (Artikel) > **Artikel Baru** > isi kolom > **Publish**.

| Kolom | Keterangan |
|---|---|
| Judul, Ringkasan, Isi artikel | Wajib (bahasa Indonesia) |
| Versi English | Opsional. Jika kosong, artikel EN memakai teks Indonesia |
| Tanggal terbit | Format tahun-bulan-tanggal. Artikel terbaru tampil paling atas |
| Foto sampul | Opsional. Disarankan lanskap (16:9), ukuran di bawah 300 KB |
| Tampilkan di website | Hilangkan centang untuk menyembunyikan (draf) |
| Contoh/dummy | Hilangkan centang pada artikel asli |

**Menulis isi artikel:** gunakan tombol di editor untuk judul bagian (H2), daftar, dan tebal. Cukup 300 sampai 800 kata.

**Menghapus artikel contoh:** buka artikel > hapus (Delete entry), atau hilangkan centang "Tampilkan di website".

**Sekali saja:** jalankan `node scripts/tambah-blog-cms.mjs` agar menu Blog muncul di /admin.

---

## Landing SEO (halaman kata kunci)

Menu **Landing SEO** berisi halaman yang menjawab pencarian Google seperti "rental mobil Tanjungpinang". Alamatnya: `/nama-file` (Indonesia) dan `/en/<alamat English>`. Tautannya otomatis muncul di footer ("Layanan Populer") dan sitemap.

**Halaman awal (contoh/dummy):** Rental Mobil Tanjungpinang, Sewa Mobil Bandara Raja Haji Fisabilillah, Rental Mobil Batam, Paket Wisata Bintan. Periksa dan sesuaikan isinya, lalu hilangkan centang "Contoh/dummy".

**Menambah halaman:** Landing SEO > **Halaman Landing Baru**.

| Kolom | Keterangan |
|---|---|
| Nama file (judul saat membuat) | Menjadi alamat Indonesia. Pakai kata kunci, huruf kecil, tanda hubung. Contoh: `rental-mobil-lagoi` |
| Alamat English | Contoh: `car-rental-lagoi` (kosong = sama dengan nama file) |
| Judul besar, Kalimat pembuka, Isi | Tulis alami, sebut kata kunci dan area. 300 sampai 600 kata lebih baik |
| Judul Google | Maks. 60 huruf, kata kunci di depan |
| Deskripsi Google | 140 sampai 160 huruf, ajakan memesan |
| Pertanyaan umum | 2 sampai 4 pertanyaan nyata dari pelanggan (muncul juga di Google) |
| Tampilkan armada / paket tour | Pilih sesuai topik halaman |

**Tips:** satu halaman = satu kata kunci utama. Jangan menyalin isi antarhalaman. Jangan menulis harga atau klaim yang belum pasti. Jika tidak ingin tampil, hilangkan centang "Tampilkan di website".

**Sekali saja:** jalankan `node scripts/tambah-landing-cms.mjs` agar menu muncul di /admin.

Setelah dipublikasikan, kirim alamat halaman baru lewat **Search Console > Inspeksi URL > Minta pengindeksan**.
