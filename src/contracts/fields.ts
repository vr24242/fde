import { z } from "zod";

/** Shared field rules used by every form schema. */

export const requiredText = (message: string, max = 120) =>
  z.string({ error: message }).trim().min(2, message).max(max, `Please keep this under ${max} characters`);

export const optionalText = (max: number) =>
  z.string().trim().max(max, `Please keep this under ${max} characters`).optional().default("");

export const requiredEmail = z
  .string({ error: "Please enter your email" })
  .trim()
  .toLowerCase()
  .pipe(z.email("Please enter a valid email"));

/** Adds https:// when someone types a bare domain, then checks it is a real http(s) URL. */
function normaliseUrl(value: string): string {
  const v = value.trim();
  if (!v) return "";
  return /^https?:\/\//i.test(v) ? v : `https://${v}`;
}

function isHttpUrl(value: string): boolean {
  try {
    const u = new URL(value);
    return (u.protocol === "https:" || u.protocol === "http:") && u.hostname.includes(".");
  } catch {
    return false;
  }
}

export const requiredUrl = (message: string) =>
  z
    .string({ error: message })
    .transform(normaliseUrl)
    .refine((v) => v.length > 0, message)
    .refine((v) => v.length === 0 || isHttpUrl(v), "Please enter a valid link, for example github.com/you")
    .refine((v) => v.length <= 300, "Please keep this link under 300 characters");

export const optionalUrl = z
  .string()
  .optional()
  .default("")
  .transform(normaliseUrl)
  .refine((v) => v === "" || isHttpUrl(v), "Please enter a valid link, for example github.com/you")
  .refine((v) => v.length <= 300, "Please keep this link under 300 characters");

/** Optional phone in any country format: digits with spaces, dashes, brackets and a leading +. */
export const optionalPhone = z
  .string()
  .trim()
  .optional()
  .default("")
  .refine((v) => v === "" || /^\+?[\d\s\-().]{8,20}$/.test(v), "Please enter a valid phone number, with country code");

/** A required tick box. Browsers send "on" for a ticked checkbox in FormData. */
export const mustTick = (message: string) =>
  z.preprocess((v) => v === true || v === "on" || v === "true", z.literal(true, { error: message }));

/** An optional tick box. */
export const optionalTick = z.preprocess((v) => v === true || v === "on" || v === "true", z.boolean());

/** Checkbox groups arrive as an array, a single string or nothing. */
export const manyOf = <T extends readonly [string, ...string[]]>(values: T, message: string) =>
  z.preprocess(
    (v) => (Array.isArray(v) ? v : typeof v === "string" && v ? [v] : []),
    z.array(z.enum(values, { error: message })).min(1, message),
  );

/** Hidden honeypot. Real people never fill it. Named "website_url" so it never clashes with real fields. */
export const honeypot = z.string().max(0).optional().default("");

/** Bump when the privacy line next to the consent box changes. Stored with every submission. */
export const CONSENT_VERSION = "2026-12-01";
