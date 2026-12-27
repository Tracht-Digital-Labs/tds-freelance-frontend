import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  allRoutes,
  certificates,
  career,
  projects,
  projectSchema,
  validateContent,
  pathFor,
  contactUrl,
  focusAreas,
  views,
} from '../src/data/content';
import { documentTitle, TITLE_LIMIT } from '../src/data/documentTitle';
import { focusProjects } from '../src/data/focusProjects';
import { NEUTRAL_TECH, TECH_EN, techLabel } from '../src/data/techLabels';
test('content is valid, complete and only approved projects ship', () => {
  validateContent();
  assert.equal(certificates.length, 13);
  assert.equal(career.length, 4);
  assert.equal(projects.length, 45);
  for (const p of projects) assert.equal(projectSchema.parse(p).approved, true);
  assert.throws(() => projectSchema.parse({ ...projects[0], approved: false }));
});
test('each route has one language counterpart', () => {
  const routes = allRoutes();
  // 9 views, 4 career entries, 3 focus areas, 45 projects; DE and EN each.
  assert.equal(routes.length, 122);
  for (const route of routes) {
    assert.ok(
      routes.some(
        (r) =>
          r.id === route.id &&
          r.lang !== route.lang &&
          ('detail' in r ? r.detail : undefined) ===
            ('detail' in route ? route.detail : undefined),
      ),
    );
  }
  assert.equal(pathFor('skills', 'en'), '/en/skills/');
});
test('contact destinations match the existing main-site section', () => {
  assert.equal(contactUrl('de'), 'https://tracht-digital.de/#contact');
  assert.equal(contactUrl('en'), 'https://tracht-digital.de/en/#contact');
});
test('a project request opens the main-site form with a freelance draft (2026-12-03)', () => {
  const url = new URL(contactUrl('de', 'project'));
  assert.equal(url.origin + url.pathname, 'https://tracht-digital.de/');
  assert.equal(url.hash, '#contact');
  assert.equal(url.searchParams.get('anlass'), 'freelance');
  assert.ok(
    (url.searchParams.get('anfrage') ?? '').startsWith(
      'Projektanfrage (Freelance)\nAufgabe: ',
    ),
  );
  const en = new URL(contactUrl('en', 'project'));
  assert.equal(en.pathname, '/en/');
  assert.ok(
    (en.searchParams.get('anfrage') ?? '').startsWith(
      'Project request (freelance)',
    ),
  );
});
test('titles lead with the search term and stay distinct and short', () => {
  const titles = [
    ...views.flatMap((v) => [v.seoTitle.de, v.seoTitle.en]),
    ...focusAreas.flatMap((a) => [a.seoTitle.de, a.seoTitle.en]),
  ];
  assert.equal(new Set(titles).size, titles.length);
  for (const t of titles) assert.ok(documentTitle(t).length <= TITLE_LIMIT, t);
  for (const a of focusAreas)
    for (const lang of ['de', 'en'] as const) {
      assert.ok(a.seoDescription[lang].length <= 160, a.id);
      assert.match(a.seoTitle[lang], /^Freelance /);
    }
});
test('a title names section and owner only while they fit', () => {
  assert.equal(
    documentTitle('WParted', 'Projekte'),
    'WParted · Projekte · Julian Tracht',
  );
  const medium = 'x'.repeat(48);
  assert.equal(documentTitle(medium, 'Projekte'), `${medium} · Julian Tracht`);
  const long = 'x'.repeat(60);
  assert.equal(documentTitle(long, 'Projekte'), long);
});
test('focus pages list matching client and employer work first', () => {
  const dotnet = focusAreas.find((a) => a.id === 'csharp-dotnet')!;
  const listed = focusProjects(dotnet, projects);
  assert.ok(listed.length > 0 && listed.length <= 8);
  assert.ok(listed.every((p) => p.tech.some((t) => dotnet.tech.includes(t))));
  assert.ok(['client', 'employer'].includes(listed[0].kind));
  const pm = focusAreas.find((a) => a.id === 'it-projektmanagement')!;
  const ids = focusProjects(pm, projects).map((p) => p.id);
  for (const id of pm.projectIds) assert.ok(ids.includes(id), id);
});
test('credential dates come from supplied documents', () => {
  assert.equal(
    certificates.find((c) => c.id === 'aha-product')?.date,
    '2026-09-16',
  );
  assert.equal(
    certificates.find((c) => c.id === 'moz-seo')?.date,
    '2026-09-27',
  );
  assert.equal(
    certificates.find((c) => c.id === 'data-analysis')?.date,
    '2026-09-28',
  );
});
test('every technology tag is translated or a language-neutral name', () => {
  const tags = new Set([...projects, ...career].flatMap((e) => e.tech));
  for (const tag of tags) {
    assert.ok(
      tag in TECH_EN || NEUTRAL_TECH.has(tag),
      `"${tag}" needs an English label in TECH_EN or an entry in NEUTRAL_TECH`,
    );
  }
  assert.equal(techLabel('Webentwicklung', 'en'), 'Web development');
  assert.equal(techLabel('Webentwicklung', 'de'), 'Webentwicklung');
});
