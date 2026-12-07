/**
 * Server-side validation and sanitisation for the contact form.
 * Pure functions, so they can be unit tested without Netlify.
 */

export const LIMITS = {
  name: [2, 100],
  email: [6, 200],
  organisation: [0, 150],
  subject: [3, 150],
  message: [20, 5000],
};

const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[A-Za-z]{2,}$/;
// Control characters except tab (\t) and newline (\n).
const CONTROL_RE = new RegExp('[\\u0000-\\u0008\\u000B-\\u001F\\u007F-\\u009F\\u200B-\\u200F\\u2028\\u2029\\uFEFF]', 'g');

/** Trim, drop control characters and HTML tags, and neutralise angle brackets. */
export function clean(value, { multiline = false } = {}) {
  let s = typeof value === 'string' ? value : value == null ? '' : String(value);
  s = s.replace(/\r\n?/g, '\n').replace(CONTROL_RE, '');
  s = s.replace(/<[^>]*>/g, '').replace(/[<>]/g, '');
  s = multiline ? s.replace(/[ \t]+\n/g, '\n').replace(/\n{4,}/g, '\n\n\n') : s.replace(/\s+/g, ' ');
  return s.trim();
}

/** Returns { data, errors, spam }. `spam` submissions should be accepted silently and dropped. */
export function validateSubmission(input, now = Date.now()) {
  const raw = input && typeof input === 'object' ? input : {};
  const data = {
    name: clean(raw.name),
    email: clean(raw.email).toLowerCase(),
    organisation: clean(raw.organisation),
    subject: clean(raw.subject),
    message: clean(raw.message, { multiline: true }),
  };
  const errors = {};
  const len = (k) => data[k].length;

  if (len('name') < LIMITS.name[0]) errors.name = 'Please enter your name.';
  else if (len('name') > LIMITS.name[1]) errors.name = `Please keep your name under ${LIMITS.name[1]} characters.`;

  if (!EMAIL_RE.test(data.email) || len('email') > LIMITS.email[1]) errors.email = 'Please enter a valid email address.';

  if (len('organisation') > LIMITS.organisation[1]) errors.organisation = `Please keep this under ${LIMITS.organisation[1]} characters.`;

  if (len('subject') < LIMITS.subject[0]) errors.subject = 'Please add a short subject.';
  else if (len('subject') > LIMITS.subject[1]) errors.subject = `Please keep the subject under ${LIMITS.subject[1]} characters.`;

  if (len('message') < LIMITS.message[0]) errors.message = `Please write at least ${LIMITS.message[0]} characters.`;
  else if (len('message') > LIMITS.message[1]) errors.message = `Please keep the message under ${LIMITS.message[1]} characters.`;
  else if ((data.message.match(/https?:\/\//gi) || []).length > 4) errors.message = 'Please include no more than four links.';

  // Spam signals: honeypot filled, or the form was submitted faster than a person could type.
  const honeypot = clean(raw.company_website);
  const started = Number(raw.started_at);
  const tooFast = Number.isFinite(started) && started > 0 && now - started < 3000;
  const spam = honeypot.length > 0 || tooFast;

  return { data, errors, spam };
}

/** Simple fixed-window limiter. In serverless it is per warm instance: a best-effort first line of defence. */
export function createRateLimiter({ limit = 5, windowMs = 10 * 60 * 1000 } = {}) {
  const hits = new Map();
  return function allow(key, now = Date.now()) {
    const recent = (hits.get(key) || []).filter((t) => now - t < windowMs);
    if (recent.length >= limit) {
      hits.set(key, recent);
      return false;
    }
    recent.push(now);
    hits.set(key, recent);
    if (hits.size > 5000) hits.delete(hits.keys().next().value);
    return true;
  };
}
