import { contactSchema } from "@/lib/validation";
import { SITE } from "@/data/site";

// POST handlers are never cached or prerendered.

const MAX_BODY_BYTES = 16 * 1024;

/** Best-effort, per-instance rate limit. Not a substitute for an edge/WAF limit in production. */
const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 5;

function rateLimited(key: string): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (v.every((t) => now - t >= WINDOW_MS)) hits.delete(k);
  }
  return recent.length > MAX_HITS;
}

function json(body: Record<string, unknown>, status: number, headers?: HeadersInit) {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store", ...headers },
  });
}

function escapeHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function POST(request: Request) {
  // Same-origin only: the browser always sends Origin on cross-origin POSTs.
  const origin = request.headers.get("origin");
  if (origin) {
    const host = request.headers.get("host");
    let ok = false;
    try {
      const o = new URL(origin);
      ok = o.host === host || o.origin === SITE.url;
    } catch {
      ok = false;
    }
    if (!ok) return json({ ok: false, code: "forbidden", message: "Request not allowed." }, 403);
  }

  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) {
    return json({ ok: false, code: "bad_request", message: "Unsupported content type." }, 415);
  }

  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) {
    return json({ ok: false, code: "too_large", message: "Message is too large." }, 413);
  }

  let payload: unknown;
  try {
    payload = JSON.parse(raw);
  } catch {
    return json({ ok: false, code: "bad_request", message: "Invalid request." }, 400);
  }

  const parsed = contactSchema.safeParse(payload);
  if (!parsed.success) {
    // A filled honeypot also lands here. Respond like any validation failure.
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (key !== "website" && !fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return json(
      { ok: false, code: "validation", message: "Please check the highlighted fields.", fieldErrors },
      422,
    );
  }

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";
  if (rateLimited(ip)) {
    return json(
      { ok: false, code: "rate_limited", message: "Too many messages. Please try again later or call us." },
      429,
      { "Retry-After": "600" },
    );
  }

  const { name, email, phone, subject, message } = parsed.data;

  // Email delivery is only attempted when it has actually been configured.
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !from) {
    return json(
      {
        ok: false,
        code: "not_configured",
        message:
          "Our online form is not available right now, so your message was not sent. Please call or email us directly.",
      },
      503,
    );
  }

  const html = `
    <h2>New website enquiry</h2>
    <p><strong>Name:</strong> ${escapeHtml(name)}</p>
    <p><strong>Email:</strong> ${escapeHtml(email)}</p>
    <p><strong>Phone:</strong> ${escapeHtml(phone || "Not provided")}</p>
    <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
    <p><strong>Message:</strong></p>
    <p>${escapeHtml(message).replace(/\n/g, "<br>")}</p>`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `[RadioMXCare] ${subject}`.slice(0, 200),
        html,
        text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone || "Not provided"}\nSubject: ${subject}\n\n${message}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });

    if (!res.ok) {
      // Log status only; never log the visitor's personal details.
      console.error("[contact] email provider responded with status", res.status);
      return json(
        {
          ok: false,
          code: "send_failed",
          message: "We could not send your message. Please try again, or call or email us directly.",
        },
        502,
      );
    }
  } catch (err) {
    console.error("[contact] email request failed:", err instanceof Error ? err.name : "unknown");
    return json(
      {
        ok: false,
        code: "send_failed",
        message: "We could not send your message. Please try again, or call or email us directly.",
      },
      502,
    );
  }

  return json({ ok: true, message: "Thank you. Your message has been sent." }, 200);
}
