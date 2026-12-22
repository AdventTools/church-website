import { getAllArticles, getAllProjects, getBeliefs, getChurchInfo, getContact, getFirstVisit, getPrograms, getUnderConstruction, getUpcomingEvents } from '@/lib/strapi';
import { absoluteUrl, DEFAULT_DESCRIPTION, LOCALITY, metaDescription, SITE_NAME, SITE_NAME_EN, STREET } from '@/lib/seo';
import { articleHref, eventHref, getFormattedPeriod, meetingDays, projectHref, WEEK_DAYS } from '@/lib/utils';
import { t } from '@/lib/i18n';

export const revalidate = 3600;

const DAY_LABEL: Record<string, string> = { Marti: 'Marți', Duminica: 'Duminică', Sambata: 'Sâmbătă' };

// Rezumatul site-ului pentru asistenții AI (llmstxt.org), alcătuit doar din conținutul din CMS.
export async function GET(): Promise<Response> {
  if (await getUnderConstruction()) return new Response('Not found', { status: 404 });
  const [info, contact, programs, visit, beliefs, projects, articles, events] = await Promise.all([
    getChurchInfo('ro'),
    getContact('ro'),
    getPrograms('ro'),
    getFirstVisit('ro'),
    getBeliefs('ro'),
    getAllProjects('ro'),
    getAllArticles('ro'),
    getUpcomingEvents(10, 'ro'),
  ]);
  const dict = t('ro');
  const days = meetingDays(programs);
  const link = (title: string, path: string, text?: string) => `- [${title}](${absoluteUrl(path)})${text ? `: ${metaDescription(text)}` : ''}`;
  const section = (title: string, lines: string[]) => (lines.length ? [`## ${title}`, '', ...lines, ''] : []);
  const schedule = [...programs].sort(
    (a, b) => ((WEEK_DAYS.indexOf(a.day) + 6) % 7) - ((WEEK_DAYS.indexOf(b.day) + 6) % 7) || (a.time ?? '').localeCompare(b.time ?? ''),
  );

  const lines = [
    `# ${info?.churchName || SITE_NAME}`,
    '',
    `> ${(info?.description || DEFAULT_DESCRIPTION).replace(/\s+/g, ' ').trim()}`,
    '',
    `În engleză: ${SITE_NAME_EN} (${absoluteUrl('/en')}).`,
    '',
    ...(days ? [dict.schedule.lead(days, `${STREET}, ${LOCALITY}`), ''] : []),
    ...section(dict.schedule.title, schedule.map((p) => `- ${DAY_LABEL[p.day] ?? p.day}, ${p.time}: ${p.name}`)),
    ...section(dict.events.upcoming, events.map((e) => link(e.title, eventHref(e), `${getFormattedPeriod(e.startDate, e.endDate)}${e.locationName ? `, ${e.locationName}` : ''}`))),
    ...(visit?.faqs.length ? [`## ${dict.firstVisit.faqTitle}`, '', ...visit.faqs.flatMap((f) => [`### ${f.question}`, '', f.answer.trim(), ''])] : []),
    ...section(dict.nav.beliefs, [link(beliefs?.title || dict.nav.beliefs, '/ce-credem', beliefs?.intro)]),
    ...section(dict.projects.title, projects.map((p) => link(p.title, projectHref(p), p.summary || p.content))),
    ...section(dict.blog.title, articles.map((a) => link(a.title, articleHref(a), a.excerpt || a.content))),
    ...section('Pagini', [
      link(dict.nav.firstVisit, '/prima-vizita', dict.firstVisit.meta),
      link(dict.schedule.title, '/program', dict.schedule.meta),
      link(dict.events.title, '/evenimente', dict.events.meta),
      link(dict.about.title, '/despre', dict.about.meta),
      link(dict.contact.title, '/contact', dict.contact.meta),
    ]),
    ...section(dict.contact.title, [
      `- Adresă: ${info?.address || `${STREET}, ${LOCALITY}`}`,
      ...(contact?.phone ? [`- Telefon: ${contact.phone}`] : []),
      `- Mesaj: ${absoluteUrl('/contact')}`,
    ]),
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
