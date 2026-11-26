// Peta situs untuk Google: semua halaman ID dan EN (termasuk halaman detail), lengkap dengan padanan bahasanya.
import { routes, detailPath } from '../i18n/index.js';
import { fleet } from '../data/fleet.js';
import { tours } from '../data/tours.js';
import { posts } from '../data/blog.js';
import { landings, landingPath } from '../data/landing.js';

export function GET({ site }) {
  const origin = (site ?? new URL('https://cahayaandanibintantravel.com')).origin;
  const abs = (p) => origin + p;
  const pairs = [
    ...Object.values(routes),
    ...fleet.map((c) => ({ id: detailPath('id', 'fleet', c.slug), en: detailPath('en', 'fleet', c.slug) })),
    ...tours.map((t) => ({ id: detailPath('id', 'tours', t.slug), en: detailPath('en', 'tours', t.slug) })),
    ...landings.map((x) => ({ id: landingPath('id', x), en: landingPath('en', x) })),
    ...posts.map((x) => ({ id: detailPath('id', 'blog', x.slug), en: detailPath('en', 'blog', x.slug) })),
  ];
  const urls = pairs.flatMap((r) =>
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
