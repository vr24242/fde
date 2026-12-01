import { config } from "dotenv";
import { defineConfig } from "prisma/config";

// Prisma does not read .env files on its own. Load .env.local first (local work), then .env.
config({ path: [".env.local", ".env"], quiet: true });

export default defineConfig({
  schema: "prisma/schema.prisma",
  datasource: {
    url: process.env["DATABASE_URL"],
  },
});
