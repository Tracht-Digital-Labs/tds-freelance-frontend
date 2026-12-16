import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { homeFaq } from '../src/data/faq';
import { focusAreas } from '../src/data/focus';
import { renderLlmsTxt } from '../src/data/llmsTxt';

// The client questions (2026-12-14): one list for the page, its FAQPage
// and /llms.txt, with no rate and no availability stated (AGENTS.md).

test('every client question is answered in both languages', () => {
  assert.ok(homeFaq.length >= 5);
  for (const item of homeFaq)
    for (const lang of ['de', 'en'] as const) {
      assert.ok(item.question[lang].trim(), `question ${lang}`);
      assert.ok(item.answer[lang].trim(), `answer ${lang}`);
    }
});

test('the client answers state no rate and no availability', () => {
  const text = homeFaq.flatMap((i) => [i.answer.de, i.answer.en]).join(' ');
  assert.doesNotMatch(
    text,
    /€|\d+\s*(EUR|Euro)|Tagessatz|Stundensatz|verfügbar ab|available from/i,
  );
});

test('the focus answer names exactly the focus areas', () => {
  const answer = homeFaq.find((i) => i.question.de.includes('Schwerpunkte'))!;
  for (const area of focusAreas)
    assert.ok(answer.answer.de.includes(area.name.de), area.id);
});

test('the home page, its FAQPage and llms.txt use the same list', () => {
  assert.match(
    readFileSync('src/components/views/HomeView.astro', 'utf8'),
    /homeFaq\.map/,
  );
  assert.match(
    readFileSync('src/layouts/Layout.astro', 'utf8'),
    /faqSchema\(homeFaq/,
  );
  const llms = renderLlmsTxt();
  for (const item of homeFaq)
    assert.ok(llms.includes(item.question.de), item.question.de);
});

test('the AI answer says how sensitive data and quality are handled (2026-12-16)', () => {
  const ai = homeFaq.find((i) => i.question.de.includes('KI'))!;
  assert.match(ai.answer.de, /lokale KI/);
  assert.match(ai.answer.de, /Pull Requests/);
  assert.match(ai.answer.en, /local AI/);
});
