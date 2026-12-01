/** Brand name and SEO copy. "FDE Network" is a working name (DECISIONS.md D-001): rename here. */
export const site = {
  name: "FDE Network",
  wordmark: "fde network",
  tagline: "Forward-deployed engineers, picked on proof of work.",
  title: "FDE Network: hire forward-deployed engineers picked on proof of work",
  description:
    "Forward-deployed engineers for funded startups, vetted on what they have shipped for real customers. Tell us the deployment; we send a shortlist.",
  locale: "en_US",
  url: (
    process.env.SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")
  ).replace(/\/$/, ""),
} as const;
