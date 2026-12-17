/**
 * `/llms.txt`, derived from the records the pages render (2026-12-12).
 *
 * Every URL comes from `views`, `career`, `focusAreas` and `projects`, every
 * sentence from their own copy, so the file cannot drift from the site. It
 * stays one small file in German, like tracht-digital.de/llms.txt: who, what,
 * where, the evidence pages and the bridge to the service offer.
 *
 * Availability and rates are never stated (AGENTS.md); the file points to the
 * project request instead.
 */
import { career } from './career';
import { networkUrl, pathFor, profile, views } from './content';
import { copy } from './editorial';
import { homeFaq } from './faq';
import { focusAreas } from './focus';
import type { Locale } from './locale';
import {
  projectGroups,
  projectKinds,
  projects,
  type Project,
} from './projects';

export const ORIGIN = 'https://freelance.tracht-digital.de';

const url = (path: string) => ORIGIN + path;
const pair = (de: string, en: string) =>
  `  ${url(de)}\n  (English: ${url(en)})`;

/** Project kinds a freelance client reads as evidence; the rest are counted. */
const LISTED_KINDS: readonly Project['kind'][] = ['client', 'employer'];

function viewLines() {
  return views
    .filter((v) => v.id !== 'home' && v.id !== 'contact')
    .map(
      (v) =>
        `- **${v.title.de}**: ${v.description.de}\n${pair(v.paths.de, v.paths.en)}`,
    );
}

function focusLines() {
  const base = (lang: Locale) => pathFor('focus', lang);
  return focusAreas.map(
    (a) =>
      `- **${a.name.de}**: ${a.seoDescription.de}\n${pair(`${base('de')}${a.id}/`, `${base('en')}${a.id}/`)}`,
  );
}

function careerLines() {
  const base = (lang: Locale) => pathFor('career', lang);
  return career.map(
    (c) =>
      `- **${c.company}** (${c.period.de}): ${c.role.de}\n${pair(`${base('de')}${c.id}/`, `${base('en')}${c.id}/`)}`,
  );
}

function projectLines() {
  const base = (lang: Locale) => pathFor('projects', lang);
  const listed = LISTED_KINDS.flatMap((kind) => [
    '',
    `### ${projectGroups[kind].title.de}`,
    '',
    ...projects
      .filter((p) => p.kind === kind)
      .map(
        (p) =>
          `- **${p.title.de}**: ${p.summary.de}\n  ${url(`${base('de')}${p.id}/`)}`,
      ),
  ]);
  const counted = (Object.keys(projectKinds) as Project['kind'][])
    .filter((kind) => !LISTED_KINDS.includes(kind))
    .map(
      (kind) => [kind, projects.filter((p) => p.kind === kind).length] as const,
    )
    .filter(([, count]) => count > 0)
    .map(([kind, count]) => `${projectKinds[kind].de}: ${count}`);
  return [
    `${projects.length} freigegebene Projekte, alle mit eigener Seite: ${url(base('de'))}`,
    ...listed,
    '',
    `Weitere Projekte (${counted.join(', ')}) stehen auf der Übersicht.`,
  ];
}

export function renderLlmsTxt(): string {
  const home = views.find((v) => v.id === 'home')!;
  return [
    `# ${profile.name}`,
    '',
    `> ${home.description.de}`,
    '',
    '## Über',
    '',
    `- ${profile.name}, ${profile.role.de}`,
    `- Selbstständig unter dem Namen ${profile.company}, mit Sitz in ${profile.city} bei Hamburg`,
    '- Einsatz: remote in ganz Deutschland, vor Ort im Raum Hamburg, bundesweit vor Ort auf Anfrage',
    `- Kontakt: ${profile.email}, Telefon ${profile.phone}`,
    `- Projektanfrage, auch zur Verfügbarkeit: ${url(pathFor('contact', 'de'))}`,
    `- LinkedIn: ${profile.linkedin}`,
    `- Xing: ${profile.xing}`,
    `- Freelancermap: ${profile.freelancermap}`,
    `- GitHub: ${profile.github}`,
    '- Sprachen der Website: Deutsch (Standard), Englisch',
    '',
    '## Häufige Fragen von Auftraggebern',
    '',
    ...homeFaq.map((item) => `- **${item.question.de}** ${item.answer.de}`),
    '',
    '## Schwerpunkte',
    '',
    ...focusLines(),
    '',
    '## Seiten',
    '',
    ...viewLines(),
    '',
    '## Stationen',
    '',
    ...careerLines(),
    '',
    '## Projekte',
    '',
    ...projectLines(),
    '',
    `## ${copy('view-for-businesses-label', 'de')}`,
    '',
    copy('view-under-the-name-tracht-digital-solutions', 'de'),
    'Leistungen und Preise: https://tracht-digital.de/',
    '(Eigene llms.txt: https://tracht-digital.de/llms.txt)',
    `Freelancer-Netzwerk für Entwickler, die bei größeren Aufträgen mitarbeiten möchten: ${networkUrl('de')}`,
    '',
  ].join('\n');
}
