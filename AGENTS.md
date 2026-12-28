# tds-freelance-frontend

Static Astro portfolio for Julian Tracht. Work only in this repository. Follow
the user's explicit publication approvals; never infer reference approval from
repository visibility or from this file.

Commands: `npm ci`, `npm run dev`, `npm run quality`. Windows E2E uses installed
Chrome; Linux needs `npx playwright install --with-deps chromium`.

- Shared TDS design is a pinned private package; never vendor its source or edit siblings.
- All views ship complete static HTML; retain ClientRouter navigation and DE/EN parity.
- No original PDFs, exact home address, availability, rates or unapproved references. The only PDFs are the
  project profiles printed from the site's own records at build time (`scripts/profile-pdf.mjs`, 2026-12-03).
  Availability is asked for through the project request (`contactUrl(lang, 'project')`), never stated.
- Statistics only through tds-shared's consent-gated `startAnalytics({ site: 'freelance' })` (2026-12-03);
  no third-party script.
- Keep all confidential research outside tracked files. Never publish projects automatically.
- Use only confirmed proficiency levels. No invented metrics, quotes or customer screenshots.
- Every push to `main` goes to production through `release.yml` after the quality gates (docs-only pushes excepted).
- Native interactions must remain usable without JS; respect reduced motion and focus.
- Any `dialog` must declare `margin:auto`.
- Follows the TDS quality standard (`../tds-ops/standards/quality.md`): no AI slop, clean code.

Read before editing: [architecture](ARCHITECTURE.md) for routes/runtime,
[design](DESIGN-SYSTEM.md) for styling/motion, [content](CONTENT.md) for facts,
[deployment](DEPLOYMENT.md) for workflows, [security](SECURITY.md) for public assets,
[QA](QA.md) for checks.
