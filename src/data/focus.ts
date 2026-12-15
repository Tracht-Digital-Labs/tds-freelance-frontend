import { z } from 'zod';
import { l, localized } from './locale';

/**
 * The three focus areas freelance clients search for (2026-12-03): C#/.NET,
 * frontend with TypeScript, and IT project management. Each page answers in
 * its first paragraph who does what, for whom and where, then shows the
 * evidence the portfolio already holds: the matching career stations,
 * projects and certificates, all looked up by id or technology tag, so a
 * page never states a project or a date of its own.
 *
 * Every sentence below restates a fact from `career.ts`, `projects.json` or
 * `certificates.json`. Remote across Germany and on site around Hamburg is
 * how Julian offers freelance work (decided 2026-12-03). Availability and
 * rates stay off the site: a visitor asks for them through the project
 * request (`contactUrl(lang, 'project')`).
 */
const faqSchema = z.object({ question: localized, answer: localized });
export const focusSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  /** Card and breadcrumb name. */
  name: localized,
  /** The `<title>`, search term first. */
  seoTitle: localized,
  /** Meta description, ≤ 160 characters. */
  seoDescription: localized,
  /** The answer-first paragraph under the heading. */
  lead: localized,
  /** Projects carrying one of these tags are listed, client and employer work first. */
  tech: z.array(z.string()).min(1),
  /** Projects named outright, for an area no tag describes (project management). */
  projectIds: z.array(z.string()).default([]),
  careerIds: z.array(z.string()).min(1),
  certificateIds: z.array(z.string()).default([]),
  faq: z.array(faqSchema).length(3),
});
export type Focus = z.infer<typeof focusSchema>;

export const remote = {
  question: l(
    'Arbeiten Sie remote oder vor Ort?',
    'Do you work remotely or on site?',
  ),
  answer: l(
    'Beides: remote für Projekte in ganz Deutschland, vor Ort im Raum Hamburg und auf Anfrage auch bundesweit.',
    'Both: remotely for projects across Germany, on site in the Hamburg area and, on request, anywhere in Germany.',
  ),
};

export const focusAreas = z.array(focusSchema).parse([
  {
    id: 'csharp-dotnet',
    name: l('C#- und .NET-Entwicklung', 'C# and .NET development'),
    seoTitle: l(
      'Freelance C#/.NET-Entwickler, remote und Hamburg',
      'Freelance C#/.NET developer, remote and Hamburg',
    ),
    seoDescription: l(
      'Freelance-Entwickler für C#, .NET und ASP.NET Core: Backend, Schnittstellen und Desktop-Software, remote in Deutschland oder vor Ort im Raum Hamburg.',
      'Freelance developer for C#, .NET and ASP.NET Core: backend, APIs and desktop software, remote across Germany or on site in the Hamburg area.',
    ),
    lead: l(
      'Als Freelancer entwickle ich Backend- und Desktop-Software mit C# und .NET, remote für Teams in ganz Deutschland und vor Ort im Raum Hamburg. C# schreibe ich seit 2018: in der Ausbildung bei PAV Card für Web-, Backend- und WPF-Anwendungen, von 11/2023 bis 06/2024 als Backend-Entwickler bei amotIQ mit ASP.NET Core, Camunda und xUnit.',
      'I build backend and desktop software with C# and .NET as a freelancer, remotely for teams across Germany and on site in the Hamburg area. I have written C# since 2018: during my apprenticeship at PAV Card on web, backend and WPF applications, and from 11/2023 to 06/2024 as a backend developer at amotIQ with ASP.NET Core, Camunda and xUnit.',
    ),
    tech: ['C#', '.NET', 'ASP.NET Core', 'WPF', 'WinForms'],
    careerIds: ['amotiq', 'pav-card'],
    certificateIds: ['azure', 'docker', 'github'],
    faq: [
      {
        question: l(
          'Welche .NET-Erfahrung bringen Sie mit?',
          'What .NET experience do you bring?',
        ),
        answer: l(
          'C# seit 2018: Windows-Desktopanwendungen mit WPF und WinForms, REST-Schnittstellen und SQL bei PAV Card, danach Microservices mit ASP.NET Core, Camunda/BPMN und xUnit bei amotIQ (11/2023 – 06/2024).',
          'C# since 2018: Windows desktop applications with WPF and WinForms, REST APIs and SQL at PAV Card, then microservices with ASP.NET Core, Camunda/BPMN and xUnit at amotIQ (11/2023 – 06/2024).',
        ),
      },
      {
        question: l(
          'Übernehmen Sie auch bestehende Anwendungen?',
          'Do you take over existing applications?',
        ),
        answer: l(
          'Ja. Fehler analysieren und beheben, ältere Druck- und Datenworkflows mit C#, .NET und Visual Basic pflegen und neue Funktionen in vorhandene Systeme einbauen gehörte bei PAV Card und amotIQ zu meinen Aufgaben.',
          'Yes. Analysing and fixing bugs, maintaining older print and data workflows with C#, .NET and Visual Basic, and adding features to existing systems were part of my work at PAV Card and amotIQ.',
        ),
      },
      remote,
    ],
  },
  {
    id: 'typescript-frontend',
    name: l(
      'Frontend mit TypeScript, Vue und React',
      'Frontend with TypeScript, Vue and React',
    ),
    seoTitle: l(
      'Freelance Frontend-Entwickler TypeScript, Vue, React',
      'Freelance frontend developer TypeScript, Vue, React',
    ),
    seoDescription: l(
      'Freelance-Entwickler für Frontends mit TypeScript, Vue.js, React und Astro: Webanwendungen und Komponenten, remote oder vor Ort im Raum Hamburg.',
      'Freelance developer for frontends with TypeScript, Vue.js, React and Astro: web applications and components, remote or on site in the Hamburg area.',
    ),
    lead: l(
      'Als Freelancer entwickle ich Frontends und Webanwendungen mit TypeScript, Vue.js und React, remote oder vor Ort im Raum Hamburg. Von 07/2021 bis 11/2023 habe ich bei Maverick Media Consulting datenintensive Verwaltungssoftware mit Vue.js und TypeScript gebaut; seit Ende 2024 setze ich als Selbstständiger Weblösungen mit React und Astro um.',
      'I build frontends and web applications with TypeScript, Vue.js and React as a freelancer, remotely or on site in the Hamburg area. From 07/2021 to 11/2023 I built data-intensive administration software with Vue.js and TypeScript at Maverick Media Consulting; since late 2024 I have delivered web solutions with React and Astro as a self-employed developer.',
    ),
    tech: ['TypeScript', 'Vue.js', 'React', 'Angular', 'Astro'],
    careerIds: ['maverick', 'tracht-digital-solutions'],
    certificateIds: ['github'],
    faq: [
      {
        question: l(
          'Mit welchen Frameworks arbeiten Sie?',
          'Which frameworks do you work with?',
        ),
        answer: l(
          'Vue.js und TypeScript aus über zwei Jahren Produktentwicklung bei Maverick, React und Astro in Kundenprojekten seit 2024, Angular aus der Ausbildung bei PAV Card.',
          'Vue.js and TypeScript from more than two years of product development at Maverick, React and Astro in client projects since 2024, and Angular from my apprenticeship at PAV Card.',
        ),
      },
      {
        question: l(
          'Bauen Sie auch Komponentenbibliotheken?',
          'Do you build component libraries?',
        ),
        answer: l(
          'Ja. Bei Maverick habe ich an einer Vue-Komponentenbibliothek mitgearbeitet, und für Tracht Digital Solutions pflege ich ein eigenes Designsystem, das mehrere Websites gemeinsam nutzen.',
          'Yes. At Maverick I worked on a Vue component library, and for Tracht Digital Solutions I maintain a design system that several websites share.',
        ),
      },
      remote,
    ],
  },
  {
    id: 'it-projektmanagement',
    name: l('IT-Projektmanagement', 'IT project management'),
    seoTitle: l(
      'Freelance IT-Projektmanager, remote und Hamburg',
      'Freelance IT project manager, remote and Hamburg',
    ),
    seoDescription: l(
      'Freelance IT-Projektmanagement mit Entwicklerhintergrund: Anforderungen klären, Projekte planen und bis zur Umsetzung begleiten, remote oder im Raum Hamburg.',
      'Freelance IT project management with a developer background: clarify requirements, plan projects and see them through, remote or in the Hamburg area.',
    ),
    lead: l(
      'Als Freelancer übernehme ich IT-Projektmanagement und die Schnittstelle zwischen Fachbereich und Entwicklung, remote oder vor Ort im Raum Hamburg. Seit Ende 2024 plane ich als Selbstständiger Projekte eigenständig, kläre Anforderungen, entwerfe die technische Lösung und begleite sie bis zur Abstimmung mit dem Kunden. Als Entwickler kenne ich die Umsetzung von innen.',
      'I take on IT project management and the interface between business and development as a freelancer, remotely or on site in the Hamburg area. Since late 2024 I have planned projects independently as a self-employed developer, clarified requirements, designed the technical solution and seen it through with the client. As a developer I know the implementation from the inside.',
    ),
    tech: ['Projektmanagement', 'IT-Konzeption', 'BPMN'],
    projectIds: ['digitalisierungsberatung', 'automotive-microservices'],
    careerIds: ['tracht-digital-solutions', 'amotiq'],
    certificateIds: [
      'project-management',
      'atlassian-agile',
      'aha-product',
      'business-analysis',
      'atlassian-itsm',
    ],
    faq: [
      {
        question: l(
          'Welche Methoden setzen Sie ein?',
          'Which methods do you use?',
        ),
        answer: l(
          'Agiles Arbeiten mit Atlassian-Werkzeugen, Prozessmodellierung mit BPMN und eine klare Projektplanung. 2026 habe ich dazu Weiterbildungen von Atlassian, Microsoft und Aha! zu agilem Projekt- und Produktmanagement abgeschlossen.',
          'Agile work with Atlassian tools, process modelling with BPMN and clear project planning. In 2026 I completed courses by Atlassian, Microsoft and Aha! on agile project and product management.',
        ),
      },
      {
        question: l(
          'Verbinden Sie Projektleitung und Entwicklung?',
          'Do you combine project lead and development?',
        ),
        answer: l(
          'Ja, das ist der Kern meiner Selbstständigkeit: Anforderungen klären, die Lösung entwerfen und sie umsetzen, mit einem Ansprechpartner für Fachbereich und Technik.',
          'Yes, that is the core of my self-employed work: clarify the requirements, design the solution and build it, with one contact for business and technology.',
        ),
      },
      remote,
    ],
  },
]);
