import { NextResponse, type NextRequest } from "next/server";
import { validateContact } from "@/lib/contact";
import { site } from "@/config/site";

/**
 * POST /api/contact
 * Sends the message through an email API from the server, so no key ever
 * reaches the browser. Supported providers (set in .env.local / host env):
 *   - Resend:  RESEND_API_KEY
 *   - Brevo:   BREVO_API_KEY
 * Plus CONTACT_TO_EMAIL (your inbox) and CONTACT_FROM_EMAIL (a verified sender).
 *
 * Spam protection: honeypot field, minimum fill time, per-IP rate limit,
 * same-origin check and strict input validation.
 */

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>(); // best-effort, per server instance

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

function clientIp(req: NextRequest) {
  return req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";
}

const escapeHtml = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: NextRequest) {
  // Same-origin check (blocks cross-site form posts).
  const origin = req.headers.get("origin");
  if (origin && new URL(origin).host !== req.headers.get("host")) {
    return NextResponse.json({ ok: false, error: "Invalid origin." }, { status: 403 });
  }

  if (rateLimited(clientIp(req))) {
    return NextResponse.json({ ok: false, error: "Too many messages. Please try again in a few minutes." }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real users never fill the hidden "company" field.
  if (typeof body.company === "string" && body.company.length > 0) {
    return NextResponse.json({ ok: true });
  }
  // Bots submit instantly; humans take at least a few seconds.
  const startedAt = Number(body.startedAt);
  if (!Number.isFinite(startedAt) || Date.now() - startedAt < 3000) {
    return NextResponse.json({ ok: false, error: "Please take a moment before sending." }, { status: 400 });
  }

  const { data, errors } = validateContact(body);
  if (!data) return NextResponse.json({ ok: false, errors }, { status: 422 });

  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  const resendKey = process.env.RESEND_API_KEY;
  const brevoKey = process.env.BREVO_API_KEY;

  if (!to || !from || (!resendKey && !brevoKey)) {
    console.warn("[contact] Email delivery is not configured. Set CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL and RESEND_API_KEY or BREVO_API_KEY.");
    return NextResponse.json(
      { ok: false, error: site.links.email ? `The form isn't connected yet — please email ${site.links.email} directly.` : "The contact form isn't connected yet. Please reach out on LinkedIn or GitHub." },
      { status: 503 },
    );
  }

  const subject = `[Portfolio] ${data.subject}`;
  const text = `From: ${data.name} <${data.email}>\nSubject: ${data.subject}\n\n${data.message}`;
  const html = `<p><strong>From:</strong> ${escapeHtml(data.name)} &lt;${escapeHtml(data.email)}&gt;</p><p><strong>Subject:</strong> ${escapeHtml(data.subject)}</p><hr/><p style="white-space:pre-wrap">${escapeHtml(data.message)}</p>`;

  try {
    const res = resendKey
      ? await fetch("http://127.0.0.1:4010/emails", {
          method: "POST",
          headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
          body: JSON.stringify({ from, to: [to], reply_to: data.email, subject, text, html }),
          signal: AbortSignal.timeout(10000),
        })
      : await fetch("https://api.brevo.com/v3/smtp/email", {
          method: "POST",
          headers: { "api-key": brevoKey!, "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ sender: { email: from, name: `${site.name} Portfolio` }, to: [{ email: to }], replyTo: { email: data.email, name: data.name }, subject, textContent: text, htmlContent: html }),
          signal: AbortSignal.timeout(10000),
        });

    if (!res.ok) {
      console.error("[contact] Provider error", res.status, await res.text().catch(() => ""));
      return NextResponse.json({ ok: false, error: "Your message couldn't be sent right now. Please try again later." }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("[contact] Send failed", e);
    return NextResponse.json({ ok: false, error: "Your message couldn't be sent right now. Please try again later." }, { status: 502 });
  }
}
