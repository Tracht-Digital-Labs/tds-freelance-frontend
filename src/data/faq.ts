import { z } from 'zod';
import { focusAreas, remote } from './focus';
import { l, localized, type Locale } from './locale';

/**
 * The questions a client or recruiter asks before a project (2026-12-14),
 * shown on the home page and published as its FAQPage and in `/llms.txt`.
 *
 * Every answer is a fact Julian confirmed: remote/on site (2026-12-03), both
 * direct clients and agencies, billing by agreement (2026-12-14). No rate and
 * no availability (AGENTS.md): the request answer points to the project
 * request instead. The focus answer is built from `focusAreas`, so it names
 * exactly the areas that have a page.
 */
const faqItem = z.object({ question: localized, answer: localized });
export type FaqItem = z.infer<typeof faqItem>;

/** Semicolons, because the area names carry commas and "und" of their own. */
const focusNames = (lang: Locale) =>
  focusAreas.map((a) => a.name[lang]).join('; ');

export const homeFaq: FaqItem[] = z
  .array(faqItem)
  .min(1)
  .parse([
    remote,
    {
      question: l('Welche Schwerpunkte haben Sie?', 'What do you focus on?'),
      answer: l(
        `${focusNames('de')}. Jeder Schwerpunkt hat eine eigene Seite mit passenden Stationen und Projekten.`,
        `${focusNames('en')}. Each has its own page with the matching positions and projects.`,
      ),
    },
    {
      question: l(
        'Arbeiten Sie direkt mit Auftraggebern oder über Vermittler?',
        'Do you work with clients directly or through agencies?',
      ),
      answer: l(
        'Beides: direkt mit Unternehmen und Teams oder über Vermittler und Agenturen.',
        'Both: directly with companies and teams, or through recruiters and agencies.',
      ),
    },
    {
      question: l('Setzen Sie KI ein?', 'Do you use AI?'),
      answer: l(
        'Ja, als Werkzeug beim Programmieren und in der Organisation. Sensible Daten gehen an keinen KI-Dienst im Internet: Dafür nutze ich eine lokale KI oder arbeite von Hand. Tests und Pull Requests sichern die Qualität.',
        'Yes, as a tool for programming and organisation. Sensitive data never goes to an AI service on the internet: for that I use a local AI or work by hand. Tests and pull requests secure the quality.',
      ),
    },
    {
      question: l('Wie wird abgerechnet?', 'How is the work billed?'),
      answer: l(
        'Je nach Vereinbarung: Das Abrechnungsmodell legen wir für jedes Projekt gemeinsam fest.',
        'By agreement: we settle the billing model together for each project.',
      ),
    },
    {
      question: l(
        'Wie frage ich ein Projekt an, auch zur Verfügbarkeit?',
        'How do I request a project, including availability?',
      ),
      answer: l(
        'Über die Projektanfrage: Zeitraum, Umfang und Technik genügen. Die Antwort nennt auch die Verfügbarkeit.',
        'Through the project request: the period, scope and technology are enough. The reply covers availability too.',
      ),
    },
    {
      question: l(
        'Gibt es ein Projektprofil zum Weitergeben?',
        'Is there a project profile I can pass on?',
      ),
      answer: l(
        'Ja, als PDF auf Deutsch und Englisch, erstellt aus den Angaben dieser Website.',
        'Yes, as a PDF in German and English, built from the records on this website.',
      ),
    },
  ]);

/** The FAQPage node for a page's JSON-LD graph. */
export function faqSchema(items: FaqItem[], lang: Locale, id: string) {
  return {
    '@type': 'FAQPage',
    '@id': id,
    inLanguage: lang,
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question[lang],
      acceptedAnswer: { '@type': 'Answer', text: item.answer[lang] },
    })),
  };
}
