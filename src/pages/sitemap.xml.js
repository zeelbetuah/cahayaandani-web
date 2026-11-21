// Peta situs untuk Google: semua halaman ID dan EN lengkap dengan padanan bahasanya.
import { routes } from '../i18n/index.js';

export function GET({ site }) {
  const origin = (site ?? new URL('https://cahayaandanibintantravel.com')).origin;
  const abs = (p) => origin + p;
  const urls = Object.values(routes).flatMap((r) =>
    ['id', 'en'].map(
      (lang) =>
        `  <url>\n    <loc>${abs(r[lang])}</loc>\n` +
        `    <xhtml:link rel="alternate" hreflang="id" href="${abs(r.id)}"/>\n` +
        `    <xhtml:link rel="alternate" hreflang="en" href="${abs(r.en)}"/>\n` +
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(r.id)}"/>\n  </url>`
    )
  );
  const xml =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' +
    urls.join('\n') +
    '\n</urlset>\n';
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
