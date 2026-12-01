/**
 * URL slug for a role: lowercase words from the title plus a short suffix, so two roles with the
 * same title never collide. The suffix is passed in so tests can pin it.
 */
export function roleSlug(title: string, suffix: string): string {
  const base = title
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60)
    .replace(/-+$/g, "");
  const tail = suffix.toLowerCase().replace(/[^a-z0-9]/g, "");
  return [base || "role", tail].filter(Boolean).join("-");
}

/** Six base-36 characters from the current time and a random part. */
export function slugSuffix(): string {
  return (Date.now().toString(36).slice(-3) + Math.random().toString(36).slice(2, 5)).padEnd(6, "0");
}
