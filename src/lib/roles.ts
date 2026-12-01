import "server-only";
import { connection } from "next/server";
import { db } from "./db";

/** Public role reads. Only OPEN roles are ever shown; the company is named only by its label. */

const publicFields = {
  slug: true,
  title: true,
  companyLabel: true,
  summary: true,
  stack: true,
  engagement: true,
  location: true,
  usOverlap: true,
  createdAt: true,
} as const;

export async function openRoles() {
  await connection();
  return db().role.findMany({ where: { status: "OPEN" }, orderBy: { createdAt: "desc" }, select: publicFields, take: 200 });
}

export async function openRole(slug: string) {
  await connection();
  return db().role.findFirst({ where: { slug, status: "OPEN" }, select: publicFields });
}

export type PublicRole = NonNullable<Awaited<ReturnType<typeof openRole>>>;
