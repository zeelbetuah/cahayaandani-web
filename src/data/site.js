// =====================================================
// DATA SITUS - edit di sini untuk mengubah isi situs
// (Nanti di Sesi 4 data ini dipindah ke CMS /admin)
// =====================================================

export const site = {
  name: 'Cahaya Andani Rent Car',
  legalName: 'CV Berkah Cahaya Andani',
  motto: 'We Prepare The Best For You',
  // Nomor WhatsApp utama untuk booking (format internasional tanpa + atau 0)
  whatsapp: '6282284340488',
  // Nomor telepon yang tampil di situs
  phones: ['0823-9196-6565', '0823-8577-5444'],
  instagram: 'cahaya_andani_rentcar_travel',
  instagramUrl: 'https://www.instagram.com/cahaya_andani_rentcar_travel/',
  facebookUrl: 'https://www.facebook.com/cahaya.andani.car.rent/',
  mapsUrl: 'https://maps.app.goo.gl/SaSbEM6yzGDKg1ZJ9',
  hours: 'Layanan 24 Jam (Senin - Minggu)',
  address:
    'Perumahan Bandara Asri Blok C2 No. 25, Batu IX, Tanjungpinang Timur, Kota Tanjungpinang, Kepulauan Riau 29122',
  areas: ['Tanjungpinang', 'Pulau Bintan', 'Batam'],
  startingPrice: 'Rp250.000',
  defaultMessage:
    'Halo Cahaya Andani Rent Car, saya ingin bertanya mengenai ketersediaan unit sewa mobil / paket wisata Bintan.',
};

export const waLink = (message = site.defaultMessage) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;

export const nav = [
  { label: 'Beranda', href: '/' },
  { label: 'Layanan & Paket', href: '/#layanan' },
  { label: 'Pilihan Armada', href: '/armada' },
  { label: 'Sewa Korporat/VVIP', href: '/#layanan' },
  { label: 'Tentang Kami', href: '/tentang' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Kontak', href: '/kontak' },
];

export const footerLinks = [
  { label: 'Armada', href: '/armada' },
  { label: 'Paket Wisata Bintan', href: '/#layanan' },
  { label: 'Sewa Korporat', href: '/#layanan' },
  { label: 'Syarat & Ketentuan', href: '/syarat-sewa' },
  { label: 'FAQ', href: '/faq' },
];

export const pickupLocations = [
  'Tanjungpinang',
  'Bandara Raja Haji Fisabilillah',
  'Pelabuhan Sri Bintan Pura',
  'Lagoi Bintan',
  'Batam',
];

export const serviceTypes = ['Lepas Kunci', 'Dengan Driver', 'Paket Wisata One Day Trip'];

export const whyUs = [
  { icon: '🛡️', title: 'Layanan VVIP & Profesional', text: 'Berpengalaman menangani kunjungan dinas instansi pemerintah serta tamu VIP.' },
  { icon: '🚗', title: 'Armada Bersih & Terawat', text: 'Pilihan kendaraan dari City Car, Innova Reborn, hingga Hiace Commuter (14 seat).' },
  { icon: '⏱️', title: 'Layanan 24/7', text: 'Siap melayani penjemputan bandara, pelabuhan, dan pemesanan kapan saja.' },
  { icon: '💸', title: 'Harga Transparan', text: 'Sewa mobil mulai dari Rp250.000.' },
  { icon: '🌏', title: 'Mitra Wisata Internasional', text: 'Berpengalaman mendampingi wisatawan dari Singapura, Malaysia, dan negara lainnya.' },
];

export const services = [
  {
    title: 'Sewa Mobil Lepas Kunci & Driver',
    points: [
      'Lepas Kunci (Self Drive): hemat dan fleksibel di Tanjungpinang dan Bintan.',
      'Dengan Driver Profesional: aman, nyaman, paham rute lokal.',
      'Harga mulai Rp250.000/hari.',
    ],
  },
  {
    title: 'Rental Korporat & Dinas',
    points: [
      'Kontrak sewa jangka panjang (bulanan hingga tahunan) untuk perusahaan, BUMN, dan kementerian.',
      'Layanan khusus penjemputan tamu penting VVIP/protokoler.',
    ],
  },
  {
    title: 'Paket Wisata One Day Trip Bintan',
    points: ['⛩️ Vihara Patung 1000', '🏜️ Gurun Pasir & Danau Biru Bintan', '🏖️ Lagoi Bay Bintan', '🛶 Wisata Mangrove Bintan'],
  },
];

// Data armada ada di src/data/fleet.js

export const testimonials = [
  { text: 'Layanan sangat memuaskan, driver tepat waktu dan paham jalanan di Bintan & Tanjungpinang. Sangat merekomendasikan Cahaya Andani untuk kunjungan dinas maupun liburan!', by: 'Kunjungan Dinas Instansi Government' },
  { text: 'Full Day All-In package was awesome! Seamless transfer from ferry terminal to Lagoi Bay.', by: 'Tourist from Singapore' },
];
