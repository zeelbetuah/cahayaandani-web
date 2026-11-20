// =====================================================
// DATA SITUS
// Data yang diedit lewat CMS (/admin) ada di folder src/content/:
//   settings.json, testimonials.json, faq.json, syarat.json, armada/
// File ini hanya memuat data tetap (menu, layanan) dan fungsi bantu.
// =====================================================

import settings from '../content/settings.json';
import testimonialData from '../content/testimonials.json';

export const site = settings;

export const waLink = (message = site.defaultMessage) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;

export const nav = [
  { label: 'Beranda', href: '/' },
  { label: 'Pilihan Armada', href: '/armada' },
  { label: 'Paket Tour', href: '/paket-tour' },
  { label: 'Sewa Korporat/VVIP', href: '/#layanan' },
  { label: 'Tentang Kami', href: '/tentang' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Kontak', href: '/kontak' },
];

export const footerLinks = [
  { label: 'Armada', href: '/armada' },
  { label: 'Paket Tour Bintan', href: '/paket-tour' },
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
  { icon: 'shield-check', title: 'Layanan VVIP & Profesional', text: 'Berpengalaman menangani kunjungan dinas instansi pemerintah serta tamu VIP.' },
  { icon: 'car', title: 'Armada Bersih & Terawat', text: 'Pilihan kendaraan dari City Car, Innova Reborn, hingga Hiace Commuter (14 seat).' },
  { icon: 'timer', title: 'Layanan 24/7', text: 'Siap melayani penjemputan bandara, pelabuhan, dan pemesanan kapan saja.' },
  { icon: 'wallet', title: 'Harga Transparan', text: 'Sewa mobil mulai dari Rp250.000.' },
  // { icon: 'globe', title: 'Mitra Wisata Internasional', text: 'Berpengalaman mendampingi wisatawan dari Singapura, Malaysia, dan negara lainnya.' },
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
    points: [
      { icon: 'landmark', text: 'Vihara Patung 1000' },
      { icon: 'sun', text: 'Gurun Pasir & Danau Biru Bintan' },
      { icon: 'waves', text: 'Lagoi Bay Bintan' },
      { icon: 'trees', text: 'Wisata Mangrove Bintan' },
    ],
  },
];

export const testimonials = testimonialData.items;
