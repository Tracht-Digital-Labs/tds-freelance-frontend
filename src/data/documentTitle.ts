const OWNER = 'Julian Tracht';

/** What a search result shows before it cuts a title off. */
export const TITLE_LIMIT = 65;

/**
 * The `<title>` of a page: its own title first, then the section and the
 * owner's name for as long as they fit. A long title stands alone, because a
 * search result would cut the additions off anyway.
 */
export function documentTitle(title: string, section?: string): string {
  const variants = [
    ...(section ? [`${title} · ${section} · ${OWNER}`] : []),
    `${title} · ${OWNER}`,
  ];
  return variants.find((variant) => variant.length <= TITLE_LIMIT) ?? title;
}
