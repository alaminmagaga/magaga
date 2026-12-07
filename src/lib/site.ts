import fs from 'node:fs';
import path from 'node:path';
import site from '@/data/site.json';

export { site };

/** True once the CV PDF has been added to /public. Until then CV buttons ask visitors to request it. */
export function hasCV(): boolean {
  try {
    return fs.existsSync(path.join(process.cwd(), 'public', site.cv.file));
  } catch {
    return false;
  }
}

export function cvLink() {
  return hasCV()
    ? { href: site.cv.file, label: 'Download CV', download: true, icon: 'download' }
    : { href: '/contact/?subject=CV%20request', label: 'Request CV', download: false, icon: 'download' };
}

export type SocialKey = 'github' | 'linkedin' | 'scholar' | 'x' | 'email' | 'facebook' | 'instagram' | 'youtube';

const labels: Record<SocialKey, string> = {
  github: 'GitHub',
  linkedin: 'LinkedIn',
  scholar: 'Google Scholar',
  x: 'X (Twitter)',
  email: 'Email',
  facebook: 'Facebook',
  instagram: 'Instagram',
  youtube: 'YouTube',
};

/** Profile links in the requested order, skipping any left empty in site.json. */
export function socialLinks(keys: SocialKey[]) {
  return keys
    .map((k) => {
      const url = k === 'email' ? (site.email ? `mailto:${site.email}` : '') : (site.social as Record<string, string>)[k];
      return { key: k, label: labels[k], url };
    })
    .filter((l) => !!l.url);
}

/** All verified public profile URLs, for structured data (sameAs). */
export function sameAs(): string[] {
  return Object.values(site.social).filter((u) => typeof u === 'string' && u.startsWith('http')) as string[];
}

export function absolute(pathname: string, base: URL | undefined): string {
  return new URL(pathname, base ?? 'http://localhost:4321').toString();
}
