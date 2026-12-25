import { publishedNotes, firstParagraph } from '../lib/notes.js';

// llms.txt (llmstxt.org): a short plain-text map of the site for language models and agents.
export async function GET(context) {
  const notes = await publishedNotes();
  const url = (path) => new URL(path, context.site).href;
  const lines = [
    '# Jakob Neugebauer',
    '',
    '> Jakob Neugebauer is the founder of Longlist and works on AI systems and data infrastructure in Vienna, Austria. He makes official registry data usable for AI agents: pipelines that parse what the authorities publish, and infrastructure that serves it structured, current and traceable to the filing it came from.',
    '',
    'Longlist (https://www.longlistdata.com/) is live and in production with paying subscribers. It serves the official company registers of Austria and Germany, two million active companies, along with the insolvency statistics of both countries, to people and to AI agents. It started as an open-source MCP server over the Austrian company registry.',
    '',
    'The Notes are write-ups of his own experiments with language models, agents and the infrastructure they run on, including the ones that did not work. Each note states its method, numbers and cost. They are licensed CC BY 4.0: quote and excerpt them freely, credit Jakob Neugebauer and link to the note.',
    '',
    '## Pages',
    '',
    `- [About](${url('/')}): who he is and what he works on`,
    `- [Notes](${url('/notes/')}): all technical notes, newest first`,
    `- [Let's talk](${url('/lets-talk/')}): contact, for Longlist and for projects that turn official data into something an agent can work with`,
    '',
    '## Notes',
    '',
    ...notes.map((n) => `- [${n.data.title}](${url(`/notes/${n.slug}/`)}): ${firstParagraph(n.data.summary)}`),
    '',
    '## Elsewhere',
    '',
    '- [Longlist](https://www.longlistdata.com/): official company data for Austria and Germany',
    '- [Models on Hugging Face](https://huggingface.co/jngb-labs): models published with the notes',
    '- [LinkedIn](https://www.linkedin.com/in/jakob-neugebauer/)',
    `- [RSS feed](${url('/rss.xml')})`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
