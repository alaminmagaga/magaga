import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import test from 'node:test';

const root = resolve(import.meta.dirname, '..');
const read = (path) => readFileSync(join(root, path), 'utf8');

function frontmatter(path) {
  const source = read(path);
  return source.split('---')[1] ?? '';
}

function yamlValue(source, key) {
  const match = source.match(new RegExp(`^${key}:\\s*["']?([^"'\\r\\n]+)["']?\\s*$`, 'm'));
  return match?.[1]?.trim();
}

function assertLocalImage(path, cover) {
  assert.ok(cover, `${path} must define a cover`);
  const absolute = resolve(dirname(join(root, path)), cover);
  assert.ok(existsSync(absolute), `${path} references missing image ${cover}`);
}

test('featured research entries have local covers with descriptive alt text', () => {
  const featured = [
    'src/content/research/predicting-chronic-malnutrition-nigeria.md',
    'src/content/research/internet-shutdowns-west-africa.md',
    'src/content/research/geoai-urban-growth-hotspots.md',
  ];

  for (const path of featured) {
    const fm = frontmatter(path);
    assertLocalImage(path, yamlValue(fm, 'cover'));
    assert.ok((yamlValue(fm, 'coverAlt') ?? '').length >= 20, `${path} needs descriptive coverAlt`);
  }
});

test('featured project entries have local platform images with descriptive alt text', () => {
  const featured = [
    'src/content/projects/ayemole-ai.md',
    'src/content/projects/muryanmu.md',
    'src/content/projects/lafimora.md',
  ];

  for (const path of featured) {
    const fm = frontmatter(path);
    assertLocalImage(path, yamlValue(fm, 'cover'));
    assert.ok((yamlValue(fm, 'coverAlt') ?? '').length >= 20, `${path} needs descriptive coverAlt`);
  }
});

test('research schema accepts optional cover and coverAlt fields', () => {
  const researchSchema = read('src/content.config.ts').split('const projects =')[0];
  assert.match(researchSchema, /cover:\s*image\(\)\.optional\(\)/);
  assert.match(researchSchema, /coverAlt:\s*z\.string\(\)\.optional\(\)/);
});

test('every research entry has a local cover, descriptive alt text and credit for third-party photos', async () => {
  const { readdirSync } = await import('node:fs');
  for (const file of readdirSync(join(root, 'src/content/research'))) {
    const path = `src/content/research/${file}`;
    const fm = frontmatter(path);
    const cover = yamlValue(fm, 'cover');
    assertLocalImage(path, cover);
    assert.ok((yamlValue(fm, 'coverAlt') ?? '').length >= 20, `${path} needs descriptive coverAlt`);
    if (/\.jpe?g$/.test(cover)) assert.ok(yamlValue(fm, 'coverCredit'), `${path} photo needs coverCredit attribution`);
  }
});

test('no two research entries share a cover image', async () => {
  const { readdirSync } = await import('node:fs');
  const covers = readdirSync(join(root, 'src/content/research')).map((f) => yamlValue(frontmatter(`src/content/research/${f}`), 'cover'));
  assert.equal(new Set(covers).size, covers.length);
});

test('projects with a live platform link show a platform image', async () => {
  const { readdirSync } = await import('node:fs');
  for (const file of readdirSync(join(root, 'src/content/projects'))) {
    const path = `src/content/projects/${file}`;
    if (!/^\s+live:\s*"https?:/m.test(read(path))) continue;
    assertLocalImage(path, yamlValue(frontmatter(path), 'cover'));
  }
});

test('homepage hero uses the uploaded portrait image with alt text', () => {
  const home = read('src/pages/index.astro');
  assert.match(home, /import heroImage from '@\/assets\/hero\/alamin-magaga-hero\.png'/);
  assert.match(home, /<Picture\s+src=\{heroImage\}/);
  assert.doesNotMatch(home, /hero\.svg/);
  assert.ok(existsSync(join(root, 'src/assets/hero/alamin-magaga-hero.png')));
});

test('homepage shows every recognition, affiliation and ambassadorship from the awards page', () => {
  const home = read('src/pages/index.astro');
  assert.match(home, /awards\.recognition\.map/);
  assert.match(home, /awards\.affiliations\.map/);
  assert.match(home, /awards\.ambassadorships\.map/);
  assert.doesNotMatch(home, /Core Team Member/, 'affiliations come from data, not hard-coded');
});

test('removed projects stay removed and every current project shows a platform image', async () => {
  const { readdirSync } = await import('node:fs');
  const files = readdirSync(join(root, 'src/content/projects'));
  for (const gone of ['civicaccess-ai.md', 'lafiyaguard.md', 'poultrisense.md', 'kedera-ai.md']) assert.ok(!files.includes(gone), gone);
  for (const file of files) {
    const path = `src/content/projects/${file}`;
    assertLocalImage(path, yamlValue(frontmatter(path), 'cover'));
  }
});
