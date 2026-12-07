import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import test from 'node:test';

const html = (path) => readFileSync(resolve(import.meta.dirname, '..', 'dist', path, 'index.html'), 'utf8');

test('homepage selected research and projects render their real cover images', () => {
  const home = html('');
  assert.match(home, /childhood nutrition indicators and machine-learning risk patterns/i);
  assert.match(home, /communication networks interrupted around civic and election activity/i);
  assert.match(home, /Ushafa, a fast-growing peri-urban town/i);
  assert.match(home, /AyéMọlẹ AI climate intelligence platform/i);
  assert.match(home, /Muryanmu homepage/i);
  assert.match(home, /Lafimora homepage/i);
});

test('homepage removes the research process and uses the corrected technology role', () => {
  const home = html('');
  assert.doesNotMatch(home, /My Research &amp; Innovation Process/);
  assert.doesNotMatch(home, /Chief Communications &amp; Partnership Officer/);
  assert.match(home, /Chief Technology and Research Officer/);
});

test('homepage visibly includes ambassadorships and fellowships or verified recognition', () => {
  const home = html('');
  assert.match(home, /Fellowships & Recognition/);
  assert.match(home, /Ambassadorships/);
  assert.match(home, /AngelHack Ambassador/);
  assert.match(home, /Nigeria Youth Futures Fund/);
});

test('speaking page gives every engagement an image-led card', () => {
  const speaking = html('speaking');
  const cards = speaking.match(/class="card talk-card reveal/g) ?? [];
  const media = speaking.match(/class="talk-card__photo"/g) ?? [];
  assert.equal(cards.length, 7);
  assert.equal(media.length, cards.length);
});
