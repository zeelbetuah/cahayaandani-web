# ADMIN-GUIDE.md - Panduan mengelola situs lewat /admin

Alamat panel: https://cahayaandanibintantravel.com/admin

Lewat panel ini kamu bisa mengubah mobil dan harga, paket tour, foto, blog, halaman landing SEO, FAQ, syarat sewa, testimoni, kontak, dan nomor WhatsApp. Tanpa coding.
Setiap kali menekan **Publish**, perubahan tersimpan ke GitHub lalu Cloudflare memperbarui situs otomatis (sekitar 1 sampai 2 menit). Setelah itu muat ulang situs dengan Ctrl+F5.

**Daftar isi**
1. Pengaturan awal (sekali, pemilik repo)
2. Mengundang pengelola kedua dan membuat token
3. Masuk ke /admin
4. Skrip sekali jalan (menu CMS tambahan)
5. Pekerjaan sehari-hari
6. Ukuran foto
7. Daftar periksa setelah konten asli diisi
8. Jika ada masalah

---

## 1. Pengaturan awal (sekali, pemilik repo)

1. Buka GitHub, repo `cahayaandani-web`.
2. Buka file `public/admin/config.yml`, klik ikon pensil.
3. Cari `repo: GANTI-USERNAME/cahayaandani-web`. Ganti `GANTI-USERNAME` dengan nama akun GitHub pemilik repo. Contoh: alamat `https://github.com/budi/cahayaandani-web` ditulis `repo: budi/cahayaandani-web`.
4. **Commit changes**. Tunggu Cloudflare selesai (1 sampai 2 menit).

PENTING: isi folder `src/content/` adalah data hidup yang diubah lewat /admin. Jangan menimpanya dari komputer. File `public/admin/config.yml` memuat nama akun GitHub asli, jadi jangan ditimpa juga (perubahannya dilakukan lewat skrip di bagian 4).

---

## 2. Mengundang pengelola kedua dan membuat token

### 2A. Mengundang (dilakukan pemilik repo)
1. GitHub > repo `cahayaandani-web` > **Settings** > **Collaborators** > **Add people**.
2. Masukkan username atau email pengelola kedua, klik **Add**.
3. Pengelola kedua membuka email dari GitHub dan klik **Accept invitation**.

Pengelola kedua perlu akun GitHub gratis (boleh masuk dengan Google).

### 2B. Token pemilik repo (terbatas, lebih aman)
1. GitHub: foto profil > **Settings** > **Developer settings** > **Personal access tokens** > **Fine-grained tokens** > **Generate new token**.
2. Isi: **Token name** `cms-cahaya-andani`; **Expiration** 90 hari atau lebih; **Repository access** > **Only select repositories** > `cahayaandani-web`; **Permissions** > **Repository permissions** > **Contents** = **Read and write**.
3. **Generate token**, lalu salin (hanya tampil sekali).

### 2C. Token pengelola kedua (klasik)
GitHub belum mengizinkan token fine-grained dipakai collaborator pada repo pribadi orang lain, jadi pakai token klasik:
1. Foto profil > **Settings** > **Developer settings** > **Personal access tokens** > **Tokens (classic)** > **Generate new token (classic)**.
2. **Note** `cms-cahaya-andani`; **Expiration** 90 hari atau lebih; centang scope **repo**.
3. **Generate token**, lalu salin.

Keamanan: jangan membagikan token, dan jangan menyimpannya di chat atau email. Token klasik berlaku untuk semua repo akun itu, jadi lebih baik pakai akun GitHub khusus pekerjaan ini. Alternatif jangka panjang: pindahkan repo ke GitHub Organization gratis.
Token punya masa berlaku. Jika /admin menolak login suatu hari, buat token baru dengan langkah yang sama.

---

## 3. Masuk ke /admin

1. Buka `https://cahayaandanibintantravel.com/admin`.
2. Pilih **Sign In with Token**, tempel token, masuk. Browser mengingatnya di perangkat yang sama.
3. Menu kiri:
   - **Armada (Mobil)**
   - **Paket Tour**
   - **Blog (Artikel)**
   - **Landing SEO (Halaman Kata Kunci)**
   - **Pengaturan & Halaman** (Info Perusahaan dan Kontak, FAQ, Syarat Sewa, Testimoni, Tampilan Beranda)
4. Ubah isian, klik **Publish**, tunggu 1 sampai 2 menit.

Jika sebuah menu atau kolom belum muncul, jalankan skrip yang sesuai di bagian 4.

---

## 4. Skrip sekali jalan (menambah menu dan kolom di /admin)

Skrip hanya menambah baris di `public/admin/config.yml`. Aman dijalankan berulang (jika sudah ada, tidak ada yang diubah). Tidak mengubah baris `repo:`.

Cara: buka terminal di folder proyek, jalankan, lalu commit dan push.

| Perintah | Menambah |
|---|---|
| `node scripts/tambah-kolom-en.mjs` | 23 kolom "(EN)" untuk terjemahan Inggris |
| `node scripts/tambah-seo-cms.mjs` | Kolom Judul dan Deskripsi Google di mobil dan paket tour |
| `node scripts/tambah-beranda-cms.mjs` | Menu Tampilan Beranda (foto) |
| `node scripts/tambah-blog-cms.mjs` | Menu Blog (Artikel) |
| `node scripts/tambah-landing-cms.mjs` | Menu Landing SEO |
| `node scripts/tambah-bagian-cms.mjs` | Pengaturan Bagian Beranda: tampil/sembunyi, warna atau foto latar tiap bagian (jalankan setelah `tambah-beranda-cms.mjs`). Menggantikan `tambah-latar-cms.mjs` yang tidak perlu dijalankan lagi |
| `node scripts/tambah-hero-halaman-cms.mjs` | Menu Tampilan Halaman (Hero): warna atau foto banner halaman selain Beranda |
| `node scripts/tambah-kartu-cms.mjs` | Menu Kartu Beranda: atur kartu Mengapa Memilih dan Layanan Utama |
| `node scripts/tambah-ulasan-cms.mjs` | Sakelar ulasan Google (Elfsight) on/off di Tampilan Beranda |
| `node scripts/tambah-judul-hero-cms.mjs` | Kolom Judul hero (ID/EN) dan warna baris atas di Tampilan Beranda; juga menyambungkan `Home.astro` (jalankan setelah `tambah-tentang-cms.mjs`) |
| `node scripts/tambah-tentang-cms.mjs` | Kolom Sub teks hero di Tampilan Beranda, dan menu Tentang Kami (profil, visi, legalitas) |
| `node scripts/tambah-sembunyi-cms.mjs` | Sakelar "Tampilkan di website" di Armada dan Paket Tour |

Cara memeriksa: setelah push dan Cloudflare selesai, muat ulang /admin. Menu atau kolom baru harus muncul.
Cara membatalkan (sebelum commit): `git checkout public/admin/config.yml`.

---

## 5. Pekerjaan sehari-hari

### 5.1 Mobil
**Armada (Mobil)** > **New Mobil**: isi nama, kategori, kursi, transmisi, harga, fasilitas, dan unggah foto.
- Matikan **Tandai sebagai Data Contoh** jika data sudah asli (label kuning di situs hilang).
- Nyalakan **Tampil di Beranda** hanya untuk mobil unggulan (disarankan 3).
- Setiap mobil otomatis punya halaman sendiri, contoh `/armada/toyota-innova-reborn`. Alamat dibuat dari nama file. Jangan mengganti nama file yang sudah tayang, karena alamat lama hilang.
- **Judul untuk Google** (sekitar 60 huruf) dan **Deskripsi untuk Google** (sekitar 150 huruf) boleh dikosongkan, maka dibuat otomatis.

**Menyembunyikan mobil yang belum tersedia:** buka mobil, matikan **Tampilkan di website**, Publish. Mobil hilang dari daftar armada, beranda, halaman detail, dan sitemap, tetapi datanya tetap tersimpan. Nyalakan lagi saat sudah tersedia. (Sakelar ini perlu skrip `tambah-sembunyi-cms.mjs`, bagian 4.)

### 5.2 Paket tour
Menu **Paket Tour** sama seperti mobil: harga dewasa/anak, rute (urut dari awal), apa yang termasuk, titik kumpul, foto. Nyalakan **Tampil di Beranda** untuk 2 sampai 3 paket unggulan. Paket yang belum tersedia disembunyikan dengan mematikan **Tampilkan di website**. Data awal masih contoh: sesuaikan dengan paket asli lalu matikan tanda data contoh.

### 5.3 Bahasa Inggris (EN)
Situs dua bahasa: Indonesia (alamat biasa) dan Inggris (`/en/...`). Tombol **ID | EN** ada di menu.
Urutan terjemahan data: (1) kolom **(EN)** di /admin jika diisi, (2) draf bawaan `src/i18n/en-draft.js` bila teks Indonesia masih sama persis, (3) teks Indonesia.
Jadi **saat mengubah teks Indonesia, isi juga kolom (EN)** di bawahnya. Untuk daftar (fasilitas, rute), isi dengan urutan yang sama. Untuk item baru, selalu isi kolom EN.
Teks tetap situs (menu, tombol) ada di `src/i18n/ui.js`. Minta saya untuk mengubahnya.

### 5.4 Tampilan Beranda
**Pengaturan & Halaman** > **Tampilan Beranda (Foto)**. Semua boleh kosong (memakai tampilan bawaan).
- **Foto Latar Hero:** 3 sampai 5 foto, berganti tiap 6 detik. Isi nama lokasi (dan versi EN) yang tampil kecil di pojok.
- **Foto Lingkaran "Layanan Utama":** 3 foto: Sewa Mobil, Korporat, Paket Wisata.
- **Pengaturan Bagian Beranda:** satu kotak per bagian (Mengapa Memilih, Layanan Utama, Armada, Paket Tour, Ulasan, Blok Blog, Tentang Kami, Kontak). Klik nama bagian untuk membukanya:
  - **Tampilkan bagian ini:** matikan untuk menyembunyikan bagian dari Beranda (hero selalu tampil).
  - **Latar bagian:** *Bawaan* (krem), *Warna*, atau *Foto*.
  - **Warna latar:** dipakai jika Latar = Warna. Warna teks menyesuaikan otomatis (warna gelap = teks putih, warna terang = teks gelap).
  - **Foto latar:** dipakai jika Latar = Foto. Lanskap sekitar 1920x1080, di bawah 600 KB. Foto diberi lapisan gelap dan teks putih. Jika Latar = Foto tetapi foto kosong, tampil bawaan.
  - **Foto diam:** nyala = foto tidak ikut bergulir (efek foto diam di balik bagian); mati = foto ikut bergulir.
  Kartu putih (mobil, paket tour, ulasan, kontak) tetap putih di atas latar apa pun. Bagian "Mengapa Memilih" tampil sebagai kartu ikon tanpa foto.

### 5.4b Tampilan Halaman (Hero)
**Pengaturan & Halaman** > **Tampilan Halaman (Hero)**. Mengatur banner judul di Armada, Paket Tour, Tentang, Kontak, FAQ, Syarat, Blog, dan Landing SEO (Beranda diatur di Tampilan Beranda).
- **Pengaturan Umum:** satu pilihan Bawaan, Warna, atau Foto yang berlaku untuk semua halaman itu.
- **Pengaturan Per Halaman:** buka nama halaman untuk menggantikan pengaturan umum hanya di halaman itu. *Ikut pengaturan umum* = memakai pengaturan umum, *Bawaan* = gradasi gelap merah walau pengaturan umum diisi.
- **Warna:** pilih warna gelap. Warna terlalu terang otomatis digelapkan supaya menu putih di atas banner tetap terbaca.
- **Foto:** lanskap lebar (sekitar 1920x600 atau lebih), di bawah 500 KB. Foto diberi lapisan gelap tipis.
- Halaman detail mengikuti induknya: detail mobil mengikuti Armada, detail paket mengikuti Paket Tour, artikel mengikuti Blog.

### 5.4c Judul hero, sub teks hero, dan halaman Tentang Kami

**Judul hero (Beranda):** Tampilan Beranda > **Judul hero** (Indonesia dan English). Pisahkan dua baris dengan tanda `|`, contoh: `Sewa Mobil & Travel Terpercaya | di Tanjungpinang, Bintan & Batam`. Teks sebelum `|` menjadi baris atas dan warnanya diatur di kolom **Warna baris atas judul hero**; teks sesudahnya putih. Tanpa tanda `|` seluruh judul putih. Kosong = judul bawaan.

**Sub teks hero (Beranda):** /admin > Pengaturan & Halaman > Tampilan Beranda > kolom **Sub teks hero** (Indonesia dan English). Kosong = memakai teks bawaan.

**Tentang Kami:** /admin > Pengaturan & Halaman > **Tentang Kami**.

| Kolom | Fungsi |
|---|---|
| Profil | Paragraf profil perusahaan. Kosong = teks bawaan |
| Visi | Paragraf visi. Kosong = teks bawaan |
| Judul bagian tambahan | Contoh: Legalitas Usaha. Kosong = "Legalitas & Informasi Tambahan" |
| Isi bagian tambahan | Contoh: nomor NIB, izin usaha, akta pendirian, NPWP. Mendukung daftar (`- item`), tebal (`**teks**`), dan tautan. **Kosong = bagian ini tidak tampil** |

Kolom English kosong = memakai versi Indonesia. Motto dan Cakupan Area tetap diambil dari menu Info Perusahaan.

### 5.4d Kartu Beranda (Mengapa Memilih dan Layanan Utama)

/admin > Pengaturan & Halaman > **Kartu Beranda**. Berisi dua daftar. Tombol **Add** menambah kartu, ikon tempat sampah menghapus, tarik untuk menggeser urutan.

| Daftar | Isi tiap kartu |
|---|---|
| Mengapa Memilih Cahaya Andani | Ikon, judul, isi (ID dan EN). Tampil di Beranda dan halaman Tentang Kami |
| Layanan Utama Kami | Judul, foto lingkaran (kosong = foto urutan di Tampilan Beranda, lalu ikon), daftar poin (ikon, teks), tujuan dan teks tombol |

Kolom English kosong = memakai versi Indonesia. Jika semua kartu dihapus, situs memakai teks bawaan. Nomor 1, 2, 3 pada layanan mengikuti urutan.

### 5.5 Blog
**Blog (Artikel)** > **Artikel Baru**. Artikel tampil di `/blog`, `/en/blog`, dan 4 yang terbaru di beranda.

| Kolom | Keterangan |
|---|---|
| Judul, Ringkasan, Isi | Wajib (Indonesia) |
| Versi English | Opsional. Kosong = memakai teks Indonesia |
| Tanggal terbit | Tahun-bulan-tanggal. Terbaru tampil paling atas |
| Foto sampul | Opsional, lanskap 16:9 |
| Tampilkan di website | Hilangkan centang untuk draf |
| Contoh/dummy | Hilangkan centang pada artikel asli |

Isi memakai editor (judul bagian, daftar, tebal). Cukup 300 sampai 800 kata. Menghapus artikel contoh: buka artikel, **Delete entry**.

### 5.6 Landing SEO (halaman kata kunci)
Halaman yang menjawab pencarian seperti "rental mobil Tanjungpinang". Alamat: `/nama-file` (Indonesia) dan `/en/<alamat English>`. Tautannya otomatis ada di footer ("Layanan Populer") dan sitemap.
Halaman awal (contoh): Rental Mobil Tanjungpinang, Sewa Mobil Bandara Raja Haji Fisabilillah, Rental Mobil Batam, Paket Wisata Bintan. Periksa isinya, lalu hilangkan centang "Contoh/dummy".

Menambah halaman: **Landing SEO** > **Halaman Landing Baru**.

| Kolom | Keterangan |
|---|---|
| Nama file (judul saat membuat) | Jadi alamat Indonesia. Kata kunci, huruf kecil, tanda hubung. Contoh `rental-mobil-lagoi` |
| Alamat English | Contoh `car-rental-lagoi` (kosong = sama dengan nama file) |
| Judul besar, Kalimat pembuka, Isi | Tulis alami, sebut kata kunci dan area, 300 sampai 600 kata |
| Judul Google / Deskripsi Google | Maks. 60 huruf / 140 sampai 160 huruf |
| Pertanyaan umum | 2 sampai 4 pertanyaan nyata (juga muncul di Google) |
| Tampilkan armada / paket tour | Pilih sesuai topik |

Satu halaman = satu kata kunci utama. Jangan menyalin isi antarhalaman. Jangan menulis harga atau klaim yang belum pasti. Setelah tayang, kirim alamatnya lewat Search Console > Inspeksi URL > Minta pengindeksan (lihat `SEO-GUIDE.md`).

### 5.7 FAQ, Syarat Sewa, Testimoni
**Pengaturan & Halaman** > pilih bagiannya, ubah, Publish. Teks FAQ dan Syarat masih umum: sesuaikan dengan kebijakan asli.

### 5.8 Kontak dan nomor WhatsApp
**Pengaturan & Halaman** > **Info Perusahaan & Kontak**.
- **Nomor WhatsApp Booking:** format `628xxxxxxxxx` (tanpa `+`, spasi, atau `0` di depan). Semua tombol WhatsApp ikut berubah.
- **Nama Brand:** `Cahaya Andani Rent Car & Travel`. Tampil di header dan judul tab semua halaman.

### 5.9 Ulasan Google (Elfsight)
Menampilkan ulasan Google asli di beranda. Paket gratis Elfsight dibatasi 200 views per bulan dan memuat label Elfsight. Jika kuota habis, kosongkan ID dan situs kembali memakai testimoni manual.
1. https://elfsight.com/google-reviews-widget, buat akun (Free).
2. **Create widget**, cari bisnis **Cahaya Andani**, pilih tampilan.
3. **Add to website** > **HTML**. Cari teks seperti `elfsight-app-1a2b3c4d-...`.
4. Salin bagian setelah `elfsight-app-` (atau seluruhnya, keduanya diterima).
5. /admin > **Info Perusahaan & Kontak** > **ID Widget Google Review Elfsight**, tempel, Publish.
Tidak perlu menempel script apa pun.

---

## 6. Ukuran foto

| Untuk | Ukuran | Berat maksimal |
|---|---|---|
| Foto mobil dan paket tour | JPG lanskap 16:10, lebar sekitar 1200 px | 500 KB |
| Foto latar hero | JPG lanskap 16:9, sekitar 1920x1080 | 500 KB |
| Foto kartu dan lingkaran beranda | JPG lanskap, lebar sekitar 1000 px | 300 KB |
| Sampul blog | JPG lanskap 16:9, lebar sekitar 1200 px | 300 KB |

Kompres dulu (misalnya di squoosh.app). Foto besar membuat situs lambat. Isi nama file yang jelas (contoh `innova-reborn-putih.jpg`).

---

## 7. Daftar periksa setelah konten asli diisi

- [ ] Semua skrip bagian 4 sudah dijalankan.
- [ ] Nomor WhatsApp, telepon, dan alamat benar.
- [ ] Harga mobil dan paket tour asli, tanda "Data contoh" sudah mati.
- [ ] Foto mobil, paket tour, dan beranda sudah diunggah.
- [ ] 3 artikel contoh diganti atau dihapus, dan 4 halaman landing sudah diperiksa.
- [ ] FAQ dan Syarat Sewa sesuai kebijakan asli.
- [ ] Kolom (EN) terisi untuk item baru.
- [ ] Google Search Console dan Google Business Profile aktif (`SEO-GUIDE.md`).
- [ ] Ulasan Google (Elfsight) terpasang atau testimoni manual sudah benar.

---

## 8. Jika ada masalah

| Masalah | Solusi |
|---|---|
| "Failed to load config" atau gagal masuk | Pastikan `repo:` di `config.yml` benar (bagian 1). |
| "Bad credentials" atau token ditolak | Token salah atau kedaluwarsa. Buat token baru (bagian 2). |
| "Not Found" setelah masuk | Akun belum collaborator atau undangan belum diterima (bagian 2A). |
| Menu Blog, Landing, atau Beranda tidak muncul | Skrip bagian 4 belum dijalankan atau belum di-push. |
| Perubahan belum tampil | Tunggu 2 menit, Ctrl+F5, cek tab **Deployments** di Cloudflare. |
| Situs error setelah mengedit | Cloudflare menyimpan versi lama. Kirim tangkapan layar ke saya. |
| `git push` ditolak | Jalankan `git pull --rebase origin main`, lalu push lagi (ada perubahan dari /admin). |
| Git error `bad object ... .rsls` | File sisa Resilio Sync di folder `.git`. Hapus file `.rsls` di dalam `.git`, dan jangan sinkronkan `.git` lewat Resilio. |
