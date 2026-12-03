import type { Focus } from './focus';

interface ProjectLike {
  id: string;
  kind: string;
  tech: string[];
}

/** Client and employer work first: what a hiring team compares against. */
const KIND_ORDER = [
  'client',
  'employer',
  'own',
  'development',
  'demo',
  'study',
];
const LIMIT = 8;

/**
 * The projects a focus page lists: every approved project named in the area
 * or carrying one of its technology tags, client and employer work first,
 * at most eight. Read from the project records, so the page grows with them.
 */
export function focusProjects<T extends ProjectLike>(
  area: Pick<Focus, 'tech' | 'projectIds'>,
  projects: readonly T[],
): T[] {
  const rank = (kind: string) => {
    const at = KIND_ORDER.indexOf(kind);
    return at === -1 ? KIND_ORDER.length : at;
  };
  return projects
    .filter(
      (p) =>
        area.projectIds.includes(p.id) ||
        p.tech.some((t) => area.tech.includes(t)),
    )
    .map((p, index) => ({ p, index }))
    .sort((a, b) => rank(a.p.kind) - rank(b.p.kind) || a.index - b.index)
    .slice(0, LIMIT)
    .map(({ p }) => p);
}
