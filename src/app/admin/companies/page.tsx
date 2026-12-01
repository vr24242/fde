import Link from "next/link";
import { Suspense } from "react";
import { requestStatuses } from "@/contracts/admin";
import { formatIST, requireAdmin } from "@/lib/admin";
import { db } from "@/lib/db";
import { updateRequest } from "../actions";
import { Loading } from "../Loading";
import { StatusFilter, pickStatus } from "../StatusFilter";

async function RequestList({ searchParams }: { searchParams: PageProps<"/admin/companies">["searchParams"] }) {
  await requireAdmin();
  const status = pickStatus((await searchParams).status, requestStatuses);
  const requests = await db().companyRequest.findMany({
    where: status ? { status } : undefined,
    orderBy: { createdAt: "desc" },
    include: { roles: { select: { slug: true, title: true, status: true } } },
    take: 300,
  });
  return (
    <>
      <StatusFilter base="/admin/companies" current={status ?? "all"} statuses={requestStatuses} />
      {requests.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-line-2 bg-white p-8 text-center text-muted">No company requests here yet.</p>
      ) : (
        <ul className="grid gap-4">
          {requests.map((r) => (
            <li key={r.id} className="tile grid gap-5 p-5 lg:grid-cols-[1.4fr_1fr]">
              <div>
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h2 className="text-xl font-semibold tracking-tight">{r.companyName}</h2>
                  <span className="text-sm text-ink-2">{r.stage}</span>
                  <span className="text-xs text-muted">{formatIST(r.createdAt)} IST</span>
                </div>
                <p className="mt-1 flex flex-wrap gap-x-3 text-sm">
                  <span>{r.name}, {r.title}</span>
                  <a className="link" href={`mailto:${r.email}`}>{r.email}</a>
                  <a className="link" href={r.website} target="_blank" rel="noopener noreferrer nofollow">Website</a>
                </p>
                <p className="mt-3 whitespace-pre-line text-ink-2">{r.need}</p>
                <p className="mt-3 text-sm text-muted">
                  {r.stack.join(" · ")} · {r.engagement} · US overlap {r.usOverlap} · start {r.startBy.toLowerCase()}
                  {r.budget && <> · budget {r.budget}</>}
                </p>
                {r.note && <p className="mt-2 text-sm text-ink-2"><strong>Note:</strong> {r.note}</p>}
                <p className="mt-3 text-sm">
                  {r.roles.length > 0 ? (
                    <>Roles: {r.roles.map((x) => `${x.title} (${x.status.toLowerCase()})`).join(", ")} · </>
                  ) : null}
                  <Link className="link" href={`/admin/roles?request=${r.id}`}>Create a role from this request</Link>
                </p>
              </div>
              <form key={r.updatedAt.toISOString()} action={updateRequest} className="grid content-start gap-3 rounded-2xl bg-smoke p-4">
                <input type="hidden" name="id" value={r.id} />
                <label className="text-sm font-semibold">
                  Status
                  <select name="status" defaultValue={r.status} className="field mt-1 min-h-10 py-2">
                    {requestStatuses.map((s) => (
                      <option key={s} value={s}>{s.replace("_", " ").toLowerCase()}</option>
                    ))}
                  </select>
                </label>
                <label className="text-sm font-semibold">
                  Notes
                  <textarea name="adminNotes" defaultValue={r.adminNotes} rows={4} maxLength={2000} className="field mt-1 resize-y text-sm" />
                </label>
                <button type="submit" className="btn btn-black min-h-10">Save</button>
              </form>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

export default function AdminCompanies({ searchParams }: PageProps<"/admin/companies">) {
  return (
    <>
      <h1 className="mb-6 text-3xl font-semibold tracking-tight">Company requests</h1>
      <Suspense fallback={<Loading />}>
        <RequestList searchParams={searchParams} />
      </Suspense>
    </>
  );
}
