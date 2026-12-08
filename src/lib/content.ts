import { getCollection, type CollectionEntry } from 'astro:content';

export async function getResearch() {
  const all = await getCollection('research');
  return all.sort((a, b) => a.data.order - b.data.order);
}

export async function getProjects(era?: 'current' | 'earlier') {
  const all = await getCollection('projects');
  return all.filter((p) => !era || p.data.era === era).sort((a, b) => a.data.order - b.data.order);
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
