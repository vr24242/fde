import "server-only";
import { serverEnv } from "@/env";
import { site } from "@/lib/site";

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/**
 * Emails a new submission to Varun via Resend, if RESEND_API_KEY and LEAD_TO_EMAIL are set.
 * Returns false when email is not configured. Throws on a delivery failure.
 * The email holds the person's details; the server log never does.
 */
export async function notifyNewSubmission(subject: string, rows: [string, string][], replyTo?: string): Promise<boolean> {
  const env = serverEnv();
  if (!env.RESEND_API_KEY || !env.LEAD_TO_EMAIL) return false;
  const table = rows
    .map(
      ([k, v]) =>
        `<tr><td style="padding:4px 14px 4px 0;color:#6b6458;vertical-align:top">${escapeHtml(k)}</td><td style="padding:4px 0">${escapeHtml(v || "-")}</td></tr>`,
    )
    .join("");
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: env.LEAD_FROM_EMAIL ?? `${site.name} <onboarding@resend.dev>`,
      to: env.LEAD_TO_EMAIL.split(",").map((s) => s.trim()),
      reply_to: replyTo || undefined,
      subject,
      html: `<h2 style="font-family:Arial,sans-serif">${escapeHtml(subject)}</h2><table style="font-family:Arial,sans-serif;font-size:14px">${table}</table><p style="font-family:Arial,sans-serif;color:#6b6458">All submissions: ${escapeHtml(site.url)}/admin</p>`,
      text: rows.map(([k, v]) => `${k}: ${v || "-"}`).join("\n"),
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Resend responded ${res.status}`);
  return true;
}
