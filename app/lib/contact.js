// Shared by the contact form (client) and /api/contact (server) so both sides
// apply the same limits and sanitising.
export const MIN_DESCRIPTION = 80;
export const MAX_DESCRIPTION = 2000;
export const MAX_NAME = 80;
export const MAX_EMAIL = 120;
export const BUDGETS = ["300 U$D", "500 U$D", "1K U$D", "2.5K U$D", "+5K U$D"];

const EMAIL_RE =
  /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+$/;
// Letters (any language), spaces and common name punctuation only.
const NAME_RE = /^[\p{L}\p{M}][\p{L}\p{M} .'’-]*$/u;

// Drops control characters (keeps \n and \t in multi-line text), zero-width and
// bidi override characters, normalises unicode and trims.
const clean = (value, { multiline = false } = {}) => {
  let s = String(value ?? "").normalize("NFKC");
  s = s.replace(
    multiline
      ? /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F​-‏‪-‮⁠-⁤﻿]/g
      : /[\u0000-\u001F\u007F​-‏‪-‮⁠-⁤﻿]/g,
    "",
  );
  if (multiline) s = s.replace(/\r\n?/g, "\n").replace(/\n{3,}/g, "\n\n");
  return s.trim();
};

// Returns { values, invalid } where `invalid` lists the failing field names.
export const MAX_LINKS = 5;
export const MAX_FILES = 5;
// Base64 characters across all files: hosts cap a request body near 4.5 MB.
export const MAX_ATTACHMENT_CHARS = 4_000_000;
export const FILE_TYPES =
  /^(image\/(jpeg|png|webp|gif)|audio\/(webm|mp4|ogg|mpeg|wav))(;.*)?$/;

export const isEmail = (value) =>
  EMAIL_RE.test(clean(value).slice(0, MAX_EMAIL));

// http(s) addresses only; "www.x.com" and "x.com/page" get https.
export function normalizeLink(value) {
  const raw = clean(value);
  if (!raw || /\s/.test(raw) || raw.length > 500) return null;
  try {
    const url = new URL(/^[a-z][a-z0-9+.-]*:/i.test(raw) ? raw : `https://${raw}`);
    return /^https?:$/.test(url.protocol) && url.hostname.includes(".")
      ? url.href
      : null;
  } catch {
    return null;
  }
}

// `hasAudio`: a voice message stands in for the written description.
export function validateContact(input = {}, { hasAudio = false } = {}) {
  const name = clean(input.name).slice(0, MAX_NAME);
  const email = clean(input.email).slice(0, MAX_EMAIL).toLowerCase();
  const description = clean(input.description, { multiline: true });
  const budget = String(input.budget ?? "");

  const invalid = [];
  if (!name || !NAME_RE.test(name)) invalid.push("name");
  if (!EMAIL_RE.test(email)) invalid.push("email");
  if (
    (!hasAudio && description.length < MIN_DESCRIPTION) ||
    description.length > MAX_DESCRIPTION
  )
    invalid.push("description");
  if (!BUDGETS.includes(budget)) invalid.push("budget");

  return { values: { name, email, description, budget }, invalid };
}
