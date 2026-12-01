import Link from "next/link";
import { Suspense } from "react";
import { roleStatuses } from "@/contracts/admin";
import { formatIST, requireAdmin } from "@/lib/admin";
import { db } from "@/lib/db";
import { setRoleStatus } from "../actions";
import { Loading } from "../Loading";
import { RoleForm } from "./RoleForm";

async function Roles({ searchParams }: { searchParams: PageProps<"/admin/roles">["searchParams"] }) {
  await requireAdmin();
  const requestId = (await searchParams).request;
  const [request, roles] = await Promise.all([
    typeof requestId === "string"
      ? db().companyRequest.findUnique({
          where: { id: requestId },
          select: { id: true, companyName: true, stage: true, need: true, stack: true, engagement: true, usOverlap: true },
        })
      : null,
    db().role.findMany({ orderBy: { createdAt: "desc" }, include: { companyRequest: { select: { companyName: true } } }, take: 300 }),
  ]);
  return (
    <div className="grid gap-8">
      <RoleForm request={request ?? undefined} />
      {roles.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-line-2 bg-white p-8 text-center text-muted">No roles yet.</p>
      ) : (
        <ul className="grid gap-3">
          {roles.map((r) => (
            <li key={r.id} className="tile flex flex-wrap items-center justify-between gap-4 p-4">
              <div>
                <p className="font-semibold">
                  {r.title} <span className="font-normal text-muted">· {r.companyLabel}</span>
                </p>
                <p className="text-sm text-muted">
                  {r.status.toLowerCase()} · {formatIST(r.createdAt)} IST
                  {r.companyRequest && <> · from {r.companyRequest.companyName}</>}
                  {r.status === "OPEN" && (
                    <>
                      {" · "}
                      <Link className="link" href={`/roles/${r.slug}`}>view public page</Link>
                    </>
                  )}
                </p>
              </div>
              <form action={setRoleStatus} className="flex gap-2">
                <input type="hidden" name="id" value={r.id} />
                {roleStatuses
                  .filter((s) => s !== r.status)
                  .map((s) => (
                    <button key={s} type="submit" name="status" value={s} className="btn btn-ghost min-h-9 px-4 text-sm">
                      {s === "OPEN" ? "Open" : s === "CLOSED" ? "Close" : "Back to draft"}
                    </button>
                  ))}
              </form>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function AdminRoles({ searchParams }: PageProps<"/admin/roles">) {
  return (
    <>
      <h1 className="text-3xl font-semibold tracking-tight">Roles</h1>
      <p className="mt-1 mb-6 text-muted">Open roles show at /roles with the company label only. Never put the company&apos;s name in the label.</p>
      <Suspense fallback={<Loading />}>
        <Roles searchParams={searchParams} />
      </Suspense>
    </>
  );
}
