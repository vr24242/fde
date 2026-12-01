import { describe, expect, it } from "vitest";
import { isAdminAuthorized } from "./admin-auth";

const header = (user: string, pass: string) => `Basic ${btoa(`${user}:${pass}`)}`;
const PASSWORD = "correct-horse-battery";

describe("isAdminAuthorized", () => {
  it("accepts the right username and password", () => {
    expect(isAdminAuthorized(header("admin", PASSWORD), PASSWORD)).toBe(true);
  });

  it("allows a colon inside the password", () => {
    expect(isAdminAuthorized(header("admin", "pass:with:colons"), "pass:with:colons")).toBe(true);
  });

  it.each([
    ["wrong password", header("admin", "nope-nope-nope"), PASSWORD],
    ["wrong username", header("root", PASSWORD), PASSWORD],
    ["no header", null, PASSWORD],
    ["not basic", "Bearer abc", PASSWORD],
    ["garbage base64", "Basic %%%", PASSWORD],
    ["no password configured", header("admin", ""), undefined],
    ["password too short to be allowed", header("admin", "short"), "short"],
  ])("rejects: %s", (_label, auth, password) => {
    expect(isAdminAuthorized(auth, password)).toBe(false);
  });
});
