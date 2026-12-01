/** Fixed option lists shared by the forms, the API contracts and /admin. Edit wording here only. */

export const stackOptions = [
  "TypeScript / Node.js",
  "Python",
  "Go",
  "Java / Kotlin",
  "React / frontend",
  "SQL and data pipelines",
  "Cloud and DevOps",
  "LLM and AI apps",
  "APIs and integrations",
  "Auth, SSO and security",
  "Mobile",
] as const;

export const yearsBands = ["0–2 years", "3–5 years", "6–9 years", "10+ years"] as const;

export const customerFacingOptions = [
  "Yes, regularly",
  "Sometimes",
  "Not yet, but I want to",
] as const;

export const availabilityOptions = ["Full-time", "Contract", "Part-time"] as const;

export const startWhenOptions = ["Now", "In 2–4 weeks", "In 1–3 months"] as const;

/** Working-hours overlap with US clients, used on both sides so matching compares like with like. */
export const usOverlapOptions = [
  "India hours only",
  "Up to 2 hours",
  "2–4 hours",
  "4+ hours",
] as const;

export const stageOptions = ["Pre-seed", "Seed", "Series A", "Series B or later", "Bootstrapped"] as const;

export const engagementOptions = ["Full-time hire", "Contract", "Paid trial project", "Not sure yet"] as const;

export const startByOptions = ["As soon as possible", "Within a month", "In 1–3 months"] as const;
