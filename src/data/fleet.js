// =====================================================
// DATA ARMADA - edit di sini untuk menambah/mengubah mobil
// SEMUA HARGA DI BAWAH ADALAH DUMMY (data contoh), ganti dengan harga asli.
// (Nanti di Sesi 4 data ini dipindah ke CMS /admin)
//
// Penjelasan kolom:
//   slug         : nama unik tanpa spasi (huruf kecil, pakai tanda -)
//   name         : nama mobil yang tampil
//   category     : 'City Car' | 'MPV' | 'Premium MPV' | 'Van'
//   seats        : jumlah kursi (angka)
//   transmission : 'Manual' | 'Automatic' | 'Manual / Automatic'
//   priceSelf    : harga lepas kunci per hari (angka, kosongkan dengan null jika tidak ada)
//   priceDriver  : harga dengan driver per hari (angka atau null)
//   priceNote    : catatan harga (contoh: 'Sudah termasuk BBM')
//   suitable     : cocok untuk apa
//   features     : daftar fasilitas
//   image        : nama file foto di folder public/armada/ (contoh: '/armada/avanza.jpg')
//                  kosongkan dengan null untuk memakai gambar placeholder
//   featured     : true = tampil di beranda
//   dummy        : true = tampil label "Data contoh" (hapus/ubah ke false jika data sudah asli)
// =====================================================

export const categories = ['City Car', 'MPV', 'Premium MPV', 'Van'];

export const fleet = [
  {
    slug: 'toyota-agya',
    name: 'Toyota Agya / Brio',
    category: 'City Car',
    seats: 5,
    transmission: 'Manual / Automatic',
    priceSelf: 250000,
    priceDriver: 450000,
    priceNote: 'BBM tidak termasuk',
    suitable: 'Perjalanan dalam kota, pasangan, bisnis singkat',
    features: ['AC', 'Audio', 'Irit BBM'],
    image: null,
    featured: false,
    dummy: true,
  },
  {
    slug: 'toyota-avanza',
    name: 'Toyota Avanza / Xenia',
    category: 'MPV',
    seats: 7,
    transmission: 'Manual / Automatic',
    priceSelf: 300000,
    priceDriver: 500000,
    priceNote: 'BBM tidak termasuk',
    suitable: 'Keluarga kecil, urusan bisnis',
    features: ['AC', 'Audio', 'Bagasi luas'],
    image: null,
    featured: true,
    dummy: true,
  },
  {
    slug: 'toyota-innova-reborn',
    name: 'Toyota Innova Reborn',
    category: 'Premium MPV',
    seats: 7,
    transmission: 'Automatic',
    priceSelf: null,
    priceDriver: 750000,
    priceNote: 'Dengan driver, BBM tidak termasuk',
    suitable: 'Tamu VVIP, perjalanan dinas, keluarga premium',
    features: ['AC double blower', 'Kursi nyaman', 'Audio', 'Bagasi luas'],
    image: null,
    featured: true,
    dummy: true,
  },
  {
    slug: 'toyota-hiace-commuter',
    name: 'Toyota Hiace Commuter',
    category: 'Van',
    seats: 14,
    transmission: 'Manual',
    priceSelf: null,
    priceDriver: 1300000,
    priceNote: 'Dengan driver & BBM',
    suitable: 'Rombongan wisata, outing perusahaan, group tour',
    features: ['AC', 'Audio', 'Bagasi besar', 'Cocok rombongan'],
    image: null,
    featured: true,
    dummy: true,
  },
];

export const formatRupiah = (n) =>
  'Rp' + Number(n).toLocaleString('id-ID');
