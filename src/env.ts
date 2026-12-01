import "server-only";
import { z } from "zod";

/** Server environment, validated with Zod. Checked at boot (src/instrumentation.ts) and on first use. */
const emptyToUndefined = (v: unknown) => (v === "" ? undefined : v);

const envSchema = z.object({
  DATABASE_URL: z.string().regex(/^postgres(ql)?:\/\//, "DATABASE_URL must be a postgres:// connection string"),
  ADMIN_PASSWORD: z.preprocess(emptyToUndefined, z.string().min(12, "ADMIN_PASSWORD must be at least 12 characters").optional()),
  SITE_URL: z.preprocess(emptyToUndefined, z.url().optional()),
  CONTACT_EMAIL: z.preprocess(emptyToUndefined, z.email().optional()),
  RESEND_API_KEY: z.preprocess(emptyToUndefined, z.string().optional()),
  LEAD_TO_EMAIL: z.preprocess(emptyToUndefined, z.string().optional()),
  LEAD_FROM_EMAIL: z.preprocess(emptyToUndefined, z.string().optional()),
});

export type ServerEnv = z.infer<typeof envSchema>;

let cached: ServerEnv | undefined;

export function serverEnv(): ServerEnv {
  if (cached) return cached;
  const parsed = envSchema.safeParse(process.env);
  if (!parsed.success) {
    // Names and messages only. Never print values: they are secrets.
    const problems = parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; ");
    throw new Error(`Invalid environment variables. ${problems}`);
  }
  cached = parsed.data;
  return cached;
}
