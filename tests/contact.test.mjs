import { test } from 'node:test';
import assert from 'node:assert/strict';
import { clean, validateSubmission, createRateLimiter } from '../netlify/functions/contact/validate.mjs';
import { handle } from '../netlify/functions/contact/contact.mjs';

const good = {
  name: 'Ada Lovelace',
  email: 'Ada@Example.org',
  organisation: 'Analytical Engines Ltd',
  subject: 'Research collaboration',
  message: 'I would like to discuss a collaboration on climate informatics in Kaduna.',
  started_at: String(Date.now() - 60_000),
  company_website: '',
};

const req = (body, { method = 'POST', type = 'application/json' } = {}) =>
  new Request('https://example.org/.netlify/functions/contact', {
    method,
    headers: { 'content-type': type },
    body: method === 'GET' ? undefined : typeof body === 'string' ? body : JSON.stringify(body),
  });

test('clean strips tags, control characters and collapses whitespace', () => {
  assert.equal(clean('  <b>Hi</b>\u0000 there  '), 'Hi there');
  assert.equal(clean('<script>alert(1)</script>x'), 'alert(1)x');
  assert.equal(clean('a\r\nb', { multiline: true }), 'a\nb');
  assert.equal(clean(undefined), '');
});

test('valid submission passes and normalises email', () => {
  const { data, errors, spam } = validateSubmission(good);
  assert.deepEqual(errors, {});
  assert.equal(spam, false);
  assert.equal(data.email, 'ada@example.org');
});

test('missing and malformed fields are reported', () => {
  const { errors } = validateSubmission({ name: 'A', email: 'nope', subject: '', message: 'short' });
  assert.ok(errors.name && errors.email && errors.subject && errors.message);
});

test('too many links are rejected', () => {
  const msg = 'See https://a.io https://b.io https://c.io https://d.io https://e.io for details please.';
  assert.ok(validateSubmission({ ...good, message: msg }).errors.message);
});

test('honeypot and too-fast submissions are flagged as spam', () => {
  assert.equal(validateSubmission({ ...good, company_website: 'http://spam' }).spam, true);
  const now = Date.now();
  assert.equal(validateSubmission({ ...good, started_at: String(now - 500) }, now).spam, true);
});

test('rate limiter blocks after the limit within the window', () => {
  const allow = createRateLimiter({ limit: 2, windowMs: 1000 });
  assert.equal(allow('ip', 0), true);
  assert.equal(allow('ip', 10), true);
  assert.equal(allow('ip', 20), false);
  assert.equal(allow('ip', 1500), true);
});

test('handler relays a clean submission to Netlify Forms', async () => {
  let sent;
  const fetchImpl = async (url, opts) => { sent = { url, opts }; return new Response('', { status: 200 }); };
  const res = await handle(req(good), { ip: '1.1.1.1', siteUrl: 'https://site.example', fetchImpl });
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { ok: true });
  assert.equal(sent.url, 'https://site.example/');
  const body = new URLSearchParams(sent.opts.body);
  assert.equal(body.get('form-name'), 'contact');
  assert.equal(body.get('email'), 'ada@example.org');
  assert.equal(body.get('company_website'), null);
});

test('handler returns 422 with field errors', async () => {
  const res = await handle(req({ ...good, email: 'bad' }), { ip: '2.2.2.2', siteUrl: 'https://s.example', fetchImpl: async () => new Response('') });
  assert.equal(res.status, 422);
  assert.ok((await res.json()).errors.email);
});

test('handler silently accepts spam without relaying it', async () => {
  let called = false;
  const res = await handle(req({ ...good, company_website: 'x' }), { ip: '3.3.3.3', siteUrl: 'https://s.example', fetchImpl: async () => { called = true; return new Response(''); } });
  assert.equal(res.status, 200);
  assert.equal(called, false);
});

test('handler rejects wrong method, content type and bad JSON', async () => {
  assert.equal((await handle(req(null, { method: 'GET' }), { ip: '4.4.4.4' })).status, 405);
  assert.equal((await handle(req('a=b', { type: 'application/x-www-form-urlencoded' }), { ip: '4.4.4.5' })).status, 415);
  assert.equal((await handle(req('{oops'), { ip: '4.4.4.6' })).status, 400);
});

test('handler rate-limits repeated requests from one IP', async () => {
  const opts = { ip: '9.9.9.9', siteUrl: 'https://s.example', fetchImpl: async () => new Response('') };
  const codes = [];
  for (let i = 0; i < 6; i++) codes.push((await handle(req(good), opts)).status);
  assert.deepEqual(codes, [200, 200, 200, 200, 200, 429]);
});

test('handler reports relay failures as 502', async () => {
  const res = await handle(req(good), { ip: '5.5.5.5', siteUrl: 'https://s.example', fetchImpl: async () => new Response('', { status: 500 }) });
  assert.equal(res.status, 502);
});
