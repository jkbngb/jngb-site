import { publishedNotes, notePublished } from '../lib/notes.js';

export async function GET(context) {
  const notes = await publishedNotes();
  const day = (d) => d.toISOString().slice(0, 10);
  const newest = notes.length ? day(notePublished(notes[0])) : null;
  const pages = [
    { path: '/', lastmod: day(new Date()) },
    { path: '/notes/', lastmod: newest },
    ...notes.map((n) => ({ path: `/notes/${n.slug}/`, lastmod: day(notePublished(n)) })),
    { path: '/lets-talk/' },
    { path: '/impressum/' },
    { path: '/privacy/' },
  ];
  const body =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    pages
      .map(
        (p) =>
          `  <url><loc>${new URL(p.path, context.site).href}</loc>` +
          (p.lastmod ? `<lastmod>${p.lastmod}</lastmod>` : '') +
          '</url>'
      )
      .join('\n') +
    '\n</urlset>\n';
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
