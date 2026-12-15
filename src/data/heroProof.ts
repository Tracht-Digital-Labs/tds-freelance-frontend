import { career } from './career';
import { certificates } from './certificates';
import { l, type Locale } from './locale';

/**
 * The proof line under the home page's buttons (2026-12-14): what a recruiter
 * checks first, in one line. The start year is the earliest year any career
 * station names and the certificate count is the length of the list the
 * certificates page renders, so neither can go stale. Remote and on site is
 * how Julian offers freelance work (2026-12-03). No availability, no rate.
 */
export const careerStartYear = Math.min(
  ...career.flatMap((c) =>
    [...c.period.de.matchAll(/\b(19|20)\d{2}\b/g)].map((m) => Number(m[0])),
  ),
);

export function heroProof(lang: Locale): string[] {
  return [
    l(
      `Seit ${careerStartYear} in der Softwareentwicklung`,
      `In software development since ${careerStartYear}`,
    )[lang],
    l('Remote bundesweit', 'Remote across Germany')[lang],
    l('Vor Ort im Raum Hamburg, bundesweit auf Anfrage', 'On site in the Hamburg area, nationwide on request')[lang],
    l(
      `${certificates.length} Zertifikate`,
      `${certificates.length} certificates`,
    )[lang],
  ];
}
