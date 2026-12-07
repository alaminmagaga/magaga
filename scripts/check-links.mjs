#!/usr/bin/env node
/**
 * Checks every internal link, image and asset reference in the built site.
 * Usage: node scripts/check-links.mjs dist
 * Exits with code 1 if anything is missing.
 */
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(process.argv[2] || 'dist');
const files = [];
(function walk(dir) {
  for (const f of fs.readdirSync(dir)) {
    const p = path.join(dir, f);
    if (fs.statSync(p).isDirectory()) walk(p);
    else if (p.endsWith('.html')) files.push(p);
  }
})(root);

const exists = (urlPath) => {
  const clean = decodeURIComponent(urlPath.split('#')[0].split('?')[0]);
  if (!clean) return true;
  const target = path.join(root, clean);
  if (fs.existsSync(target) && fs.statSync(target).isFile()) return true;
  if (fs.existsSync(path.join(target, 'index.html'))) return true;
  if (fs.existsSync(target + '.html')) return true;
  return false;
};

const missing = [];
const ids = new Map();
let checked = 0;
for (const file of files) {
  const html = fs.readFileSync(file, 'utf8');
  ids.set(file, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
}
for (const file of files) {
  const html = fs.readFileSync(file, 'utf8');
  const page = '/' + path.relative(root, file).replace(/index\.html$/, '').replace(/\\/g, '/');
  const refs = [...html.matchAll(/\s(?:href|src)="([^"]+)"/g), ...html.matchAll(/\ssrcset="([^"]+)"/g)].flatMap((m) =>
    m[0].includes('srcset') ? m[1].split(',').map((s) => s.trim().split(/\s+/)[0]) : [m[1]],
  );
  for (const ref of refs) {
    if (/^(https?:|mailto:|tel:|data:|javascript:)/.test(ref) || ref.startsWith('//')) continue;
    if (ref.startsWith('/.netlify/')) continue; // serverless function, exists only on Netlify
    checked++;
    if (ref.startsWith('#')) {
      if (ref.length > 1 && !ids.get(file).has(ref.slice(1))) missing.push(`${page} → ${ref} (anchor)`);
      continue;
    }
    const abs = ref.startsWith('/') ? ref : path.posix.join(page, ref);
    if (!exists(abs)) missing.push(`${page} → ${ref}`);
    else if (abs.includes('#')) {
      const [p, hash] = abs.split('#');
      const targetFile = path.join(root, p, p.endsWith('.html') ? '' : 'index.html');
      if (hash && ids.has(targetFile) && !ids.get(targetFile).has(hash)) missing.push(`${page} → ${ref} (anchor)`);
    }
  }
}
console.log(`Checked ${checked} internal references across ${files.length} pages.`);
if (missing.length) {
  console.error(`Missing (${missing.length}):\n` + [...new Set(missing)].join('\n'));
  process.exit(1);
}
console.log('All internal links and assets resolve.');
