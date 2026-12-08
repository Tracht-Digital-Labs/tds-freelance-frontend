import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

// No German sentence on the site opens with "Ich" (2026-12-08). Code comments
// are not page text and are skipped.
const OPENS_WITH_ICH = /(?:["'`>]|[.!?:]\s)Ich\s[^"'`<\n]{0,60}/g;

function* sources(dir: string): Generator<string> {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) yield* sources(path);
    else if (/\.(ts|tsx|astro|json|md)$/.test(name)) yield path;
  }
}

const withoutComments = (text: string) =>
  text
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/^\s*\/\/.*$/gm, '')
    .replace(/<!--[\s\S]*?-->/g, '');

test('German copy never opens a sentence with "Ich"', () => {
  const hits = [...sources('src')].flatMap((path) =>
    [
      ...withoutComments(readFileSync(path, 'utf8')).matchAll(OPENS_WITH_ICH),
    ].map((m) => `${path}: ${m[0]}`),
  );
  assert.deepEqual(hits, []);
});
