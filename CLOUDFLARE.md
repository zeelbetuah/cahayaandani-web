# CLOUDFLARE.md - Panduan memasang situs ke Cloudflare Pages

Tujuan: situs tayang online gratis di alamat `namaproyek.pages.dev`. Domain sudah tersambung: `cahayaandanibintantravel.com`.
Panduan resmi: https://developers.cloudflare.com/pages/framework-guides/deploy-an-astro-site/

## Bagian A. Siapkan akun Cloudflare (gratis)

1. Buka https://dash.cloudflare.com/sign-up
2. Isi email dan password, klik **Sign up**.
3. Buka email, klik link verifikasi.
4. Jika diminta memilih paket, pilih **Free**. Tidak perlu kartu kredit.

## Bagian B. Unggah proyek ke GitHub

1. Masuk ke https://github.com, klik tanda **+** (kanan atas), pilih **New repository**.
2. Nama: `cahayaandani-web`. Pilih **Private**. Klik **Create repository**.
3. Di halaman repo kosong, klik link **uploading an existing file**.
4. Buka folder proyek di komputer. Pilih SEMUA isi folder KECUALI `node_modules`, `dist`, dan `.astro` (folder ini tidak perlu). Seret ke halaman GitHub.
   - Pastikan file `package.json` dan folder `src` ikut terunggah.
   - Jika file/folder yang diawali titik (`.gitignore`, `.node-version`) tidak terlihat, aktifkan "Show hidden files" di komputer.
5. Klik **Commit changes**.

## Bagian C. Hubungkan GitHub ke Cloudflare Pages

1. Di dashboard Cloudflare, buka **Workers & Pages**.
2. Klik **Create application**, pilih tab **Pages**.
3. Klik **Import an existing Git repository**, lalu **Connect GitHub**. Izinkan akses ke repo `cahayaandani-web`.
4. Pilih repo `cahayaandani-web`, klik **Begin setup**.
5. Isi:
   - **Production branch:** `main`
   - **Build command:** `npm run build`
   - **Build directory:** `dist`
6. (Opsional) ubah **Project name**, ini menentukan alamat `*.pages.dev`.
7. Klik **Save and Deploy**. Tunggu 1 sampai 3 menit.
8. Buka alamat `*.pages.dev` yang muncul. Cek halaman beranda, armada, FAQ, kontak.

## Setiap kali ada perubahan

Unggah file yang berubah ke GitHub (timpa file lama). Cloudflare otomatis membangun ulang dan memperbarui situs.
Di Sesi 4 (CMS) langkah ini otomatis lewat /admin.

## Jika gagal

- Build error terkait Node: pastikan file `.node-version` (isi `22`) ada di GitHub.
- Tampilan menu Cloudflare berbeda dari panduan ini (Cloudflare sedang menggabungkan Pages dan Workers): kirim tangkapan layar ke saya.

## Sebelum Sesi 7 (domain)

Domain `cahayaandanibintantravel.com` sudah terpasang. Jika mengganti domain, ubah juga `site` di `astro.config.mjs` dan `site_url` di `public/admin/config.yml`.
