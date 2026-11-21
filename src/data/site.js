// =====================================================
// DATA SITUS
// Data yang diedit lewat CMS (/admin) ada di folder src/content/:
//   settings.json, testimonials.json, faq.json, syarat.json, armada/
// Teks tetap (menu, layanan) ada di src/i18n/ui.js.
// =====================================================

import settings from '../content/settings.json';
import testimonialData from '../content/testimonials.json';
import { tr } from '../i18n/index.js';

export const site = settings;

export const waLink = (message = site.defaultMessage) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;

// Pesan WhatsApp bawaan sesuai bahasa (kolom defaultMessage_en di CMS diutamakan).
export const waMsg = (lang) => tr(lang, site, 'defaultMessage');

export const testimonials = testimonialData.items;
