import Link from "next/link";
import { Suspense } from "react";
import { formatIST, requireAdmin } from "@/lib/admin";
import { db } from "@/lib/db";
import { Loading } from "./Loading";

async function Overview() {
  await requireAdmin();
  const [requestsNew, requests, engineersNew, engineers, approved, openRoles, latestRequest, latestEngineer] = await Promise.all([
    db().companyRequest.count({ where: { status: "NEW" } }),
    db().companyRequest.count(),
    db().engineer.count({ where: { status: "NEW" } }),
    db().engineer.count(),
    db().engineer.count({ where: { status: "APPROVED" } }),
    db().role.count({ where: { status: "OPEN" } }),
    db().companyRequest.findFirst({ orderBy: { createdAt: "desc" }, select: { createdAt: true } }),
    db().engineer.findFirst({ orderBy: { createdAt: "desc" }, select: { createdAt: true } }),
  ]);
  const cards = [
    { href: "/admin/companies", label: "Company requests", big: requestsNew, small: `new of ${requests} total`, latest: latestRequest?.createdAt },
    { href: "/admin/engineers", label: "Engineers", big: engineersNew, small: `new of ${engineers} total · ${approved} approved`, latest: latestEngineer?.createdAt },
    { href: "/admin/roles", label: "Open roles", big: openRoles, small: "live at /roles", latest: undefined },
  ];
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {cards.map((c) => (
        <Link key={c.href} href={c.href} className="tile block p-6 transition hover:border-black">
          <p className="text-sm font-semibold text-ink-2">{c.label}</p>
          <p className="mt-2 text-5xl font-semibold tracking-[-0.04em]">{c.big}</p>
          <p className="mt-1 text-sm text-ink-2">{c.small}</p>
          {c.latest !== undefined && <p className="mt-2 text-xs text-muted">{c.latest ? `Latest: ${formatIST(c.latest)} IST` : "None yet"}</p>}
        </Link>
      ))}
    </div>
  );
}

export default function AdminHome() {
  return (
    <>
      <h1 className="text-3xl font-semibold tracking-tight">Overview</h1>
      <p className="mt-1 mb-6 text-muted">Concierge matching: every request and application is read and labelled by a person.</p>
      <Suspense fallback={<Loading />}>
        <Overview />
      </Suspense>
    </>
  );
}
