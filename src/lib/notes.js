import { getCollection } from 'astro:content';

// One definition of "the published notes", shared by the sitemap and llms.txt.
// Same rule as the notes listing and the feed: posts dated up to 45 days ahead.
export async function publishedNotes() {
  const horizon = new Date();
  horizon.setDate(horizon.getDate() + 45);
  return (await getCollection('notes'))
    .filter((n) => notePublished(n) <= horizon)
    .sort((a, b) => notePublished(b).valueOf() - notePublished(a).valueOf());
}

export function notePublished(note) {
  return new Date(note.data.published ?? note.data.date);
}

const ENTITIES = { '&euro;': '€', '&amp;': '&', '&nbsp;': ' ', '&ndash;': '-', '&mdash;': '-', '&rsquo;': "'", '&lsquo;': "'", '&ldquo;': '"', '&rdquo;': '"', '&quot;': '"', '&gt;': '>', '&lt;': '<' };

// Summaries are written with inline HTML; meta tags and text files need plain text.
export function plainText(html) {
  return String(html ?? '')
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<[^>]+>/g, '')
    .replace(/&[a-z]+;/g, (e) => ENTITIES[e] ?? e)
    .replace(/\s+/g, ' ')
    .trim();
}

// First paragraph of a summary (up to the first blank line the author set with <br><br>).
export function firstParagraph(html) {
  return plainText(String(html ?? '').split(/<br\s*\/?>\s*<br\s*\/?>/i)[0]);
}
