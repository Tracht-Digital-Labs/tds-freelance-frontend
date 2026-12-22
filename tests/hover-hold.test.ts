import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const read = (path: string) => readFileSync(new URL(`../src/${path}`, import.meta.url), 'utf8');

// A control that lifts on hover holds its resting area (tds-shared
// `base/hover-hold.css`), or it loses the pointer at its edge and flickers.
test('every lifting control carries the hover hold', () => {
  assert.match(read('layouts/Layout.astro'), /class="contact-top tds-hover-hold"/);
  assert.equal(read('components/views/HomeView.astro').match(/class="tds-hover-hold feature-card /g)?.length, 3);
  assert.match(read('components/views/ContactView.astro'), /class="tds-hover-hold contact-card /);
  assert.match(read('components/views/ProjectsView.astro'), /'project-card',\s*'tds-hover-hold',/);
  assert.match(read('components/views/CertificationsView.astro'), /'certificate-card', 'tds-hover-hold'/);
});

test('no lifting card clips its hold: the picture rounds its own corners', () => {
  const card = (css: string, name: string) => css.match(new RegExp(`\\n\\.${name} \\{[^}]*\\}`))?.[0] ?? '';
  assert.doesNotMatch(card(read('styles/site/projects.css'), 'project-card'), /overflow/);
  assert.doesNotMatch(card(read('styles/site/certificates.css'), 'certificate-card'), /overflow/);
});
