import { getCollection } from 'astro:content';
// Drafts only show while running on this Mac (astro dev), never in the published build.
export async function getPosts() {
  const live = (await getCollection('writing')).map((entry) => ({ entry, draft: false }));
  const drafts = import.meta.env.DEV ? (await getCollection('drafts')).map((entry) => ({ entry, draft: true })) : [];
  return [...drafts, ...live].sort((a, b) => +b.entry.data.date - +a.entry.data.date);
}
export const showDate = (d: Date) =>
  d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
