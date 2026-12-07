/**
 * Public GitHub repositories, fetched once at build time (no client-side
 * requests, no API key). Falls back to the verified list in resources.json
 * when the API is unreachable or rate-limited.
 */
export interface Repo {
  name: string;
  description: string | null;
  url: string;
  language?: string | null;
  stars?: number;
  updated?: string;
}

export async function fetchRepos(user: string, fallback: Repo[]): Promise<{ repos: Repo[]; live: boolean }> {
  try {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 8000);
    const res = await fetch(`https://api.github.com/users/${user}/repos?per_page=100&sort=updated`, {
      headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'portfolio-build' },
      signal: ctrl.signal,
    });
    clearTimeout(t);
    if (!res.ok) throw new Error(`GitHub API ${res.status}`);
    const data = (await res.json()) as Array<Record<string, unknown>>;
    if (!Array.isArray(data)) throw new Error('Unexpected GitHub response');
    const repos = data
      .filter((r) => !r.fork && !r.archived && !r.private)
      .sort((a, b) => Number(b.stargazers_count) - Number(a.stargazers_count) || String(b.pushed_at).localeCompare(String(a.pushed_at)))
      .slice(0, 9)
      .map((r) => ({
        name: String(r.name),
        description: (r.description as string) ?? null,
        url: String(r.html_url),
        language: (r.language as string) ?? null,
        stars: Number(r.stargazers_count ?? 0),
        updated: String(r.pushed_at ?? ''),
      }));
    return repos.length ? { repos, live: true } : { repos: fallback, live: false };
  } catch (err) {
    console.warn(`[github] Using fallback repository list: ${(err as Error).message}`);
    return { repos: fallback, live: false };
  }
}
