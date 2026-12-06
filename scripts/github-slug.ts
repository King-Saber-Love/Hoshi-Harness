/**
 * GitHub-flavored heading slug used by catalog generators for anchor ids.
 * Kept as a tiny shared helper after the markdown-link doc gate was removed.
 */
export function githubSlug(heading: string): string {
  return heading.toLowerCase().replace(/[^\p{L}\p{N}_ -]/gu, '').replaceAll(' ', '-')
}
