/**
 * HTTP Basic auth for /admin. Username "admin", password from ADMIN_PASSWORD.
 * Used by src/proxy.ts (first gate) and again by the admin layout (second gate).
 * Deliberately has no imports so it can run in the proxy.
 */
export const ADMIN_USER = "admin";

/** Compares in constant time for equal-length strings, so timing does not leak the password. */
function safeEqual(a: string, b: string): boolean {
  let diff = a.length ^ b.length;
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  }
  return diff === 0;
}

export function isAdminAuthorized(authorization: string | null, password: string | undefined): boolean {
  if (!password || password.length < 12 || !authorization?.startsWith("Basic ")) return false;
  let decoded: string;
  try {
    decoded = atob(authorization.slice(6).trim());
  } catch {
    return false;
  }
  const sep = decoded.indexOf(":");
  if (sep < 0) return false;
  return safeEqual(decoded.slice(0, sep), ADMIN_USER) && safeEqual(decoded.slice(sep + 1), password);
}
