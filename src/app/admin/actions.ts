"use server";

import { revalidatePath } from "next/cache";
import { engineerUpdateSchema, requestUpdateSchema, roleCreateSchema, roleStatusSchema } from "@/contracts/admin";
import { requireAdmin } from "@/lib/admin";
import { db } from "@/lib/db";
import { roleSlug, slugSuffix } from "@/lib/slug";

/** Every action: check the admin password again, validate with Zod, write, refresh the affected pages. */

const fields = (fd: FormData) => Object.fromEntries([...fd.keys()].map((k) => [k, k === "stack" ? fd.getAll(k) : fd.get(k)]));

export async function updateEngineer(fd: FormData) {
  await requireAdmin();
  const d = engineerUpdateSchema.parse(fields(fd));
  await db().engineer.update({
    where: { id: d.id },
    data: { status: d.status, fit: d.fit === "" ? null : d.fit, adminNotes: d.adminNotes },
  });
  revalidatePath("/admin", "layout");
}

export async function updateRequest(fd: FormData) {
  await requireAdmin();
  const d = requestUpdateSchema.parse(fields(fd));
  await db().companyRequest.update({ where: { id: d.id }, data: { status: d.status, adminNotes: d.adminNotes } });
  revalidatePath("/admin", "layout");
}

export type RoleFormState = { ok: boolean; errors: Record<string, string>; message: string };

export async function createRole(_prev: RoleFormState, fd: FormData): Promise<RoleFormState> {
  await requireAdmin();
  const parsed = roleCreateSchema.safeParse(fields(fd));
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const i of parsed.error.issues) errors[String(i.path[0])] ??= i.message;
    return { ok: false, errors, message: "Fix the highlighted fields." };
  }
  const { companyRequestId, ...d } = parsed.data;
  await db().role.create({
    data: { ...d, slug: roleSlug(d.title, slugSuffix()), companyRequestId: companyRequestId || null },
  });
  revalidatePath("/admin/roles");
  revalidatePath("/roles");
  return { ok: true, errors: {}, message: d.status === "OPEN" ? "Role created and live at /roles." : "Draft role created." };
}

export async function setRoleStatus(fd: FormData) {
  await requireAdmin();
  const d = roleStatusSchema.parse(fields(fd));
  const role = await db().role.update({ where: { id: d.id }, data: { status: d.status }, select: { slug: true } });
  revalidatePath("/admin/roles");
  revalidatePath("/roles");
  revalidatePath(`/roles/${role.slug}`);
}
