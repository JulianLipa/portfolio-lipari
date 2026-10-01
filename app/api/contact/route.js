import { validateContact } from "../../lib/contact";

const TO = "julianlipari1@gmail.com";
const MAX_BODY_BYTES = 10_000;
const RATE_LIMIT = 5; // submissions
const RATE_WINDOW_MS = 10 * 60 * 1000;

// Best-effort per-instance limiter; use a shared store (Redis/KV) if deployed
// across many serverless instances.
const hits = new Map();
const rateLimited = (ip) => {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) {
    for (const [key, times] of hits)
      if (times.every((t) => now - t >= RATE_WINDOW_MS)) hits.delete(key);
  }
  return recent.length > RATE_LIMIT;
};

const escapeHtml = (s) =>
  s.replace(/[&<>"'`]/g, (c) => `&#${c.charCodeAt(0)};`);

const fail = (error, status) => Response.json({ error }, { status });

export async function POST(request) {
  // CSRF: only accept same-origin browser requests.
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (!origin || new URL(origin).host !== host) return fail("forbidden", 403);

  if (!request.headers.get("content-type")?.includes("application/json"))
    return fail("invalid", 415);

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  if (rateLimited(ip)) return fail("rate_limited", 429);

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
  if (body.website) return Response.json({ ok: true });

  const { values, invalid } = validateContact(body);
  if (invalid.length)
    return Response.json({ error: "invalid", invalid }, { status: 400 });

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return fail("not_configured", 500);

  const { name, email, description, budget } = values;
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
        subject: `Nuevo contacto: ${name} (${budget})`,
        text: `Nombre: ${name}\nMail: ${email}\nPresupuesto: ${budget}\n\n${description}`,
        html: `<p><b>Nombre:</b> ${escapeHtml(name)}<br><b>Mail:</b> ${escapeHtml(email)}<br><b>Presupuesto:</b> ${escapeHtml(budget)}</p><p style="white-space:pre-wrap">${escapeHtml(description)}</p>`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
  } catch {
    return fail("send_failed", 502);
  }

  if (!res.ok) return fail("send_failed", 502);
  return Response.json({ ok: true });
}
