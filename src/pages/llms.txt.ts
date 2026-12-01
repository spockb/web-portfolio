import type { APIRoute } from 'astro';
import { site, stats, homeFaqs } from '../data/site';
import { jobs, formats } from '../data/services';
import { work } from '../data/work';

// A plain-text summary of the site for AI assistants (llmstxt.org format).
export const GET: APIRoute = () => {
  const lines = [
    `# ${site.brand}`,
    '',
    `> ${site.description}`,
    '',
    `${site.name} is a remote audio post-production engineer based in the United States who edits and mixes audio for YouTube shows. He is currently doing all of the post audio (dialogue editing, the mix and sound design) on Subjects, Noel Miller's new series, and has worked with Noel Miller and TMG Studios since 2018, including as in-house engineer at TMG Studios (2018–2021). For a show he does dialogue editing and repair (noise, clipping, wind, bad rooms, mismatched mics), the final mix delivered to YouTube and streaming loudness specs, sound design, transitions and stingers, and original music cues and themes. Sound design and original music are quoted separately from the episode mix. He prefers to work from the editor's AAF, so the audio fits back into the timeline without re-syncing, and also works from stems, separate WAV files or a single mixed file. He also takes on commercials, branded content, short films and podcasts. He edits audio, not content (story or length cuts). He offers a free assessment of a sample clip. ${site.schedule} Pricing is a flat quote per episode, per season or per project; prices are not published. Recurring work gets a lower per-episode rate than one-off projects.`,
    '',
    `Key facts: ${stats.map((s) => `${s.value} ${s.label}`).join('; ')}.`,
    '',
    '## By type of project',
    '',
    ...formats.map(
      (s) => `- [${s.name}](${site.url}/services/${s.slug}/): ${s.short} ${s.quotedPer}.`,
    ),
    '',
    '## Services',
    '',
    ...jobs.map(
      (s) => `- [${s.name}](${site.url}/services/${s.slug}/): ${s.short} ${s.quotedPer}.`,
    ),
    '',
    '## Work',
    '',
    ...work.map((w) => `- [${w.title}](${site.url}/work/${w.slug}/): ${w.client}. ${w.summary}`),
    '',
    '## Common questions',
    '',
    ...homeFaqs.flatMap((f) => [`### ${f.q}`, '', f.a, '']),
    '## More',
    '',
    `- [Pricing](${site.url}/pricing/): how quotes work and what affects the price`,
    `- [About](${site.url}/about/): background and experience`,
    `- [Get a quote](${site.url}/contact/): quote request form. Email: ${site.email}`,
    '',
  ];

  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
