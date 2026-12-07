/**
 * POST /.netlify/functions/contact
 *
 * Validates and sanitises a contact-form submission on the server, applies a
 * honeypot, a minimum-fill-time check and per-IP rate limiting, then relays the
 * clean message to Netlify Forms (form name "contact"). Submissions therefore
 * appear in the Netlify dashboard and trigger the email notifications set up
 * there, exactly like the original site's Netlify form. No API keys needed.
 */
import { validateSubmission, createRateLimiter } from './validate.mjs';

const allow = createRateLimiter({ limit: 5, windowMs: 10 * 60 * 1000 });
const MAX_BODY = 20_000;

const json = (status, body) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  });

export async function handle(req, { ip = 'unknown', siteUrl = process.env.URL, fetchImpl = fetch, now = Date.now() } = {}) {
  if (req.method !== 'POST') return json(405, { ok: false, error: 'Method not allowed' });

  const type = req.headers.get('content-type') || '';
  if (!type.includes('application/json')) return json(415, { ok: false, error: 'Send JSON' });

  const text = await req.text();
  if (text.length > MAX_BODY) return json(413, { ok: false, error: 'Message too large' });

  let input;
  try {
    input = JSON.parse(text);
  } catch {
    return json(400, { ok: false, error: 'Invalid JSON' });
  }

  if (!allow(ip, now)) return json(429, { ok: false, error: 'Too many requests. Please try again later.' });

  const { data, errors, spam } = validateSubmission(input, now);
  if (Object.keys(errors).length) return json(422, { ok: false, errors });
  // Pretend success so bots learn nothing, but never forward spam.
  if (spam) return json(200, { ok: true });

  if (!siteUrl) return json(500, { ok: false, error: 'Form relay is not configured' });

  const body = new URLSearchParams({ 'form-name': 'contact', ...data });
  try {
    const res = await fetchImpl(new URL('/', siteUrl).toString(), {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: body.toString(),
    });
    if (!res.ok) throw new Error(`Netlify Forms responded ${res.status}`);
  } catch (err) {
    console.error('[contact] relay failed:', err instanceof Error ? err.message : err);
    return json(502, { ok: false, error: 'Could not deliver the message. Please email instead.' });
  }
  return json(200, { ok: true });
}

export default async (req, context) => {
  const ip = context?.ip || req.headers.get('x-nf-client-connection-ip') || req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  return handle(req, { ip });
};

