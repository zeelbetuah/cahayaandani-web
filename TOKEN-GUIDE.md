# TOKEN-GUIDE.md - Membuat Token GitHub untuk /admin

Login /admin memakai **Sign In Using Access Token**.
Tombol "Sign In with GitHub" tidak dipakai (butuh OAuth proxy yang tidak dipasang).

## Penting

- Token dibuat di **pengaturan akun** GitHub, BUKAN di pengaturan repo.
  (Repo > Settings > Secrets and variables bukan untuk ini.)
- Jenis token yang dipakai tergantung siapa orangnya:

| Siapa | Jenis token |
|-------|-------------|
| Pemilik repo | Fine-grained (disarankan) atau Classic |
| Collaborator (akun lain) | **Classic saja** |

Alasan: fine-grained token hanya bisa menjangkau repo milik "Resource owner" yang dipilih
(akun sendiri atau organisasi). Repo milik akun pribadi orang lain tidak muncul, walaupun
sudah menjadi collaborator. Ini batasan GitHub.

## Cara A: Classic token (untuk collaborator, boleh juga untuk pemilik)

1. github.com > foto profil > **Settings**.
2. Sidebar kiri paling bawah > **Developer settings**.
3. **Personal access tokens** > **Tokens (classic)**.
4. **Generate new token** > **Generate new token (classic)**.
5. Isi:
   - **Note**: `cahayaandani-admin`
   - **Expiration**: pilih masa berlaku (catat tanggalnya, setelah itu token mati).
   - **Select scopes**: centang **repo** saja (semua turunannya ikut tercentang, biarkan).
6. **Generate token**.
7. **Salin sekarang** (awalan `ghp_`). Token hanya tampil sekali.

Catatan: classic token berlaku untuk semua repo yang bisa diakses akun itu. Karena itu
akun collaborator sebaiknya hanya menjadi collaborator di repo yang memang perlu.

## Cara B: Fine-grained token (khusus pemilik repo)

1. Settings > Developer settings > Personal access tokens > **Fine-grained tokens** > **Generate new token**.
2. Isi:
   - **Token name**: `cahayaandani-admin`
   - **Expiration**: pilih masa berlaku.
   - **Resource owner**: akun pemilik repo.
   - **Repository access**: pilih **Only select repositories** > `cahayaandani-web`.
     Jangan pilih "All repositories".
3. **Permissions** > **Add permissions** > **Contents** > **Read and write**.
   (Metadata Read-only otomatis aktif. Izin lain jangan ditambah.)
4. **Generate token**, salin (awalan `github_pat_`).

## Memakai token di /admin

1. Buka `https://cahayaandanibintantravel.com/admin`.
2. Klik **Sign In Using Access Token**.
3. Tempel token, lanjutkan.
4. Token tersimpan di browser itu saja. Di perangkat/browser lain, tempel lagi.

## Menambah collaborator

1. Pemilik: repo > Settings > **Collaborators** > **Add people** > ketik username/email.
2. Repo pribadi: collaborator otomatis punya akses baca dan tulis (tidak ada pilihan peran).
3. Collaborator **menerima undangan** (email atau notifikasi GitHub).
4. Collaborator membuat **classic token** (Cara A) di akunnya sendiri.
5. Cabut akses: repo > Settings > Collaborators > ikon tempat sampah.

## Masalah umum

| Gejala | Penyebab | Solusi |
|--------|----------|--------|
| Authentication aborted | Memakai tombol "Sign In with GitHub" | Pakai Access Token |
| Repo tidak muncul / hanya ada "All repositories" di fine-grained | Akun collaborator, bukan pemilik | Pakai classic token (Cara A) |
| Token ditolak / 401 | Kedaluwarsa atau salah salin | Buat token baru, salin utuh tanpa spasi |
| 403 / tidak bisa simpan | Scope `repo` tidak dicentang, atau (fine-grained) Contents hanya Read | Buat ulang dengan scope benar |
| Login berhasil tapi data kosong | `repo:` di `public/admin/config.yml` salah | Isi `USERNAME-GITHUB/cahayaandani-web` |

## Keamanan

- Jangan kirim token lewat chat, email, atau commit ke repo.
- Jika token bocor: Settings > Developer settings > hapus token itu, buat yang baru.
- Selalu beri masa berlaku, jangan "No expiration".