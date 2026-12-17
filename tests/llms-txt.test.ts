import { test } from 'node:test';
import assert from 'node:assert/strict';
import { allRoutes } from '../src/data/content';
import { ORIGIN, renderLlmsTxt } from '../src/data/llmsTxt';

const text = renderLlmsTxt();

test('llms.txt names every German view, focus area and career station', () => {
  const required = allRoutes().filter(
    (r) => r.lang === 'de' && r.id !== 'home' && r.id !== 'projects',
  );
  for (const route of required)
    assert.ok(text.includes(ORIGIN + route.path), `missing ${route.path}`);
});

test('every site URL in llms.txt is a real route', () => {
  const routes = new Set(allRoutes().map((r) => ORIGIN + r.path));
  for (const [href] of text.matchAll(/https:\/\/[^\s)]+/g)) {
    if (href.startsWith(ORIGIN))
      assert.ok(routes.has(href), `unknown route ${href}`);
  }
});

test('llms.txt states no rate and no availability', () => {
  assert.doesNotMatch(text, /€|Tagessatz|Stundensatz|verfügbar ab/i);
});

test('llms.txt bridges to the service offer', () => {
  assert.ok(text.includes('https://tracht-digital.de/'));
});

test('llms.txt points developers to the freelancer network', () => {
  assert.ok(text.includes('https://tracht-digital.de/freelancer-netzwerk'));
});
