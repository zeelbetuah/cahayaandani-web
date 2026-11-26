// Jalankan sekali: node scripts/tambah-landing-cms.mjs
// Menambahkan koleksi "Landing SEO" ke public/admin/config.yml (aman dijalankan berulang).
import fs from 'node:fs';
const file = 'public/admin/config.yml';
let s = fs.readFileSync(file, 'utf8');
if (s.includes('name: landing')) { console.log('Koleksi Landing SEO sudah ada. Tidak ada yang diubah.'); process.exit(0); }
const block = `  - name: landing
    label: "Landing SEO (Halaman Kata Kunci)"
    label_singular: "Halaman Landing"
    folder: src/content/landing
    extension: json
    format: json
    create: true
    slug: "{{slug}}"
    summary: "{{title}}"
    fields:
      - { name: title, label: "Nama pendek (Indonesia). Untuk menu footer dan remah roti", widget: string }
      - { name: title_en, label: "Nama pendek (English)", widget: string, required: false }
      - { name: slugEn, label: "Alamat English (huruf kecil, pakai tanda hubung). Contoh: car-rental-tanjungpinang", widget: string, required: false }
      - { name: area, label: "Area layanan (untuk Google). Contoh: Tanjungpinang", widget: string, required: false }
      - { name: h1, label: "Judul besar halaman (Indonesia)", widget: string }
      - { name: h1_en, label: "Judul besar halaman (English)", widget: string, required: false }
      - { name: intro, label: "Kalimat pembuka (Indonesia)", widget: text }
      - { name: intro_en, label: "Kalimat pembuka (English)", widget: text, required: false }
      - { name: body, label: "Isi halaman (Indonesia)", widget: markdown }
      - { name: body_en, label: "Isi halaman (English)", widget: markdown, required: false }
      - { name: seoTitle, label: "Judul Google (Indonesia, maks. 60 huruf)", widget: string, required: false }
      - { name: seoTitle_en, label: "Judul Google (English)", widget: string, required: false }
      - { name: seoDescription, label: "Deskripsi Google (Indonesia, 140-160 huruf)", widget: text, required: false }
      - { name: seoDescription_en, label: "Deskripsi Google (English)", widget: text, required: false }
      - { name: cover, label: "Gambar pratinjau tautan (opsional)", widget: image, required: false }
      - name: faq
        label: "Pertanyaan umum"
        widget: list
        required: false
        fields:
          - { name: q, label: "Pertanyaan (Indonesia)", widget: string }
          - { name: q_en, label: "Pertanyaan (English)", widget: string, required: false }
          - { name: a, label: "Jawaban (Indonesia)", widget: text }
          - { name: a_en, label: "Jawaban (English)", widget: text, required: false }
      - { name: waMessage, label: "Pesan WhatsApp otomatis (Indonesia)", widget: text, required: false }
      - { name: waMessage_en, label: "Pesan WhatsApp otomatis (English)", widget: text, required: false }
      - { name: showFleet, label: "Tampilkan armada unggulan", widget: boolean, default: true, required: false }
      - { name: showTours, label: "Tampilkan paket tour unggulan", widget: boolean, default: false, required: false }
      - { name: published, label: "Tampilkan di website", widget: boolean, default: true, required: false }
      - { name: dummy, label: "Contoh/dummy (hapus centang jika sudah asli)", widget: boolean, default: false, required: false }
`;
const marker = '  - name: halaman';
if (!s.includes(marker)) { console.error('Penanda "  - name: halaman" tidak ditemukan. Hubungi saya.'); process.exit(1); }
fs.writeFileSync(file, s.replace(marker, block + marker));
console.log('Koleksi Landing SEO ditambahkan.');
