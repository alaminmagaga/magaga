import { getCollection, type CollectionEntry } from 'astro:content';

export const showDrafts = import.meta.env.DEV || process.env.SHOW_DRAFTS === 'true';

export async function getResearch() {
  const all = await getCollection('research');
  return all.sort((a, b) => a.data.order - b.data.order);
}

export async function getProjects(era?: 'current' | 'earlier') {
  const all = await getCollection('projects');
  return all.filter((p) => !era || p.data.era === era).sort((a, b) => a.data.order - b.data.order);
}

export async function getPosts() {
  const all = await getCollection('blog', (p) => showDrafts || !p.data.draft);
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** Items sharing the most categories with `entry` (then by order). */
export function related<T extends CollectionEntry<'research'> | CollectionEntry<'projects'>>(entry: T, pool: T[], n = 3): T[] {
  const cats = new Set(entry.data.categories as string[]);
  return pool
    .filter((p) => p.id !== entry.id)
    .map((p) => ({ p, score: (p.data.categories as string[]).filter((c) => cats.has(c)).length }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || a.p.data.order - b.p.data.order)
    .slice(0, n)
    .map((x) => x.p);
}

export function readingTime(text: string): number {
  const words = text.replace(/```[\s\S]*?```/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

export function formatDate(d: Date): string {
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}
