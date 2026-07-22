import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';

export async function GET(context) {
  const now = new Date();
  const horizon = new Date(now);
  horizon.setDate(horizon.getDate() + 45); // match the notes listing: include posts dated up to 45 days ahead

  const notes = (await getCollection('notes'))
    .filter((n) => new Date(n.data.published ?? n.data.date) <= horizon)
    .sort(
      (a, b) =>
        new Date(b.data.published ?? b.data.date).valueOf() -
        new Date(a.data.published ?? a.data.date).valueOf()
    );

  return rss({
    title: 'Jakob Neugebauer — Technical Notes',
    description:
      'Experiments, system design explorations, and technical observations from building AI systems.',
    site: context.site,
    items: notes.map((note) => ({
      title: note.data.title,
      description: note.data.summary,
      pubDate: new Date(note.data.published ?? note.data.date),
      link: `/notes/${note.slug}/`,
      categories: note.data.tags,
    })),
    customData: '<language>en</language>',
  });
}
