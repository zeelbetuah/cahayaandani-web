// Jalankan sekali: node scripts/tambah-blog-cms.mjs
// Menambahkan koleksi "Blog" ke public/admin/config.yml (aman dijalankan berulang).
import fs from 'node:fs';
const file = 'public/admin/config.yml';
let s = fs.readFileSync(file, 'utf8');
if (s.includes('name: blog')) { console.log('Koleksi Blog sudah ada. Tidak ada yang diubah.'); process.exit(0); }
const block = `  - name: blog
    label: "Blog (Artikel)"
    label_singular: "Artikel"
    folder: src/content/blog
    extension: json
    format: json
    create: true
    slug: "{{slug}}"
    summary: "{{title}} ({{date}})"
    sortable_fields: ["date", "title"]
    fields:
      - { name: title, label: "Judul (Indonesia)", widget: string }
      - { name: title_en, label: "Judul (English, opsional)", widget: string, required: false }
      - { name: date, label: "Tanggal terbit", widget: datetime, time_format: false, date_format: "YYYY-MM-DD", format: "YYYY-MM-DD" }
      - { name: category, label: "Kategori (Indonesia)", widget: string, required: false }
      - { name: category_en, label: "Kategori (English, opsional)", widget: string, required: false }
      - { name: cover, label: "Foto sampul", widget: image, required: false }
      - { name: excerpt, label: "Ringkasan singkat (Indonesia)", widget: text }
      - { name: excerpt_en, label: "Ringkasan (English, opsional)", widget: text, required: false }
      - { name: body, label: "Isi artikel (Indonesia)", widget: markdown }
      - { name: body_en, label: "Isi artikel (English, opsional)", widget: markdown, required: false }
      - { name: published, label: "Tampilkan di website", widget: boolean, default: true, required: false }
      - { name: dummy, label: "Contoh/dummy (hapus centang jika sudah asli)", widget: boolean, default: false, required: false }
`;
const marker = '  - name: halaman';
if (!s.includes(marker)) { console.error('Penanda "  - name: halaman" tidak ditemukan. Hubungi saya.'); process.exit(1); }
fs.writeFileSync(file, s.replace(marker, block + marker));
console.log('Koleksi Blog ditambahkan.');
