import { describe, expect, it } from "vitest";
import { roleCreateSchema } from "./admin";
import { companyRequestSchema } from "./company-request";
import { engineerApplicationSchema, proofItems } from "./engineer-application";

const engineer = {
  name: "Asha Rao",
  email: " Asha@Example.com ",
  phone: "",
  city: "Bengaluru",
  country: "India",
  linkedinUrl: "linkedin.com/in/asharao",
  githubUrl: "",
  portfolioUrl: "",
  yearsBand: "3–5 years",
  stack: ["Python", "APIs and integrations"],
  customerFacing: "Yes, regularly",
  proof1Title: "Salesforce sync for a logistics customer",
  proof1Url: "",
  proof1Shipped: "Built a two-way sync; their ops team stopped re-keying orders.",
  availability: "Contract",
  startWhen: "Now",
  usOverlap: "2–4 hours",
  consent: "on",
};

describe("engineer application", () => {
  it("accepts a complete application and normalises email and links", () => {
    const r = engineerApplicationSchema.safeParse(engineer);
    expect(r.success).toBe(true);
    if (!r.success) return;
    expect(r.data.email).toBe("asha@example.com");
    expect(r.data.linkedinUrl).toBe("https://linkedin.com/in/asharao");
    expect(r.data.shareProfile).toBe(false);
    expect(proofItems(r.data)).toHaveLength(1);
  });

  it("accepts a single stack value sent as a string", () => {
    const r = engineerApplicationSchema.safeParse({ ...engineer, stack: "Go" });
    expect(r.success && r.data.stack).toEqual(["Go"]);
  });

  it("requires the first proof item", () => {
    const r = engineerApplicationSchema.safeParse({ ...engineer, proof1Title: "", proof1Shipped: "" });
    expect(r.success).toBe(false);
  });

  it("rejects a half-filled optional proof item", () => {
    const r = engineerApplicationSchema.safeParse({ ...engineer, proof2Url: "github.com/x/y" });
    expect(r.success).toBe(false);
    if (r.success) return;
    const paths = r.error.issues.map((i) => i.path[0]);
    expect(paths).toContain("proof2Title");
    expect(paths).toContain("proof2Shipped");
  });

  it("keeps a complete optional proof item, in order", () => {
    const r = engineerApplicationSchema.safeParse({
      ...engineer,
      proof3Title: "Okta SSO rollout",
      proof3Shipped: "Rolled out SSO for 4 enterprise tenants.",
    });
    expect(r.success).toBe(true);
    if (!r.success) return;
    expect(proofItems(r.data).map((p) => p.position)).toEqual([1, 3]);
  });

  it("rejects a bad link, an unknown stack value and a filled honeypot", () => {
    expect(engineerApplicationSchema.safeParse({ ...engineer, githubUrl: "not a link" }).success).toBe(false);
    expect(engineerApplicationSchema.safeParse({ ...engineer, stack: ["COBOL"] }).success).toBe(false);
    expect(engineerApplicationSchema.safeParse({ ...engineer, website_url: "spam" }).success).toBe(false);
  });

  it("requires consent and rejects an invalid role slug", () => {
    expect(engineerApplicationSchema.safeParse({ ...engineer, consent: undefined }).success).toBe(false);
    expect(engineerApplicationSchema.safeParse({ ...engineer, roleSlug: "../admin" }).success).toBe(false);
    expect(engineerApplicationSchema.safeParse({ ...engineer, roleSlug: "fde-ai-infra-abc123" }).success).toBe(true);
  });
});

const company = {
  name: "Sam Lee",
  title: "Founder",
  email: "sam@startup.io",
  companyName: "Startup",
  website: "startup.io",
  stage: "Seed",
  need: "We need someone to deploy our agent inside two enterprise customers' Salesforce orgs.",
  stack: ["LLM and AI apps"],
  engagement: "Contract",
  usOverlap: "4+ hours",
  startBy: "Within a month",
  consent: "on",
};

describe("company request", () => {
  it("accepts a complete request", () => {
    const r = companyRequestSchema.safeParse(company);
    expect(r.success).toBe(true);
    if (r.success) expect(r.data.website).toBe("https://startup.io");
  });

  it("asks for more than a one-line need", () => {
    expect(companyRequestSchema.safeParse({ ...company, need: "an FDE" }).success).toBe(false);
  });
});

describe("role create", () => {
  it("accepts a draft role and rejects publishing a closed one directly", () => {
    const role = {
      title: "Forward-deployed engineer, AI agents",
      companyLabel: "Seed-stage AI startup (US)",
      summary: "Deploy our agent platform inside enterprise customers and own the integration end to end.",
      stack: ["LLM and AI apps", "APIs and integrations"],
      engagement: "Contract",
      location: "Remote (India)",
      usOverlap: "2–4 hours",
      status: "DRAFT",
    };
    expect(roleCreateSchema.safeParse(role).success).toBe(true);
    expect(roleCreateSchema.safeParse({ ...role, status: "CLOSED" }).success).toBe(false);
  });
});
