import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { certificates } from '../src/data/certificates';
import { careerStartYear, heroProof } from '../src/data/heroProof';

// The home page's proof line and PDF button (2026-12-14): numbers come from
// the data, never from a typed-in string; no availability, no rate. That both
// PDFs exist in the build is scripts/verify-build.ts's job.

test('the proof line counts the certificates and dates the start from career data', () => {
  assert.equal(careerStartYear, 2018);
  for (const lang of ['de', 'en'] as const) {
    const line = heroProof(lang).join(' ');
    assert.ok(line.includes(String(certificates.length)), lang);
    assert.ok(line.includes(String(careerStartYear)), lang);
    assert.doesNotMatch(line, /€|Tagessatz|Stundensatz|verfügbar|available/i);
  }
});

test('the home page renders the proof line and links the PDF of its language', () => {
  const view = readFileSync('src/components/views/HomeView.astro', 'utf8');
  assert.match(view, /heroProof\(lang\)/);
  assert.match(view, /julian-tracht-projektprofil-\$\{lang\}\.pdf/);
  assert.ok(!/\d+ Zertifikate|since 20\d\d/.test(view), 'no typed-in numbers');
});

test('the proof line says travel beyond Hamburg is on request (stated 2026-12-15)', () => {
  assert.ok(heroProof('de').some((item) => item.includes('bundesweit auf Anfrage')));
  assert.ok(heroProof('en').some((item) => item.includes('nationwide on request')));
});
