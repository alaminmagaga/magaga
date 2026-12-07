import fs from 'node:fs';
import path from 'node:path';

/**
 * Build-time icon loader. Icons are inlined as SVG, so no icon font or
 * client-side JavaScript is shipped.
 *  - Lucide (outline UI icons): https://lucide.dev — ISC licence
 *  - Simple Icons (brand logos): https://simpleicons.org — CC0
 */
const cache = new Map<string, string>();
const root = process.cwd();

function read(file: string): string | null {
  if (cache.has(file)) return cache.get(file)!;
  try {
    const svg = fs.readFileSync(file, 'utf8');
    cache.set(file, svg);
    return svg;
  } catch {
    return null;
  }
}

/** Inner markup of a Lucide icon (paths only). Throws on unknown names so typos fail the build. */
export function lucideInner(name: string): string {
  const svg = read(path.join(root, 'node_modules/lucide-static/icons', `${name}.svg`));
  if (!svg) throw new Error(`Unknown Lucide icon "${name}". See https://lucide.dev/icons`);
  return svg.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '').trim();
}

/** Path data of a Simple Icons brand logo, or null when the brand is not available. */
export function brandPath(slug: string): string | null {
  const svg = read(path.join(root, 'node_modules/simple-icons/icons', `${slug}.svg`));
  if (!svg) return null;
  const m = svg.match(/<path d="([^"]+)"/);
  return m ? m[1] : null;
}
