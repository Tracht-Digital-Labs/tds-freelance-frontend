import { l, type Locale } from './locale';
import { career } from './career';
import { skills } from './skills';
import { certificates } from './certificates';
import { projects, projectSchema } from './projects';
import { focusAreas } from './focus';

export * from './locale';
export * from './career';
export * from './skills';
export * from './certificates';
export * from './projects';
export * from './focus';

export const profile = {
  name: 'Julian Tracht',
  company: 'Tracht Digital Solutions',
  city: 'Schwarzenbek',
  email: 'kontakt@tracht-digital.de',
  phone: '+49 4151 8788264',
  mobile: '+49 178 822 4022',
  github: 'https://github.com/jtracht',
  linkedin: 'https://www.linkedin.com/in/julian-tracht/',
  xing: 'https://www.xing.com/profile/Julian_Tracht073797',
  freelancermap:
    'https://www.freelancermap.de/profil/fullstack-entwickler-und-projektmanager',
  role: l(
    'Fullstack-Entwickler & Projektmanagement',
    'Full-Stack Developer & Project Management',
  ),
  /**
   * The title tracht-digital.de shows (its `founder.jobTitles`). Both sites
   * publish one Person node, so its `jobTitle` lists both, this site's first.
   */
  serviceRole: l(
    'Webentwickler & Digitalisierungsberater',
    'Web developer & digitalisation consultant',
  ),
};
export const views = [
  {
    id: 'home',
    paths: { de: '/', en: '/en/' },
    title: l('Start', 'Home'),
    seoTitle: l(
      'Freelance Fullstack-Entwickler C#/.NET & TypeScript',
      'Freelance full-stack developer C#/.NET & TypeScript',
    ),
    description: l(
      'Julian Tracht, Freelance-Entwickler für C#/.NET, TypeScript und IT-Projektmanagement: remote in ganz Deutschland, vor Ort im Raum Hamburg.',
      'Julian Tracht, freelance developer for C#/.NET, TypeScript and IT project management: remote across Germany, on site in the Hamburg area.',
    ),
  },
  {
    id: 'about',
    paths: { de: '/ueber-mich/', en: '/en/about/' },
    title: l('Über mich', 'About me'),
    seoTitle: l(
      'Über mich: Freelance-Entwickler bei Hamburg',
      'About me: freelance developer near Hamburg',
    ),
    description: l(
      'Von LEGO Mindstorms zur Softwareentwicklung: meine Geschichte, Motivation und die Werte Qualität, Transparenz und Fairness.',
      'From LEGO Mindstorms to software development: my story, motivation and commitment to quality, transparency and fairness.',
    ),
  },
  {
    id: 'career',
    paths: { de: '/karriere/', en: '/en/career/' },
    title: l('Karriere', 'Career'),
    seoTitle: l(
      'Karriere: Backend, Frontend und Selbstständigkeit',
      'Career: backend, frontend and self-employment',
    ),
    description: l(
      'Mein beruflicher Weg: Selbstständigkeit, Backend- und Frontend-Entwicklung sowie Ausbildung zum Fachinformatiker.',
      'My professional journey through independent work, backend and frontend development, and vocational training in software development.',
    ),
  },
  {
    id: 'skills',
    paths: { de: '/faehigkeiten/', en: '/en/skills/' },
    title: l('Fähigkeiten', 'Skills'),
    seoTitle: l(
      'Fähigkeiten: C#, .NET, TypeScript, Vue und PHP',
      'Skills: C#, .NET, TypeScript, Vue and PHP',
    ),
    description: l(
      'Mein technisches Profil: Technologien, Schnittstellen, E-Commerce, Projektmanagement und Softwarequalität mit interaktiven Filtern.',
      'Explore my technical profile: technologies, APIs, e-commerce, project management and software quality, with interactive filters.',
    ),
  },
  {
    id: 'projects',
    paths: { de: '/projekte/', en: '/en/projects/' },
    title: l('Projekte', 'Projects'),
    seoTitle: l(
      'Projekte und Referenzen aus Beruf und Kundenarbeit',
      'Projects and references from employment and client work',
    ),
    description: l(
      'Individuelle Softwareentwicklung von der Anforderung bis zur Umsetzung. Ein Einblick in meine Arbeitsweise und Projektgespräche.',
      'Custom software development from requirements to implementation. Explore my working process and discuss a project.',
    ),
  },
  {
    id: 'focus',
    paths: { de: '/schwerpunkte/', en: '/en/focus/' },
    title: l('Schwerpunkte', 'Focus areas'),
    seoTitle: l(
      'Schwerpunkte: C#/.NET, Frontend und IT-Projektmanagement',
      'Focus areas: C#/.NET, frontend and IT project management',
    ),
    description: l(
      'Wofür Sie mich als Freelancer buchen können: C#- und .NET-Entwicklung, Frontends mit TypeScript, Vue und React sowie IT-Projektmanagement.',
      'What you can book me for as a freelancer: C# and .NET development, frontends with TypeScript, Vue and React, and IT project management.',
    ),
  },
  {
    id: 'certifications',
    paths: { de: '/zertifikate/', en: '/en/certifications/' },
    title: l('Zertifikate', 'Certifications'),
    seoTitle: l(
      'Zertifikate in Projektmanagement, Cloud und KI',
      'Certificates in project management, cloud and AI',
    ),
    description: l(
      '13 Weiterbildungszertifikate in Projektmanagement, Softwareentwicklung, Cloud, Datenanalyse, KI und Sicherheit.',
      '13 learning certificates in project management, software development, cloud, data analysis, AI and security.',
    ),
  },
  {
    id: 'ai',
    paths: { de: '/ki-softwarequalitaet/', en: '/en/ai-software-quality/' },
    title: l('KI & Softwarequalität', 'AI & software quality'),
    seoTitle: l(
      'KI als Werkzeug in der Softwareentwicklung',
      'AI as a tool in software development',
    ),
    description: l(
      'Wie ich KI beim Programmieren und Organisieren einsetze: sensible Daten nur lokal oder von Hand, Qualität durch Tests und Pull Requests.',
      'How I use AI for programming and organisation: sensitive data only locally or by hand, quality through tests and pull requests.',
    ),
  },
  {
    id: 'contact',
    paths: { de: '/kontakt/', en: '/en/contact/' },
    title: l('Kontakt', 'Contact'),
    seoTitle: l(
      'Projekt anfragen: Freelance-Entwickler remote und Hamburg',
      'Request a project: freelance developer, remote and Hamburg',
    ),
    description: l(
      'Projekteinsatz oder Verfügbarkeit anfragen: Julian Tracht, Freelance-Entwickler für C#/.NET, TypeScript und IT-Projektmanagement.',
      'Request a project or ask about availability: Julian Tracht, freelance developer for C#/.NET, TypeScript and IT project management.',
    ),
  },
] as const;
export type ViewId = (typeof views)[number]['id'];
export function pathFor(id: ViewId, lang: Locale) {
  return views.find((v) => v.id === id)!.paths[lang];
}
/**
 * Where a visitor reaches Julian: the contact form on tracht-digital.de.
 *
 * `project` (2026-12-03) opens it with a freelance project request: the
 * landing site reads `anfrage` into the message field (its
 * `lib/quoteRequest.ts`) and `anlass=freelance` preselects the reason
 * "Projekteinsatz als Freelancer". The visitor fills in the blanks and sends
 * it; asking about availability is part of that request, since the site
 * states none. `general` is the plain contact section.
 */
export type ContactPurpose = 'project' | 'general';
const projectRequest = l(
  [
    'Projektanfrage (Freelance)',
    'Aufgabe: ',
    'Start und Dauer: ',
    'Remote oder vor Ort (Ort): ',
    'Technik: ',
    'Umfang (Tage pro Woche): ',
  ].join('\n'),
  [
    'Project request (freelance)',
    'Task: ',
    'Start and duration: ',
    'Remote or on site (location): ',
    'Technology: ',
    'Workload (days per week): ',
  ].join('\n'),
);
export function contactUrl(lang: Locale, purpose: ContactPurpose = 'general') {
  const base = `https://tracht-digital.de/${lang === 'en' ? 'en/' : ''}`;
  if (purpose === 'general') return `${base}#contact`;
  const query = new URLSearchParams({
    anfrage: projectRequest[lang],
    anlass: 'freelance',
  });
  return `${base}?${query}#contact`;
}
/**
 * The freelancer network on tracht-digital.de (2026-12-16): freelance
 * developers sign up there for orders that need more than one person.
 */
export function networkUrl(lang: Locale) {
  return lang === 'en'
    ? 'https://tracht-digital.de/en/freelancer-network'
    : 'https://tracht-digital.de/freelancer-netzwerk';
}
export function validateContent() {
  for (const [name, items] of Object.entries({
    career,
    skills,
    certificates,
    projects,
  })) {
    const ids = items.map((i) => i.id);
    if (new Set(ids).size !== ids.length)
      throw new Error(`Duplicate ${name} ID`);
  }
  for (const project of projects) {
    projectSchema.parse(project);
    if (
      project.careerId &&
      !career.some((entry) => entry.id === project.careerId)
    )
      throw new Error(`Unknown career reference: ${project.id}`);
  }
  for (const area of focusAreas) {
    for (const id of area.careerIds)
      if (!career.some((c) => c.id === id))
        throw new Error(`Unknown career in focus ${area.id}: ${id}`);
    for (const id of area.projectIds)
      if (!projects.some((p) => p.id === id))
        throw new Error(`Unknown project in focus ${area.id}: ${id}`);
    for (const id of area.certificateIds)
      if (!certificates.some((c) => c.id === id))
        throw new Error(`Unknown certificate in focus ${area.id}: ${id}`);
  }
  const focusIds = focusAreas.map((a) => a.id);
  if (new Set(focusIds).size !== focusIds.length)
    throw new Error('Duplicate focus ID');
  const paths = views.flatMap((v) => Object.values(v.paths));
  if (new Set(paths).size !== paths.length) throw new Error('Duplicate route');
}
validateContent();
export const allRoutes = () => [
  ...views.flatMap((view) =>
    (['de', 'en'] as const).map((lang) => ({
      path: view.paths[lang],
      lang,
      id: view.id,
    })),
  ),
  ...career.flatMap((c) =>
    (['de', 'en'] as const).map((lang) => ({
      path: `${pathFor('career', lang)}${c.id}/`,
      lang,
      id: 'career' as const,
      detail: c.id,
    })),
  ),
  ...focusAreas.flatMap((a) =>
    (['de', 'en'] as const).map((lang) => ({
      path: `${pathFor('focus', lang)}${a.id}/`,
      lang,
      id: 'focus' as const,
      detail: a.id,
    })),
  ),
  ...projects.flatMap((p) =>
    (['de', 'en'] as const).map((lang) => ({
      path: `${pathFor('projects', lang)}${p.id}/`,
      lang,
      id: 'projects' as const,
      detail: p.id,
    })),
  ),
];
