/**
 * Runs once when the server boots and checks the environment with Zod (src/env.ts).
 * A problem is logged loudly instead of crashing the server: the marketing pages are static and should
 * stay up, while the form endpoints and /admin fail politely until the variable is fixed.
 */
export async function register() {
  if (process.env.NEXT_RUNTIME !== "nodejs") return;
  if (process.env.NEXT_PHASE === "phase-production-build") return;
  const { serverEnv } = await import("./env");
  try {
    serverEnv();
  } catch (err) {
    console.error("[env] Misconfigured environment:", err instanceof Error ? err.message : err);
  }
}
