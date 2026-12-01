import "server-only";
import type { z } from "zod";

/**
 * Shared handling for the two public form endpoints: parse JSON, honeypot, rate limit,
 * validate with the same Zod contract the browser used, save, then notify.
 * Saving is what counts: a failed notification is logged and the person still sees success.
 */

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

/** Best effort, per server instance. Good enough to stop a script hammering one form. */
function rateLimited(key: string): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

function clientIp(request: Request): string {
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
}

type Options<S extends z.ZodType> = {
  /** Short name used in log lines, for example "engineer". Never log the submission itself. */
  kind: string;
  schema: S;
  save: (data: z.output<S>) => Promise<void>;
  notify: (data: z.output<S>) => Promise<boolean>;
};

export async function handleFormPost<S extends z.ZodType>(request: Request, { kind, schema, save, notify }: Options<S>) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Honeypot filled: pretend it worked so bots learn nothing.
  if (body && typeof body === "object" && (body as { website_url?: unknown }).website_url) {
    return Response.json({ ok: true });
  }

  if (rateLimited(`${kind}:${clientIp(request)}`)) {
    return Response.json(
      { ok: false, error: "Too many submissions from this connection. Please try again in a few minutes." },
      { status: 429 },
    );
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) fieldErrors[String(issue.path[0] ?? "form")] ??= issue.message;
    return Response.json({ ok: false, error: "Please check the highlighted fields.", fieldErrors }, { status: 422 });
  }

  try {
    await save(parsed.data);
  } catch (err) {
    console.error(`[${kind}] save failed:`, err instanceof Error ? err.message : "unknown error");
    return Response.json(
      { ok: false, error: "We couldn't save that just now. Please try again in a minute." },
      { status: 503 },
    );
  }

  try {
    const sent = await notify(parsed.data);
    if (!sent) console.warn(`[${kind}] saved; email notification not configured`);
  } catch (err) {
    console.error(`[${kind}] saved; notification failed:`, err instanceof Error ? err.message : "unknown error");
  }

  return Response.json({ ok: true });
}
