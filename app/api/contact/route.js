import {
  FILE_TYPES,
  MAX_ATTACHMENT_CHARS,
  MAX_DESCRIPTION,
  MAX_FILES,
  MAX_LINKS,
  normalizeLink,
  validateContact,
} from "../../lib/contact";

const TO = "julianlipari1@gmail.com";
const MAX_LEAD_BYTES = 10_000;
const MAX_BODY_BYTES = 4_400_000;
const RATE_WINDOW_MS = 10 * 60 * 1000;
// Separate budgets, so incomplete leads never block the real submission.
const RATE_LIMITS = { lead: 6, full: 5 };
// All visitors together, per instance: caps mail flooding from many addresses.
const GLOBAL_LIMIT = 60;

// The declared type has to match the file's first bytes, and the extension
// comes from the type: nobody can mail an "invoice.html" posing as an image.
const KINDS = {
  "image/jpeg": ["jpg", (b) => b[0] === 0xff && b[1] === 0xd8],
  "image/png": ["png", (b) => b.toString("latin1", 1, 4) === "PNG"],
  "image/gif": ["gif", (b) => b.toString("latin1", 0, 4) === "GIF8"],
  "image/webp": ["webp", (b) => b.toString("latin1", 8, 12) === "WEBP"],
  "audio/webm": ["webm", (b) => b.readUInt32BE(0) === 0x1a45dfa3],
  "audio/mp4": ["m4a", (b) => b.toString("latin1", 4, 8) === "ftyp"],
  "audio/ogg": ["ogg", (b) => b.toString("latin1", 0, 4) === "OggS"],
  "audio/mpeg": ["mp3", (b) => b[0] === 0xff || b.toString("latin1", 0, 3) === "ID3"],
  "audio/wav": ["wav", (b) => b.toString("latin1", 0, 4) === "RIFF"],
};

// Best-effort per-instance limiter; use a shared store (Redis/KV) if deployed
// across many serverless instances.
const hits = new Map();
const rateLimited = (key, limit) => {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) {
    for (const [k, times] of hits)
      if (times.every((t) => now - t >= RATE_WINDOW_MS)) hits.delete(k);
  }
  return recent.length > limit;
};

const escapeHtml = (s) =>
  s.replace(/[&<>"'`]/g, (c) => `&#${c.charCodeAt(0)};`);

const reply = (body, status = 200) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
const fail = (error, status) => reply({ error }, status);

const sameOrigin = (request) => {
  try {
    return (
      new URL(request.headers.get("origin")).host ===
      request.headers.get("host")
    );
  } catch {
    return false;
  }
};

const cleanFiles = (files) => {
  if (files === undefined) return [];
  if (!Array.isArray(files) || files.length > MAX_FILES) return null;
  let total = 0;
  const out = [];
  for (const f of files) {
    if (typeof f?.content !== "string" || typeof f.type !== "string" || !FILE_TYPES.test(f.type))
      return null;
    total += f.content.length;
    if (total > MAX_ATTACHMENT_CHARS || !/^[A-Za-z0-9+/]+={0,2}$/.test(f.content))
      return null;
    const [extension, matches] = KINDS[f.type.split(";")[0]] ?? [];
    const head = Buffer.from(f.content.slice(0, 24), "base64");
    if (!extension || head.length < 12 || !matches(head)) return null;
    const base = (typeof f.name === "string" ? f.name : "adjunto")
      .replace(/\.[^.]*$/, "")
      .replace(/[^\p{L}\p{N}_ -]/gu, "_")
      .slice(-60);
    const filename = `${base || "adjunto"}.${extension}`;
    out.push({ filename, content: f.content });
  }
  return out;
};

export async function POST(request) {
  // CSRF: only accept same-origin browser requests.
  if (!sameOrigin(request)) return fail("forbidden", 403);
  if (!request.headers.get("content-type")?.includes("application/json"))
    return fail("invalid", 415);

  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > MAX_BODY_BYTES) return fail("too_large", 413);

  let body;
  try {
    const raw = await request.text();
    if (raw.length > MAX_BODY_BYTES) return fail("too_large", 413);
    body = JSON.parse(raw);
  } catch {
    return fail("invalid", 400);
  }
  if (!body || typeof body !== "object" || Array.isArray(body))
    return fail("invalid", 400);

  // Honeypot: real users never fill this hidden field. Pretend success to bots.
  if (body.website) return reply({ ok: true });

  const lead = body.type === "lead";
  if (lead && JSON.stringify(body).length > MAX_LEAD_BYTES)
    return fail("too_large", 413);

  const files = lead ? [] : cleanFiles(body.files);
  if (!files) return fail("invalid_files", 400);
  // Only attachments that passed the checks count.
  const hasAudio = !lead && (body.files ?? []).some((f) => f.type.startsWith("audio/"));

  const { values, invalid } = validateContact(body, { hasAudio });
  // An incomplete lead only needs a way to write back.
  const blocking = lead ? invalid.filter((f) => f === "email") : invalid;
  if (blocking.length)
    return reply({ error: "invalid", invalid: blocking }, 400);

  // The host's own header first: x-forwarded-for can be typed by the sender.
  const ip =
    request.headers.get("x-real-ip") ??
    request.headers.get("x-forwarded-for")?.split(",").at(-1).trim() ??
    "unknown";
  const kind = lead ? "lead" : "full";
  if (rateLimited(`${kind}:${ip}`, RATE_LIMITS[kind]) || rateLimited("all", GLOBAL_LIMIT))
    return fail("rate_limited", 429);

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return fail("not_configured", 500);

  const { email } = values;
  // A lead is not validated field by field: keep only a listed budget.
  const budget = invalid.includes("budget") ? "" : values.budget;
  const name = invalid.includes("name") ? "(sin nombre)" : values.name;
  const description = values.description.slice(0, MAX_DESCRIPTION);
  const links = (Array.isArray(body.links) ? body.links : [])
    .slice(0, MAX_LINKS)
    .map(normalizeLink)
    .filter(Boolean);

  const text = [
    lead
      ? "CONTACTO INCOMPLETO: dejó su mail pero todavía no envió el brief."
      : null,
    `Nombre: ${name}`,
    `Mail: ${email}`,
    budget ? `Presupuesto: ${budget}` : null,
    description ? `\n${description}` : null,
    links.length ? `\nLinks:\n${links.join("\n")}` : null,
    files.length
      ? `\nAdjuntos: ${files.map((f) => f.filename).join(", ")}`
      : null,
  ]
    .filter(Boolean)
    .join("\n");

  let res;
  try {
    res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM ?? "Portfolio <onboarding@resend.dev>",
        to: [TO],
        reply_to: email,
        subject: lead
          ? `Contacto incompleto: ${name} <${email}>`
          : `Nuevo contacto: ${name} (${budget})`,
        text,
        html: `<p style="white-space:pre-wrap">${escapeHtml(text)}</p>`,
        ...(files.length ? { attachments: files } : {}),
      }),
      signal: AbortSignal.timeout(20_000),
    });
  } catch {
    return fail("send_failed", 502);
  }

  if (!res.ok) return fail("send_failed", 502);
  return reply({ ok: true });
}
