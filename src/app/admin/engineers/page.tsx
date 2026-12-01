import { Suspense } from "react";
import { engineerStatuses, fitValues } from "@/contracts/admin";
import { formatIST, requireAdmin } from "@/lib/admin";
import { db } from "@/lib/db";
import { fitLabel, fitLevels } from "@/lib/fit";
import { updateEngineer } from "../actions";
import { Loading } from "../Loading";
import { StatusFilter, pickStatus } from "../StatusFilter";

const ext = (href: string, label: string) =>
  href ? (
    <a className="link" href={href} target="_blank" rel="noopener noreferrer nofollow">
      {label}
    </a>
  ) : null;

async function EngineerList({ searchParams }: { searchParams: PageProps<"/admin/engineers">["searchParams"] }) {
  await requireAdmin();
  const status = pickStatus((await searchParams).status, engineerStatuses);
  const engineers = await db().engineer.findMany({
    where: status ? { status } : undefined,
    orderBy: { createdAt: "desc" },
    include: { proofs: { orderBy: { position: "asc" } } },
    take: 300,
  });
  return (
    <>
      <StatusFilter base="/admin/engineers" current={status ?? "all"} statuses={engineerStatuses} />
      {engineers.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-line-2 bg-white p-8 text-center text-muted">No engineers here yet.</p>
      ) : (
        <ul className="grid gap-4">
          {engineers.map((e) => (
            <li key={e.id} className="tile grid gap-5 p-5 lg:grid-cols-[1.4fr_1fr]">
              <div>
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h2 className="text-xl font-semibold tracking-tight">{e.name}</h2>
                  {e.fit && <span className={`fit-${e.fit} rounded-full px-2 py-0.5 text-xs font-semibold`}>{fitLabel(e.fit)}</span>}
                  <span className="text-xs text-muted">{formatIST(e.createdAt)} IST</span>
                </div>
                <p className="mt-1 text-sm text-ink-2">
                  {e.city}, {e.country} · {e.yearsBand} · customer-facing: {e.customerFacing} · {e.availability}, {e.startWhen} ·
                  US overlap {e.usOverlap}
                </p>
                <p className="mt-1 flex flex-wrap gap-x-3 text-sm">
                  <a className="link" href={`mailto:${e.email}`}>{e.email}</a>
                  {e.phone && <span>{e.phone}</span>}
                  {ext(e.linkedinUrl, "LinkedIn")}
                  {ext(e.githubUrl, "GitHub")}
                  {ext(e.portfolioUrl, "Portfolio")}
                </p>
                <p className="mt-2 text-sm text-muted">
                  {e.stack.join(" · ")}
                  {e.roleSlug && <> · applied for <code>{e.roleSlug}</code></>}
                  {" · "}
                  {e.shareProfile ? "OK to share profile" : "Do not share profile"}
                </p>
                <ol className="mt-4 grid gap-2">
                  {e.proofs.map((p) => (
                    <li key={p.id} className="rounded-xl border border-line p-3 text-sm">
                      <p className="font-semibold">
                        {p.position}. {p.title} {p.url && <>· {ext(p.url, "link")}</>}
                      </p>
                      <p className="mt-0.5 text-ink-2">{p.shipped}</p>
                    </li>
                  ))}
                </ol>
                {e.note && <p className="mt-3 text-sm text-ink-2"><strong>Note:</strong> {e.note}</p>}
              </div>
              <form key={e.updatedAt.toISOString()} action={updateEngineer} className="grid content-start gap-3 rounded-2xl bg-smoke p-4">
                <input type="hidden" name="id" value={e.id} />
                <label className="text-sm font-semibold">
                  Status
                  <select name="status" defaultValue={e.status} className="field mt-1 min-h-10 py-2">
                    {engineerStatuses.map((s) => (
                      <option key={s} value={s}>{s.toLowerCase()}</option>
                    ))}
                  </select>
                </label>
                <label className="text-sm font-semibold">
                  Fit label
                  <select name="fit" defaultValue={e.fit ?? ""} className="field mt-1 min-h-10 py-2">
                    <option value="">Not rated</option>
                    {fitValues.map((f) => (
                      <option key={f} value={f}>{fitLabel(f)}</option>
                    ))}
                  </select>
                </label>
                <label className="text-sm font-semibold">
                  Notes and fit reason
                  <textarea name="adminNotes" defaultValue={e.adminNotes} rows={3} maxLength={2000} className="field mt-1 resize-y text-sm" />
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

export default function AdminEngineers({ searchParams }: PageProps<"/admin/engineers">) {
  return (
    <>
      <h1 className="text-3xl font-semibold tracking-tight">Engineers</h1>
      <details className="mt-2 mb-6 text-sm text-ink-2">
        <summary className="cursor-pointer font-semibold">Fit rubric</summary>
        <ul className="mt-2 space-y-1">
          {fitLevels.map((f) => (
            <li key={f.value}><strong>{f.label}:</strong> {f.meaning}</li>
          ))}
        </ul>
      </details>
      <Suspense fallback={<Loading />}>
        <EngineerList searchParams={searchParams} />
      </Suspense>
    </>
  );
}
