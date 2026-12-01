import { describe, expect, it } from "vitest";
import { roleSlug, slugSuffix } from "./slug";

describe("roleSlug", () => {
  it("turns a title into lowercase words plus the suffix", () => {
    expect(roleSlug("Forward-Deployed Engineer — AI Agents (US)", "ab12cd")).toBe(
      "forward-deployed-engineer-ai-agents-us-ab12cd",
    );
  });

  it("falls back to 'role' when the title has no letters or digits", () => {
    expect(roleSlug("!!!", "x1")).toBe("role-x1");
  });

  it("caps the title part and never ends it with a dash", () => {
    const slug = roleSlug("a".repeat(59) + " b", "zz");
    expect(slug.endsWith("-zz")).toBe(true);
    expect(slug).not.toMatch(/--/);
  });

  it("always matches the role slug pattern the join form accepts", () => {
    for (let i = 0; i < 50; i++) {
      expect(roleSlug("Engineer " + i, slugSuffix())).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    }
  });
});
