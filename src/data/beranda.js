// Foto beranda dibaca dari src/content/beranda.json (diedit lewat /admin > Tampilan Beranda).
// Semua boleh kosong: situs memakai latar gradasi dan ikon sebagai cadangan.
import data from '../content/beranda.json';

const img = (x) => (typeof x === 'string' ? x : x?.image) || '';

export const heroSlides = (data.heroSlides ?? []).filter((s) => img(s));
export const whyPhotos = (data.whyPhotos ?? []).map(img);
export const servicePhotos = (data.servicePhotos ?? []).map(img);
export const backdropPhoto = img(data.backdropPhoto);
